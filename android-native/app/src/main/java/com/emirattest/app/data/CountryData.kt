package com.emirattest.app.data

import androidx.annotation.DrawableRes
import com.emirattest.app.R

data class CountryCorridor(
    val code: String,
    val shortName: String,
    val fullName: String,
    val region: String,
    @DrawableRes val flagRes: Int,
    val timeline: String,
    val fixedGovtAed: Int,
    val fixedGovtNote: String,
    val steps: List<String>,
    val ruleTip: String,
    val scanOriginName: String
)

data class QuickCalcTrack(
    val id: String,
    val shortLabel: String,
    @DrawableRes val flagRes: Int,
    val serviceSlug: String,
    val govtLabel: String,
    val govtAed: Int,
    val platformDirectAed: Int,
    val platformB2bAed: Int,
    val summaryNote: String
)

data class SimpleDocService(
    val id: String,
    val title: String,
    val tag: String,
    val priceLine: String,
    val subLine: String,
    val scanDocType: String,
    val calcTrackId: String
)

object EmirattestCatalog {
    val optionalCourierOneWayByEmirate: Map<String, Int> = linkedMapOf(
        "Dubai" to 19,
        "Sharjah" to 25,
        "Ajman" to 29,
        "Abu Dhabi" to 35,
        "Umm Al Quwain" to 39,
        "Ras Al Khaimah" to 45,
        "Fujairah" to 45
    )

    val quickTracks: List<QuickCalcTrack> = listOf(
        QuickCalcTrack(
            id = "india-uae",
            shortLabel = "India → UAE",
            flagRes = R.drawable.flag_in,
            serviceSlug = "educational-attestation",
            govtLabel = "Notary + SDM Delhi + MEA + UAE Embassy Delhi & UAE MOFA (done in Delhi)",
            govtAed = 350,
            platformDirectAed = 39,
            platformB2bAed = 19,
            summaryNote = "Complete India-to-UAE Delhi unified chain · 0% govt markup"
        ),
        QuickCalcTrack(
            id = "mofa-only",
            shortLabel = "UAE MOFA",
            flagRes = R.drawable.flag_ae,
            serviceSlug = "personal-attestation",
            govtLabel = "UAE MOFA official personal / degree stamp",
            govtAed = 150,
            platformDirectAed = 39,
            platformB2bAed = 19,
            summaryNote = "For docs with UAE Embassy stamp or digital UAE MOFA · 0% markup"
        ),
        QuickCalcTrack(
            id = "uk-uae",
            shortLabel = "UK → UAE",
            flagRes = R.drawable.flag_gb,
            serviceSlug = "educational-attestation",
            govtLabel = "UK FCDO Paper Legalisation + UAE Embassy London & UAE MOFA",
            govtAed = 316,
            platformDirectAed = 39,
            platformB2bAed = 19,
            summaryNote = "Solicitor → UK FCDO → UAE Embassy London unified · 0% markup"
        ),
        QuickCalcTrack(
            id = "commercial",
            shortLabel = "Commercial POA",
            flagRes = R.drawable.flag_ae,
            serviceSlug = "commercial-attestation",
            govtLabel = "UAE MOFA official commercial / corporate POA fee",
            govtAed = 2000,
            platformDirectAed = 39,
            platformB2bAed = 19,
            summaryNote = "MOFA corporate POA, MoA & board resolution official fee"
        ),
        QuickCalcTrack(
            id = "edas",
            shortLabel = "eDAS 2.0",
            flagRes = R.drawable.flag_ae,
            serviceSlug = "commercial-attestation",
            govtLabel = "UAE MOFA eDAS 2.0 digital commercial invoice / COO",
            govtAed = 150,
            platformDirectAed = 39,
            platformB2bAed = 19,
            summaryNote = "Digital UAE MOFA eDAS 2.0 trade attestation · no pickup needed"
        ),
        QuickCalcTrack(
            id = "b2b",
            shortLabel = "Corporate B2B",
            flagRes = R.drawable.flag_ae,
            serviceSlug = "personal-attestation",
            govtLabel = "UAE MOFA official personal / academic stamp",
            govtAed = 150,
            platformDirectAed = 19,
            platformB2bAed = 19,
            summaryNote = "HR, typing centre & agency volume desk · fixed exact official receipts"
        ),
        QuickCalcTrack(
            id = "moj",
            shortLabel = "MOJ Translation",
            flagRes = R.drawable.flag_ae,
            serviceSlug = "legal-translation",
            govtLabel = "Official government attestation fee",
            govtAed = 0,
            platformDirectAed = 29,
            platformB2bAed = 24,
            summaryNote = "Sworn UAE MOJ Arabic ⇄ English legal translation (per page)"
        )
    )

