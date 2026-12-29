package com.emirattest.app.data

data class ServiceItem(
    val slug: String,
    val nameEn: String,
    val nameAr: String,
    val summaryEn: String,
    val baseFeeAed: Int,
    val businessFeeAed: Int,
    val category: String,
    val kind: String
)

data class EstimateLine(
    val code: String,
    val label: String,
    val party: String,
    val kind: String,
    val amount: Double,
    val basis: String
)

data class FeeEstimate(
    val serviceName: String,
    val subtotalFee: Double,
    val vat: Double,
    val passThroughTotal: Double,
    val total: Double,
    val minDays: Int,
    val maxDays: Int,
    val lines: List<EstimateLine>
)

data class SafeScanStep(
    val step: Int,
    val title: String,
    val authority: String,
    val estDays: String,
    val officialFeeAed: Int
)

data class SafeScanProviderQuote(
    val id: String,
    val name: String,
    val isDirect: Boolean,
    val licenseNo: String,
    val onTimePct: Int,
    val rating: Double,
    val officialChargesAed: Double,
    val serviceChargeAed: Double,
    val platformChargeAed: Double,
    val vatAed: Double,
    val courierAed: Double,
    val totalAed: Double
)

data class SafeScanResult(
    val encryption: String,
    val bytesZeroed: Int,
    val wipeProofSha256: String,
    val privacyGuarantee: String,
    val regulatoryNote: String,
    val steps: List<SafeScanStep>,
    val quotes: List<SafeScanProviderQuote>,
    val costTransparencyNote: String
)

data class ChatMessage(
    val id: String,
    val fromUser: Boolean,
    val text: String,
    val time: String
)

data class UserSession(
    val token: String,
    val name: String,
    val email: String,
    val role: String,
    val phone: String = ""
)

data class CaseSummary(
    val id: Int,
    val ref: String,
    val title: String,
    val status: String,
    val statusLabel: String,
    val serviceName: String,
    val docCount: Int,
    val updatedAt: String
)

data class TrackResult(
    val ref: String,
    val status: String,
    val statusLabel: String,
    val nextAction: String,
    val nextActionOwner: String,
    val targetDate: String
)

data class SealVerifyResult(
    val caseRef: String,
    val routeTitle: String,
    val officialPassThroughAed: Double,
    val serviceFeeAed: Double,
    val custodyHashSha256: String,
    val privacyNotice: String
)

data class LinkVerifyResult(
    val verdict: String,
    val label: String,
    val category: String,
    val host: String,
    val advice: String
)
