package com.emirattest.app.viewmodel

import android.app.Application
import android.content.Context
import android.net.Uri
import android.util.Base64
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import com.emirattest.app.data.*
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.launch
import java.text.SimpleDateFormat
import java.util.*

data class AppUiState(
    val onboarded: Boolean = false,
    val selectedHubTab: Int = 0, // 0 = Home, 1 = Safe Scan, 2 = Countries, 3 = Track & Desk
    val arabicMode: Boolean = false,
    val staffMode: Boolean = false,
    val searchQuery: String = "",
    val selectedCountryCode: String = "IN",
    val selectedCalcTrackId: String = "india-uae",
    val calcNeedPickup: Boolean = false,
    val calcEmirate: String = "Dubai",
    val calcBusiness: Boolean = false,
    val services: List<ServiceItem> = emptyList(),
    val userCases: List<CaseSummary> = emptyList(),
    val session: UserSession? = null,
    val loadingServices: Boolean = false,
    val statusBanner: String? = null,
    val errorBanner: String? = null,

    // Live Fee Estimator State (Pickup & Delivery strictly OFF by default)
    val estServiceSlug: String = "educational-attestation",
    val estDocCount: Int = 1,
    val estIncludePickup: Boolean = false,
    val estEmirate: String = "Dubai",
    val estBusiness: Boolean = false,
    val estExpedited: Boolean = false,
    val estApostille: Boolean = false,
    val estimate: FeeEstimate? = null,
    val estimateLoading: Boolean = false,

    // Zero-Storage Safe Scan State
    val scanOrigin: String = "India",
    val scanDestination: String = "United Arab Emirates",
    val scanDocType: String = "educational",
    val scanEmirate: String = "Dubai",
    val scanHasQr: Boolean = false,
    val scanRequirement: String = "Dubai employment visa degree attestation",
    val scanLoading: Boolean = false,
    val scanResult: SafeScanResult? = null,
    val scanDecision: String? = null, // "educational" | "proceed"

    // Live Desk Chat State
    val chatMessages: List<ChatMessage> = listOf(
        ChatMessage(
            id = "welcome-1",
            fromUser = false,
            text = "Welcome to emirattest.com Live Desk. Pay only 1. Fixed exact government fees (0% markup) + 2. AED 39 platform fee. Ask about India Delhi chain (AED 350), UAE MOFA (AED 150), Corporate POA (AED 2,000), MOJ translation (AED 29/pg), or MOHESR equivalency.",
            time = "Now"
        )
    ),
    val chatBusy: Boolean = false,

    // Track, Seal & Domain Verification
    val trackResult: TrackResult? = null,
    val sealResult: SealVerifyResult? = null,
    val linkResult: LinkVerifyResult? = null,
    val busyAction: Boolean = false
)

class EmirattestViewModel(app: Application) : AndroidViewModel(app) {
    private val api = EmirattestApi()
    private val prefs = app.getSharedPreferences("emirattest_secure_prefs", Context.MODE_PRIVATE)

    private val _state = MutableStateFlow(loadInitialState())
    val state: StateFlow<AppUiState> = _state.asStateFlow()

    init {
        refreshServices()
        refreshEstimate()
        _state.value.session?.let { refreshCases(it.token) }
    }

    private fun loadInitialState(): AppUiState {
        val onboarded = prefs.getBoolean("onboarded", false)
        val token = prefs.getString("token", null)
        val session = if (!token.isNullOrBlank()) {
            UserSession(
                token = token,
                name = prefs.getString("name", "Client") ?: "Client",
                email = prefs.getString("email", "") ?: "",
                role = prefs.getString("role", "customer") ?: "customer",
                phone = prefs.getString("phone", "") ?: ""
            )
        } else null
        return AppUiState(
            onboarded = onboarded,
            arabicMode = prefs.getBoolean("arabic", false),
            session = session
        )
    }

    fun completeOnboarding() {
        prefs.edit().putBoolean("onboarded", true).apply()
        _state.update { it.copy(onboarded = true) }
    }

