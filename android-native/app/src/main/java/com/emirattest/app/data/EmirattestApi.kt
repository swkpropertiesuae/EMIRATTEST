package com.emirattest.app.data

import com.emirattest.app.BuildConfig
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import okhttp3.MediaType.Companion.toMediaType
import okhttp3.OkHttpClient
import okhttp3.Request
import okhttp3.RequestBody.Companion.toRequestBody
import org.json.JSONArray
import org.json.JSONObject
import java.net.URLEncoder
import java.util.concurrent.TimeUnit

class EmirattestApi(
    private val baseUrl: String = BuildConfig.API_BASE_URL.trimEnd('/')
) {
    private val jsonMedia = "application/json; charset=utf-8".toMediaType()
    private val client = OkHttpClient.Builder()
        .connectTimeout(15, TimeUnit.SECONDS)
        .readTimeout(25, TimeUnit.SECONDS)
        .writeTimeout(25, TimeUnit.SECONDS)
        .build()

    private suspend fun getJson(path: String, token: String? = null): JSONObject =
        withContext(Dispatchers.IO) {
            val req = Request.Builder()
                .url("$baseUrl$path")
                .header("Accept", "application/json")
                .header("X-Channel", "android-native")
                .apply { if (!token.isNullOrBlank()) header("Authorization", "Bearer $token") }
                .get()
                .build()
            client.newCall(req).execute().use { resp ->
                val raw = resp.body?.string().orEmpty()
                val obj = runCatching { JSONObject(raw) }.getOrElse { JSONObject() }
                if (!resp.isSuccessful) {
                    throw IllegalStateException(obj.optString("error", "Request failed (HTTP ${resp.code})"))
                }
                obj
            }
        }

    private suspend fun postJson(path: String, body: JSONObject, token: String? = null): JSONObject =
        withContext(Dispatchers.IO) {
            val req = Request.Builder()
                .url("$baseUrl$path")
                .header("Accept", "application/json")
                .header("X-Channel", "android-native")
                .apply { if (!token.isNullOrBlank()) header("Authorization", "Bearer $token") }
                .post(body.toString().toRequestBody(jsonMedia))
                .build()
            client.newCall(req).execute().use { resp ->
                val raw = resp.body?.string().orEmpty()
                val obj = runCatching { JSONObject(raw) }.getOrElse { JSONObject() }
                if (!resp.isSuccessful) {
                    throw IllegalStateException(obj.optString("error", "Request failed (HTTP ${resp.code})"))
                }
                obj
            }
        }

    suspend fun fetchServices(): List<ServiceItem> {
        val obj = getJson("/api/public/services")
        val arr = obj.optJSONArray("services") ?: JSONArray()
        return buildList {
            for (i in 0 until arr.length()) {
                val s = arr.getJSONObject(i)
                add(
                    ServiceItem(
                        slug = s.optString("slug"),
                        nameEn = s.optString("name_en"),
                        nameAr = s.optString("name_ar"),
                        summaryEn = s.optString("summary_en"),
                        baseFeeAed = s.optInt("base_fee_aed", 39),
                        businessFeeAed = s.optInt("business_fee_aed", 19),
                        category = s.optString("category", "attestation"),
                        kind = s.optString("kind", "case")
                    )
                )
            }
        }
    }

    suspend fun calculateEstimate(
        serviceSlug: String,
        routeSlug: String? = null,
        docCount: Int = 1,
        emirate: String? = null,
        expedited: Boolean = false,
        apostille: Boolean = false,
        business: Boolean = false
    ): FeeEstimate {
        val payload = JSONObject().apply {
            put("serviceSlug", serviceSlug)
            if (!routeSlug.isNullOrBlank()) put("routeSlug", routeSlug)
            put("docCount", docCount)
            if (!emirate.isNullOrBlank()) {
                put("pickupEmirate", emirate)
                put("deliveryEmirate", emirate)
            }
            put("expedited", expedited)
            put("apostille", apostille)
            put("business", business)
        }
        val est = postJson("/api/public/estimate", payload).getJSONObject("estimate")
        val linesArr = est.optJSONArray("lines") ?: JSONArray()
        val lines = buildList {
            for (i in 0 until linesArr.length()) {
                val l = linesArr.getJSONObject(i)
                add(
                    EstimateLine(
                        code = l.optString("code"),
                        label = l.optString("label"),
                        party = l.optString("party"),
                        kind = l.optString("kind"),
                        amount = l.optDouble("amount", 0.0),
                        basis = l.optString("basis")
                    )
                )
            }
        }
        val days = est.optJSONObject("authority_estimate_days")
        return FeeEstimate(
            serviceName = est.optJSONObject("service")?.optString("name_en").orEmpty(),
            subtotalFee = est.optDouble("subtotal_fee", 39.0),
            vat = est.optDouble("vat", 1.95),
            passThroughTotal = est.optDouble("pass_through_total", 0.0),
            total = est.optDouble("total", 40.95),
            minDays = days?.optInt("min", 3) ?: 3,
            maxDays = days?.optInt("max", 7) ?: 7,
            lines = lines
        )
    }

    suspend fun runZeroStorageScan(
        fileBase64: String,
        filename: String,
        mime: String,
        originCountry: String,
        destinationCountry: String,
        docType: String,
        emirate: String,
        hasQrCode: Boolean,
        requirementText: String
    ): SafeScanResult {
        val payload = JSONObject().apply {
            put("fileBase64", fileBase64)
            put("filename", filename)
            put("mime", mime)
            put("originCountry", originCountry)
            put("destinationCountry", destinationCountry)
            put("docType", docType)
            put("emirate", emirate)
            put("hasQrCode", hasQrCode)
            put("requirementText", requirementText)
        }
        val scan = postJson("/api/public/ephemeral-scan", payload).getJSONObject("scan")
        val receipt = scan.getJSONObject("vault_receipt")
        val reqObj = scan.optJSONObject("requirement") ?: JSONObject()
        val stepsArr = scan.optJSONArray("exact_steps") ?: JSONArray()
        val steps = buildList {
            for (i in 0 until stepsArr.length()) {
                val st = stepsArr.getJSONObject(i)
                add(
                    SafeScanStep(
                        step = st.optInt("step", i + 1),
                        title = st.optString("title"),
                        authority = st.optString("authority"),
                        estDays = st.optString("est_days", "2–5 days"),
                        officialFeeAed = st.optInt("official_fee_aed", 0)
                    )
                )
            }
        }
        val quotesObj = scan.getJSONObject("quotes")
        val direct = quotesObj.getJSONObject("emirattest_direct")
        val quotesList = mutableListOf(
            SafeScanProviderQuote(
                id = "direct",
                name = direct.optString("provider_name", "Emirattest Direct Desk"),
                isDirect = true,
                licenseNo = "DET 8299.85 Framework",
                onTimePct = direct.optInt("on_time_pct", 98),
                rating = 4.9,
                officialChargesAed = direct.optDouble("official_authority_charges_aed", 0.0),
                serviceChargeAed = direct.optDouble("service_charge_aed", 39.0),
                platformChargeAed = 0.0,
                vatAed = direct.optDouble("vat_5pct_aed", 1.95),
                courierAed = direct.optDouble("courier_two_way_aed", 38.0),
                totalAed = direct.optDouble("total_aed", 0.0)
            )
        )
        val agents = quotesObj.optJSONArray("registered_agents") ?: JSONArray()
        for (i in 0 until agents.length()) {
            val ag = agents.getJSONObject(i)
            quotesList.add(
                SafeScanProviderQuote(
                    id = ag.optString("provider_id", "agent_$i"),
                    name = ag.optString("provider_name"),
                    isDirect = false,
                    licenseNo = ag.optString("license_no", "UAE Licensed"),
                    onTimePct = ag.optInt("on_time_pct", 94),
                    rating = ag.optDouble("rating", 4.7),
                    officialChargesAed = ag.optDouble("official_authority_charges_aed", 0.0),
                    serviceChargeAed = ag.optDouble("agent_service_charge_aed", 0.0),
                    platformChargeAed = ag.optDouble("platform_charge_aed", 0.0),
                    vatAed = ag.optDouble("vat_5pct_aed", 0.0),
                    courierAed = ag.optDouble("courier_two_way_aed", 38.0),
                    totalAed = ag.optDouble("total_aed", 0.0)
                )
            )
        }
        return SafeScanResult(
            encryption = receipt.optString("encryption", "AES-256-GCM (Volatile RAM)"),
            bytesZeroed = receipt.optInt("bytes_zeroed", 0),
            wipeProofSha256 = receipt.optString("wipe_proof_sha256"),
            privacyGuarantee = receipt.optString("privacy_guarantee"),
            regulatoryNote = reqObj.optString("regulatory_note"),
            steps = steps,
            quotes = quotesList,
            costTransparencyNote = quotesObj.optString("cost_transparency_note")
        )
    }

    suspend fun askAssistant(question: String, lang: String): String {
        val resp = postJson("/api/public/assistant", JSONObject().apply {
            put("question", question)
            put("lang", lang)
        })
        return resp.optString("answer", "Our Dubai desk will assist you shortly.")
    }

    suspend fun requestCallback(name: String, phone: String, topic: String): String {
        val resp = postJson("/api/public/callback", JSONObject().apply {
            put("name", name)
            put("phone", phone)
            put("topic", topic)
        })
        return resp.optString("message", "Callback scheduled — we acknowledge within 4 business hours.")
    }

    suspend fun trackCase(ref: String, phoneLast4: String): TrackResult {
        val resp = postJson("/api/public/track", JSONObject().apply {
            put("ref", ref.trim().uppercase())
            put("phoneLast4", phoneLast4.trim())
        })
        return TrackResult(
            ref = resp.optString("ref"),
            status = resp.optString("status"),
            statusLabel = resp.optString("status_label"),
            nextAction = resp.optString("next_action"),
            nextActionOwner = resp.optString("next_action_owner"),
            targetDate = resp.optString("target_date", "On schedule")
        )
    }

    suspend fun verifySeal(code: String): SealVerifyResult {
        val encoded = URLEncoder.encode(code.trim(), "UTF-8")
        val seal = getJson("/api/public/verify-seal/$encoded").getJSONObject("seal")
        return SealVerifyResult(
            caseRef = seal.optString("case_ref"),
            routeTitle = seal.optString("route_title"),
            officialPassThroughAed = seal.optDouble("official_pass_through_aed", 0.0),
            serviceFeeAed = seal.optDouble("service_fee_aed", 0.0),
            custodyHashSha256 = seal.optString("custody_hash_sha256"),
            privacyNotice = seal.optString("privacy_notice")
        )
    }

    suspend fun verifyLink(url: String): LinkVerifyResult {
        val res = postJson("/api/public/verify-link", JSONObject().apply {
            put("url", url.trim())
        }).getJSONObject("result")
        return LinkVerifyResult(
            verdict = res.optString("verdict"),
            label = res.optString("label"),
            category = res.optString("category"),
            host = res.optString("host"),
            advice = res.optString("advice")
        )
    }

    suspend fun login(email: String, password: String): UserSession {
        val resp = postJson("/api/auth/login", JSONObject().apply {
            put("email", email.trim())
            put("password", password)
        })
        val u = resp.getJSONObject("user")
        return UserSession(
            token = resp.optString("token"),
            name = u.optString("name"),
            email = u.optString("email"),
            role = u.optString("role", "customer"),
            phone = u.optString("phone")
        )
    }

    suspend fun register(name: String, email: String, password: String, phone: String): UserSession {
        val resp = postJson("/api/auth/register", JSONObject().apply {
            put("name", name.trim())
            put("email", email.trim())
            put("password", password)
            put("phone", phone.trim())
        })
        val u = resp.getJSONObject("user")
        return UserSession(
            token = resp.optString("token"),
            name = u.optString("name"),
            email = u.optString("email"),
            role = u.optString("role", "customer"),
            phone = u.optString("phone", phone)
        )
    }

    suspend fun fetchUserCases(token: String): List<CaseSummary> {
        val arr = getJson("/api/cases", token).optJSONArray("cases") ?: JSONArray()
        return buildList {
            for (i in 0 until arr.length()) {
                val c = arr.getJSONObject(i)
                add(
                    CaseSummary(
                        id = c.optInt("id"),
                        ref = c.optString("ref"),
                        title = c.optString("title"),
                        status = c.optString("status"),
                        statusLabel = c.optString("status_label", c.optString("status")),
                        serviceName = c.optString("service_name"),
                        docCount = c.optInt("doc_count", 1),
                        updatedAt = c.optString("updated_at")
                    )
                )
            }
        }
    }

    suspend fun staffCheckIn(token: String, emirate: String, mode: String, note: String): String {
        postJson("/api/os/attendance/checkin", JSONObject().apply {
            put("emirate", emirate)
            put("mode", mode)
            put("note", note)
        }, token)
        return "Shift GPS check-in logged ($emirate · $mode)"
    }
}