    val popularDocs: List<SimpleDocService> = listOf(
        SimpleDocService("degree", "Degree Certificate Attestation", "Employment & Golden Visa", "AED 150 MOFA + AED 39", "India full Delhi chain: AED 350 fixed govt + AED 39", "educational", "india-uae"),
        SimpleDocService("family", "Marriage & Birth Certificate", "UAE Family & Spouse Visa", "AED 150 MOFA + AED 39", "Paperless digital UAE MOFA supported (~2 hrs)", "personal", "mofa-only"),
        SimpleDocService("moj", "MOJ Certified Legal Translation", "Arabic ⇄ English Sworn", "AED 29 / page", "Corporate B2B volume: AED 24 / page", "translation", "moj"),
        SimpleDocService("poa", "Commercial, POA & eDAS 2.0", "Corporate & Trade Docs", "AED 2,000 POA · AED 150 eDAS", "+ AED 39 Direct / AED 19 B2B platform fee", "commercial", "commercial"),
        SimpleDocService("mohesr", "MOHESR Degree Equivalency", "Higher Education Recognition", "AED 99 Scoped Support", "Official PSV & MOHESR receipts at 0% markup", "educational", "india-uae"),
        SimpleDocService("pcc", "Police Clearance (PCC) & Apostille", "Paperless & Worldwide", "AED 150 MOFA + AED 39", "Digital UAE PCC · Outbound Hague Apostille", "personal", "mofa-only")
    )