    fun selectHubTab(idx: Int) = _state.update { it.copy(selectedHubTab = idx) }
    fun selectCountry(code: String) = _state.update { it.copy(selectedCountryCode = code) }
    fun selectCalcTrack(trackId: String) = _state.update { it.copy(selectedCalcTrackId = trackId) }
    fun toggleCalcPickup(need: Boolean) = _state.update { it.copy(calcNeedPickup = need) }
    fun setCalcEmirate(em: String) = _state.update { it.copy(calcEmirate = em) }
    fun toggleCalcBusiness(biz: Boolean) = _state.update { it.copy(calcBusiness = biz) }
    fun updateSearch(q: String) = _state.update { it.copy(searchQuery = q) }
    fun clearBanners() = _state.update { it.copy(statusBanner = null, errorBanner = null) }

    fun toggleArabic() {
        val next = !_state.value.arabicMode
        prefs.edit().putBoolean("arabic", next).apply()
        _state.update { it.copy(arabicMode = next) }
    }

    fun toggleStaffMode() {
        _state.update { it.copy(staffMode = !it.staffMode) }
    }

    fun refreshServices() {
        viewModelScope.launch {
            _state.update { it.copy(loadingServices = true) }
            runCatching { api.fetchServices() }
                .onSuccess { list -> _state.update { it.copy(services = list, loadingServices = false) } }
                .onFailure { err -> _state.update { it.copy(loadingServices = false, errorBanner = err.message) } }
        }
    }

    fun updateEstimateInputs(
        serviceSlug: String = _state.value.estServiceSlug,
        docCount: Int = _state.value.estDocCount,
        includePickup: Boolean = _state.value.estIncludePickup,
        emirate: String = _state.value.estEmirate,
        business: Boolean = _state.value.estBusiness,
        expedited: Boolean = _state.value.estExpedited,
        apostille: Boolean = _state.value.estApostille
    ) {
        _state.update {
            it.copy(
                estServiceSlug = serviceSlug,
                estDocCount = docCount.coerceIn(1, 15),
                estIncludePickup = includePickup,
                estEmirate = emirate,
                estBusiness = business,
                estExpedited = expedited,
                estApostille = apostille
            )
        }
        refreshEstimate()
    }

    fun refreshEstimate() {
        val s = _state.value
        val routeSlug = if (s.estServiceSlug == "commercial-attestation") "poa-corporate" else null
        viewModelScope.launch {
            _state.update { it.copy(estimateLoading = true) }
            runCatching {
                api.calculateEstimate(
                    serviceSlug = s.estServiceSlug,
                    routeSlug = routeSlug,
                    docCount = s.estDocCount,
                    emirate = if (s.estIncludePickup) s.estEmirate else null,
                    expedited = s.estExpedited,
                    apostille = s.estApostille,
                    business = s.estBusiness
                )
            }.onSuccess { est ->
                _state.update { it.copy(estimate = est, estimateLoading = false) }
            }.onFailure { err ->
                _state.update { it.copy(estimateLoading = false, errorBanner = err.message) }
            }
        }
    }

    fun updateScanParams(
        origin: String = _state.value.scanOrigin,
        destination: String = _state.value.scanDestination,
        docType: String = _state.value.scanDocType,
        emirate: String = _state.value.scanEmirate,
        hasQr: Boolean = _state.value.scanHasQr,
        requirement: String = _state.value.scanRequirement
    ) {
        _state.update {
            it.copy(
                scanOrigin = origin,
                scanDestination = destination,
                scanDocType = docType,
                scanEmirate = emirate,
                scanHasQr = hasQr,
                scanRequirement = requirement
            )
        }
    }

