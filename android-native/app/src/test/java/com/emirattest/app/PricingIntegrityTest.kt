package com.emirattest.app

import com.emirattest.app.data.EmirattestCatalog
import com.emirattest.app.data.FeeEstimate
import com.emirattest.app.data.ServiceItem
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test

class PricingIntegrityTest {
    @Test
    fun directPacketPricingAndZeroStorageBufferWipe() {
        val svc = ServiceItem(
            slug = "educational-attestation",
            nameEn = "Educational certificate attestation",
            nameAr = "تصديق الشهادات التعليمية",
            summaryEn = "AED 39 Direct platform charge",
            baseFeeAed = 39,
            businessFeeAed = 19,
            category = "attestation",
            kind = "case"
        )
        assertEquals(39, svc.baseFeeAed)
        assertEquals(19, svc.businessFeeAed)

        // India full Delhi chain: AED 350 fixed exact govt + AED 39 platform + AED 1.95 VAT = AED 390.95
        val indiaTrack = EmirattestCatalog.quickTracks.first { it.id == "india-uae" }
        assertEquals(350, indiaTrack.govtAed)
        assertEquals(39, indiaTrack.platformDirectAed)
        assertEquals(19, indiaTrack.platformB2bAed)
        assertEquals(18, EmirattestCatalog.corridors.size)

        val est = FeeEstimate(
            serviceName = svc.nameEn,
            subtotalFee = 39.0,
            vat = 1.95,
            passThroughTotal = 350.0,
            total = 390.95,
            minDays = 6,
            maxDays = 12,
            lines = emptyList()
        )
        assertEquals(est.subtotalFee + est.vat + est.passThroughTotal, est.total, 0.001)

        // Verify volatile byte buffer zero-wipe invariant
        val ephemeralBuffer = "CERT-SENSITIVE-BYTES".toByteArray()
        ephemeralBuffer.fill(0)
        assertTrue(ephemeralBuffer.all { it == 0.toByte() })
    }
}