    val corridors: List<CountryCorridor> = listOf(
        CountryCorridor(
            code = "IN",
            shortName = "India",
            fullName = "India → UAE",
            region = "South Asia",
            flagRes = R.drawable.flag_in,
            timeline = "6–12 working days",
            fixedGovtAed = 350,
            fixedGovtNote = "AED 350 exact (Notary + SDM Delhi + MEA + UAE Embassy Delhi & UAE MOFA done in Delhi)",
            steps = listOf(
                "Notary Public Attestation (India)",
                "Sub-Divisional Magistrate (SDM), New Delhi",
                "Ministry of External Affairs (MEA), New Delhi",
                "UAE Embassy New Delhi + UAE MOFA (completed together in Delhi)"
            ),
            ruleTip = "Never laminate originals. Indian branch campus degrees in UAE still require Indian attestation.",
            scanOriginName = "India"
        ),
        CountryCorridor(
            code = "GB",
            shortName = "UK",
            fullName = "United Kingdom → UAE",
            region = "UK & Europe",
            flagRes = R.drawable.flag_gb,
            timeline = "8–16 working days",
            fixedGovtAed = 316,
            fixedGovtNote = "UK Solicitor + FCDO Paper Apostille (£45) + UAE Embassy London & UAE MOFA",
            steps = listOf(
                "UK Solicitor or Notary certification",
                "UK FCDO Paper Apostille / Legalisation",
                "UAE Embassy London Unified Attestation (+ UAE MOFA)",
                "Ready for UAE visa, HR & MOHESR use"
            ),
            ruleTip = "Standalone UK e-Apostilles without the UAE Embassy stamp are rejected inside the UAE.",
            scanOriginName = "United Kingdom"
        ),
        CountryCorridor(
            code = "US",
            shortName = "USA",
            fullName = "United States → UAE",
            region = "North America & Oceania",
            flagRes = R.drawable.flag_us,
            timeline = "15–35 working days",
            fixedGovtAed = 320,
            fixedGovtNote = "Secretary of State + US Dept. of State ($20) + UAE Embassy DC & UAE MOFA",
            steps = listOf(
                "US Notary Public certification",
                "Secretary of State Authentication (issuing US state)",
                "US Department of State Authentication (Washington, D.C.)",
                "UAE Embassy Washington, D.C. & UAE MOFA"
            ),
            ruleTip = "UAE is non-Hague: a US Apostille alone is invalid. Federal FBI PCC skips State Secretary.",
            scanOriginName = "United States"
        ),
        CountryCorridor(
            code = "PH",
            shortName = "Philippines",
            fullName = "Philippines → UAE",
            region = "Asia-Pacific",
            flagRes = R.drawable.flag_ph,
            timeline = "10–20 working days",
            fixedGovtAed = 300,
            fixedGovtNote = "DFA Manila exact tariff + UAE Embassy Manila + UAE MOFA (AED 150)",
            steps = listOf(
                "PSA Security Paper (civil) or CHED CAV (degrees)",
                "Department of Foreign Affairs (DFA) Manila",
                "UAE Embassy Manila Legalisation",
                "UAE MOFA Final Attestation"
            ),
            ruleTip = "Old NSO certificates are rejected — obtain fresh PSA SECPA security paper first.",
            scanOriginName = "Philippines"
        ),
        CountryCorridor(
            code = "PK",
            shortName = "Pakistan",
            fullName = "Pakistan → UAE",
            region = "South Asia",
            flagRes = R.drawable.flag_pk,
            timeline = "10–22 working days",
            fixedGovtAed = 316,
            fixedGovtNote = "HEC / IBCC + MOFA Pakistan + UAE Embassy & UAE MOFA Unified",
            steps = listOf(
                "HEC Online (degrees) / IBCC / NADRA MRC (marriage)",
                "MOFA Pakistan (Islamabad / Karachi / Lahore)",
                "UAE Embassy Islamabad / Consulate Karachi Unified Portal",
                "UAE MOFA Final Verification"
            ),
            ruleTip = "Use NADRA computerized Marriage Registration Certificate (MRC) instead of handwritten Nikah Nama.",
            scanOriginName = "Pakistan"
        ),
        CountryCorridor(
            code = "CA",
            shortName = "Canada",
            fullName = "Canada → UAE",
            region = "North America & Oceania",
            flagRes = R.drawable.flag_ca,
            timeline = "12–28 working days",
            fixedGovtAed = 300,
            fixedGovtNote = "Provincial / Global Affairs Canada + UAE Embassy Ottawa + UAE MOFA (AED 150)",
            steps = listOf(
                "Canadian Notary Public certification",
                "Provincial Authority or Global Affairs Canada (GAC)",
                "UAE Embassy Ottawa Legalisation",
                "UAE MOFA Final Attestation"
            ),
            ruleTip = "Despite Canada joining Hague, UAE requires UAE Embassy Ottawa legalisation before MOFA.",
            scanOriginName = "Canada"
        ),
        CountryCorridor(
            code = "AU",
            shortName = "Australia",
            fullName = "Australia → UAE",
            region = "North America & Oceania",
            flagRes = R.drawable.flag_au,
            timeline = "10–20 working days",
            fixedGovtAed = 300,
            fixedGovtNote = "DFAT Authentication + UAE Embassy Canberra + UAE MOFA (AED 150)",
            steps = listOf(
                "University Registrar / Australian Notary Public",
                "DFAT Authentication (request Authentication, not Apostille)",
                "UAE Embassy Canberra Legalisation",
                "UAE MOFA Final Attestation"
            ),
            ruleTip = "Always request DFAT Authentication (non-Hague destination) instead of an Apostille.",
            scanOriginName = "Australia"
        ),
        CountryCorridor(
            code = "DE",
            shortName = "Germany",
            fullName = "Germany → UAE",
            region = "UK & Europe",
            flagRes = R.drawable.flag_de,
            timeline = "12–25 working days",
            fixedGovtAed = 300,
            fixedGovtNote = "State / BfAA Federal Legalisation + UAE Embassy Berlin + UAE MOFA (AED 150)",
            steps = listOf(
                "University Registrar Certified Copy (must be < 6 months old)",
                "German State Authority Pre-Authentication (Beglaubigung)",
                "BfAA Federal Legalisation & UAE Embassy Berlin",
                "UAE MOFA + MOJ Sworn Translation (German → AR/EN)"
            ),
            ruleTip = "German degrees require a Registrar-signed certified copy under 6 months old.",
            scanOriginName = "Germany"
        ),
        CountryCorridor(
            code = "FR",
            shortName = "France",
            fullName = "France → UAE",
            region = "UK & Europe",
            flagRes = R.drawable.flag_fr,
            timeline = "10–20 working days",
            fixedGovtAed = 300,
            fixedGovtNote = "French MEAE + UAE Embassy Paris + UAE MOFA (AED 150)",
            steps = listOf(
                "Notary / Mairie / Chamber Certification",
                "French Ministry of Foreign Affairs (MEAE)",
                "UAE Embassy Paris Legalisation",
                "UAE MOFA + MOJ Sworn Translation (French → AR/EN)"
            ),
            ruleTip = "French birth/marriage extracts must be issued within the last 3 months.",
            scanOriginName = "France"
        ),
        CountryCorridor(
            code = "ES",
            shortName = "Spain",
            fullName = "Spain → UAE",
            region = "UK & Europe",
            flagRes = R.drawable.flag_es,
            timeline = "12–22 working days",
            fixedGovtAed = 300,
            fixedGovtNote = "Spanish MOJ / MAEC + UAE Embassy Madrid + UAE MOFA (AED 150)",
            steps = listOf(
                "Spanish Ministry of Education / Notary / MOJ",
                "Spanish Ministry of Foreign Affairs (MAEC)",
                "UAE Embassy Madrid Legalisation",
                "UAE MOFA + MOJ Sworn Translation"
            ),
            ruleTip = "Spanish Hague Apostille alone is invalid in UAE — diplomatic route is required.",
            scanOriginName = "Spain"
        ),
        CountryCorridor(
            code = "IT",
            shortName = "Italy",
            fullName = "Italy → UAE",
            region = "UK & Europe",
            flagRes = R.drawable.flag_it,
            timeline = "12–24 working days",
            fixedGovtAed = 300,
            fixedGovtNote = "Prefettura / Procura + UAE Embassy Rome + UAE MOFA (AED 150)",
            steps = listOf(
                "University / Municipality / Chamber certification",
                "Prefettura or Procura della Repubblica Legalisation",
                "UAE Embassy Rome Legalisation",
                "UAE MOFA + MOJ Sworn Translation"
            ),
            ruleTip = "Request standard diplomatic legalisation at the Prefettura (not Hague Apostille).",
            scanOriginName = "Italy"
        ),
        CountryCorridor(
            code = "DK",
            shortName = "Denmark",
            fullName = "Denmark → UAE",
            region = "UK & Europe",
            flagRes = R.drawable.flag_dk,
            timeline = "10–18 working days",
            fixedGovtAed = 300,
            fixedGovtNote = "Danish MFA + UAE Embassy Copenhagen + UAE MOFA (AED 150)",
            steps = listOf(
                "Danish Ministry of Education or Notary",
                "Ministry of Foreign Affairs of Denmark",
                "UAE Embassy Copenhagen Legalisation",
                "UAE MOFA Final Attestation"
            ),
            ruleTip = "No personal travel to Denmark needed; full diplomatic legalisation required.",
            scanOriginName = "Denmark"
        ),
        CountryCorridor(
            code = "SG",
            shortName = "Singapore",
            fullName = "Singapore → UAE",
            region = "Asia-Pacific",
            flagRes = R.drawable.flag_sg,
            timeline = "8–16 working days",
            fixedGovtAed = 300,
            fixedGovtNote = "Singapore Academy of Law + MFA + UAE Embassy + UAE MOFA (AED 150)",
            steps = listOf(
                "Singapore Notary Public / Ministry of Education",
                "Singapore Academy of Law (SAL) Authentication",
                "MFA Singapore & UAE Embassy Singapore",
                "UAE MOFA Final Attestation"
            ),
            ruleTip = "Private diplomas and corporate instruments must pass SAL authentication first.",
            scanOriginName = "Singapore"
        ),
        CountryCorridor(
            code = "RU",
            shortName = "Russia",
            fullName = "Russia → UAE",
            region = "UK & Europe",
            flagRes = R.drawable.flag_ru,
            timeline = "14–28 working days",
            fixedGovtAed = 300,
            fixedGovtNote = "Russian MOJ / MFA + UAE Embassy Moscow + UAE MOFA (AED 150)",
            steps = listOf(
                "Notarized Translation + University Archive Certificate",
                "Russian Ministry of Justice & MFA",
                "UAE Embassy Moscow Superlegalisation",
                "UAE MOFA Final Attestation"
            ),
            ruleTip = "Russian university degrees require an official archive confirmation certificate.",
            scanOriginName = "Russia"
        ),
        CountryCorridor(
            code = "EG",
            shortName = "Egypt",
            fullName = "Egypt → UAE",
            region = "Middle East & Africa",
            flagRes = R.drawable.flag_eg,
            timeline = "7–16 working days",
            fixedGovtAed = 300,
            fixedGovtNote = "MOFA Egypt + UAE Embassy Cairo (AED 150) + UAE MOFA (AED 150)",
            steps = listOf(
                "Issuing Egyptian Ministry / Supreme Council of Universities",
                "Ministry of Foreign Affairs Egypt",
                "UAE Embassy Cairo Legalisation",
                "UAE MOFA Final Attestation"
            ),
            ruleTip = "Arabic originals are accepted directly by UAE ministries without English translation.",
            scanOriginName = "Egypt"
        ),
        CountryCorridor(
            code = "LB",
            shortName = "Lebanon",
            fullName = "Lebanon → UAE",
            region = "Middle East & Africa",
            flagRes = R.drawable.flag_lb,
            timeline = "10–20 working days",
            fixedGovtAed = 300,
            fixedGovtNote = "Lebanese MFA + UAE Embassy Beirut + UAE MOFA (AED 150)",
            steps = listOf(
                "Competent Local Ministry in Lebanon",
                "Ministry of Foreign Affairs Lebanon",
                "UAE Embassy Beirut Superlegalisation",
                "UAE MOFA Final Attestation"
            ),
            ruleTip = "Lebanon is non-Hague — full Beirut embassy legalisation + UAE MOFA applies.",
            scanOriginName = "Lebanon"
        ),
        CountryCorridor(
            code = "ZA",
            shortName = "South Africa",
            fullName = "South Africa → UAE",
            region = "Middle East & Africa",
            flagRes = R.drawable.flag_za,
            timeline = "15–28 working days",
            fixedGovtAed = 300,
            fixedGovtNote = "SAQA / DIRCO Pretoria + UAE Embassy Pretoria + UAE MOFA (AED 150)",
            steps = listOf(
                "SAQA (degrees) or Unabridged DHA Certificate (civil)",
                "DIRCO Legalisation (Pretoria Authentication)",
                "UAE Embassy Pretoria Legalisation",
                "UAE MOFA Final Attestation"
            ),
            ruleTip = "Abridged South African civil certificates are rejected — use Unabridged DHA originals.",
            scanOriginName = "South Africa"
        ),
        CountryCorridor(
            code = "AE",
            shortName = "UAE MOFA",
            fullName = "UAE MOFA & Hague Apostille",
            region = "UAE & Outbound",
            flagRes = R.drawable.flag_ae,
            timeline = "2 hrs (Digital) – 2 days",
            fixedGovtAed = 150,
            fixedGovtNote = "UAE MOFA AED 150 (Personal/eDAS) · AED 2,000 (Corporate POA) · 0% markup",
            steps = listOf(
                "Verify if online-issued UAE doc (must use digital paperless MOFA)",
                "Check prior UAE Embassy stamp (if foreign-issued)",
                "UAE MOFA Attestation (or Outbound Hague Apostille for Hague countries)",
                "Optional MOJ Sworn Translation (AED 29/page)"
            ),
            ruleTip = "Paperless Rule: Do not print digital UAE birth, death, or PCC certificates for paper MOFA.",
            scanOriginName = "United Arab Emirates"
        )
    )

    fun flagResForCountryName(name: String): Int = when (name.lowercase()) {
        "india" -> R.drawable.flag_in
        "united kingdom", "uk" -> R.drawable.flag_gb
        "united states", "usa" -> R.drawable.flag_us
        "philippines" -> R.drawable.flag_ph
        "pakistan" -> R.drawable.flag_pk
        "canada" -> R.drawable.flag_ca
        "australia" -> R.drawable.flag_au
        "germany" -> R.drawable.flag_de
        "france" -> R.drawable.flag_fr
        "spain" -> R.drawable.flag_es
        "italy" -> R.drawable.flag_it
        "denmark" -> R.drawable.flag_dk
        "singapore" -> R.drawable.flag_sg
        "russia" -> R.drawable.flag_ru
        "egypt" -> R.drawable.flag_eg
        "lebanon" -> R.drawable.flag_lb
        "south africa" -> R.drawable.flag_za
        else -> R.drawable.flag_ae
    }
}