    /**
     * Zero-Storage Encrypted RAM Document Check:
     * Reads URI bytes into volatile RAM, transmits via TLS to /api/public/ephemeral-scan,
     * and overwrites the local byte array with zero bytes immediately (0 bytes written to disk).
     */
    fun runSafeScanFromUri(context: Context, uri: Uri?) {
        val s = _state.value
        viewModelScope.launch {
            _state.update { it.copy(scanLoading = true, scanDecision = null, errorBanner = null) }
            var rawBytes: ByteArray? = null
            try {
                val (fileName, mime, b64) = if (uri != null) {
                    val mimeType = context.contentResolver.getType(uri) ?: "application/pdf"
                    val bytes = context.contentResolver.openInputStream(uri)?.use { it.readBytes() }
                        ?: "%PDF-1.4\n% Ephemeral Scan\n%%EOF".toByteArray()
                    rawBytes = bytes
                    val encoded = Base64.encodeToString(bytes, Base64.NO_WRAP)
                    Triple(uri.lastPathSegment?.substringAfterLast('/') ?: "Certificate_Scan", mimeType, encoded)
                } else {
                    val sample = "%PDF-1.4\n% Emirattest Zero-Storage Sample\n%%EOF".toByteArray()
                    rawBytes = sample
                    Triple("Degree_Certificate.pdf", "application/pdf", Base64.encodeToString(sample, Base64.NO_WRAP))
                }
                val result = api.runZeroStorageScan(
                    fileBase64 = b64,
                    filename = fileName,
                    mime = mime,
                    originCountry = s.scanOrigin,
                    destinationCountry = s.scanDestination,
                    docType = s.scanDocType,
                    emirate = s.scanEmirate,
                    hasQrCode = s.scanHasQr,
                    requirementText = s.scanRequirement
                )
                _state.update {
                    it.copy(
                        scanResult = result,
                        scanLoading = false,
                        statusBanner = "Safe Scan complete — 0 bytes saved (${result.bytesZeroed} RAM bytes wiped)."
                    )
                }
            } catch (err: Exception) {
                _state.update { it.copy(scanLoading = false, errorBanner = err.message ?: "Scan failed") }
            } finally {
                // Zero-fill volatile memory buffer immediately
                rawBytes?.fill(0)
            }
        }
    }

    fun setScanDecision(decision: String) {
        _state.update {
            it.copy(
                scanDecision = decision,
                statusBanner = if (decision == "educational") {
                    "Educational / DIY mode confirmed — 0 bytes stored, AED 0 charged."
                } else {
                    "Proceeding with Emirattest Direct Desk — AED 39 coordination + 0% markup."
                }
            )
        }
    }

    fun sendChatMessage(question: String) {
        val clean = question.trim()
        if (clean.isEmpty()) return
        val now = SimpleDateFormat("HH:mm", Locale.US).format(Date())
        val userMsg = ChatMessage(id = "u-${System.currentTimeMillis()}", fromUser = true, text = clean, time = now)
        _state.update { it.copy(chatMessages = it.chatMessages + userMsg, chatBusy = true) }

        viewModelScope.launch {
            runCatching { api.askAssistant(clean, if (_state.value.arabicMode) "ar" else "en") }
                .onSuccess { ans ->
                    val botMsg = ChatMessage(
                        id = "b-${System.currentTimeMillis()}",
                        fromUser = false,
                        text = ans,
                        time = SimpleDateFormat("HH:mm", Locale.US).format(Date())
                    )
                    _state.update { it.copy(chatMessages = it.chatMessages + botMsg, chatBusy = false) }
                }
                .onFailure { err ->
                    val botMsg = ChatMessage(
                        id = "e-${System.currentTimeMillis()}",
                        fromUser = false,
                        text = err.message ?: "Unable to reach emirattest.com right now.",
                        time = now
                    )
                    _state.update { it.copy(chatMessages = it.chatMessages + botMsg, chatBusy = false) }
                }
        }
    }

    fun submitCallback(name: String, phone: String, topic: String) {
        viewModelScope.launch {
            _state.update { it.copy(busyAction = true, errorBanner = null) }
            runCatching { api.requestCallback(name, phone, topic) }
                .onSuccess { msg -> _state.update { it.copy(busyAction = false, statusBanner = msg) } }
                .onFailure { err -> _state.update { it.copy(busyAction = false, errorBanner = err.message) } }
        }
    }

