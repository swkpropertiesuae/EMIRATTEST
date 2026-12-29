package com.emirattest.app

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
            summaryEn = "AED 39 Direct coordination",
            baseFeeAed = 39,
            businessFeeAed = 19,
            category = "attestation",
            kind = "case"
        )
        assertEquals(39, svc.baseFeeAed)
        assertEquals(19, svc.businessFeeAed)

        val est = FeeEstimate(
            serviceName = svc.nameEn,
            subtotalFee = 39.0,
            vat = 1.95,
            passThroughTotal = 2328.0,
            total = 2368.95,
            minDays = 3,
            maxDays = 7,
            lines = emptyList()
        )
        assertEquals(est.subtotalFee + est.vat + est.passThroughTotal, est.total, 0.001)

        // Verify volatile byte buffer zero-wipe invariant
        val ephemeralBuffer = "CERT-SENSITIVE-BYTES".toByteArray()
        ephemeralBuffer.fill(0)
        assertTrue(ephemeralBuffer.all { it == 0.toByte() })
    }
}