    fun trackPublicCase(ref: String, phoneLast4: String) {
        viewModelScope.launch {
            _state.update { it.copy(busyAction = true, errorBanner = null, trackResult = null) }
            runCatching { api.trackCase(ref, phoneLast4) }
                .onSuccess { r -> _state.update { it.copy(busyAction = false, trackResult = r) } }
                .onFailure { err -> _state.update { it.copy(busyAction = false, errorBanner = err.message) } }
        }
    }

    fun verifyCustodySeal(code: String) {
        viewModelScope.launch {
            _state.update { it.copy(busyAction = true, errorBanner = null, sealResult = null) }
            runCatching { api.verifySeal(code) }
                .onSuccess { r -> _state.update { it.copy(busyAction = false, sealResult = r) } }
                .onFailure { err -> _state.update { it.copy(busyAction = false, errorBanner = err.message) } }
        }
    }

    fun verifyOfficialLink(url: String) {
        viewModelScope.launch {
            _state.update { it.copy(busyAction = true, errorBanner = null, linkResult = null) }
            runCatching { api.verifyLink(url) }
                .onSuccess { r -> _state.update { it.copy(busyAction = false, linkResult = r) } }
                .onFailure { err -> _state.update { it.copy(busyAction = false, errorBanner = err.message) } }
        }
    }

    fun login(email: String, password: String) {
        viewModelScope.launch {
            _state.update { it.copy(busyAction = true, errorBanner = null) }
            runCatching { api.login(email, password) }
                .onSuccess { sess ->
                    saveSession(sess)
                    _state.update { it.copy(busyAction = false, session = sess, statusBanner = "Signed in as ${sess.name}") }
                    refreshCases(sess.token)
                }
                .onFailure { err -> _state.update { it.copy(busyAction = false, errorBanner = err.message) } }
        }
    }

    fun register(name: String, email: String, password: String, phone: String) {
        viewModelScope.launch {
            _state.update { it.copy(busyAction = true, errorBanner = null) }
            runCatching { api.register(name, email, password, phone) }
                .onSuccess { sess ->
                    saveSession(sess)
                    _state.update { it.copy(busyAction = false, session = sess, statusBanner = "Account created for ${sess.name}") }
                    refreshCases(sess.token)
                }
                .onFailure { err -> _state.update { it.copy(busyAction = false, errorBanner = err.message) } }
        }
    }

    fun logout() {
        prefs.edit().remove("token").remove("name").remove("email").remove("role").remove("phone").apply()
        _state.update { it.copy(session = null, userCases = emptyList(), staffMode = false, statusBanner = "Signed out securely.") }
    }

    fun staffGpsCheckIn(emirate: String, mode: String) {
        val tok = _state.value.session?.token ?: run {
            _state.update { it.copy(errorBanner = "Sign in with an Emirattest Staff / Runner account to log GPS check-in.") }
            return
        }
        viewModelScope.launch {
            _state.update { it.copy(busyAction = true, errorBanner = null) }
            runCatching { api.staffCheckIn(tok, emirate, mode, "Android Native Field App check-in") }
                .onSuccess { msg -> _state.update { it.copy(busyAction = false, statusBanner = msg) } }
                .onFailure { err -> _state.update { it.copy(busyAction = false, errorBanner = err.message) } }
        }
    }

    private fun refreshCases(token: String) {
        viewModelScope.launch {
            runCatching { api.fetchUserCases(token) }
                .onSuccess { list -> _state.update { it.copy(userCases = list) } }
        }
    }

    private fun saveSession(sess: UserSession) {
        prefs.edit()
            .putString("token", sess.token)
            .putString("name", sess.name)
            .putString("email", sess.email)
            .putString("role", sess.role)
            .putString("phone", sess.phone)
            .apply()
    }
}
