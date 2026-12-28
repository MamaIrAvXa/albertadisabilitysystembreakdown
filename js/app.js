/* ─────────────────────────────────────────────
   The Alberta Disability System Breakdown
   Site logic: render manifests, filter, nav
   ───────────────────────────────────────────── */

// ─── Data: Reports (ADSB Report Series, individual) ───
const REPORTS = [
  { num: "01", title: "Do You Know Your Minister Nixon?", desc: "Public-record profile of the minister responsible for the AISH-to-ADAP transition.", file: "1_Do_You_Know_Your_Minister_Nixon.pdf" },
  { num: "02", title: "Do You Know Your Premier Smith?", desc: "Public-record profile of the premier whose government is implementing the transition.", file: "2_Do_You_Know_Your_Premier_Smith.pdf" },
  { num: "03", title: "Financial Reality Report", desc: "What AISH actually pays. What ADAP says it will pay. The arithmetic, the poverty line, the gap.", file: "3_Financial_Reality_Report.pdf" },
  { num: "04", title: "Health Benefits Erosion Report", desc: "What AHCIP and AISH benefits actually cover — and don't. Mental health, therapy, and the wait-time problem.", file: "4_Health_Benefits_Erosion_Report.pdf" },
  { num: "05", title: "Alberta Housing Crisis Report", desc: "What rent costs, what AISH/ADAP pays, and what happens when those numbers can't meet.", file: "5_Alberta_Housing_Crisis_Report.pdf" },
  { num: "05b", title: "Payment Instability Report", desc: "What happens when a single missed deposit cascades through rent, utilities, food, and prescriptions.", file: "5b_Payment_Instability_Report.pdf" },
  { num: "06", title: "Access Barrier Report", desc: "Every step a recipient takes to access AISH — paperwork, phone trees, identification, transportation, literacy — adds another barrier.", file: "6_Access_Barrier_Report.pdf" },
  { num: "07", title: "Caseworker, Appeal Rights & Human Rights", desc: "What Bill 12 changed. What's left of the appeal process. What the Alberta Human Rights Commission can still do.", file: "7_Caseworker_Appeal_Rights_HumanRights.pdf" },
  { num: "07b", title: "Appeal Overturn Report", desc: "Documented cases of caseworker decisions being overturned on appeal — and what removing that mechanism means.", file: "7b_Appeal_Overturn_Report.pdf" },
  { num: "07c", title: "Charter Mobility Rights Report", desc: "Section 6 of the Charter and what it means when a province's disability income is non-portable.", file: "7c_Charter_Mobility_Rights_Report.pdf" },
  { num: "08", title: "Healthcare Worker Shortage Report", desc: "650,000 Albertans without a family doctor — including most AISH recipients. What that compounds.", file: "8_Healthcare_Worker_Shortage_Report.pdf" },
  { num: "09", title: "ADSB Employment Reality Report", desc: "What ADAP's 'employment first' framing assumes — and what disabled Albertans are actually being asked to do.", file: "9_ADSB_Employment_Reality_Report.pdf" },
  { num: "09a", title: "Three Years and Counting — FSCD/PDD Crisis", desc: "The same families being moved off AISH have children waiting three years for FSCD/PDD services. A simultaneous failure.", file: "9_Three_Years_and_Counting_FSCD_PDD_Crisis_Report.pdf" },
  { num: "09b", title: "Intergenerational Family Report", desc: "How AISH and ADAP failures cascade across generations within a disabled family — what the parent carries, what the child inherits, and what the system never accounts for.", file: "9b_Intergenerational_Family_Report.pdf" },
  { num: "09c", title: "Intergenerational Contradiction Report", desc: "Companion to 09b. The government's stated position on intergenerational disability versus the documented record.", file: "9c_Intergenerational_Contradiction_Report.pdf" },
  { num: "10", title: "Taxpayer & Heritage Fund Report", desc: "Where Alberta's money has gone, where it hasn't, and what the Heritage Fund deposit pause means in 2026.", file: "10_Taxpayer_and_Heritage_Fund_Report.pdf" },
  { num: "10a", title: "Follow the Money Report", desc: "The grant trail, the contracts, and the question of where Alberta's disability-system spending actually lands.", file: "10a_Follow_The_Money_Report.pdf" },
  { num: "10b", title: "The Plot Thickens Report", desc: "Follow-up findings to the original financial trail. New documents, new questions.", file: "10b_The_Plot_Thickens_Report.pdf" },
  { num: "11", title: "Human Cost Report", desc: "What the documented outcomes are when disability income, healthcare access, and appeal rights all fail at once.", file: "11_Human_Cost_Report.pdf" },
  { num: "12", title: "Prior Finding Report", desc: "About 50,000 government-approved AISH disability findings set aside by the move to ADAP, without new evidence, without explanation, without appeal. (79,290 people were on AISH; about 30,000 stayed.)", file: "12_Prior_Finding_Report.pdf" },
  { num: "12b", title: "ASSURED. — Statement Report", desc: "A standalone statement piece on the meaning of the word 'assured' inside a program designed to remove that assurance.", file: "12bAssured_Statement_Report.pdf" },
  { num: "13", title: "Employment Reality Report", desc: "ADAP assumes employment is the destination. The labour market data says otherwise.", file: "13_Employment_Reality_Report.pdf" },
  { num: "13b", title: "Employment Assumption — Who Are the Workshops For?", desc: "If 'workshops' are the answer, what was the question? Plain examination of the workshop assumption inside ADAP.", file: "13b_Employment_Assumption_Who_Are_The_Workshops_For_Report.pdf" },
  { num: "13c", title: "The Workshops Question — ADAP", desc: "Companion to 13b. What the workshops actually are, who runs them, who they serve, and who they don't.", file: "13c_The_Workshops_Question_ADAP_Report.pdf" },
  { num: "13d", title: "Government's Case Against Itself", desc: "The contradictions the Government of Alberta has already published — held against itself.", file: "13dGovernments_Case_Against_Itself_Report.pdf" },
  { num: "14", title: "Addendum — FSCD/PDD Closures", desc: "Addendum documenting the quiet closure of FSCD and PDD intake streams.", file: "14_Addendum_FSCD_PDD_Closures.pdf" },
  { num: "15", title: "Addendum — Government Job Postings", desc: "Postings that contradict the labour market story being told to ADAP recipients.", file: "15_Addendum_Government_Job_Postings.pdf" },
  { num: "16", title: "Addendum — Coalition & UN CRPD", desc: "Coalition coverage and the UN Convention on the Rights of Persons with Disabilities — Canada ratified 2010.", file: "16_Addendum_Coalition_and_UN_CRPD.pdf" },
  { num: "17", title: "Campaign and Action Kit", desc: "How to use this campaign in your community. Practical, sourced, ready-to-distribute.", file: "17_Campaign_and_Action_Kit.pdf" },
  { num: "18", title: "Media Pitch Sheet", desc: "Three story angles for journalists. Sourced statistics. Direct quotes. A press packet.", file: "18_Media_Pitch_Sheet.pdf" },
  { num: "19", title: "Practical Action Guide", desc: "Step-by-step actions for individuals — from one phone call to a full impact statement.", file: "19_Practical_Action_Guide.pdf" }
];

// ─── Data: Documents (full library beyond the report series) ───
// To mark something as a new release, add a `released: "YYYY-MM-DD"` field.
// Items with a release date within JUST_DROPPED_DAYS days will show up in the "Just Dropped" section.
// After that they roll off Just Dropped automatically and stay in the main library.
const DOCUMENTS = [
  { cat: "new", streams: ["AISH / ADAP / CPP-D", "Income Support", "Seniors Benefits CPP/CPPD", "Veterans", "General Topics"], title: "NEW \u2014 The Budget Book: Money, Benefits, Health Coverage, Bills And Housing (2025-2026 Edition)", desc: "**The ADSB Budget Book, 2025-2026 edition (digital).** A practical guide to money, benefits, health coverage, bills and housing in Alberta, for people on AISH, ADAP, Income Support, seniors' benefits and Veterans supports. Current as of December 18, 2026, with the new 2027 AISH and ADAP rates. Fill-in budget worksheets, plain language, and every amount checked against the government's own documents. Free to share and free to print. The paperback is on Amazon.ca: amazon.ca/dp/B0HWX7VL9L. Information, not legal or financial advice.", file: "/pdfs/shared/budget_book/ADSB_Budget_Book_2025-2026_Edition_Digital.pdf", released: "2026-12-19" },
  { cat: "new", streams: ["General Topics", "AISH / ADAP / CPP-D", "Income Support", "Seniors Benefits CPP/CPPD"], title: "NEW \u2014 Civida\u2019s Dusk-To-Dawn Lights And The CDB In Rent: Research Brief (December 2026)", desc: "**The research behind the two Civida petitions, in plain language.** What tenancy law says about consent and utility costs (and what it doesn't settle), why the entry notice itself was lawful, how a disability accommodation request under the Alberta Human Rights Act is the strongest route for one tenant, how Civida sets rent and why the CDB should no longer show on line 15000 of your tax return, the new rule from January 1, 2027 that lets the Minister count income that isn't on line 15000, what the research on light at night does and doesn't show, the likely electricity cost, and what tenants can do now. Sources listed. Information, not legal advice.", file: "/pdfs/shared/civida_low_income_housing/ADSB_Civida_Lights_and_CDB_Rent_Research_Brief_Dec2026.pdf", released: "2026-12-10" },
  { cat: "new", streams: ["Veterans", "AISH / ADAP / CPP-D"], title: "NEW \u2014 Veterans in Alberta: The Research Dossier", desc: "**For veterans on AISH or ADAP, and the people helping them.** The full research behind our Veterans page: what Alberta does with each Veterans Affairs Canada payment, the one payment that is exempt as income but counts as an asset (Additional Pain and Suffering Compensation), why VAC and Alberta can't both cover the same health benefit, every VAC rate for 2026, and where to get help in Alberta. Every figure has its source and the date it was read, and anything we couldn't confirm is listed, not guessed. Information, not advice.", file: "/pdfs/veterans/ADSB_Veterans_in_Alberta_Dossier_2026-12-10.pdf", released: "2026-12-09" },
  { cat: "new", streams: ["AISH / ADAP / CPP-D", "Children / FSCD", "PDD", "Seniors Benefits CPP/CPPD", "Continuing Care / Home Care", "Income Support", "General Topics"], title: "The Disability Tax Credit, Explained \u2014 What It Does For You Even If You Have Never Worked A Day (November 2026)", desc: "**\u201cThe Disability Tax Credit is for people who work. I\u2019m on AISH. It does nothing for me.\u201d Half of that is right, and the half that\u2019s wrong is costing people thousands of dollars a year.** The credit itself only lowers tax you owe, but **approval** is a key that opens doors that have nothing to do with work or tax. The biggest: the RDSP bond, **up to $1,000 a year with no money of your own put in**, which Alberta does not count as income or as an asset. Also covered: who qualifies and what \u201cmarkedly restricted\u201d really means (including the three-times-longer test and the cumulative category), how to apply and who can sign (nurse practitioners can certify everything), claiming up to 10 years back, transferring the unused credit to a family member who supports you, the Child Disability Benefit for families, the $150 CDB payment that Alberta must not deduct, and the housing and renovation credits. Every regulation section is quoted word for word, every figure is sourced and dated, and what we could not confirm is listed at the end. Information, not advice.", file: "/pdfs/shared/guides/ADSB_Disability_Tax_Credit_Breakdown_2026-11-04.pdf", released: "2026-11-04" },
  { cat: "new", streams: ["AISH / ADAP / CPP-D", "Children / FSCD", "Seniors Benefits CPP/CPPD", "Income Support", "General Topics"], title: "2027 Payment Calendar for Albertans with Disabilities \u2014 Print It For The Fridge", desc: "**Every 2027 payment date in one place**: AISH, ADAP and Income Support, the Canada Disability Benefit, CPP and OAS, the Alberta Seniors Benefit, the Canada Child Benefit, the Alberta Child and Family Benefit, and the Groceries and Essentials Benefit. Page 1 is a full-year calendar with each payment colour-coded; page 2 has every date in a table, plus the important dates of the year: the first AISH and ADAP cost-of-living increase on January 1, the April 30 tax deadline (file even with no income, or federal benefits can stop), the July 1 benefit year, and the last month of the ADAP transition benefit. **Updated December 24, 2026: these are now the official 2027 dates.** We first worked them out from each government\u2019s pattern in October. Now that the official dates are posted, 3 changed: March 24 (AISH, ADAP and Income Support), March 25 (CPP and OAS) and December 13 (Canada Child Benefit). The printable version also now shows the January AISH and ADAP payment on December 18 and the March Alberta Seniors Benefit on March 23. If you printed an older copy, please fix those by hand.", file: "/pdfs/shared/guides/ADSB_2027_Payment_Calendar_Print.pdf", released: "2026-10-29" },
  { cat: "new", streams: ["AISH / ADAP / CPP-D", "Children / FSCD", "Seniors Benefits CPP/CPPD", "Income Support", "General Topics"], title: "2027 Payment Calendar \u2014 Night Mode Version", desc: "**The same 2027 payment calendar, on a dark background.** Easier on the eyes on a phone or computer screen, especially at night. Same dates, same colour key, same important dates of the year. **Updated December 24, 2026** with the official 2027 dates (March 24, March 25 and December 13 changed). For printing, use the print version.", file: "/pdfs/shared/guides/ADSB_2027_Payment_Calendar_Night.pdf", released: "2026-10-29" },
  { cat: "new", stream: "Continuing Care / Home Care", title: "Self-Managed Care in Alberta \u2014 A Plain-Language Guide (October 2026)", desc: "**Self-Managed Care (SMC) is home care where the money comes to you instead of a worker coming to you.** You get funding, and you hire, pay and manage your own care workers. It is not a benefit cheque: it is a one-year agreement with Assisted Living Alberta (ALA), which now runs home care instead of AHS, and it makes you an employer, with payroll duties to CRA. There is no age limit. The guide covers who qualifies, the three ways to get home care side by side, what the money can and can\u2019t pay for, the rule that catches everyone (**you can\u2019t pay family or friends**), what you take on as an employer, how to apply step by step, the six areas the assessment looks at, and why there is no published SMC rate. The CDHCI agency rate went up to $35.03 an hour on October 1, 2026; nobody has said whether SMC funding did too. Information, not legal or financial advice.", file: "/pdfs/self_managed_care/Self_Managed_Care_Alberta_Guide_Oct2026.pdf", released: "2026-10-29" },
  { cat: "new", stream: "Continuing Care / Home Care", title: "Three Ways to Get Home Care in Alberta \u2014 One-Page Flyer (October 2026)", desc: "Publicly funded home care comes through three doors, and most people are only shown one. **Regular home care** (ALA arranges the workers), **Client Directed Home Care Invoicing** (you pick the agency, and the agency bills Alberta Blue Cross), and **Self-Managed Care** (you hire the person and run payroll). Side by side: who chooses the worker, who the employer is, who handles payroll, how much control and how much work, and where the rate is written. How to start: the ALA Access Centre, 1-855-371-4122, no referral needed. Print it and bring it to your assessment.", file: "/pdfs/self_managed_care/Three_Ways_to_Get_Home_Care_Alberta_Flyer_Oct2026.pdf", released: "2026-10-29" },
  { cat: "plain", stream: "Children / FSCD", title: "NEW \u2014 A Parent\u2019s Guide to Education in Alberta, 2026\u201327 Edition (Free PDF)", desc: "**The whole book, free.** Scripts, not sentiment: what the school has to do, what to say when it doesn\u2019t, and where to go next. 402 pages and 16 chapters, from how school works in Alberta, your child\u2019s rights, the IPP, assessment, coding and funding, behaviour and being sent home, meetings and records, through to when it goes wrong, transitions, and FSCD. It\u2019s organized by what you\u2019re hearing, so you can find the page while someone is still talking, and it ends with letters you can copy, the deflection dictionary and the words they use. Each chapter carries its own \u201cLast verified\u201d date. Free to share and free to print. Information, not legal advice. The print book is on Amazon.ca.", file: "/pdfs/parents-guide/2026-27/A-Parents-Guide-to-Education-in-Alberta-2026-27.pdf", released: "2026-10-24" },
  { cat: "new", stream: "Children / FSCD", title: "The IPP Questions \u2014 Schooling And Knowing Your Child\u2019s Rights", desc: "A guide for Alberta parents whose child has an Individualized Program Plan (IPP) in a public or separate school, Grades 1 to 12. The rules for IPPs are not in the Education Act. They are in the provincial Standards for Special Education, which Alberta Education still lists. This page shows what a plan has to contain, the phrases that sound like answers but commit to nothing, and the questions to ask when something is missing. It also sets out where to go if you get nowhere, in order: the school\u2019s dispute process, an appeal to the board, then review by the Minister, with the 60-day window. It covers your right to see your child\u2019s student record and to ask for errors to be fixed. Checked against the sources on 16 October 2026. Not legal advice.", file: "/the-ipp-questions.html", released: "2026-10-17" },
  { cat: "new", stream: "PDD", title: "The Rules That Decide PDD — You Are Allowed To Read Almost None Of Them", desc: "Six pages on the adult side of the eighteen cliff. Three things decide whether an adult with a developmental disability gets help in Alberta: whether you qualify, whether you get a service plan, and how much. You can read the first. The other two are not published. Eligibility turns on being unable to perform six or more adaptive skills — out of twenty-four the program has identified and does not list, measured by an Inventory it does not publish, administered by its own staff. The IQ of 70 everyone quotes is not the rule; the Guidelines require a 95% confidence interval and the standard error of measurement, which means a score above 70 can still qualify. Services are then gated on “critical and urgent needs” — a phrase that appears in two sections of the policy manual, is defined in none of them, and is in neither the Act nor either regulation. The document that governs how much support you get is a one-page photocopier scan from 2015 with no text layer, containing no method and no figures. And in May 2024 the Alberta Ombudsman found the eligibility regulation “unreasonable and improperly discriminatory”, naming autism and FASD, and asked for it to be amended by 30 September 2024. Four days before that date it was amended — the expiry was extended to 2029 and section 3 was left exactly as it was. Also: the internal review the department offers takes longer than the appeal deadline it does not pause. Closes with a full source index, including what we searched for and could not find.", file: "/pdfs/pdd/september-2026/ADSB_The_Rules_You_Cannot_Read_PDD_Sept2026.pdf", released: "2026-09-28" },
  // ─── September 2026 ───
  { cat: "new", stream: "Children / FSCD", title: "The Words They Use \u2014 What The Words In Your Letters Mean", desc: "Nobody explains these to you. They turn up in a letter or a form and you are supposed to already know. This is a plain list of what they mean, across Alberta\u2019s disability supports for children and adults. It starts with the two programs and the gap between them: FSCD is for children under 18, PDD is for adults 18 and over, and although you can apply at 16 the help does not start until 18. If a word does not match what you were told, ask your worker which rule they are using \u2014 you are allowed to ask that.", file: "/pdfs/fscd/september-2026/ADSB_Words_They_Use_Sept2026.pdf", released: "2026-09-28" },
  { cat: "new", stream: "Children / FSCD", title: "FSCD Forms Guide \u2014 Every Form, What It Does, And The Deadline On It", desc: "Nine pages covering every FSCD form: what it is for, how to fill it in, where it goes, and the deadline attached to it. It opens on the three that decide everything \u2014 45 days to appeal, an internal review does NOT pause that clock, and mediation does. Also names the form almost nobody uses: the Child\u2019s Daily Routine Schedule, which feeds the fifteen factors an appeal committee must consider. One caution on its first page, and it matters: the Alberta originals are dynamic XFA forms that need Adobe Reader on a computer. A phone browser shows a placeholder instead of the form. Read with the Sources and Forms Index.", file: "/pdfs/fscd/september-2026/ADSB_Forms_Guide_FSCD_Sept2026.pdf", released: "2026-09-28" },
  { cat: "new", stream: "Children / FSCD", title: "FSCD Sources And Forms Index \u2014 Check The Work", desc: "Five pages listing every instrument behind the FSCD material with its version date, so a reader can check the work rather than take it on trust. It ends with the part worth reading twice: the eight forms the public is refused, and the three things that were searched for and not found. The refused eight include the Transition to Adulthood Plan \u2014 the central transition document, meant to be built with a family from age 16 \u2014 both of its checklists, and the decision letter that tells a family yes or no on specialized services. The repository\u2019s own words: access to protected forms is granted only to Government of Alberta employees or authorized agents. Link this from anywhere FSCD is cited.", file: "/pdfs/fscd/september-2026/ADSB_Sources_and_Forms_Index_FSCD_Sept2026.pdf", released: "2026-09-28" },
  { cat: "new", title: "Coalition Media Release \u2014 Prove The $247M Employment System Works", desc: "Issued 23 September 2026 during the Work First Alberta Summit by four disability advocacy organisations \u2014 The Alberta Disability System Breakdown, People\u2019s Alliance for Disabled Albertans, Barrier-Free Alberta, and Albertans Advocating for Change Together \u2014 and sent to about 228 media contacts. The ask is evidence before expansion: publicly report placement into long-term jobs and retention rates, publish outcome measures for the disability-employment contracts, evaluate whether ADAP is meeting its stated objectives and how labour-market barriers affect outcomes, and evaluate what the income assistance reforms have done to income security. The figures behind it: $246.8 million budgeted for career and employment services in 2026-27, and $98 million of it committed over 2026-29 to two organisations that manage and coordinate referrals. The release also records that ministry officials were unable to say what employment outcome data was being collected when questioned by MLAs at a Public Accounts Committee hearing in May 2026, and that tens of thousands of Albertans will lose $200 a month from 2028 \u2014 the point at which the transition benefit ends. Named contacts are Barrier-Free Alberta and AACT.", file: "/pdfs/aish-adap/september-2026-docs/ADSB_Coalition_Media_Release_Sept23_2026.pdf", released: "2026-09-23" },
  { cat: "new", title: "What They Ask: Alberta South \u2014 A Serco-Area Intake", desc: "The companion to Alberta North, and the gap this campaign asked to have filled. Drawn from a written account of an intake in rural southern Alberta in September 2026, recorded by the family member who sat in on it \u2014 by telephone, about thirty minutes. Serco Canada is the prime contractor for Calgary and the south under Alberta Purchasing Connect posting AB-2025-06143; the person who recorded this chose not to name the business they dealt with, so what can be said for certain is that it was an intake inside the Serco-contracted area. Three things from it worth knowing before you go in: nobody mentioned reapplying for AISH, in thirty minutes with a person who had been on AISH for decades \u2014 that route is separate, you have to start it yourself, there is no deadline, and the province pays for one medical report if you ask for approval before it is done; the recommended program does not start until 2027, with a ninety-day callback, which is why nothing may seem to happen after your intake; and there is no transportation funding, answered directly, in a community with no buses and no taxis. Every question as it came, across housing, support, getting around, financial literacy, communication, work history, employment goals and health \u2014 including a criminal record question that does not appear in the northern account.", file: "/pdfs/aish-adap/september-2026-docs/ADSB_What_They_Ask_Alberta_South_Sept2026.pdf", released: "2026-09-22" },
  { cat: "new", title: "DS2444B \u2014 The Clinician Package (Send This One)", desc: "The whole thing in one file, twelve pages, for handing or emailing to your doctor or nurse practitioner: the one-page briefing on what changed in July, followed by the full question-by-question completion guide. This is the one to send if you are only sending one. Written for the clinician, not for the patient. It opens with what most offices have not been told \u2014 that form EMP11587 authorises payment for the examination and for completion of the report as two separate fees, invoiced directly, arranged before the report is done and not after; and that a nurse practitioner may complete the DS2444B, which is not restricted to physicians. Then it maps every field to what the adjudication actually turns on. Nothing in it asks a clinician to record a finding they did not make.", file: "/pdfs/aish-adap/september-2026-docs/DS2444B_Clinician_Package_Sept2026.pdf", released: "2026-09-20" },
  { cat: "new", title: "DS2444B \u2014 What Changed On July 2, And Why It Is On Your Desk", desc: "One page, for a clinician who has just been handed a DS2444B by a patient assessed as severely handicapped years ago, with no explanation of why. Sets out what happened on 2 July, that the move cannot be appealed, and that a new application is the only route back \u2014 which is why the form is on their desk. Carries the payment point (EMP11587, two separate fees, arranged before completion) and the nurse-practitioner point. Then the seven things that decide how a report is read: rate to the clinical picture rather than under-rating to appear conservative; write the range for episodic conditions rather than averaging a good day and a bad one; the cumulative question asked twice at Q40 and Q68; how accommodation language reads as capable with support, which is the ADAP finding rather than the AISH one; prognosis at Q75, where Undetermined tends to default the file to the lower program; explaining non-adherence rather than leaving \u201cnon-compliant\u201d unexplained; and that Netcare is not the full record. Print it and hand it in at the desk.", file: "/pdfs/aish-adap/september-2026-docs/DS2444B_Clinician_Briefing_OnePager_Sept2026.pdf", released: "2026-09-20" },
  { cat: "new", title: "DS2444B \u2014 The Medical Report, A Completion Guide", desc: "Four pages, question by question, for the health professional completing the report. Maps each field to what the adjudication turns on and offers wording keyed to the eligibility test \u2014 a severe and permanent impairment that substantially limits the ability to earn a livelihood. Every block is scaffolding to be completed to the true clinical picture and no further, with any clause that does not fit the patient deleted. Contains the framing the guide calls the single most important one: the accommodation trap. Accommodation language reads as capable with support; where it is clinically true, the stronger statement is that no accommodation renders competitive employment reliable or sustainable, because an employer can adapt a workstation but none can adapt to unpredictable incapacity. Covers the treating relationship at Q1\u2013Q4, diagnoses and onset dates at Q5\u2013Q10 including comorbidities that compound function even where individually sub-severe, and on through the rating scales and prognosis. Accuracy is the strongest position and the one that withstands review.", file: "/pdfs/aish-adap/september-2026-docs/DS2444B_Completion_Guide_Sept2026.pdf", released: "2026-09-20" },
  { cat: "new", stream: "Children / FSCD", title: "Two Rules That Shape What Your Child Gets \u2014 And Neither Is In The Law", desc: "The first FSCD document. Two rules decide almost everything a family receives, and neither appears in the Family Support for Children with Disabilities Act or its regulation. The first is a clock: without a confirmed diagnosis a file can be opened for family supports only \u2014 counselling, travel, parking, meals, clothing, sibling care, up to 240 hours of respite \u2014 while everything aimed at the child is held back, and at two years the child stops being eligible at all. The Act and regulation were read end to end and searched: neither contains a two-year limit, neither creates a category of child awaiting a diagnosis, and the regulation does not use the word diagnosis anywhere. Sections 3(1) and 4(1)(a) require the same words, and the manual reads that one sentence three different ways \u2014 a provisional diagnosis is enough for one and not the other, and enough on day 730 and not on day 731. The second rule is a price: the regulation sets the hours and publishes what it pays for mileage, parking, a hotel night and clothing, but never what it pays the person who looks after your child. The manual says community standards and never says what they are. Also: the Act asks about the condition, not the cause; the manual\u2019s own section 4.1 says a chronic or lifelong diagnosis needs no further clarity; and a parent may appeal to a committee bound by texts that contain no two-year rule \u2014 45 days from written notice.", file: "/pdfs/fscd/september-2026/ADSB_Two_Rules_Not_In_The_Law_FSCD_Sept2026.pdf", released: "2026-09-16" },
  { cat: "new", title: "The Numbers They Gave Us \u2014 Complete Edition", desc: "Every figure the government has attached to the AISH to ADAP change, set against its own published record. Five research phases: eight Estimates volumes, 268 Hansard transcripts, the Act, AR 96/2026, AR 87/2026, the Gazette, all 180 pages of the Fiscal Plan, every Auditor General publication since 2024, Alberta Purchasing Connect, thirteen jurisdictions\u2019 rate tables and Statistics Canada. The finding it set out to test and could not shake: there is no published figure for what the change costs or saves, in either direction. Printed pages 83 and 84 of the Fiscal Plan cost three changes in this ministry \u2014 Income Support, PDD, the Seniors Benefit \u2014 and give the AISH to ADAP passage a start date, a rate, a transition benefit and an end date, and no figure. Also: administration more than doubles from $40.57M to $88.4M while benefits fall about $23M; $45M of that is explained in estimates as a reclassification out of an element that rose by $11M, and nobody followed up. $1,740 has never been spoken in the Legislature \u2014 searched as a raw string across 119 House transcripts \u2014 while 21 citations of a monthly rate defending the change were all the AISH rate. Employment is the success measure on every investment stream except the one serving the most barriered job seekers. Alberta published 27.5 per cent disability prevalence in June 2025 and members said one in five months later. Tags throughout: VERIFIED, ARITHMETIC, NOT ESTABLISHED. Read with The ADAP Grid and the Source Index.", file: "/pdfs/aish-adap/september-2026-docs/ADSB_The_Numbers_They_Gave_Us_COMPLETE_Sept2026.pdf", released: "2026-09-14" },
  { cat: "new", title: "The ADAP Grid \u2014 Quick Reference", desc: "Every number on four pages, for checking against at a glance rather than reading through. The rates, the budget lines, what was costed and what was not, the contracts, the performance measures, the population figures, what was said in the Legislature, and the Canada Disability Benefit jurisdiction by jurisdiction. Each row carries its source and a tag: VERIFIED read at source, ARITHMETIC our own calculation and never a government figure, NOT ESTABLISHED looked for and not found. Built to be quoted from only alongside the full report, which carries the sourcing, the method and the caveats each figure needs.", file: "/pdfs/aish-adap/september-2026-docs/ADSB_The_ADAP_Grid_Reference_Sept2026.pdf", released: "2026-09-14" },
  { cat: "new", title: "Source Index \u2014 The Numbers They Gave Us", desc: "Every document behind The Numbers They Gave Us and The ADAP Grid \u2014 what it is, who issued it, when, where it lives, and exactly what was taken from it. Both companions claim that every figure in them was printed by the Government of Alberta or by Statistics Canada; without this index that is an assertion, and with it it is checkable. Every source was opened at its origin, never from a search result or a summary. The section that makes it unusual is the last one: what was gated, blocked or not checked, recorded rather than left out \u2014 the eight contract attachments behind a sign-in returning HTTP 401, the policy manual that disallows automated retrieval, the rates not read, the $1,811 federal benchmark that traces to no instrument, and the 26,800 client figure that appears in no government document and must not be published as one. Three rules governed the work: never quote from a search result, never present a calculation as a government figure, never fill a gap.", file: "/pdfs/aish-adap/september-2026-docs/ADSB_Source_Index_The_Numbers_They_Gave_Us_Sept2026.pdf", released: "2026-09-14" },
  { cat: "new", title: "Two Roads \u2014 Home Care And Continuing Care Homes", desc: "Staying in your own home, or moving into a continuing care home. What each one gives you, what each one costs, and how to start either. Most guides about continuing care are written for families moving an elderly parent into a facility \u2014 this one is not. Both roads are publicly funded and both start at the same phone call: Health Link 811, ask for a continuing care needs assessment. No referral, no doctor\u2019s letter, no form, no cost, and age has nothing to do with it. Assessed home care hours carry no client fee in Alberta, which is unusual in Canada. In a continuing care home you pay the accommodation charge instead \u2014 a shared room ran about $2,148 a month at the April 2026 rate, more than the entire AISH or ADAP benefit, so a subsidy carries the difference and leaves you at a floor of $373. Includes a side-by-side table of the two roads drawn from Alberta\u2019s own health service standards, the eight entitlements most people are never told about, the right to live at risk and the managed risk agreement that records it, the three continuing care types and their old names, and what to do if you are told no.", file: "/pdfs/aish-adap/september-2026-docs/ADSB_Two_Roads_Home_Care_and_Continuing_Care_Sept2026.pdf", released: "2026-09-13" },
  { cat: "new", title: "What $373 Has To Buy", desc: "Alberta sets the accommodation charge in continuing care, and sets the disposable income left afterwards. This is what that money still has to cover. Both numbers are published; what has never appeared in one place is the list of what the $373 still has to pay for \u2014 a telephone line in your room, television, clothing, incontinence supplies, toiletries, haircuts, foot care, getting anywhere. Contains the finding this campaign has been building toward: the province guarantees the right to complain, and every outside complaint route it lists \u2014 Patient Relations, the Health Advocates, the Ombudsman, Protection for Persons in Care, the Appeals Secretariat \u2014 is a telephone service, while a telephone in a resident\u2019s room is not covered by the accommodation charge. Where a resident cannot afford a line, the phone within reach is the one at the desk, among the people a complaint would be about. Also names three absences in the standards, checked as absences: no minimum staffing ratio, no property or security standard, and safeguards that all assume somebody is on the outside checking.", file: "/pdfs/aish-adap/september-2026-docs/ADSB_What_373_Has_To_Buy_Sept2026.pdf", released: "2026-09-13" },
  { cat: "new", title: "Finding Accessible Housing In Red Deer", desc: "If you have been handed the name of one apartment and told that is what there is, this is the guide. What exists in Red Deer, who holds each list, and how to be on more than one at a time. Carries a province-wide finding: when all 70 of Alberta\u2019s housing management bodies were checked on 12 September 2026, three listed an accessible-unit figure of any kind and 67 listed none. The two that publish \u2014 Calgary Housing Company and Grande Spirit Foundation, opposite ends of the province \u2014 land in the same place, roughly one unit in eighty. Also: both of the housing authority\u2019s older web addresses are broken, and one has lapsed to gambling content while still appearing in search; the 2022 repeal of the separate disability scoring lines and what to do about it; the four routes and who controls each; rent at 30 per cent of gross income now that the AISH set-aside is gone; and the Civida rule that a second refusal without reasonable cause takes you off the list for six months.", file: "/pdfs/aish-adap/september-2026-docs/ADSB_Finding_Accessible_Housing_Red_Deer_Sept2026.pdf", released: "2026-09-13" },
  { cat: "new", title: "Before You Go \u2014 Applying At Red Deer Housing Authority", desc: "Applications are taken in person and the counter is open two mornings a week, so arriving without one document costs a fortnight. This is the page that stops that happening. What to bring and why they want it, the addresses and hours, and the document almost everyone arrives without \u2014 a written, signed, dated statement of accessibility need, with a model you can copy. Since the 2022 repeal there is no longer a box on the form that captures disability on its own; what remains is scored on the evidence you provide, and nobody goes looking for it. Also: the four things to ask for before you leave the counter, and what to do the same day if you are offered somewhere you cannot live safely. Companion to Finding Accessible Housing in Red Deer.", file: "/pdfs/aish-adap/september-2026-docs/ADSB_Before_You_Go_RDHA_Application_Sept2026.pdf", released: "2026-09-13" },
  { cat: "new", title: "The Housing Worksheet \u2014 Everything They Ask, Gathered Once", desc: "Not an application and it cannot be submitted as one. It is what you fill in before you touch theirs, at your own table with your papers around you. The reason it exists: Civida gives applicants 48 hours to upload every supporting document once an offer arrives, and Calgary Housing will not accept an application without its required documents and requires renewal every year. The paperwork is not the slow part \u2014 it is the part that can lose you a home you waited years for. Eleven sections gathering every question Alberta\u2019s housing bodies publish: household, contact, every income source for everyone over 15 and the proof each one needs, assets, three years of addresses, what you need in a home, your health and safety statement with room to draft it, the circumstances that change your score, who is allowed to speak for you, the document envelope, and what to ask every body you apply to.", file: "/pdfs/aish-adap/september-2026-docs/ADSB_Housing_Worksheet_Alberta_Sept2026.pdf", released: "2026-09-13" },
  { cat: "new", title: "Where The Rules Live \u2014 What Is In The Regulation And What Is Not", desc: "Some of the money you receive is set out in law. Some of it is set by a decision of the Minister, and only one of those has to be published when it changes. This walks the difference using the regulation\u2019s own words. The $1,940 AISH and $1,740 ADAP living allowances are in AR 96/2026 sections 8(2) and 8(3), so changing either takes an Order in Council, and Orders in Council are published. The $200 transition benefit is not in the regulation \u2014 Schedule 3 section 13 is reproduced in full and sets neither an amount nor an end date \u2014 and nor is the December 2027 end or the $590 employment and training supports limit. All three are ministerial determinations under sections 12(3), 12(4) and 14. A table shows where each figure you have been given actually comes from. Also flags the July gap: the transition took effect 2 July but the manual dates the $200 from August, so check your July statement. Carries the withdrawn warning on the $1,708 and $1,532 couple rates and the rounding policy that explains them. Companion to What the public cannot check.", file: "/pdfs/aish-adap/september-2026-docs/ADSB_Where_The_Rules_Live_2026-09-12.pdf", released: "2026-09-11" },
  { cat: "new", title: "What The Public Cannot Check \u2014 Three Gaps In The Published Record", desc: "Ten weeks after Alberta split disability income assistance into two programs, the figures that would let anyone describe what happened are not published. Alberta\u2019s AISH caseload dataset was refreshed on 3 September 2026 and still ends at June 2026, the last month before the split. A search of the open data catalogue for ADAP returns no matching datasets at all. So there is no public figure for how many people are on AISH, how many are on ADAP, or how many moved. The last published baseline is here: 80,172 on AISH in June 2026, 12,466 with employment participation income, 16,414 with CPP(D). Also sets out the earnings exemption amounts, which Schedule 1 section 4(2) delegates to a ministerial order that has never been published \u2014 and notes that manual versions before July 2026 named MO-2018-21 in their authority block while the current version names no order at all. Ends with a four-step guide to confirming every statement in it yourself, in about ten minutes. Companion to Where the rules live.", file: "/pdfs/aish-adap/september-2026-docs/ADSB_What_The_Public_Cannot_Check_2026-09-12.pdf", released: "2026-09-11" },
  { cat: "new", title: "Source Index \u2014 Where The Rules Live And What The Public Cannot Check", desc: "The shared source index for both September 12 documents, which is what makes them a set rather than two loose files. Every entry records the document as published, the issuing body, the date of the document, the date it was accessed, its address, and exactly what was taken from it. Eight sources, every one primary \u2014 the regulation itself, four policy manual pages, the benefits summary, the AISH caseload dataset, and the open data catalogue searches with the queries run. Nothing in either document rests on a secondary source. Also records a correction to this campaign\u2019s own working notes: a standing note said the King\u2019s Printer could not be read by automated means, and that is wrong. Both sites block automated fetching but are readable in a browser, so regulations can be verified directly rather than through descriptions of them.", file: "/pdfs/aish-adap/september-2026-docs/ADSB_Source_Index_2026-09-12.pdf", released: "2026-09-11" },
  { cat: "new", title: "Third-Party Payment Continuity \u2014 Correspondence With The Minister, August 17 to September 11, 2026", desc: "Seven questions put to Minister Neudorf in writing on August 17 about what happened to third-party rent payments and Financial Administrator arrangements when files moved from AISH to ADAP. An automated acknowledgement came back the same minute. A substantive response came back twenty-five days later and answered one of the seven. The whole exchange is reproduced in order and without alteration, followed by a plain accounting of which questions were addressed and which were not. Two things the response puts in writing: Financial Administrator appointments in place before July 2026 remained in effect across the transition, and a system issue caused some third-party rent payments to be deposited to client bank accounts instead of being issued to landlords \u2014 which the department says clients were notified of and which it says is now resolved. A follow-up has been sent.", file: "/pdfs/aish-adap/september-2026-docs/ADSB_Third_Party_Payment_Correspondence_Aug-Sep2026.pdf", released: "2026-09-11" },
  { cat: "new", title: "The Referendum Special Ballot Package \u2014 Every Page, Redacted", desc: "What actually arrives in the mail, scanned page by page with one member\u2019s own details blacked out, so you know what is in the envelope before you open it. All 36 pages: the provincial voting guide, the instructions for voting by mail, the authorized identification list, the special ballot declaration, how to deposit your ballots in Envelope A, both envelopes, and all ten referendum questions. Read it beside the September 10 post, which answers the things people worry about when they open it \u2014 the two contradictory fold instructions (it does not matter), ink colour, which ID you need, signing and dating the declaration in ink, and what goes in which envelope. Requests close September 25; completed packages must be received by 5:00pm October 16.", file: "/pdfs/aish-adap/september-2026-docs/ADSB_Special_Ballot_Package_Redacted.pdf", released: "2026-09-10" },
  { cat: "new", title: "What They Ask: Alberta North \u2014 The AKG Canada Assessment", desc: "Nobody publishes what is in this assessment, and the assessor cannot see the questions until the client is in the room and the government portal is open \u2014 so the only way anyone finds out is from someone who has been through it. Drawn from one person\u2019s written record of an AKG Canada assessment on 7 August 2026: every question as it was asked, grouped as it came, plus what happens before the day \u2014 the late consent form, last-minute accommodations, the right to split it over two sittings, and the choice of in person, phone or remote. The finding that matters most: naming your diagnosis is voluntary. The client declined, the assessor recorded that she was medically diagnosed without the name, and the assessment carried on. One appointment, one assessor, one day \u2014 preparation, not prediction. AKG Canada holds Edmonton and the north; for a southern intake see the companion, What They Ask: Alberta South.", file: "/pdfs/aish-adap/september-2026-docs/ADSB_What_They_Ask_Alberta_North_Sept2026.pdf", released: "2026-09-22" },
  { cat: "new", title: "How To Apply Your Heat Transfer", desc: "One page, for anyone who ordered a heat transfer and has never used one. You do not need a heat press \u2014 a household iron works. Settings for all three tools (household iron, heat press, handheld craft press), the four steps in order, what to do if parts of it did not stick or the fabric is scorching, and how to wash the garment afterwards so the transfer outlasts it. The second press is the step people skip and the one that makes it last.", file: "/pdfs/aish-adap/september-2026-docs/ADSB_Heat_Transfer_Instructions.pdf", released: "2026-09-10" },
  // ─── May 2026 ADAP Release (forensic + plain-language) ───
  { cat: "may2026", title: "The RDSP, in Plain Language", desc: "That line on your deposit slip, finally explained. The Registered Disability Savings Plan is a long-term savings account for anyone approved for the Disability Tax Credit, and the government builds real money into it: a Bond of up to $1,000 a year that takes none of your own money, and a Grant that matches what you put in up to $3 for every $1 at lower incomes. It is fully exempt from AISH, going in and coming out. The catch they leave out: the Bond and Grant stop at the end of the year you turn 49, so if you are close, it is urgent. Catches included, with a clear line between the RDSP and the separate DTC back-tax refund people confuse it with. Source: canada.ca/rdsp.", file: "/pdfs/aish-adap/may-2026-adap/RDSP_Plain_Language_Guide_June2026.pdf", released: "2026-06-12" },
  { cat: "may2026", title: "What Dropped This Week — May 12, 2026 ADAP Release", desc: "Information analysis of the May 12, 2026 ADAP-to-AISH final regulations. Documents the 50,000/30,000 split, the locked-in $1,740 base benefit, the 88% cohabitation reduction, and the contestable claims on the public record.", file: "/pdfs/aish-adap/may-2026-adap/ADSB_What_Dropped_This_Week_May2026.pdf", released: "2026-05-20" },
  { cat: "may2026", title: "What Dropped This Week — Plain Language Edition", desc: "Plain-language companion to What Dropped This Week. Explains the May 12, 2026 ADAP regulations and what they mean for AISH recipients in accessible language.", file: "/pdfs/aish-adap/may-2026-adap/ADSB_What_Dropped_This_Week_PlainLanguage_May2026.pdf", released: "2026-05-20" },
  { cat: "may2026", title: "The Engagement Page Record — A Forensic Timeline", desc: "Primary-source forensic analysis of nine Wayback Machine snapshots of the alberta.ca ADAP engagement page from August 2025 through April 2026. Documents the active-to-retrospective rewrite, the survey-date discrepancy, and the noarchive blackout.", file: "/pdfs/aish-adap/may-2026-adap/ADSB_Engagement_Page_Record_May2026.pdf", released: "2026-05-20" },
  { cat: "may2026", title: "The Engagement Page Record — Plain Language Edition", desc: "Plain-language companion to the forensic timeline. What the engagement page used to say, what it says today, and what changed without public notice.", file: "/pdfs/aish-adap/may-2026-adap/ADSB_Engagement_Page_Record_PlainLanguage_May2026.pdf", released: "2026-05-20" },

  // Compilations
  { cat: "compilations", title: "Complete Report Series Compilation", desc: "All 19 ADSB reports in a single PDF.", file: "/pdfs/aish-adap/adsb-report-series/0_Complete_Report_Series_Compilation.pdf" },
  { cat: "compilations", title: "Building Up — Alberta Accessibility and Inclusion Blueprint (Complete)", desc: "The full proposed legislative framework for Alberta accessibility and inclusion legislation. Three Parts. Technical legal drafting.", file: "/pdfs/aish-adap/building-up/0_Building_Up_May2026.pdf" },
  { cat: "compilations", title: "The Cage Doesn't End — Complete Compilation", desc: "All four parts of The Cage Doesn't End in a single PDF — the full structural argument and source record.", file: "/pdfs/aish-adap/cage-doesnt-end/0_Cage_Doesnt_End_Compilation_May2026.pdf" },
  { cat: "compilations", title: "Indigenous Disability Alberta — Complete Collection", desc: "All 17 sections in one document. The full Indigenous Disability series, 191 pages.", file: "/pdfs/aish-adap/indigenous-sections/0_Indigenous_Disability_Alberta_COMPLETE_Collection.pdf" },
  { cat: "compilations", title: "Systematic Exclusion Alberta — Complete Collection", desc: "All 15 sections in one document. The full Systematic Exclusion series, 211 pages.", file: "/pdfs/aish-adap/systematic-exclusion-sections/0_Systematic_Exclusion_Alberta_COMPLETE_Collection.pdf" },
  { cat: "compilations", title: "Compound Failure Brief — Complete", desc: "The full synthesis brief tying all four pillars together.", file: "/pdfs/aish-adap/compound-failure/0_Compound_Failure_Brief_COMPLETE.pdf" },
  { cat: "compilations", title: "Information Asymmetry Report", desc: "What disabled Albertans are being asked to decide without the information they need to decide it.", file: "/pdfs/aish-adap/information-asymmetry/0_Information_Asymmetry_Report.pdf" },

  // From Greatness to Betrayal — Alberta's Public Fall from Grace, 1979–2026
  { cat: "greatness", title: "From Greatness to Betrayal — Complete Edition", desc: "The full 47-year cross-party record of Alberta disability policy across nine government eras: Lougheed (foundations), Getty, Klein, Stelmach, Late PC (Redford/Hancock/Prentice), Notley, Kenney, Smith, and the synthesis. Nine phases, nine governments, one documented record. Every claim anchored to primary sources — Hansard, government records, contemporaneous reporting, and peer-reviewed academic research. The standard applied equally to PC, NDP, and UCP governments alike: what each inherited, what each changed, what Albertans lost and gained as a result.", file: "/pdfs/aish-adap/adsb-from-greatness-to-betrayal/ADSB_From_Greatness_to_Betrayal_Complete_May2026.pdf", released: "2026-05-26" },
  { cat: "greatness", title: "Phase 1 — Tribute, Methodology, and the Lougheed Era (1971–1985)", desc: "Opens with a tribute to Peter Lougheed, the premier who founded the assured-income-for-the-severely-handicapped program in 1979 and who spent the last decade of his life publicly criticising the trajectory his successors set. Establishes the methodology applied equally to every era that follows, presents the comparative summary 1971–2026, and documents the Lougheed era in full.", file: "/pdfs/aish-adap/adsb-from-greatness-to-betrayal/ADSB_From_Greatness_to_Betrayal_Phase1.pdf" },
  { cat: "greatness", title: "Phases 1 & 2 Combined — Foundations through the Getty Era (1971–1992)", desc: "A combined-file option covering Phase 1 (Tribute, methodology, Lougheed) and Phase 2 (Getty era) in a single PDF for readers who want the foundation period and the first successor era together.", file: "/pdfs/aish-adap/adsb-from-greatness-to-betrayal/ADSB_From_Greatness_to_Betrayal_Phase1_TributeAndLougheed.pdf" },
  { cat: "greatness", title: "Phase 2 — The Getty Era (1985–1992)", desc: "The first successor government. What the Getty era inherited from Lougheed, what it preserved, and where the trajectory began to shift. Bibliography of Phase Two sources included.", file: "/pdfs/aish-adap/adsb-from-greatness-to-betrayal/ADSB_From_Greatness_to_Betrayal_Phase2_GettyEra.pdf" },
  { cat: "greatness", title: "Phase 3 — The Klein Era (1992–2006)", desc: "Fourteen years of fiscal restructuring and the October 2004 election in which AISH itself became a contested issue. The era in which the post-foundation pattern hardened. Bibliography of Phase Three sources included.", file: "/pdfs/aish-adap/adsb-from-greatness-to-betrayal/ADSB_From_Greatness_to_Betrayal_Phase3_KleinEra.pdf" },
  { cat: "greatness", title: "Phase 4 — The Stelmach Era (2006–2011)", desc: "What the Stelmach government established, what it took or reduced, and how the disability framework was positioned by the end of his term. Bibliography of Phase Four sources included.", file: "/pdfs/aish-adap/adsb-from-greatness-to-betrayal/ADSB_From_Greatness_to_Betrayal_Phase4_StelmachEra.pdf" },
  { cat: "greatness", title: "Phase 5 — The Late PC Period (Redford, Hancock, Prentice)", desc: "The final years of unbroken Progressive Conservative government — three premiers in rapid succession and the policy environment they left for the 2015 election. Bibliography of Phase Five sources included.", file: "/pdfs/aish-adap/adsb-from-greatness-to-betrayal/ADSB_From_Greatness_to_Betrayal_Phase5_LatePCPeriod.pdf" },
  { cat: "greatness", title: "Phase 6 — The Notley Era (2015–2019)", desc: "The single-term NDP government. What was inherited from the late PC period, what was changed, what was maintained, and what the disability community gained or did not gain. Standard applied equally. Bibliography of Phase Six sources included.", file: "/pdfs/aish-adap/adsb-from-greatness-to-betrayal/ADSB_From_Greatness_to_Betrayal_Phase6_NotleyEra.pdf" },
  { cat: "greatness", title: "Phase 7 — The Kenney Era (2019–2022)", desc: "The first UCP government. The de-indexation decision, the AISH freeze, and the policy trajectory toward ADAP. Bibliography of Phase Seven sources included.", file: "/pdfs/aish-adap/adsb-from-greatness-to-betrayal/ADSB_From_Greatness_to_Betrayal_Phase7_KenneyEra.pdf" },
  { cat: "greatness", title: "Phase 8 — The Smith Era (2022–2026)", desc: "Current government. Bill 12, the Citizens Appeal Panel elimination, the cabinet shuffle of May 21, 2026, and the AISH-to-ADAP transition taking effect July 1, 2026. The era this campaign is documenting in real time. Bibliography of Phase Eight sources included.", file: "/pdfs/aish-adap/adsb-from-greatness-to-betrayal/ADSB_From_Greatness_to_Betrayal_Phase8_SmithEra.pdf" },
  { cat: "greatness", title: "Phase 9 — Synthesis (1971–2026)", desc: "The cross-comparative analysis drawing trends across all eight eras and stating the document's thesis in full. The 47-year arc, the cross-party patterns, and what the documented record establishes about disability policy in Alberta.", file: "/pdfs/aish-adap/adsb-from-greatness-to-betrayal/ADSB_From_Greatness_to_Betrayal_Phase9_Synthesis.pdf", released: "2026-05-26" },

  // Indigenous sections (individual)
  { cat: "indigenous", title: "Preface — Indigenous Disability", desc: "Why this series exists and what its scope is.", file: "/pdfs/aish-adap/indigenous-sections/1_Indigenous_Disability_Alberta_PREFACE.pdf" },
  { cat: "indigenous", title: "Section 2 — Mortality Gap", desc: "The documented mortality gap between Indigenous and non-Indigenous Albertans.", file: "/pdfs/aish-adap/indigenous-sections/2_Indigenous_Disability_Alberta_SECTION_2_Mortality_Gap.pdf" },
  { cat: "indigenous", title: "Section 3 — Jurisdictional Fracture", desc: "When federal-provincial boundaries become a barrier to care.", file: "/pdfs/aish-adap/indigenous-sections/3_Indigenous_Disability_Alberta_SECTION_3_Jurisdictional_Fracture.pdf" },
  { cat: "indigenous", title: "Section 4 — Housing", desc: "Housing conditions on reserve and the disability cost of inadequate shelter.", file: "/pdfs/aish-adap/indigenous-sections/4_Indigenous_Disability_Alberta_SECTION_4_Housing.pdf" },
  { cat: "indigenous", title: "Section 5 — Contaminated Land", desc: "Industrial contamination, environmental health, and the legacy disability burden.", file: "/pdfs/aish-adap/indigenous-sections/5_Indigenous_Disability_Alberta_SECTION_5_Contaminated_Land.pdf" },
  { cat: "indigenous", title: "Section 6 — Water", desc: "Boil-water advisories, infrastructure, and the chronic disease cost.", file: "/pdfs/aish-adap/indigenous-sections/6_Indigenous_Disability_Alberta_SECTION_6_Water.pdf" },
  { cat: "indigenous", title: "Section 7 — Healthcare", desc: "Indigenous-specific healthcare access barriers and what closes them further.", file: "/pdfs/aish-adap/indigenous-sections/7_Indigenous_Disability_Alberta_SECTION_7_Healthcare.pdf" },
  { cat: "indigenous", title: "Section 8 — Jordan's Principle", desc: "What Jordan's Principle is, who it covers, and what it cannot reach.", file: "/pdfs/aish-adap/indigenous-sections/8_Indigenous_Disability_Alberta_SECTION_8_JordansPrinciple.pdf" },
  { cat: "indigenous", title: "Section 9 — Child Welfare", desc: "Indigenous children in care and the disability outcomes that follow.", file: "/pdfs/aish-adap/indigenous-sections/9_Indigenous_Disability_Alberta_SECTION_9_ChildWelfare.pdf" },
  { cat: "indigenous", title: "Section 10 — Justice", desc: "Indigenous Albertans, the justice system, and disability-related outcomes.", file: "/pdfs/aish-adap/indigenous-sections/10_Indigenous_Disability_Alberta_SECTION_10_Justice.pdf" },
  { cat: "indigenous", title: "Section 11 — MMIWG2S", desc: "Missing and Murdered Indigenous Women, Girls & Two-Spirit people — and the disability dimension.", file: "/pdfs/aish-adap/indigenous-sections/11_Indigenous_Disability_Alberta_SECTION_11_MMIWG2S.pdf" },
  { cat: "indigenous", title: "Section 12 — UNDRIP", desc: "United Nations Declaration on the Rights of Indigenous Peoples and Alberta's compliance posture.", file: "/pdfs/aish-adap/indigenous-sections/12_Indigenous_Disability_Alberta_SECTION_12_UNDRIP.pdf" },
  { cat: "indigenous", title: "Section 13 — Sovereignty", desc: "Self-determination, jurisdiction, and the disability service question.", file: "/pdfs/aish-adap/indigenous-sections/13_Indigenous_Disability_Alberta_SECTION_13_Sovereignty.pdf" },
  { cat: "indigenous", title: "Section 14 — TRC Health Calls to Action", desc: "Where Alberta sits relative to the Truth and Reconciliation Commission's health-related Calls to Action.", file: "/pdfs/aish-adap/indigenous-sections/14_Indigenous_Disability_Alberta_SECTION_14_TRC_Health.pdf" },
  { cat: "indigenous", title: "Section 15 — July 1 Synthesis", desc: "What the AISH-to-ADAP transition looks like through the Indigenous lens.", file: "/pdfs/aish-adap/indigenous-sections/15_Indigenous_Disability_Alberta_SECTION_15_July1_Synthesis.pdf" },
  { cat: "indigenous", title: "Section 16 — Closing", desc: "What the series concludes — and what it asks of the reader.", file: "/pdfs/aish-adap/indigenous-sections/16_Indigenous_Disability_Alberta_SECTION_16_Closing.pdf" },
  { cat: "indigenous", title: "Section 17 — Federal/Provincial Clawback", desc: "How federal benefits get clawed back by Alberta — and the Indigenous-specific impact.", file: "/pdfs/aish-adap/indigenous-sections/17_Indigenous_Disability_Alberta_SECTION_17_Federal_Provincial_Clawback.pdf" },

  // Systematic Exclusion sections
  { cat: "systematic", title: "Preface — Systematic Exclusion", desc: "Frame and scope of the Systematic Exclusion series.", file: "/pdfs/aish-adap/systematic-exclusion-sections/1_Systematic_Exclusion_PREFACE.pdf" },
  { cat: "systematic", title: "Section 1 — Financial Reality", desc: "The income arithmetic at the centre of the transition.", file: "/pdfs/aish-adap/systematic-exclusion-sections/2_Systematic_Exclusion_SECTION_1_Financial_Reality_Report.pdf" },
  { cat: "systematic", title: "Section 2 — Health Benefits Erosion", desc: "What's covered, what's not, and what disabled Albertans pay out of pocket.", file: "/pdfs/aish-adap/systematic-exclusion-sections/3_Systematic_Exclusion_SECTION_2_Health_Benefits_Erosion_Report.pdf" },
  { cat: "systematic", title: "Section 3 — Housing Crisis", desc: "Rent vs. AISH/ADAP. The math doesn't reconcile.", file: "/pdfs/aish-adap/systematic-exclusion-sections/4_Systematic_Exclusion_SECTION_3_Alberta_Housing_Crisis_Report.pdf" },
  { cat: "systematic", title: "Section 4 — Access Barriers", desc: "Every administrative barrier between an Albertan and the program they qualify for.", file: "/pdfs/aish-adap/systematic-exclusion-sections/5_Systematic_Exclusion_SECTION_4_Access_Barrier_Report.pdf" },
  { cat: "systematic", title: "Section 5 — Caseworker, Appeal Rights & Human Rights", desc: "What changed under Bill 12 and what's left.", file: "/pdfs/aish-adap/systematic-exclusion-sections/6_Systematic_Exclusion_SECTION_5_Caseworker_Appeal_Rights_HumanRights.pdf" },
  { cat: "systematic", title: "Section 6 — Healthcare Worker Shortage", desc: "650,000 without a family doctor and what that compounds.", file: "/pdfs/aish-adap/systematic-exclusion-sections/7_Systematic_Exclusion_SECTION_6_Healthcare_Worker_Shortage_Report.pdf" },
  { cat: "systematic", title: "Section 7 — FSCD/PDD Crisis", desc: "Three-year waitlists for the same families.", file: "/pdfs/aish-adap/systematic-exclusion-sections/8_Systematic_Exclusion_SECTION_7_FSCD_PDD_Crisis_Report.pdf" },
  { cat: "systematic", title: "Section 8 — This Is a Choice", desc: "The framing argument — these outcomes are not natural, they are chosen.", file: "/pdfs/aish-adap/systematic-exclusion-sections/9_Systematic_Exclusion_SECTION_8_This_Is_A_Choice.pdf" },
  { cat: "systematic", title: "Section 9 — Human Cost", desc: "The aggregate documented outcomes when the systems fail at once.", file: "/pdfs/aish-adap/systematic-exclusion-sections/10_Systematic_Exclusion_SECTION_9_Human_Cost_Report.pdf" },
  { cat: "systematic", title: "Section 10 — Prior Findings", desc: "About 50,000 prior AISH findings set aside by the move to ADAP, without new evidence.", file: "/pdfs/aish-adap/systematic-exclusion-sections/11_Systematic_Exclusion_SECTION_10_Prior_Findings_Report.pdf" },
  { cat: "systematic", title: "Section 11 — Employment Reality", desc: "What employment actually looks like for ADAP-targeted recipients.", file: "/pdfs/aish-adap/systematic-exclusion-sections/12_Systematic_Exclusion_SECTION_11_Employment_Reality_Report.pdf" },
  { cat: "systematic", title: "Section 12 — Campaign Action Kit", desc: "How to use this material in your community.", file: "/pdfs/aish-adap/systematic-exclusion-sections/13_Systematic_Exclusion_SECTION_12_Campaign_Action_Kit.pdf" },
  { cat: "systematic", title: "Section 13 — Media Pitch", desc: "Story angles for journalists.", file: "/pdfs/aish-adap/systematic-exclusion-sections/14_Systematic_Exclusion_SECTION_13_Media_Pitch.pdf" },
  { cat: "systematic", title: "Section 14 — Practical Action Guide", desc: "Concrete steps for individuals.", file: "/pdfs/aish-adap/systematic-exclusion-sections/15_Systematic_Exclusion_SECTION_14_Practical_Action_Guide.pdf" },
  { cat: "systematic", title: "Section 15 — Analysis", desc: "Closing analysis tying the series together.", file: "/pdfs/aish-adap/systematic-exclusion-sections/16_Systematic_Exclusion_SECTION_15_Analysis.pdf" },

  // Compound Failure
  { cat: "compound", title: "Compound Failure — Introduction", desc: "How the four-pillar argument is structured.", file: "/pdfs/aish-adap/compound-failure/1_Compound_Failure_Introduction_Section.pdf" },
  { cat: "compound", title: "Compound Failure — Pillar I", desc: "Income failure (AISH-to-ADAP).", file: "/pdfs/aish-adap/compound-failure/2_Compound_Failure_Pillar_I.pdf" },
  { cat: "compound", title: "Compound Failure — Pillar II", desc: "Health failure (coverage erosion, wait times).", file: "/pdfs/aish-adap/compound-failure/3_Compound_Failure_Pillar_II_FINAL.pdf" },
  { cat: "compound", title: "Compound Failure — Pillar III", desc: "Children's services failure (FSCD/PDD).", file: "/pdfs/aish-adap/compound-failure/4_Compound_Failure_Pillar_III_FINAL.pdf" },
  { cat: "compound", title: "Compound Failure — Section V", desc: "Rights failure (appeals, caseworkers).", file: "/pdfs/aish-adap/compound-failure/5_Compound_Failure_Section_V_FINAL.pdf" },
  { cat: "compound", title: "Compound Failure — Section VI", desc: "Synthesis and conclusion.", file: "/pdfs/aish-adap/compound-failure/6_Compound_Failure_Section_VI_FINAL.pdf" },

  // Plain language
  { cat: "plain", title: "AISH Plain Language Guide (v2, 18 pages)", desc: "The most accessible plain-language entry point. Designed for low-literacy and cognitive-access readers.", file: "/pdfs/aish-adap/plain-language/AISH_Plain_Language_Guide_v2_18pages.pdf" },
  { cat: "plain", title: "AISH Accessible Plain Language", desc: "Companion plain-language version focused on accessibility framing.", file: "/pdfs/aish-adap/plain-language/AISH_Accessible_Plain_Language_2026.pdf" },
  { cat: "plain", title: "Compound Failure — Plain Language", desc: "Plain-language version of the full Compound Failure brief.", file: "/pdfs/aish-adap/plain-language/Compound_Failure_Plain_Language_Guide.pdf" },
  { cat: "plain", title: "Indigenous Disability — Plain Language", desc: "Plain-language version of the Indigenous Disability Alberta series.", file: "/pdfs/aish-adap/plain-language/Indigenous_Disability_Plain_Language_Guide.pdf" },
  { cat: "plain", title: "Charter of Rights — Plain Language", desc: "What the Charter of Rights and Freedoms says, in plain language.", file: "/pdfs/aish-adap/plain-language/Charter_of_Rights_Plain_Language_Guide_2026.pdf" },
  { cat: "plain", title: "Employment Assumption — Plain Language", desc: "Plain-language version of the employment-first critique.", file: "/pdfs/aish-adap/plain-language/Employment_Assumption_Plain_Language_2026.pdf" },
  { cat: "plain", title: "AISH Taxpayer Truth — Plain Language", desc: "Plain-language version of the taxpayer / Heritage Fund analysis.", file: "/pdfs/aish-adap/plain-language/AISH_Taxpayer_Truth_PlainLanguage_2026.pdf" },
  { cat: "plain", title: "Information Asymmetry — Plain Language Companion", desc: "Plain-language companion to the Information Asymmetry Report.", file: "/pdfs/aish-adap/information-asymmetry/1_Information_Asymmetry_Plain_Language_Companion.pdf" },
  { cat: "plain", title: "Your Right to Appeal — Plain Language", desc: "Plain-language explanation of the right to appeal an AISH decision: what counts as an appealable decision, the 30-day deadline, and how to file before the window closes.", file: "/pdfs/aish-adap/plain-language/Your_Right_to_Appeal_PlainLanguage_June2026.pdf", released: "2026-06-03" },
  { cat: "briefs", title: "Institutionalization by Another Route \u2014 Bill 53, the Evidence, the Cost, and the Continental Turn", desc: "Alberta\'s Bill 53, the Compassionate Intervention Act (SA 2025 c C-21.5), authorizes up to three months of secure compulsory treatment, community care orders up to six months, police apprehension using reasonable force, treatment and drugs administered without consent, and collection and disclosure of health information without consent \u2014 each confirmed against the enacted text and cited by section. The report\'s central objection is that a person can leave the locked building and still be inside the institution: monitored treatment, mandatory reporting, police enforcement, information sharing, and re-confinement for non-compliance. It sets out why the evidence for compulsory treatment is weak (CCSA\'s February 2025 brief; CAMH\'s September 2025 policy brief), why confinement can undermine treatment itself when disclosure can trigger apprehension, and what it costs: $291 million over 2026 to 2029 for about 300 beds opening around 2030, against Calgary Housing First at roughly $14,000 to $30,000 per person per year. Figures that are the campaign\'s own arithmetic rather than published government numbers are labelled as such on the page. Also maps which governments have enacted these powers and which have only proposed them \u2014 across party lines, including NDP governments in BC and Manitoba \u2014 and sets out the Canada\u2013US timeline while stating plainly that coordination is not established and is not asserted.", file: "/pdfs/aish-adap/august-2026-docs/Bill53_Breakdown_August2026.pdf", released: "2026-08-13" },
  { cat: "briefs", title: "AISH Policy Manual \u2014 Three-Version Comparison, April 15 to July 21, 2026", desc: "What actually changed in the government\'s own policy manual across three dated snapshots. The April 15 manual (180 pages) is the pre-ADAP baseline. The July 2 manual (212 pages) is a top-to-bottom rewrite folding in ADAP. The July 21 manual (214 pages) is a clean re-publish of the July 2 content, so the change that matters lands almost entirely between April and July. Read from the recipient\'s point of view: net worse for most existing AISH recipients who work or who get moved to ADAP, and arguably better for people previously shut out of AISH entirely, because ADAP creates a benefit where none existed for them. Worse: the AISH earnings exemption becomes $350 fully exempt with nothing above it, a hard cliff replacing April\'s threshold-plus-partial-exemption model; ADAP pays $200 a month less; and a new eligibility review of existing cases creates a path to move people off AISH that did not exist in April. Unchanged: the $1,940 AISH maximum, the $100,000 and $5,000 asset limits, and the dollar-for-dollar Canada Disability Benefit clawback. Method and caveats are stated on the page: the July 21 file had a real text layer so its figures are quoted directly, while the April and July 2 files were image-only scans read by OCR, and April\'s exact single-client exemption figure is described qualitatively rather than quoted because it did not extract cleanly.", file: "/pdfs/aish-adap/august-2026-docs/AISH_Manual_Comparison.pdf", released: "2026-08-13" },
  { cat: "plain", title: "What You Have to Share, and What You Don\'t \u2014 Plain Language", desc: "The short version, for reading before a meeting or on your phone during one. You have to take part in the assessment. You do not have to hand your diagnosis and medical history to the company running it. Those are two different things, and you are allowed to do the first while saying no to the second. AKG in the north and Serco in the south run employment services \u2014 they are not the people who decided you are disabled. That was already decided by a government worker before you were ever sent to them, which is why an employment assessment asking for your diagnosis is asking for something it does not need. Includes the exact words to say in the meeting, four questions to send them in writing, and what to keep afterwards. It does not tell you to skip the meeting or refuse to take part, because that can cause a problem with your benefit. Take part. Keep your medical history to yourself.", file: "/pdfs/aish-adap/august-2026-docs/What_You_Must_Disclose_PLAIN_LANGUAGE_August2026.pdf", released: "2026-08-12" },
  { cat: "briefs", title: "What You Must Disclose, and What You Don\'t \u2014 A Rights Map for ADAP Employment-Contractor Assessments", desc: "The full version, with every provision quoted from the primary instrument and a source index showing what was opened and when. The line it draws: taking part in ADAP employment services and handing medical information to a third-party contractor are separate things. The regulation gives the disability determination to a director, not the contractor (AR 96/2026 s.4(2)(b)), and the duty to provide medical information runs to the director (AISH Act s.5(2)). A full read of both instruments returns no provision requiring disclosure of a diagnosis to a contractor, and none tying a benefit consequence to declining it. It is equally straight about what you are required to do: the employment expectation under s.15(4) is real, and this document does not counsel anyone to skip a meeting or refuse to engage. On privacy it rules out the Health Information Act, which binds only custodians, and sets out why the answer turns on whether the contractor collects as agent of the public body (POPA) or on its own account (PIPA) \u2014 then gives you the written question that makes them name their own authority. Human rights, Charter and CRPD framing included, each labelled as argument or frame rather than a decided holding. Section 8 sets out what we cannot yet confirm, including whether the pattern is systemic.", file: "/pdfs/aish-adap/august-2026-docs/What_You_Must_Disclose_And_What_You_Dont_August2026.pdf", released: "2026-08-12" },
  { cat: "briefs", title: "Medical Assistance in Dying \u2014 The Law, the Record, and Where Alberta Stands (Sections 1\u20134, Draft)", desc: "A member of this community asked for this, and that is the whole of why it exists. A documentation report on assisted dying law as it touches disabled Albertans \u2014 what the law says, what the record shows, and who holds which position. It does not tell you what to think, and it does not arrive at a recommendation: this community does not hold one view on assisted dying, and a report that resolved the question would be telling half of us our fear does not count. Covers the federal framework (Carter, Bill C-14, Truchon, Bill C-7 and the two tracks), the mental-illness exclusion and its four delays, and the June 2026 parliamentary committee recommendation that the exclusion be made permanent \u2014 the first parliamentary study to recommend the door stay shut rather than a further delay. Section 4 covers Alberta's Bill 18, the Safeguards for Last Resort Termination of Life Act, provision by provision, and establishes the fact almost nobody is reporting: the Act received royal assent on May 14, 2026 but comes into force only on proclamation, and the Alberta King's Printer listed it as Awaiting Proclamation as of August 9, 2026. It also documents an error on the government's own page, which gives royal assent as March 18, 2026 \u2014 the date of First Reading. Every claim carries a source index showing what was opened, what is point-in-time, and what was searched for and not found. Contains crisis lines at the front; the subject is heavy and the report says so plainly. Draft, sections 1 to 4; sections 5 to 9 follow.", file: "/pdfs/aish-adap/august-2026-docs/MAID_Report_Sections_1to4_DRAFT_August2026.pdf", released: "2026-08-11" },
  { cat: "plain", title: "How to Get Someone Authorized to Act for You \u2014 The Full Spectrum, Plain Language", desc: "The question we are asked more than any other: someone needs help managing their file, or a parent needs to act for an adult son or daughter, and nobody can tell them where to start. Most people assume the only option is a full court application. It is not \u2014 Alberta law runs on a spectrum from very light to very heavy, and the law itself says to use the least restrictive measure that will work. Start with the thing most people actually need: if you want a family member to be able to phone or email about your AISH or ADAP file, that is the program's own written consent authorizing a named person, not guardianship and not trusteeship \u2014 ask your zone office. One warning the guide makes plainly, because it sends families down the wrong road for months: supported decision-making, the lightest option in the guardianship legislation, covers personal matters only and does not extend to finances. AISH and ADAP are financial, so that form will not put anyone on your benefits file. The guide sets out the whole spectrum on both the personal and financial sides \u2014 supported decision-making, co-decision-making, one-time decisions, guardianship, informal options, the new Public Trustee power and trusteeship \u2014 plus what a capacity assessment is, who can do one and what it costs; what court costs and how long it takes (up to $300 to file, the capacity assessment capped at $500 or $700 combined, roughly six months from paperwork to decision, with help available if the cost is a hardship); how to plan ahead and skip court entirely with a personal directive and enduring power of attorney; and what to do when a decision-maker is not doing their job. For families with a young person approaching eighteen: you can apply in the twelve months before the birthday and the order takes effect the day they turn eighteen, so there is no gap \u2014 the single fact nobody is told until after the door has closed. Every point carries its section number so you can look it up yourself. Checked against the Act, the regulation and the government's own pages, including the amendments in force April 1, 2026. A plain-language summary, not legal advice \u2014 where the guide and the legislation differ, the legislation governs.", file: "/pdfs/aish-adap/august-2026-docs/OPGT_Guardianship_Trusteeship_Guide.pdf", released: "2026-08-07" },
  { cat: "plain", streams: ["AISH / ADAP / CPP-D", "Children / FSCD", "PDD", "Seniors Benefits CPP/CPPD", "Continuing Care / Home Care", "Income Support", "General Topics"], title: "UPDATED \u2014 Emergency Numbers Card, October 2026 \u2014 Two Pages for the Fridge", desc: "Every emergency number in one place, made to go on the fridge. **Page 1** is the basics: the Income Support Contact Centre, **1-866-644-5135**, open 24 hours a day, every day, for anyone who cannot meet their basic needs, with the Minister\u2019s office confirming it in writing; how to apply online at emergencybenefits.alberta.ca and then call to confirm; the lines open around the clock (988, the Mental Health Help Line, Health Link 811, the Family Violence Info Line, the Child Abuse Hotline, the Bullying Helpline, 211); and the business-hours-only lines, marked so nobody calls them in an emergency. **Page 2 is new this month:** more support lines, sorted by who they are for \u2014 distress lines for Edmonton, Calgary and rural Alberta, kids and youth, 2SLGBTQIA+, seniors, Indigenous 24-hour lines, and lower-cost counselling. Replaces the July 2026 one-page card. Print it, save it, and send it to someone who is not online.", file: "/pdfs/aish-adap/october-2026-docs/ADSB_Emergency_Numbers_Card_October2026.pdf", released: "2026-10-13" },
  { cat: "plain", title: "The Floor They Set Themselves \u2014 The CDB Clawback in the Government's Own Numbers", desc: "A four-page analysis of Alberta's dollar-for-dollar clawback of the Canada Disability Benefit, built entirely from the government's own figures. When the deduction was defended in March 2025, the Minister said AISH cleared the $1,811 minimum the federal government set for provinces \u2014 but the ADAP base rate is $1,740, below that line, so once the transition benefit ends on December 31, 2027, the province will be deducting federal money on an argument its own rate no longer meets. Also traces the requirement to apply for the CDB, and the fact that the new regulation names CPP and OAS but not the Canada Disability Benefit. Every source listed.", file: "/pdfs/aish-adap/july-2026-docs/ADSB_The_Floor_They_Set_Themselves_July2026.pdf", released: "2026-07-30" },
  { cat: "plain", title: "What's Covered — AISH and ADAP Health Benefits Reference", desc: "A reference list of what your health benefits actually cover under AISH and ADAP. The new benefit card no longer prints the coverage list on the back, so this is the list in one place — useful at the pharmacy counter, the dental office, or the optician when you need to know before you pay. Coverage is the same on both programs; moving to ADAP did not change it. If something you need is refused, ask in writing for the reason and the route to have it reconsidered.", file: "/pdfs/aish-adap/july-2026-docs/ADSB_Whats_Covered_AISH_ADAP_Reference_July2026.pdf", released: "2026-07-22" },
  { cat: "plain", title: "If Your Condition Flares \u2014 Plain-Language Explainer (s.15(4))", desc: "A plain-language explainer of the episodic-disability trap in the ADAP rules \u2014 section 16(a) requires you to report when your employment is reduced or ends, and section 15(4)(a) makes that same fact a ground to refuse, suspend, vary or discontinue your benefit. The regulation draws no distinction between someone who will not work and someone who cannot; there is no exemption for illness or a symptom flare, and \u201creasonable employment\u201d is never defined. Written for anyone with an episodic condition \u2014 MS, lupus, ME/CFS, Crohn's, bipolar, long COVID, epilepsy, migraine, fibromyalgia, EDS \u2014 so you can see how the two sections work together and what to do about it. Pairs with the MLA letter. ADAP only, not AISH.", file: "/pdfs/aish-adap/july-2026-docs/ADSB_If_Your_Condition_Flares_Explainer.pdf", released: "2026-07-15" },
  { cat: "plain", title: "Red Deer Community Resources — A Plain-Language Guide", desc: "A plain-language guide to community resources in Red Deer \u2014 local support services, transportation, food and financial help, health and mental-health supports, and how to reach them. Practical, local help for people navigating AISH and ADAP in central Alberta.", file: "/pdfs/aish-adap/july-2026-docs/Red_Deer_Community_Resources_July2026.pdf", released: "2026-07-07" },
  { cat: "plain", title: "How Earning Money Works — AISH vs. ADAP", desc: "A plain-language breakdown of how work earnings are treated on AISH versus ADAP \u2014 what you keep, where the clawback starts ($350 on AISH; $700 single, $1,100 with dependents, $1,500 for a partner on ADAP), and why the ADAP reduction is a gradual slope rather than a cliff. Includes the catch: the government does not publish the exact ADAP rate and makes you use their online estimator. Checked against the manual.", file: "/pdfs/aish-adap/july-2026-docs/How_Earning_Works_AISH_vs_ADAP_July2026.pdf", released: "2026-07-06" },
  { cat: "plain", title: "Living Together and Your Benefits — A Plain-Language Guide", desc: "A plain-language guide to how living with others affects your AISH or ADAP \u2014 the difference between a spouse or partner, a roommate, and a relative you share a home with, and what the August cohabitation rule (each partner at 88 percent) does and does not apply to. Clears up the confusion so you know whether a change is aimed at you.", file: "/pdfs/aish-adap/july-2026-docs/Living_Together_and_Your_Benefits_July2026.pdf", released: "2026-07-05" },
  { cat: "plain", title: "Getting Around Edmonton — A Plain-Language Guide", desc: "A plain-language guide to getting around Edmonton on a low income \u2014 transit options, accessible transportation, discounted and subsidized passes, and how to access them. Practical help for staying mobile when money is tight.", file: "/pdfs/aish-adap/july-2026-docs/Edmonton_Getting_Around_Guide_July2026.pdf", released: "2026-07-05" },
  { cat: "plain", title: "Getting Around Calgary — A Plain-Language Guide", desc: "A plain-language guide to getting around Calgary on a low income \u2014 transit options, accessible transportation, discounted and subsidized passes, and how to access them. Practical help for staying mobile when money is tight.", file: "/pdfs/aish-adap/july-2026-docs/Calgary_Getting_Around_Guide_July2026.pdf", released: "2026-07-05" },
  { cat: "plain", title: "The Disability Tax Credit — Plain Language", desc: "A plain-language guide to the Disability Tax Credit (DTC) \u2014 what it is, who qualifies, how to apply, and why it matters (it's the key that unlocks the federal Canada Disability Benefit). Walks through the application and the doctor's part in everyday words.", file: "/pdfs/aish-adap/july-2026-docs/Disability_Tax_Credit_PlainLanguage_July2026.pdf", released: "2026-07-04" },
  { cat: "plain", title: "Foot Care Help — Plain Language", desc: "A plain-language guide to getting help with foot care \u2014 what supports and coverage may be available, who qualifies, and how to access them. Practical, everyday-language help for a real and often-overlooked need.", file: "/pdfs/aish-adap/july-2026-docs/Foot_Care_Help_PlainLanguage_July2026.pdf", released: "2026-07-04" },
  { cat: "plain", title: "Support & Resources for the AISH-to-ADAP Transition", desc: "A plain-language guide to real support resources, gathered by a community member \u2014 crisis lines (988, 211), a free CMHA course on understanding AISH and ADAP, free one-on-one peer support, 24/7 help by phone, mental-health support, and employment help for people with sight loss (CNIB). Each entry explains what it is, who it helps, and how to reach it. These point to outside organizations we are not affiliated with, so please confirm details before you rely on them.", file: "/pdfs/aish-adap/july-2026-docs/AISH_to_ADAP_Support_Resources_Guide.pdf", released: "2026-07-03" },
  { cat: "plain", title: "July 2 Policy Update — Plain Language", desc: "What actually changed on July 2, 2026, when the AISH-to-ADAP transition became law \u2014 the policy update read in plain language, so you can see what the change means for your file without the jargon.", file: "/pdfs/aish-adap/july-2026-docs/1_July2_Policy_Update_Plain_Language.pdf", released: "2026-07-02" },
  { cat: "plain", title: "Regulation AR 122/2011 (Income Support Health Benefits) — Plain Language", desc: "The Income Support, Training and Health Benefits Regulation (AR 122/2011) translated out of legal language \u2014 what it covers and how it connects to the health benefits you keep or lose through the transition.", file: "/pdfs/aish-adap/july-2026-docs/2_AR122-2011_ISTHBR_Plain_Language.pdf", released: "2026-07-02" },
  { cat: "plain", title: "Income and Employment Supports Act — Plain Language", desc: "The Income and Employment Supports Act (IESA), the statute behind Income Support and the employment-services framework, explained in plain language for non-lawyers.", file: "/pdfs/aish-adap/july-2026-docs/3_IESA_Act_Plain_Language.pdf", released: "2026-07-02" },
  { cat: "plain", title: "AISH Manual — Reader's Guide (Plain Language)", desc: "A plain-language reader's guide to the AISH Policy Manual \u2014 how the manual is organized, what to look for, and how to find the section that governs your own situation, so the government's own rulebook is something you can actually use.", file: "/pdfs/aish-adap/july-2026-docs/4_AISH_Manual_Readers_Guide_Plain_Language.pdf", released: "2026-07-02" },
  { cat: "plain", title: "Your Appeal and Reassessment Rights — A Plain-Language Guide", desc: "A plain-language guide to your rights around appeals and reassessment under AISH and ADAP \u2014 what you can appeal and what you can't, the Medical Appeal Panel, the no-deadline reassessment route back to AISH, and the medical assessment the government pays for. Checked against the government's own manual.", file: "/pdfs/aish-adap/july-2026-docs/Appeal_and_Reassessment_Rights_July2026.pdf", released: "2026-07-07" },
  { cat: "plain", title: "Appeal vs. Reassessment — A Guide", desc: "Plain-language guide to the two routes: appealing a decision versus requesting a reassessment to stay on AISH — which one fits your situation, and the clock on each.", file: "/pdfs/aish-adap/plain-language/Appeal_vs_Reassessment_Guide_June2026.pdf", released: "2026-06-03" },
  { cat: "plain", title: "Bill 12, Section 6 — Plain Language Breakdown", desc: "What Section 6 of Bill 12 actually does, in plain language — the legislative change behind the AISH-to-ADAP transition, read line by line and explained for non-lawyers.", file: "/pdfs/aish-adap/plain-language/Bill12_Section6_Plain_Language_Breakdown.pdf", released: "2026-06-20" },
  { cat: "plain", title: "Regulation AR 96/2026 — Plain Language Breakdown", desc: "The ADAP regulation (AR 96/2026) translated out of legal language — what the rule says, what it changes, and what it means for AISH recipients being moved to ADAP.", file: "/pdfs/aish-adap/plain-language/AR96-2026_Plain_Language_Breakdown.pdf", released: "2026-06-20" },

  // Legal
  { cat: "legal", title: "Charter Constitutional Analysis", desc: "Charter analysis of the AISH-to-ADAP transition prepared in legal-style format.", file: "/pdfs/aish-adap/legalese/ADSB_Charter_Constitutional_Analysis_Legal.pdf" },
  { cat: "legal", title: "Employment Assumption — Policy & Legal", desc: "Policy and legal analysis of the employment-first framing inside ADAP.", file: "/pdfs/aish-adap/legalese/ADSB_Employment_Assumption_Policy_Legal.pdf" },
  { cat: "legal", title: "ADAP Data Analysis", desc: "Data analysis of the ADAP program — what the numbers say vs. what the program literature says.", file: "/pdfs/aish-adap/legalese/ADAP_DATA_Analysis_.pdf" },
  { cat: "legal", title: "Sorochan Heritage Fund Analysis", desc: "Heritage Fund analysis prepared by Gavin Sorochan, integrated into the campaign record.", file: "/pdfs/aish-adap/legalese/ADSB_Sorochan_Heritage_Fund_Analysis.pdf" },
  { cat: "legal", title: "Sorochan-Knibbs Collaborative Synthesis", desc: "Co-authored synthesis document covering the federal jurisdiction argument and structural disability income portability.", file: "/pdfs/aish-adap/legalese/Sorochan_Knibbs_Collaborative_Synthesis.pdf" },

  // Sourced briefs
  { cat: "briefs", title: "The Contractor Record — Serco and AKG (v2)", desc: "What coroners, courts, ombudsmen, inspectorates, auditors general, parliamentary committees and human rights bodies have found about the two companies now delivering Alberta's disability employment services — Serco Canada in the south ($50.9M) and AKG Canada in the north ($47.0M). Every item states which legal entity it attaches to, whether an adverse finding was actually made, and whether the person was established to be disabled; findings favourable to the companies are recorded alongside findings against them, and fifteen matters commonly attributed to these companies are listed at Part 6 with the reason each was excluded. The AKG result is a genuine negative and is stated as one: a search across sixteen official databases, including the full 3,673-record disability services enforcement register, found no adverse finding against any AKG entity. Includes the closest comparison available — Serco has assessed disabled people's benefit entitlement in South West England since September 2024 — and the Australian finding that when contractual penalties lapsed for six months, conditions deteriorated and people could not access health services. It does not allege that any of this has happened in Alberta or that it will. Second version, July 2026; corrects four statements in the first. Content note: this document discusses deaths in custody and detention.", file: "/pdfs/aish-adap/july-2026-docs/The_Contractor_Record_Serco_AKG_v2_July2026.pdf", released: "2026-07-18" },
  { cat: "briefs", title: "The AISH-to-ADAP Legal Package", desc: "A four-part legal package on the transition, with a cover letter to send it under: a draft Charter challenge (ss. 7 and 15), a draft UN CRPD submission, a draft Alberta Human Rights complaint, and the Comparative Evidence of Harm dossier that the three rest on. The drafts are working templates for counsel \u2014 not legal advice. See the Legal Package section for all five documents. (Content note: the dossier discusses suicide and death.)", file: "/pdfs/aish-adap/july-challenge/0_Cover_Letter_ADSB.pdf", released: "2026-07-16" },
  { cat: "briefs", title: "What the Law Says", desc: "An ADSB plain reading of what the ADAP rules actually say \u2014 the regulation's own words on eligibility, the duty to report your employment, and the powers it hands the program, set out so you can see the text itself rather than the brochure version of it. Sourced to the regulation.", file: "/pdfs/aish-adap/july-2026-docs/ADSB_What_The_Law_Says_July2026.pdf", released: "2026-07-14" },
  { cat: "plain", title: "UPDATED \u2014 Your Health Card and Your Coverage \u2014 What To Do Before an Appointment, and Letters To Send If It Goes Wrong", desc: "Alberta health cards changed on July 2, 2026. Cards issued since then carry an expiry date, and where a personal health number is printed on a driver\'s licence or ID card, the health registration runs on the licence date. Many people are still holding older paper cards with no expiry date printed on them at all, and nothing published says what those cards are \u2014 not that they are invalid, and nobody has said that either. The question is with the government in writing. In the meantime this is how to avoid finding out at a desk with a prescription in your hand. Three things are settled: your personal health number is yours for life and is never reissued; what can lapse is your registration, which is a separate thing; and emergency care is never refused, though you can still be billed for it if your registration has lapsed. Includes what to say at a desk if your card is questioned, what not to do, what to write down before you leave the building, and two fill-in letters \u2014 one to Alberta Health asking for written confirmation of your coverage status, and one to the clinic asking them to hold the account without collection activity while that question is answered. Do not write your personal health number on the form; add it by hand after printing.", file: "/pdfs/aish-adap/fillable/september-2026-updates/Fillable_Health_Card_Coverage_Letters_August2026_with_guide.pdf", released: "2026-09-13" },
  { cat: "briefs", title: "They Can Put Someone Else In Charge Of Your Money \u2014 The Financial Administrator Power", desc: "A community member flagged a write-up claiming the new regulation lets a director appoint someone to manage your benefit without asking you. We do not repeat advocacy pieces as fact, so we went to the regulation and checked. The core claim holds up word for word. AR 96/2026 s.17(1) says a director may appoint a financial administrator to administer all or part of a client\'s benefit without the client\'s consent. The part that should worry you most is s.17(2): the regulation grants the power but leaves the process and criteria to be determined by the Minister, so the safeguards live in an order the public cannot easily read \u2014 you cannot hold a decision against a standard you are not allowed to see. Section 18 requires the administrator to act in your best interests and keep records, but they report to the director, not to you. And s.19 is the sharp edge: an appointment can be revoked by the client only if it was made by consent in the first place. If it was imposed without your consent, it ends when a director decides it is no longer needed, not when you do. Includes what to ask for in writing the moment you are told this is happening. Verified against the King\'s Printer consolidation, August 31, 2026.", file: "/pdfs/aish-adap/august-2026-docs/ADSB_Financial_Administrator_No_Consent_2026.pdf", released: "2026-08-31" },
  { cat: "briefs", title: "The Rule That Raises Your Rent Is Now Law \u2014 Found, Filed and Dated", desc: "For weeks we watched for the instrument that would let the Canada Child Benefit and the Alberta Child and Family Benefit be counted as income when rent in social housing is set. It has been found and verified in the government\'s own Gazette: Alberta Regulation 180/2026, made by Ministerial Order 2026-018, made June 29, filed July 9, published July 31, 2026, in force January 1, 2027. What it actually does is wider than the announcement suggested. It lets the Minister count any income not included in line 15000 of your Notice of Assessment \u2014 the total income line \u2014 which reaches exactly the money that does not appear on a tax return. That phrase has no other purpose. And it names no benefit at all, so the decision to count a specific one need not be filed, published or indexed anywhere: there is no second rule to watch for. Rent is 30 per cent of household income, so as a rough guide about $30 a month more rent for every $100 counted. The same regulation quietly did two other things on the same date: it removed government-sponsored refugees and people with a pending claim from the named eligible group for community housing, and it set a minimum rent floor limiting reductions some seniors previously received. The fight is no longer to stop the rule; it is to watch how the discretion gets used. The first sign will be a rent notice, not a law.", file: "/pdfs/aish-adap/august-2026-docs/ADSB_Housing_Rent_Rule_Now_Law_2026.pdf", released: "2026-08-31" },
  { cat: "briefs", title: "Who Hears Your ADAP Medical Appeal \u2014 The Medical Appeal Panel Members", desc: "If your ADAP medical eligibility is denied, or a director refuses to refer you to AISH, that decision can be appealed to the Medical Appeal Panel. This sets out who currently sits on it. Fifteen members \u2014 a Chair, two Vice-Chairs and twelve members \u2014 all appointed effective July 2, 2026 by Ministerial Order, with terms running to May 31, 2029. Knowing who is on it is not about naming anyone: these are government appointments already on the public record, and anyone heading into an appeal is entitled to know who staffs the body deciding it. Also sets out the limit we have verified before \u2014 a denial by the AISH Medical Review Panel is final and cannot be appealed, but the ADAP medical decision and the refuse-to-refer decision can \u2014 and what to do if you are appealing, including your right to raise a conflict of interest and the fact that the appeal is decided on documentation. Retrieved from the Government of Alberta List of Public Agencies, August 31, 2026.", file: "/pdfs/aish-adap/august-2026-docs/ADSB_Medical_Appeal_Panel_Members_2026.pdf", released: "2026-08-31" },
  { cat: "briefs", title: "What You Can Appeal \u2014 August 2026 (replaces the July edition)", desc: "Which decisions carry a right of appeal under AISH and ADAP and which do not \u2014 where the appeal door is open, where the regulation closes it, and how the no-deadline reassessment route fits alongside it. This replaces the July 2026 edition, which we took down and said so publicly: that version reproduced an exemption list built from a copy of the regulation that had not been updated since 2022, so the list it carried was out of date. This edition is rebuilt against the current regulation. If you relied on the July version for anything, read this one instead, and reach out to us if you need help working out what changed for your own situation. A companion to \u201cWhat the Law Says.\u201d", file: "/pdfs/aish-adap/august-2026-docs/ADSB_What_You_Can_Appeal_August2026.pdf", released: "2026-08-19" },
  { cat: "briefs", title: "The CPP-D Bind", desc: "The bind facing people who receive CPP Disability: the federal system finds you \u201csevere and prolonged\u201d and unable to work, while Alberta moves you to a program built around employment. Two governments, two contradictory findings about the same body \u2014 and the person caught between them. Sourced analysis of what the CPP-D approval should mean for an AISH reassessment.", file: "/pdfs/aish-adap/july-2026-docs/ADSB_The_CPPD_Bind_July2026.pdf", released: "2026-07-10" },
  { cat: "briefs", title: "AISH vs. ADAP — Key Features, Verified", desc: "A side-by-side of the key features of AISH and ADAP \u2014 payment amounts, earnings exemptions, the transition top-up and its end date, clawbacks, and who stays on AISH \u2014 with every figure checked against the government's own sources. The at-a-glance reference for what actually changed, current to July 2026.", file: "/pdfs/aish-adap/july-2026-docs/AISH_ADAP_Key_Features_Verified_July2026.pdf", released: "2026-07-05" },
  { cat: "briefs", title: "ADAP Contractor Forensic Chronology — Public Edition", desc: "Who got hired to run ADAP's employment side, where they're from, and how they got the job \u2014 followed through the public record. The private multinationals behind the program, the platform underneath it, and the money trail, laid out as a sourced timeline anyone can check.", file: "/pdfs/aish-adap/july-2026-docs/ADAP_Contractor_Forensic_Chronology_Public_June2026.pdf", released: "2026-06-28" },
  { cat: "briefs", title: "ADAP Contractor Forensic Chronology — Auditor General Companion", desc: "The same contractor chronology, prepared as a companion for the Auditor General \u2014 a referral-ready version setting out the procurement and accountability questions the public record raises about who runs ADAP's employment services and how the contracts were awarded.", file: "/pdfs/aish-adap/july-2026-docs/ADAP_Contractor_Forensic_Chronology_AG_Companion_June2026.pdf", released: "2026-06-28" },
  { cat: "briefs", title: "ADAP Contractor Timeline — Graphic", desc: "The contractor chronology as a single visual timeline \u2014 the at-a-glance version of who was hired to run ADAP and when, for sharing and quick reference.", file: "/pdfs/aish-adap/july-2026-docs/ADAP_Contractor_Timeline_Graphic_June2026.pdf", released: "2026-06-28" },
  { cat: "briefs", title: "AISH Media Pitch 2026", desc: "Standalone media pitch document. Three story angles, sourced statistics, contact line.", file: "/pdfs/aish-adap/sourced-briefs/AISH_Media_Pitch_2026.pdf" },
  { cat: "briefs", title: "AISH Campaign Kit 2026", desc: "Standalone campaign-kit version. Email templates, rollout timeline, distribution playbook.", file: "/pdfs/aish-adap/sourced-briefs/AISH_Campaign_Kit_2026.pdf" },
  { cat: "briefs", title: "Intergenerational Contradiction Report", desc: "How disability supports being cut today produce the next generation's outcomes — sourced.", file: "/pdfs/aish-adap/sourced-briefs/AISH_Intergenerational_Contradiction_Report_2026.pdf" },
  { cat: "briefs", title: "Fiscal Hypocrisy — Sourced Addendum", desc: "Government's own fiscal claims, held against its own published figures.", file: "/pdfs/aish-adap/sourced-briefs/Fiscal_Hypocrisy_Addendum_SOURCED.pdf" },
  { cat: "briefs", title: "Job Postings Addendum (April 6, 2026)", desc: "Government job postings that contradict the labour market story being told to ADAP recipients.", file: "/pdfs/aish-adap/sourced-briefs/JobPostings_Addendum_April6_2026.pdf" },
  { cat: "briefs", title: "Alberta Daycare Barriers — Research Analysis", desc: "Analysis of daycare access barriers and how they intersect with disability income and FSCD/PDD service gaps.", file: "/pdfs/aish-adap/sourced-briefs/Alberta_Daycare_Barriers_Research_Analysis.pdf" },
  { cat: "briefs", title: "Consultation Gap Rebuttal", desc: "Direct rebuttal of the government's consultation claim — what consultation actually happened, and what didn't.", file: "/pdfs/aish-adap/consultation-gap-rebuttal/Consultation_Gap_Rebuttal_April2026.pdf" },
  { cat: "briefs", title: "Easier for Whom? The Alberta.ca Account", desc: "The alberta.ca account requirement and what it costs disabled Albertans trying to file an ATIA personal information request. Filed institutionally May 2026.", file: "/pdfs/aish-adap/sourced-briefs/ADSB_Easier_For_Whom_AlbertaCa_Account_May2026.pdf" },
  { cat: "briefs", title: "Promised Supports, Shifted Responsibility", desc: "ADAP expects recipients to work — but the supports that make work possible (transportation, childcare, mental-health help, delivered through the $185M WorkFirst Alberta program) are described everywhere as supports that “can be provided,” never as guaranteed entitlements, with childcare capacity that does not yet exist. A firm work obligation set against discretionary supports. Sourced, with practical advice: request transportation supports and DRES by name and get every commitment recorded in writing on your file.", file: "/pdfs/aish-adap/may-2026-adap/ADSB_Promised_Supports_Shifted_Responsibility.pdf", released: "2026-06-06" },

  // New ADSB docs
  { cat: "may2026", title: "Who Made the Determination?", desc: "A letter changed your AISH status. The government says no decision was made. Both cannot be true — and either answer is a problem. Administrative-law analysis of the AISH-to-ADAP placement letters. The fork: either a determination was made (then who, under what authority, and how is it appealed?), or no determination was made (in which case the program status of roughly 50,000 disabled Albertans was altered without one). Includes the specific written question every recipient is entitled to put to the office that issued their letter.", file: "/pdfs/aish-adap/may-2026-adap/ADSB_Who_Made_The_Determination_May2026.pdf", released: "2026-05-30" },
  { cat: "may2026", title: "ADAP Is Welfare-to-Work for Disabled Albertans", desc: "Structural analysis of the architecture under ADAP's language. Strip away the framing and what remains is the importation of Alberta's existing welfare-to-work system — the Income Support employability tiers (Expected to Work / Barriers to Full Employment) — onto disability income. Maps Income Support's conditional-payment mechanism onto ADAP's service-navigator apparatus, documents the contradiction at the centre (AISH eligibility is defined as inability to work; ADAP is built around employment activation), and explains why \"they'll change the criteria\" is structurally true, not just anecdotally.", file: "/pdfs/aish-adap/may-2026-adap/ADSB_ADAP_Welfare_to_Work_May2026.pdf", released: "2026-05-30" },
  { cat: "may2026", title: "Cut From the Top — ADAP and Canada's 2025 Disability-Poverty Record", desc: "Tests the government's \"among the highest in the country\" claim against the Disability Poverty Report Card 2025 (Campaign 2000 + Disability Without Poverty, drawing on Statistics Canada and Maytree). AISH was actually the highest provincial disability income in Canada ($1,978/month all-in) and one of only two programs that lifted a single recipient clear of deep poverty. ADAP's permanent $1,740 sits below the deep-poverty line in both Calgary and Edmonton. Alberta is moving roughly 50,000 recipients off the highest disability income in the country, onto a rate the country's own poverty measure places in deep poverty.", file: "/pdfs/aish-adap/may-2026-adap/ADSB_Cut_From_The_Top_May2026.pdf", released: "2026-05-30" },
  { cat: "may2026", title: "The Government Said PDD Was Exempt. Then It Wasn't.", desc: "A documented breach of the May 12, 2026 ADAP placement criteria. The first auto-retention category named in the government's fact sheet was Persons with Developmental Disabilities (PDD) — approximately 30,000 Albertans expected to remain on AISH. Within fifteen days, three PDD-eligible Albertans documented being transitioned to ADAP anyway. One photographed the placement letter. A second was told by AISH staff they were getting \"a lot of calls about this.\" A third documented a live phone call (viewed ~1,700 times in 37 minutes) in which staff denied that the published exemption exists at all. The breach is operational, documented, and ongoing.", file: "/pdfs/aish-adap/may-2026-adap/ADSB_PDD_Was_Exempt_Then_It_Wasnt_May2026.pdf", released: "2026-05-28" },
  { cat: "new", title: "The \"Not In Force\" Pattern — Legal Memo", desc: "A legal memo documenting the pattern of people being told they cannot appeal under rules that were not yet in force before July 2 \u2014 the timing problem at the heart of the transition, set out for lawyers and advocates.", file: "/pdfs/aish-adap/new-adsb-docs/AISH_ADAP_Not_In_Force_Pattern_LegalMemo_June2026.pdf", released: "2026-07-05" },
  { cat: "new", title: "AISH vs. ADAP — Cheat Sheet", desc: "A one-page quick-reference comparing AISH and ADAP \u2014 the key numbers and rules at a glance, for fast answers.", file: "/pdfs/aish-adap/new-adsb-docs/AISH_vs_ADAP_Cheat_Sheet.pdf", released: "2026-07-05" },
  { cat: "new", title: "AISH vs. ADAP — Language Deep Dive", desc: "A close reading of how AISH and ADAP are described in the government's own words \u2014 the language shifts that change what the programs actually promise.", file: "/pdfs/aish-adap/new-adsb-docs/AISH_vs_ADAP_Language_Deep_Dive.pdf", released: "2026-07-05" },
  { cat: "new", title: "AR 96/2026 — Key Sections Highlighted", desc: "The ADAP regulation (AR 96/2026) with its key sections marked and highlighted \u2014 the provisions that matter most, pulled out so you don't have to hunt for them.", file: "/pdfs/aish-adap/new-adsb-docs/AR96-2026_Key_Sections_Highlighted.pdf", released: "2026-07-05" },
  { cat: "new", title: "Bill 12, Section 6 — Key Provisions Highlighted", desc: "Bill 12, Section 6 (the legislative change behind the transition) with its key provisions marked and highlighted for quick reference.", file: "/pdfs/aish-adap/new-adsb-docs/Bill12_Section6_Key_Provisions_Highlighted.pdf", released: "2026-07-05" },
  { cat: "new", title: "73 Reviews a Day", desc: "What it would take to actually re-review 79,290 cases by July 1, 2026 — and what it doesn't take.", file: "/pdfs/aish-adap/new-adsb-docs/ADSB_73_Reviews_A_Day_April2026.pdf" },
  { cat: "may2026", title: "Do You Know Your New Minister? — Nathan Neudorf", desc: "Documented public record of Nathan Neudorf, sworn in as Minister of Assisted Living and Social Services on May 21, 2026 — 41 days before mandatory ADAP transition. Eight pages, fully sourced to The Narwhal, CBC News, Lethbridge Herald, Elections Alberta, and the Minister's own published statements. Companion to the April 2026 Jason Nixon background file (Report 01). Five incidents documented: the AESO renewables pause attribution, the Pembina report dismissals, the 40% land restriction, the inactive recall campaign, and the May 9 ADAP op-ed.", file: "/pdfs/aish-adap/may-2026-adap/ADSB_Do_You_Know_Minister_Neudorf.pdf", released: "2026-05-22" },
  { cat: "may2026", title: "Do You Know Your Minister? — Jason Nixon (Updated)", desc: "May 2026 standalone update on Jason Nixon, promoted to President of Treasury Board and Minister of Finance on May 21, 2026 — 41 days before the ADAP transition he designed. Companion to the new Neudorf background file. The original April 2026 Report 01 stays on the record as Nixon's ALSS-era documentation; this is the post-shuffle update.", file: "/pdfs/aish-adap/may-2026-adap/ADSB_Do_You_Know_Minister_Nixon.pdf", released: "2026-05-23" },
  { cat: "may2026", title: "Neudorf — Print-Ready Poster (PDF)", desc: "Single-page print-ready PDF of the Minister Neudorf accountability poster. Five incidents on one page, sourced. Designed for bulletin boards, kitchen tables, and printers. The PNG thumbnail of this poster appears in the Flyers section above.", file: "/pdfs/aish-adap/may-2026-adap/ADSB_Do_You_Know_Neudorf_Flyer.pdf", released: "2026-05-23" },
  { cat: "may2026", title: "Nixon — Print-Ready Poster (PDF)", desc: "Single-page print-ready PDF of the Minister Nixon accountability poster, updated for the cabinet shuffle. The PNG thumbnail appears in the Flyers section above.", file: "/pdfs/aish-adap/may-2026-adap/ADSB_Do_You_Know_Nixon_Flyer.pdf", released: "2026-05-23" },
  { cat: "may2026", title: "Income Crossover Analysis — Revised Edition (May 2026)", desc: "Revised on the government's own published numbers. Incorporates the May 12, 2026 ADAP Fact Sheet, adds the 88% cohabitation rule household-income analysis (up to $14,611/year loss for two-recipient households once the CDB clawback is layered on), and confirms the April 2026 modelling against the government's now-published rules. Cohabitation analysis contributed by Jon Auger (Rising Contributor).", file: "/pdfs/aish-adap/new-adsb-docs/ADSB_Income_Crossover_Analysis_RevisedMay2026.pdf", released: "2026-05-21" },
  { cat: "may2026", title: "What's On The Shelf — Income, Exposure, and the Disability Community's Food Supply", desc: "A documentation piece extending the campaign's structural analysis to the food supply. The argument is narrow and sourced: AISH and ADAP income levels force consumption patterns that concentrate exposure to documented contaminants — heavy metals in rice and rice-based products, synthetic dyes regulated more strictly in comparable jurisdictions, additives associated with neurodevelopmental and behavioural effects — in the disability cohort the income framework defines. Not a piece about food choices. A piece about how disability income policy structurally allocates exposure burden to the population it serves. The shelf is what is on the shelf. The question of who lives on what the shelf contains is a question of income, not of choice.", file: "/pdfs/aish-adap/may-2026-adap/Whats_On_The_Shelf_May2026.pdf", released: "2026-05-28" },
  { cat: "may2026", title: "The Access Gap — The $200 Trap", desc: "How Alberta deducts $200 a month for the federal Canada Disability Benefit — including from people who never receive it — while removing the caseworkers who used to help them reach it. The DTC gateway needs a physician's signature in a province where 650,000 people have no family doctor, with unregulated fees as high as $700; the $200 penalty applies before any benefit is approved, and even if it is denied; and the government's fee 'help' is a loan the recipient repays. Third in the Access Gap series, companion to Penalized for Non-Ability.", file: "/pdfs/aish-adap/may-2026-adap/Access_Gap_The_200_Trap_May2026.pdf" },
  { cat: "may2026", title: "Appeal or Reassess? Know Which One You Need", desc: "Plain-language guide to two routes with two different clocks. Reassessment is the no-deadline route to keep AISH; appeal is the 30-day route to challenge a decision — and the right to contest the move as an AISH decision closes July 2, 2026. Explains how to read your letter to tell which one your situation needs, and what to do before the window shuts.", file: "/pdfs/aish-adap/may-2026-adap/Appeal_or_Reassess_PlainLanguage_June2026.pdf" },
  { cat: "may2026", title: "Designed Based on Input?", desc: "Government-facing evidentiary brief setting the claim that ADAP was 'thoughtfully designed based on input from Albertans with disabilities' beside the public record of that consultation — an engagement page rewritten into an archive within a week of closing, its survey end date quietly changed, frozen on 'results under review' for 206 days through the legislative period it was said to inform, then blocked from independent archiving. On May 12, 2026 the regulation, the input claim, and the transition letters all landed on one day.", file: "/pdfs/aish-adap/may-2026-adap/ADSB_Designed_Based_On_Input_June2026.pdf" },
  { cat: "may2026", title: "The Heritage Fund — A Record of Choices", desc: "Fiscal analysis from the government's own numbers: in the same years it cut, clawed back, and restructured disability income, Alberta deposited billions into the Heritage Savings Trust Fund, kept the rule retaining every dollar it earns, built a Crown corporation to govern it, and reaffirmed a $250 billion by 2050 target it says holds with no new deposits — while moving about 50,000 disabled Albertans onto a lower benefit. Not an argument to raid the Fund; a record of priorities.", file: "/pdfs/aish-adap/may-2026-adap/ADSB_Heritage_Fund_Choices_June2026.pdf" },
  { cat: "may2026", title: "Paid to Govern, Paid to Survive", desc: "What Alberta pays the people who govern, set beside what it provides the disabled Albertans it governs. The same statute — Bill 12 — added a $6,000/year allowance for eight MLAs effective June 1, 2026 and cut roughly 79,000 disabled Albertans by $200/month effective July 1, with no right to appeal the move. The pay gap, the rent math, the 54-day legislative year, an 89% jump in administration cost to deliver a smaller benefit, and the government’s own travel-and-expense disclosure — all sourced.", file: "/pdfs/aish-adap/may-2026-adap/ADSB_Paid_To_Govern_Paid_To_Survive.pdf", released: "2026-06-03" },
  { cat: "new", title: "Income Crossover Analysis — Original Edition (April 2026)", desc: "The predecessor document. Written before the government published full ADAP rules, this is the original modelling — Model A and Model B — that the May 2026 revision builds on. Kept on the record for the methodology and the audit trail: the math was done with the data available, and when the May 12, 2026 fact sheet was published, the anchor figures held.", file: "/pdfs/aish-adap/new-adsb-docs/ADSB_Income_Crossover_Analysis_April2026.pdf" },
  { cat: "new", title: "Structural Cage — Expanded", desc: "The expanded version of the structural-cage argument, with the federal-jurisdiction extension.", file: "/pdfs/aish-adap/new-adsb-docs/ADSB_Structural_Cage_Expanded_April2026.pdf" },
  { cat: "new", title: "The Core Findings — Point Form", desc: "Every key finding from the campaign in one quick-reference point-form document.", file: "/pdfs/aish-adap/new-adsb-docs/ADSB_The_Core_Findings_Point_Form.pdf" },
  { cat: "new", title: "Financial Analysis — Community Edition", desc: "Community-facing version of the financial analysis. Plain-language format.", file: "/pdfs/aish-adap/new-adsb-docs/ADSB_Financial_Analysis_Community_Version_April2026.pdf" },
  { cat: "new", title: "Health Benefits Erosion — Community Edition", desc: "Community-facing version of the health benefits erosion analysis.", file: "/pdfs/aish-adap/new-adsb-docs/ADSB_Health_Benefits_Erosion_Community_Edition_April2026.pdf" },
  { cat: "new", title: "Practical Action Guide — Community Edition", desc: "Community-facing version of the practical action guide.", file: "/pdfs/aish-adap/new-adsb-docs/ADSB_Practical_Action_Guide_Community_Edition_April2026.pdf" },

  // Information asymmetry
  { cat: "info", title: "The Premier's Words and the Record", desc: "Public statements made about the AISH-to-ADAP changes, set beside the documented record \u2014 the regulations, the figures, and the official sources \u2014 so you can compare what was said with what the paper trail shows. Every claim is sourced; you can check each one yourself.", file: "/pdfs/aish-adap/july-2026-docs/The_Premiers_Words_And_The_Record_June2026.pdf", released: "2026-07-05" },
  { cat: "info", title: "Warmth, Stick, Law — Three Documents, One Move", desc: "The ADAP move letter read word by word, set beside the friendly brochure and the regulation itself \u2014 so you can see how the tone shifts depending on which document you're reading. The warm version, the disciplinary version, and the binding legal version of the same change, side by side. Don't let gentle wording convince you the rules are softer than they are.", file: "/pdfs/aish-adap/july-2026-docs/ADAP_Warmth_Stick_Law_Three_Documents.pdf", released: "2026-06-26" },
  { cat: "info", title: "Information Asymmetry — Report", desc: "What disabled Albertans are being asked to decide without the information they need to decide it. Information asymmetry as the modern form of paternalism.", file: "/pdfs/aish-adap/information-asymmetry/0_Information_Asymmetry_Report.pdf" },
  { cat: "info", title: "Information Asymmetry — Plain Language", desc: "Plain-language companion document.", file: "/pdfs/aish-adap/information-asymmetry/1_Information_Asymmetry_Plain_Language_Companion.pdf" },

  // The Access Gap (companion pair to Information Asymmetry)
  { cat: "access", title: "The Access Gap — Penalized for Non-Ability", desc: "Long-form evidentiary report. How federal and Alberta government systems are structurally inaccessible to the disability community they were built to serve — and what happens when the people most affected cannot navigate the very forms that determine whether their income continues. Companion to the Information Asymmetry Report: that one covers the information gap, this one covers the access gap.", file: "/pdfs/aish-adap/access-gap/Access_Gap_Penalized_for_NonAbility.pdf" },
  { cat: "access", title: "The Access Gap — Plain Language", desc: "Plain-language companion to the long-form Access Gap report. 12 pages, illustrated. Designed for low-literacy and cognitive-access readers, and for anyone who supports a person navigating these systems.", file: "/pdfs/aish-adap/access-gap/Access_Gap_Plain_Language.pdf", extra: 'Individual illustrations also available in <a href="#flyers">Flyers</a> — free for protest signs, social posts, personal use.' },
  { cat: "wda", title: "What Disability Actually Means", desc: "Reference-grade public education document on what cognitive, mental, physical, intellectual, congenital, and acquired disabilities actually are — what they look like, what they hinder, who they affect — and what AISH and the wider Alberta disability system does and does not provide for the 79,290 Albertans who depend on it. 36 pages, fully sourced.", file: "/pdfs/aish-adap/what-disability-actually-means/What_Disability_Actually_Means.pdf" },
  { cat: "wda", title: "What Disability Actually Means — Plain Language", desc: "Plain-language companion to the 36-page reference document. 18 pages, illustrated. Built on the closing argument: it takes one accident, one diagnosis. Disability does not discriminate.", file: "/pdfs/aish-adap/what-disability-actually-means/What_Disability_Actually_Means_Plain_Language.pdf", extra: 'Individual illustrations also available in <a href="#flyers">Flyers</a> — free for protest signs, social posts, personal use.' },

  // Building Up — Alberta Accessibility and Inclusion Blueprint
  { cat: "building", title: "Building Up — One-Page Introduction", desc: "Plain-language entry point. What Building Up is, what it asks for, why it reads the way it does. One page. Read this first.", file: "/pdfs/aish-adap/building-up/ADSB_BuildingUp_OnePage_Introduction_May2026.pdf" },
  { cat: "building", title: "Building Up — What This Would Mean for Me", desc: "Plain-language companion. Eight everyday scenarios — episodic, fluctuating, invisible, intersecting — translated from the legislative framework into what it could mean in lived experience. Not a paraphrase. A parallel resource.", file: "/pdfs/aish-adap/building-up/ADSB_BuildingUp_What_This_Means_For_Me_May2026.pdf" },
  { cat: "building", title: "Part 1 — Section 1.1", desc: "Foundational definitions and scope of the proposed legislation.", file: "/pdfs/aish-adap/building-up/Building_Up_Part1_Section1.1.pdf" },
  { cat: "building", title: "Part 1 — Section 1.2", desc: "Substantive equality framework.", file: "/pdfs/aish-adap/building-up/Building_Up_Part1_Section1.2.pdf" },
  { cat: "building", title: "Part 1 — Section 1.3", desc: "Social model of disability — the shift from medical-model gatekeeping.", file: "/pdfs/aish-adap/building-up/Building_Up_Part1_Section1.3.pdf" },
  { cat: "building", title: "Part 1 — Section 1.3a", desc: "Section 1.3 amendment — extended treatment of social-model framing.", file: "/pdfs/aish-adap/building-up/Building_Up_Part1_Section1.3a.pdf" },
  { cat: "building", title: "Part 1 — Section 1.4", desc: "AISH eligibility framework, severity-and-permanence threshold, and the gap.", file: "/pdfs/aish-adap/building-up/Building_Up_Part1_Section1.4.pdf" },
  { cat: "building", title: "Part 1 — Section 1.5", desc: "Mental health disability and episodic conditions under the proposed framework.", file: "/pdfs/aish-adap/building-up/Building_Up_Part1_Section1.5.pdf" },
  { cat: "building", title: "Part 1 — Section 1.6", desc: "Invisible disability and the operational implications of recognition.", file: "/pdfs/aish-adap/building-up/Building_Up_Part1_Section1.6.pdf" },
  { cat: "building", title: "Part 1 — Section 1.7", desc: "Intersecting identities and how disability operates across them.", file: "/pdfs/aish-adap/building-up/Building_Up_Part1_Section1.7.pdf" },
  { cat: "building", title: "Part 1 — Section 1.8", desc: "International human rights framework — UN CRPD operational integration.", file: "/pdfs/aish-adap/building-up/Building_Up_Part1_Section1.8.pdf" },
  { cat: "building", title: "Part 1 — Section 1.9", desc: "Federal accessibility framework — Accessible Canada Act and provincial alignment.", file: "/pdfs/aish-adap/building-up/Building_Up_Part1_Section1.9.pdf" },
  { cat: "building", title: "Part 1 — Section 1.10", desc: "Constitutional foundations — Charter Section 15 and substantive equality.", file: "/pdfs/aish-adap/building-up/Building_Up_Part1_Section1.10.pdf" },
  { cat: "building", title: "Part 1 — Source Index", desc: "All sources cited in Part 1, organized by section.", file: "/pdfs/aish-adap/building-up/Building_Up_Part1_SourceIndex.pdf" },
  { cat: "building", title: "Part 2 — Section 2.1", desc: "Categorical-program architecture vs. substantive-standards architecture.", file: "/pdfs/aish-adap/building-up/Building_Up_Part2_Section2.1.pdf" },
  { cat: "building", title: "Part 2 — Section 2.2", desc: "AISH operational analysis — what the program does and does not deliver.", file: "/pdfs/aish-adap/building-up/Building_Up_Part2_Section2.2.pdf" },
  { cat: "building", title: "Part 2 — Section 2.3", desc: "PDD operational analysis — eligibility framework and access barriers.", file: "/pdfs/aish-adap/building-up/Building_Up_Part2_Section2.3.pdf" },
  { cat: "building", title: "Part 2 — Section 2.4", desc: "FSCD operational analysis — children's services and the family burden.", file: "/pdfs/aish-adap/building-up/Building_Up_Part2_Section2.4.pdf" },
  { cat: "building", title: "Part 2 — Section 2.5", desc: "ADAP operational analysis — the July 2026 transition framework.", file: "/pdfs/aish-adap/building-up/Building_Up_Part2_Section2.5.pdf" },
  { cat: "building", title: "Part 2 — Section 2.6", desc: "Health benefits and prescription coverage operational gaps.", file: "/pdfs/aish-adap/building-up/Building_Up_Part2_Section2.6.pdf" },
  { cat: "building", title: "Part 2 — Section 2.7", desc: "Education and accessibility — inclusive education operational framework.", file: "/pdfs/aish-adap/building-up/Building_Up_Part2_Section2.7.pdf" },
  { cat: "building", title: "Part 2 — Section 2.7a", desc: "Section 2.7 amendment — extended treatment of inclusive education.", file: "/pdfs/aish-adap/building-up/Building_Up_Part2_Section2.7a.pdf" },
  { cat: "building", title: "Part 2 — Section 2.8", desc: "The substantive-standards architecture — what the proposed legislation operates within.", file: "/pdfs/aish-adap/building-up/Building_Up_Part2_Section2.8.pdf" },
  { cat: "building", title: "Part 2 — Source Index", desc: "All sources cited in Part 2, organized by section.", file: "/pdfs/aish-adap/building-up/Building_Up_Part2_SourceIndex.pdf" },
  { cat: "building", title: "Part 3 — Section 3.1", desc: "The substantive-equality principle in proposed legislative form.", file: "/pdfs/aish-adap/building-up/Building_Up_Part3_Section3.1.pdf" },
  { cat: "building", title: "Part 3 — Section 3.2", desc: "The definition of disability — operational provisions.", file: "/pdfs/aish-adap/building-up/Building_Up_Part3_Section3.2.pdf" },
  { cat: "building", title: "Part 3 — Section 3.3", desc: "The definition of barrier — operational provisions.", file: "/pdfs/aish-adap/building-up/Building_Up_Part3_Section3.3.pdf" },
  { cat: "building", title: "Part 3 — Section 3.4", desc: "The accessibility and inclusion duty — operational provisions.", file: "/pdfs/aish-adap/building-up/Building_Up_Part3_Section3.4.pdf" },
  { cat: "building", title: "Part 3 — Section 3.4 (Component 9)", desc: "Section 3.4 component nine — extended treatment of duty implementation.", file: "/pdfs/aish-adap/building-up/Building_Up_Part3_Section3.4_Component9.pdf" },
  { cat: "building", title: "Part 3 — Section 3.5", desc: "Consultation and engagement framework — operational provisions.", file: "/pdfs/aish-adap/building-up/Building_Up_Part3_Section3.5.pdf" },
  { cat: "building", title: "Part 3 — Section 3.6", desc: "Indigenous-disability provisions — Treaty 6, Treaty 7, Treaty 8, Métis Settlements.", file: "/pdfs/aish-adap/building-up/Building_Up_Part3_Section3.6.pdf" },
  { cat: "building", title: "Part 3 — Section 3.6 (Amendment)", desc: "Section 3.6 amendment — extended Indigenous-disability provisions.", file: "/pdfs/aish-adap/building-up/Building_Up_Part3_Section3.6_Amendment.pdf" },
  { cat: "building", title: "Part 3 — Section 3.7", desc: "Intersectional identity provisions — 2SLGBTQ+, racialized, newcomer disability.", file: "/pdfs/aish-adap/building-up/Building_Up_Part3_Section3.7.pdf" },
  { cat: "building", title: "Part 3 — Section 3.8", desc: "Enforcement and remedies — operational provisions.", file: "/pdfs/aish-adap/building-up/Building_Up_Part3_Section3.8.pdf" },
  { cat: "building", title: "Part 3 — Section 3.9", desc: "Implementation and transition provisions.", file: "/pdfs/aish-adap/building-up/Building_Up_Part3_Section3.9.pdf" },
  { cat: "building", title: "Part 3 — Section 3.10", desc: "Review, oversight, and accountability provisions.", file: "/pdfs/aish-adap/building-up/Building_Up_Part3_Section3.10.pdf" },
  { cat: "building", title: "Part 3 — Source Index", desc: "All sources cited in Part 3, organized by section.", file: "/pdfs/aish-adap/building-up/Building_Up_Part3_SourceIndex.pdf" },

  // The Cage Doesn't End
  { cat: "cage", title: "The Cage Doesn't End — Plain Language Guide", desc: "Plain-language version of the full series. Illustrated. 21 illustrations.", file: "/pdfs/aish-adap/cage-doesnt-end/ADSB_Cage_Doesnt_End_Plain_Language_Guide_May2026.pdf" },
  { cat: "cage", title: "Section 1.1", desc: "Opening — the structural cage and what it actually is.", file: "/pdfs/aish-adap/cage-doesnt-end/Cage_Doesnt_End_Section_1.1.pdf" },
  { cat: "cage", title: "Section 1.2", desc: "How the cage was built — administrative architecture.", file: "/pdfs/aish-adap/cage-doesnt-end/Cage_Doesnt_End_Section_1.2.pdf" },
  { cat: "cage", title: "Section 1.3", desc: "Income inadequacy as the first wall.", file: "/pdfs/aish-adap/cage-doesnt-end/Cage_Doesnt_End_Section_1.3.pdf" },
  { cat: "cage", title: "Section 1.4", desc: "Healthcare access as the second wall.", file: "/pdfs/aish-adap/cage-doesnt-end/Cage_Doesnt_End_Section_1.4.pdf" },
  { cat: "cage", title: "Section 1.5", desc: "Housing instability as the third wall.", file: "/pdfs/aish-adap/cage-doesnt-end/Cage_Doesnt_End_Section_1.5.pdf" },
  { cat: "cage", title: "Section 1.6", desc: "How the walls reinforce each other.", file: "/pdfs/aish-adap/cage-doesnt-end/Cage_Doesnt_End_Section_1.6.pdf" },
  { cat: "cage", title: "Section 2.1", desc: "Employment — the gate that's not actually open.", file: "/pdfs/aish-adap/cage-doesnt-end/Cage_Doesnt_End_Section_2.1.pdf" },
  { cat: "cage", title: "Section 2.2", desc: "Education and training — what the path actually requires.", file: "/pdfs/aish-adap/cage-doesnt-end/Cage_Doesnt_End_Section_2.2.pdf" },
  { cat: "cage", title: "Section 2.3", desc: "Transportation — the unspoken precondition.", file: "/pdfs/aish-adap/cage-doesnt-end/Cage_Doesnt_End_Section_2.3.pdf" },
  { cat: "cage", title: "Section 2.4", desc: "Caregiving and family burden as the displaced cost.", file: "/pdfs/aish-adap/cage-doesnt-end/Cage_Doesnt_End_Section_2.4.pdf" },
  { cat: "cage", title: "Section 2.5", desc: "Mental health and the compounding burden.", file: "/pdfs/aish-adap/cage-doesnt-end/Cage_Doesnt_End_Section_2.5.pdf" },
  { cat: "cage", title: "Section 2.6", desc: "Social isolation as a documented health outcome.", file: "/pdfs/aish-adap/cage-doesnt-end/Cage_Doesnt_End_Section_2.6.pdf" },
  { cat: "cage", title: "Section 2.7", desc: "Justice system contact and disability.", file: "/pdfs/aish-adap/cage-doesnt-end/Cage_Doesnt_End_Section_2.7.pdf" },
  { cat: "cage", title: "Section 2.8", desc: "End-of-life pressure and MAID under economic constraint.", file: "/pdfs/aish-adap/cage-doesnt-end/Cage_Doesnt_End_Section_2.8.pdf" },
  { cat: "cage", title: "Section 2.9", desc: "What the second tier of the cage costs in human terms.", file: "/pdfs/aish-adap/cage-doesnt-end/Cage_Doesnt_End_Section_2.9.pdf" },
  { cat: "cage", title: "Section 3.1", desc: "Intergenerational transmission — how the cage extends to the next generation.", file: "/pdfs/aish-adap/cage-doesnt-end/Cage_Doesnt_End_Section_3.1.pdf" },
  { cat: "cage", title: "Section 3.2", desc: "Children of disabled parents — documented outcomes.", file: "/pdfs/aish-adap/cage-doesnt-end/Cage_Doesnt_End_Section_3.2.pdf" },
  { cat: "cage", title: "Section 3.3", desc: "Disabled children of disabled parents — compounded barriers.", file: "/pdfs/aish-adap/cage-doesnt-end/Cage_Doesnt_End_Section_3.3.pdf" },
  { cat: "cage", title: "Section 3.4", desc: "What the data shows about the trajectory.", file: "/pdfs/aish-adap/cage-doesnt-end/Cage_Doesnt_End_Section_3.4.pdf" },
  { cat: "cage", title: "Section 4.1", desc: "What it would take to end the cage — structural change.", file: "/pdfs/aish-adap/cage-doesnt-end/Cage_Doesnt_End_Section_4.1.pdf" },
  { cat: "cage", title: "Section 4.2", desc: "Closing — the cage doesn't end on its own.", file: "/pdfs/aish-adap/cage-doesnt-end/Cage_Doesnt_End_Section_4.2.pdf" },
  { cat: "cage", title: "Source Index", desc: "All sources cited across the series, organized by section.", file: "/pdfs/aish-adap/cage-doesnt-end/Cage_Doesnt_End_Source_Index.pdf" },

  // Separation Risk Analysis
  { cat: "separation", title: "Separation Risk Analysis", desc: "If Alberta Separates: What Would Be Lost. A documentary analysis of sovereignty, foreign influence, and the stakes for the disability community. Grounded in publicly documented facts — APP-Trump meetings, $500B credit request, the April 2026 voter list breach, and what the disability community would lose under a constitutional reset. Connects to House of Commons petition e-7340.", file: "/pdfs/aish-adap/separation-risk/ADSB_Separation_Risk_Analysis_May2026.pdf" },
  { cat: "consent", title: "Consent Was Never the Point — Final Edition (June 2026)", desc: "The full historical analysis tracing Alberta's eugenic inheritance — from the 1928 Sexual Sterilization Act forward — to the institutional rebuild underway in Canadian disability policy today (1928–present). 97 pages; the canonical, complete edition.", file: "/pdfs/aish-adap/modern-day-eugenics/Consent_Was_Never_the_Point_FINAL_June2026.pdf" },
  { cat: "consent", title: "Consent Was Never the Point — Plain Language Guide", desc: "Plain-language companion to the series — the same history and argument in accessible language.", file: "/pdfs/aish-adap/modern-day-eugenics/Consent_Was_Never_the_Point_Plain_Language_Guide.pdf" },
  { cat: "consent", title: "Consent Was Never the Point — Addendum: The Architecture Returns", desc: "Addendum extending the analysis to the present-day disability-policy architecture.", file: "/pdfs/aish-adap/modern-day-eugenics/Consent_Was_Never_the_Point_ADDENDUM_The_Architecture_Returns_May2026.pdf" },
  { cat: "consent", title: "Consent Was Never the Point — Complete Edition (May 2026)", desc: "The complete May 2026 edition of the series, preserved as the prior full version.", file: "/pdfs/aish-adap/modern-day-eugenics/Consent was never the point/Consent_Was_Never_the_Point_Complete_May2026.pdf" },
  { cat: "consent", title: "Consent Was Never the Point — Chapter 1", desc: "Chapter 1 of the series.", file: "/pdfs/aish-adap/modern-day-eugenics/Consent was never the point/Consent_Was_Never_the_Point_Ch1_May2026.pdf" },
  { cat: "consent", title: "Consent Was Never the Point — Chapters 1–2", desc: "Cumulative build of the series covering chapters 1 through 2.", file: "/pdfs/aish-adap/modern-day-eugenics/Consent was never the point/Consent_Was_Never_the_Point_Ch1-2_May2026.pdf" },
  { cat: "consent", title: "Consent Was Never the Point — Chapters 1–3", desc: "Cumulative build of the series covering chapters 1 through 3.", file: "/pdfs/aish-adap/modern-day-eugenics/Consent was never the point/Consent_Was_Never_the_Point_Ch1-3_May2026.pdf" },
  { cat: "consent", title: "Consent Was Never the Point — Chapters 1–4", desc: "Cumulative build of the series covering chapters 1 through 4.", file: "/pdfs/aish-adap/modern-day-eugenics/Consent was never the point/Consent_Was_Never_the_Point_Ch1-4_May2026.pdf" },
  { cat: "consent", title: "Consent Was Never the Point — Chapters 1–5", desc: "Cumulative build of the series covering chapters 1 through 5.", file: "/pdfs/aish-adap/modern-day-eugenics/Consent was never the point/Consent_Was_Never_the_Point_Ch1-5_May2026.pdf" },
  { cat: "consent", title: "Consent Was Never the Point — Chapters 1–6", desc: "Cumulative build of the series covering chapters 1 through 6.", file: "/pdfs/aish-adap/modern-day-eugenics/Consent was never the point/Consent_Was_Never_the_Point_Ch1-6_May2026.pdf" },
  { cat: "consent", title: "Consent Was Never the Point — Chapters 1–7", desc: "Cumulative build of the series covering chapters 1 through 7.", file: "/pdfs/aish-adap/modern-day-eugenics/Consent was never the point/Consent_Was_Never_the_Point_Ch1-7_May2026.pdf" },
  { cat: "consent", title: "Consent Was Never the Point — Chapter II (standalone)", desc: "Chapter II of the series, as a standalone document.", file: "/pdfs/aish-adap/modern-day-eugenics/Consent was never the point/Consent_Chapter_II_Standalone_May2026.pdf" },
  { cat: "consent", title: "Consent Was Never the Point — Chapter III (standalone)", desc: "Chapter III of the series, as a standalone document.", file: "/pdfs/aish-adap/modern-day-eugenics/Consent was never the point/Consent_Chapter_III_Standalone_May2026.pdf" },
  { cat: "consent", title: "Consent Was Never the Point — Chapter IV (standalone)", desc: "Chapter IV of the series, as a standalone document.", file: "/pdfs/aish-adap/modern-day-eugenics/Consent was never the point/Consent_Chapter_IV_Standalone_May2026.pdf" },
  { cat: "consent", title: "Consent Was Never the Point — Chapter V (standalone)", desc: "Chapter V of the series, as a standalone document.", file: "/pdfs/aish-adap/modern-day-eugenics/Consent was never the point/Consent_Chapter_V_Standalone_May2026.pdf" },
  { cat: "consent", title: "Consent Was Never the Point — Chapter VI (standalone)", desc: "Chapter VI of the series, as a standalone document.", file: "/pdfs/aish-adap/modern-day-eugenics/Consent was never the point/Consent_Chapter_VI_Standalone_May2026.pdf" },
  { cat: "consent", title: "Consent Was Never the Point — Chapter VII (standalone)", desc: "Chapter VII of the series, as a standalone document.", file: "/pdfs/aish-adap/modern-day-eugenics/Consent was never the point/Consent_Chapter_VII_Standalone_May2026.pdf" },
  { cat: "consent", title: "Consent Was Never the Point — Bibliography & Sources", desc: "Standalone bibliography and full source list for the series.", file: "/pdfs/aish-adap/modern-day-eugenics/Consent was never the point/Consent_Bibliography_Standalone_May2026.pdf" },
];

// ─── Data: Audio recordings (5 series, organized by report header) ───
// Songs can also carry a `released: "YYYY-MM-DD"` per item for the Just Dropped section.
// Any item can also carry a `youtube: "<11-char-id>"` field — when present, the renderer
// embeds the YouTube video above the native audio player.
const AUDIO_SERIES = [
  {
    id: "songs",
    title: "Songs for the Movement",
    blurb: "Songs written by the campaign for the movement. Lyrics original; music AI-generated. These are not report read-alouds — these are the soundtrack of the steps. Watch the video or play the audio.",
    folder: "songs-for-the-movement",
    items: [
      { num: "01", title: "Kitchen Table Map", file: "Kitchen_Table_Map.mp3", youtube: "7TfSoRxDbrg", released: "2026-05-20" },
      { num: "02", title: "Paperwork on the Steps", file: "Paperwork_on_the_Steps.mp3", youtube: "OZ0OygouKzs", released: "2026-05-20" },
      { num: "03", title: "We Don't Stop", file: "We_Don_t_Stop.mp3", youtube: "CKUrdQHEgrI", released: "2026-05-20" },
      { num: "04", title: "Raise the Banner", file: "Raise_the_Banner.mp3", released: "2026-05-22" },
      { num: "05", title: "Still-Here March", file: "Still-Here_March.mp3", released: "2026-05-22" },
      { num: "06", title: "UCP — Still Here", file: "UCP_Still_Here.mp3", released: "2026-05-22" },
      { num: "07", title: "Can You Hear Us?", file: "CAN_YOU_HEAR_US.mp3", released: "2026-05-22" }
    ]
  },
  {
    id: "adsb",
    title: "ADSB Original Report Series",
    blurb: "The 19-report April 2026 campaign series, read in full. Start with the Intro, end with the Outro.",
    folder: "adsb-report-series",
    items: [
      { num: "00", title: "Series Intro", file: "00_ADSB_Audio_00_Intro.mp3" },
      { num: "01", title: "Do You Know Your Minister Nixon?", file: "01_ADSB_Audio_Do_You_Know_Your_Minister_Nixon.mp3" },
      { num: "02", title: "Do You Know Your Premier Smith?", file: "02_ADSB_Audio_Do_You_Know_Your_Premier_Smith.mp3" },
      { num: "03", title: "Financial Reality", file: "03_ADSB_Audio_Financial_Reality.mp3" },
      { num: "04", title: "Health Benefits Erosion", file: "04_ADSB_Audio_Health_Benefits_Erosion.mp3" },
      { num: "05", title: "Alberta Housing Crisis", file: "05_ADSB_Audio_Alberta_Housing_Crisis.mp3" },
      { num: "05b", title: "Payment Instability", file: "05b_ADSB_Audio_Payment_Instability.mp3" },
      { num: "06", title: "Access Barrier", file: "06_ADSB_Audio_Access_Barrier.mp3" },
      { num: "07", title: "Caseworker, Appeal Rights & Human Rights", file: "07_ADSB_Audio_Caseworker_Appeal_Rights_HumanRights.mp3" },
      { num: "07b", title: "Appeal Overturn", file: "07b_ADSB_Audio_Appeal_Overturn.mp3" },
      { num: "07c", title: "Charter Mobility Rights", file: "07c_ADSB_Audio_Charter_Mobility_Rights.mp3" },
      { num: "08", title: "Healthcare Worker Shortage", file: "08_ADSB_Audio_Healthcare_Worker_Shortage.mp3" },
      { num: "09", title: "Three Years and Counting — FSCD/PDD", file: "09_ADSB_Audio_Three_Years_and_Counting_FSCD_PDD_Crisis.mp3" },
      { num: "09a", title: "ADSB Employment Reality", file: "09a_ADSB_Audio_ADSB_Employment_Reality.mp3" },
      { num: "09c", title: "Intergenerational Family", file: "09c_ADSB_Audio_Intergenerational_Family.mp3" },
      { num: "09d", title: "Intergenerational Contradiction", file: "09d_ADSB_Audio_Intergenerational_Contradiction.mp3" },
      { num: "10", title: "Taxpayer & Heritage Fund", file: "10_ADSB_Audio_Taxpayer_and_Heritage_Fund.mp3" },
      { num: "10a", title: "Follow the Money", file: "10a_ADSB_Audio_Follow_The_Money.mp3" },
      { num: "10b", title: "The Plot Thickens", file: "10b_ADSB_Audio_The_Plot_Thickens.mp3" },
      { num: "11", title: "Human Cost", file: "11_ADSB_Audio_Human_Cost.mp3" },
      { num: "12", title: "Prior Finding", file: "12_ADSB_Audio_Prior_Finding.mp3" },
      { num: "12b", title: "ASSURED. — Statement", file: "12b_ADSB_Audio_Assured_Statement.mp3" },
      { num: "13", title: "Employment Reality — Government Postings", file: "13_ADSB_Audio_employment_Reality_Government_Postings.mp3" },
      { num: "13b", title: "Employment Assumption — Workshops", file: "13b_ADSB_Audio_Employment_Assumption.mp3" },
      { num: "13c", title: "The Workshops Question — ADAP", file: "13c_ADSB_Audio_The_Workshops_Question.mp3" },
      { num: "13d", title: "Government's Case Against Itself", file: "13d_ADSB_Audio_Governments_Case_Against_Itself.mp3" },
      { num: "14", title: "Addendum — FSCD/PDD Closures", file: "14_ADSB_Audio_Addendum_FSCD_PDD_Closures.mp3" },
      { num: "15", title: "Addendum — Government Job Postings", file: "15_ADSB_Audio_Addendum_Government_Postings.mp3" },
      { num: "16", title: "Addendum — Coalition & UN CRPD", file: "16_ADSB_Audio_Addendum_Coalition_and_UN.mp3" },
      { num: "17", title: "Campaign and Action Kit", file: "17_ADSB_Audio_Campaign_and_Action_Kit.mp3" },
      { num: "18", title: "Media Pitch Sheet", file: "18_ADSB_Audio_Media_Pitch_Sheet.mp3" },
      { num: "19", title: "Practical Action Guide", file: "19_ADSB_Audio_Practical_Action_Guide.mp3" },
      { num: "20", title: "Series Outro", file: "20_ADSB_Audio_00_Outro.mp3" }
    ]
  },
  {
    id: "indigenous",
    title: "Indigenous Disability Alberta Series",
    blurb: "The 17-section Indigenous Disability series, plus PREFACE and series bookends. Section 17 is split into Parts 1 and 2 due to length.",
    folder: "indigenous-series",
    items: [
      { num: "00", title: "Series Intro", file: "0_Indigenous_Disability_Alberta_Series_Intro.mp3" },
      { num: "01", title: "PREFACE", file: "1_Indigenous_Disability_Alberta_PREFACE.mp3" },
      { num: "02", title: "Section 1 — Historical Context", file: "2_Indigenous_Disability_Alberta_SECTION_1_Historical_Context.mp3" },
      { num: "03", title: "Section 2 — Mortality Gap", file: "3_Indigenous_Disability_Alberta_SECTION_2_Mortality_Gap.mp3" },
      { num: "04", title: "Section 3 — Jurisdictional Fracture", file: "4_Indigenous_Disability_Alberta_SECTION_3_Jurisdictional_Fracture.mp3" },
      { num: "05", title: "Section 4 — Housing", file: "5_Indigenous_Disability_Alberta_SECTION_4_Housing.mp3" },
      { num: "06", title: "Section 5 — Contaminated Land", file: "6_Indigenous_Disability_Alberta_SECTION_5_Contaminated_Land.mp3" },
      { num: "07", title: "Section 6 — Water", file: "7_Indigenous_Disability_Alberta_SECTION_6_Water.mp3" },
      { num: "08", title: "Section 7 — Healthcare", file: "8_Indigenous_Disability_Alberta_SECTION_7_Healthcare.mp3" },
      { num: "09", title: "Section 8 — Jordan's Principle", file: "9_Indigenous_Disability_Alberta_SECTION_8_JordansPrinciple.mp3" },
      { num: "10", title: "Section 9 — Child Welfare", file: "10_Indigenous_Disability_Alberta_SECTION_9_ChildWelfare.mp3" },
      { num: "11", title: "Section 10 — Justice", file: "11_Indigenous_Disability_Alberta_SECTION_10_Justice.mp3" },
      { num: "12", title: "Section 11 — MMIWG2S", file: "12_Indigenous_Disability_Alberta_SECTION_11_MMIWG2S.mp3" },
      { num: "13", title: "Section 12 — UNDRIP", file: "13_Indigenous_Disability_Alberta_SECTION_12_UNDRIP.mp3" },
      { num: "14", title: "Section 13 — Sovereignty", file: "14_Indigenous_Disability_Alberta_SECTION_13_Sovereignty.mp3" },
      { num: "15", title: "Section 14 — TRC Health Calls to Action", file: "15_Indigenous_Disability_Alberta_SECTION_14_TRC_Health.mp3" },
      { num: "16", title: "Section 15 — July 1 Synthesis", file: "16_Indigenous_Disability_Alberta_SECTION_15_July1_Synthesis.mp3" },
      { num: "17", title: "Section 16 — Closing", file: "17_Indigenous_Disability_Alberta_SECTION_16_Closing.mp3" },
      { num: "18a", title: "Section 17 Part 1 — Federal/Provincial Clawback (Instances 1–3)", file: "18a_Indigenous_Disability_Alberta_SECTION_17_Federal_Provincial_Clawback_Part1.mp3" },
      { num: "18b", title: "Section 17 Part 2 — Federal/Provincial Clawback (VISP + Unified)", file: "18b_Indigenous_Disability_Alberta_SECTION_17_Federal_Provincial_Clawback_Part2.mp3" },
      { num: "19", title: "Series Outro", file: "19_Indigenous_Disability_Alberta_Series_Outro.mp3" }
    ]
  },
  {
    id: "infoasym",
    title: "Information Asymmetry Report",
    blurb: "The 49-page report on information asymmetry as the modern form of paternalism. Read in eight parts following the source's natural section structure.",
    folder: "information-asymmetry",
    items: [
      { num: "01", title: "Part 1 of 8 — Introduction + Argument in Brief", file: "0_Information_Asymmetry_Report_Part1_of_8.mp3" },
      { num: "02", title: "Part 2 of 8 — Stage One: Reproductive & Prenatal", file: "0_Information_Asymmetry_Report_Part2_of_8.mp3" },
      { num: "03", title: "Part 3 of 8 — Stage Two: Early Childhood", file: "0_Information_Asymmetry_Report_Part3_of_8.mp3" },
      { num: "04", title: "Part 4 of 8 — Stage Three A: Adult Diagnosis", file: "0_Information_Asymmetry_Report_Part4_of_8.mp3" },
      { num: "05", title: "Part 5 of 8 — Stage Three B: Exemption Framework + TFW Contradiction", file: "0_Information_Asymmetry_Report_Part5_of_8.mp3" },
      { num: "06", title: "Part 6 of 8 — Stage Four: Environmental & Occupational", file: "0_Information_Asymmetry_Report_Part6_of_8.mp3" },
      { num: "07", title: "Part 7 of 8 — Stage Five: Succession + MAID Framing", file: "0_Information_Asymmetry_Report_Part7_of_8.mp3" },
      { num: "08", title: "Part 8 of 8 — What Is Owed: Constitutional & Treaty Argument", file: "0_Information_Asymmetry_Report_Part8_of_8.mp3" }
    ]
  },
  {
    id: "compound",
    title: "Compound Failure Document",
    blurb: "The synthesis brief tying the four-pillar argument together. Eight parts.",
    folder: "compound-failure",
    items: [
      { num: "00", title: "Compound Failure — Intro", file: "00_Compound_Failure_Intro.mp3" },
      { num: "01", title: "Compound Failure — Part 1", file: "1_Compound_Failure_Part_1.mp3" },
      { num: "02", title: "Compound Failure — Part 2", file: "2_Compound_Failure_Part_2.mp3" },
      { num: "03", title: "Compound Failure — Part 3", file: "3_Compound_Failure_Part_3.mp3" },
      { num: "04", title: "Compound Failure — Part 4", file: "4_Compound_Failure_Part_4.mp3" },
      { num: "05", title: "Compound Failure — Part 5", file: "5_Compound_Failure_Part_5.mp3" },
      { num: "06", title: "Compound Failure — Part 6", file: "6_Compound_Failure_Part_6.mp3" },
      { num: "07", title: "Compound Failure — Part 7", file: "7_Compound_Failure_Part_7.mp3" }
    ]
  },
  {
    id: "consultation",
    title: "Consultation Gap Rebuttal",
    blurb: "Direct rebuttal of the government's consultation claim. What consultation actually happened, and what didn't.",
    folder: "consultation-gap-rebuttal",
    items: [
      { num: "00", title: "Intro", file: "0_Consultation_Gap_Intro.mp3" },
      { num: "01", title: "Rebuttal", file: "1_Consultation_Gap_Rebuttal.mp3" },
      { num: "02", title: "Outro", file: "2_Consultation_Gap_Outro.mp3" }
    ]
  },
  {
    id: "plain-language-audio",
    title: "The Plain Language Library",
    blurb: "The plain-language guides, read aloud — the whole library as audio, for anyone who would rather listen than read. Start with the Intro, end with the Outro. Covers your appeal rights, who stays on AISH, fixing a wrong deduction, what your doctor's letter needs to say, and more.",
    folder: "the-full-plain-language-library",
    items: [
      { num: "00", title: "Intro", file: "0_Plain_Language_Intro.mp3", released: "2026-06-20" },
      { num: "01", title: "Your Right to Appeal", file: "1_Plain_Language_Your_Right_to_Appeal.mp3", released: "2026-06-20" },
      { num: "02", title: "Appeal vs. Reassessment", file: "2_Plain_Language_Appeal_vs_Reassessment.mp3", released: "2026-06-20" },
      { num: "03", title: "What the Transition Means", file: "3_Plain_Language_What_The_Transition_Means.mp3", released: "2026-06-20" },
      { num: "04", title: "Who Stays on AISH Automatically", file: "4_Plain_Language_Who_Stays_On_AISH_Automatically.mp3", released: "2026-06-20" },
      { num: "05", title: "Get Your Own AISH File", file: "5_Plain_Language_Get_Your_Own_AISH_File.mp3", released: "2026-06-20" },
      { num: "06", title: "Fix a Wrong CDB Deduction", file: "6_Plain_Language_Fix_A_Wrong_CDB_Deduction.mp3", released: "2026-06-20" },
      { num: "07", title: "Write to Your MLA and MP", file: "7_Plain_Language_Write_To_Your_MLA_And_MP.mp3", released: "2026-06-20" },
      { num: "08", title: "What \"No Action Required\" Really Means", file: "8_Plain_Language_What_No_Action_Required_Really_Means.mp3", released: "2026-06-20" },
      { num: "09", title: "What Your Doctor's Letter Needs to Say", file: "9_Plain_Language_What_Your_Doctors_Letter_Needs_To_Say.mp3", released: "2026-06-20" },
      { num: "10", title: "Do I Have to Work Now?", file: "10_Plain_Language_Do_I_Have_To_Work_Now.mp3", released: "2026-06-20" },
      { num: "11", title: "How to Get the Federal $200", file: "11_Plain_Language_How_To_Get_The_Federal_200.mp3", released: "2026-06-20" },
      { num: "12", title: "The Third Door — Provide Additional Information", file: "12_Plain_Language_The_Third_Door_Provide_Additional_Information.mp3", released: "2026-06-20" },
      { num: "13", title: "What Happens to Your Health Benefits", file: "13_Plain_Language_What_Happens_To_Your_Health_Benefits.mp3", released: "2026-06-20" },
      { num: "14", title: "Outro", file: "14_Plain_Language_Outro.mp3", released: "2026-06-20" }
    ]
  }
];

// ─── Data: Provincial Refugee briefs ───
const PROVINCES = [
  { num: "01", name: "British Columbia", file: "1_Fillable_Disability_Refugee_British_Columbia.pdf" },
  { num: "02", name: "Saskatchewan", file: "2_Fillable_Disability_Refugee_Saskatchewan.pdf" },
  { num: "03", name: "Northwest Territories", file: "3_Fillable_Disability_Refugee_Northwest_Territories.pdf" },
  { num: "04", name: "Manitoba", file: "4_Fillable_Disability_Refugee_Manitoba.pdf" },
  { num: "05", name: "Ontario", file: "5_Fillable_Disability_Refugee_Ontario.pdf" },
  { num: "06", name: "Quebec", file: "6_Fillable_Disability_Refugee_Quebec.pdf" },
  { num: "07", name: "New Brunswick", file: "7_Fillable_Disability_Refugee_New_Brunswick.pdf" },
  { num: "08", name: "Nova Scotia", file: "8_Fillable_Disability_Refugee_Nova_Scotia.pdf" },
  { num: "09", name: "Prince Edward Island", file: "9_Fillable_Disability_Refugee_Prince_Edward_Island.pdf" },
  { num: "10", name: "Newfoundland & Labrador", file: "10_Fillable_Disability_Refugee_Newfoundland_and_Labrador.pdf" }
];

// ─── Data: Ministerial Correspondence ───
const MINISTERIAL = [
  {
    date: "April 28, 2026",
    title: "Ministerial Response Analysis — Addendum",
    desc: "Three-part analysis of Minister Nixon's April 28 response: what was newly revealed, what was confirmed in writing, what was avoided. Sourced to the response letter directly.",
    file: "Ministerial_Response_Analysis_April28_2026.pdf",
    type: "Analysis"
  },
  {
    date: "April 28, 2026",
    title: "Letter from Minister Nixon (redacted)",
    desc: "Original Ministerial response on letterhead from the Honourable Jason Nixon, Minister of Assisted Living and Social Services, copied to the Premier. Personal information redacted.",
    file: "Nixon_Response_April28_2026_REDACTED.pdf",
    type: "Source document"
  }
];

// ─── Data: Featured flyers (subset of /pdfs/aish-adap/flyers/posters/) ───
const FLYERS = [
  { label: "Keeping Yourself Safe In Advocacy Spaces (December 2026)", img: "Staying Safe in Advocacy Spaces.png", streams: ["General Topics"] },
  { label: "Got An Ambulance Bill On ADAP? Read This (November 2026)", img: "Alberta ADAP Ambulance Bill Guide.png", streams: ["AISH / ADAP / CPP-D"] },
  { label: "Where Does Your $1,940 Come From? How The CDB Deduction Works (October 2026)", img: "Where Your $1,940 Comes From.png", streams: ["AISH / ADAP / CPP-D"] },
  { label: "Start Here \u2014 Welcome To The Alberta Disability System Breakdown", img: "Alberta Disability Support Community Guide.png" },
  { label: "Coalition Media Release \u2014 Prove The $247M Employment System Works, Sept 23 2026", img: "Coalition_Media_Release_Sep23_2026.png" },
  { label: "New \u2014 Heat Transfers, $10 Each, Shipping Included", img: "heat-transfers-2026-09.png" },
  { label: "If Your Payment Came In Short \u2014 Read This", img: "f49c5cc8-46cb-479c-944a-a9fa18de4f6e.png" },
  { label: "If Your Payment Came In Short \u2014 The Full Version", img: "1e565b94-ba42-4f65-8702-72a5bc0be3f9.png" },
  { label: "Somebody Else's File Arrived Instead Of Yours", img: "5cabdaf8-e2dc-45f1-8a1c-6f19a0eaa8b3.png" },
  { label: "Know The Manual. Get It In Writing.", img: "a3456998-1d2d-49b2-9b96-48d454b158eb.png" },
  { label: "The Referendum In Plain Language \u2014 October 19, 2026", img: "3a5aa76f-b12b-4b77-905e-a57082b16a24.png" },
  { label: "You Are Not Alone \u2014 Facts, Support, Community", img: "87ce8365-a194-4b43-895a-403cbc4c9914.png" },
  { label: "You Are Not Alone \u2014 Your Payment Does Not Drop Today", img: "355b3bc0-ec95-44bb-8ae8-a4e66868704f.png" },
  { label: "If Your Payment Is Missing", img: "missing_payment.png" },
  { label: "Remembrance", img: "785386ff-48b7-485d-8140-3302e6c3a4f7.png" },
  { label: "The ADAP Employment Letter", img: "ADAP EMPLOYMENT LETTER.jpg" },
  { label: "The Earnings Exemption — What Changes July 1", img: "The Earnings Exemption What Changes July 1, 2026.png" },
  { label: "Where Does the CDB Go?", img: "Where Does the CDB Go.png" },
  { label: "Caseworker Rights", img: "caseworker_flyer.png" },
  { label: "Access Barriers", img: "barrier_flyer.png" },
  { label: "Health Benefits", img: "flyer_health_benefits.png" },
  { label: "Healthcare Workers", img: "flyer_healthcare_worker.png" },
  { label: "Housing Crisis", img: "housing_flyer.png" },
  { label: "Human Cost", img: "flyer_human_cost.png" },
  { label: "Prior Finding", img: "flyer_prior_finding.png" },
  { label: "Employment", img: "flyer_employment.png" },
  { label: "Follow the Money", img: "flyer_follow_money.png" },
  { label: "Taxpayer", img: "flyer_taxpayer.png" },
  { label: "FSCD / PDD", img: "flyer_fscd_pdd.png" },
  { label: "Campaign", img: "flyer_campaign.png" },
  { label: "Leadership Accountability", img: "Leadership_Accountability_Flyer.png" },
  { label: "Minister Neudorf", img: "neudorf_flyer.png" },
  { label: "Minister Nixon", img: "nixon_flyer.png" },
  { label: "Premier Smith", img: "smith_flyer.png" },
  { label: "DTC Loan, Not a Grant", img: "Flyer_DTC_Loan_Not_Grant.png" },
  { label: "ATIA Personal File", img: "ATIA_Form_Announcement_Flyer.png" },

  // What Disability Actually Means — illustrations (May 2026)

  // Impact flyers — live in /pdfs/aish-adap/flyers/impact/. _dejavu variants use the DejaVu typeface for accessibility.
  { label: "Impact — Part 1", img: "impact_part1.png", path: "impact" },
  { label: "Impact — Part 1 (DejaVu)", img: "impact_part1_dejavu.png", path: "impact" },
  { label: "Impact — Part 2", img: "impact_part2.png", path: "impact" },
  { label: "Impact — Part 2 (DejaVu)", img: "impact_part2_dejavu.png", path: "impact" }
];

// ─── Just Dropped: collect everything released within JUST_DROPPED_DAYS days ───
// One source of truth: each manifest item can carry a `released: "YYYY-MM-DD"` field.
// This collector reads across DOCUMENTS, REPORTS, AUDIO_SERIES items, and MINISTERIAL,
// surfaces anything inside the window, and lets it roll off automatically when stale.
// To change the window length, edit JUST_DROPPED_DAYS.
const JUST_DROPPED_DAYS = 14;

/* ── Streams ──────────────────────────────────────────────────────────────
   Every item on the site belongs to a stream. Everything built so far is
   AISH/ADAP, so that is the default: an entry only needs a `stream` of its
   own once the other streams open. Set `stream: "Income Support"` (or FSCD,
   Seniors, General Topics, The Record) on an entry to move it, and set
   `streams: ["AISH/ADAP", "Housing"]` where something genuinely straddles —
   a straddling item appears once, carrying both badges, rather than being
   duplicated. Search, the stream filters and the stream pages all read
   these two fields, so an item is tagged in one place only.            */
const STREAMS = ["Children / FSCD", "PDD", "AISH / ADAP / CPP-D", "Continuing Care / Home Care", "Seniors Benefits CPP/CPPD", "Veterans", "Income Support", "General Topics"];
const DEFAULT_STREAM = "AISH / ADAP / CPP-D";

// Turns **bold** in a description into real bold, and leaves everything else as written.
function mdBold(s) {
  return String(s == null ? "" : s).replace(/\*\*([^*]+?)\*\*/g, "<strong>$1</strong>");
}

function streamsOf(item) {
  if (!item) return [DEFAULT_STREAM];
  if (Array.isArray(item.streams) && item.streams.length) return item.streams;
  if (item.stream) return [item.stream];
  return [DEFAULT_STREAM];
}

function applyStreamDefaults() {
  const lists = [];
  const named = [
    typeof DOCUMENTS !== "undefined" && DOCUMENTS,
    typeof REPORTS !== "undefined" && REPORTS,
    typeof MINISTERIAL !== "undefined" && MINISTERIAL,
    typeof ACTION_FORMS !== "undefined" && ACTION_FORMS,
    typeof REFERENCE_LIBRARY !== "undefined" && REFERENCE_LIBRARY,
    typeof PROVINCES !== "undefined" && PROVINCES,
    typeof FLYERS !== "undefined" && FLYERS,
    typeof EMAIL_LETTERS !== "undefined" && EMAIL_LETTERS,
    typeof DAILY_NEWS !== "undefined" && DAILY_NEWS
  ];
  named.forEach(l => { if (Array.isArray(l)) lists.push(l); });

  // Field notes and the FAQ are grouped: [{ cat, items: [...] }]
  [typeof FIELD_NOTES !== "undefined" && FIELD_NOTES,
   typeof FAQ !== "undefined" && FAQ].forEach(groups => {
    if (!Array.isArray(groups)) return;
    groups.forEach(g => {
      const kids = Array.isArray(g.items) ? g.items : (Array.isArray(g.questions) ? g.questions : null);
      if (!kids) return;
      // A stream set on the category cascades to its items, so a whole
      // category can be filed with one line. An item may still override it.
      if (g.stream || g.streams) {
        kids.forEach(item => {
          if (item && typeof item === "object" && !item.stream && !item.streams) {
            if (g.streams) item.streams = g.streams.slice();
            else item.stream = g.stream;
          }
        });
      }
      lists.push(kids);
    });
    lists.push(groups);
  });

  let n = 0;
  lists.forEach(list => list.forEach(item => {
    if (item && typeof item === "object" && !item.stream && !item.streams) {
      item.stream = DEFAULT_STREAM;
      n++;
    }
  }));
  return n;
}


// Fillable Take Action forms. Each one appears in "Just Dropped" for 14 days
// after its `released` date, AND gets a permanent card in the Take Action
// section (renderActionFormCards), unless a hand-written card in index.html
// already links to the same file. Before October 15, 2026 these only ever
// showed in Just Dropped, so they vanished from the site after two weeks.
const ACTION_FORMS = [
  { streams: ["AISH / ADAP / CPP-D", "Seniors Benefits CPP/CPPD", "Children / FSCD", "Continuing Care / Home Care"], title: "NEW \u2014 Apply To Skip The AADL Cost-Share (AADL1859): Medical Equipment With No Out-Of-Pocket Share", desc: "**For Albertans who get medical equipment or supplies through Alberta Aids to Daily Living (AADL).** AADL helps pay for basic medical equipment and supplies, like walkers, wheelchairs, bathing and toileting equipment, compression garments and hearing aids. Most people pay **25% of the cost, up to $500 per family per benefit year** (July 1 to June 30). **Low-income Albertans can be exempt** from that $500, and this form is how you apply. You qualify if your taxable income (line 26000 of your most recent tax return) is under **$20,970 for a single person, $33,240 for a couple with no children, or $39,250 for parents with children.** File your most recent tax return and make sure your Alberta Health Care card is active before you send it. **On AISH, ADAP, Income Support or the Alberta Adult Health Benefit?** You don't need this form. Contact AADL directly at 780-427-0731 (toll-free: dial 310-0000, then 780-427-0731). This is a fillable working copy of the government's form AADL1859 (Rev. 2026-09). It fills on any phone, tablet or computer. Type your name in the signature box, or print it and sign by hand. Mail or fax it to AADL (the address and fax numbers are on page 3), **never to ADSB**, and keep a dated copy. It takes 7 to 14 business days, then check with your equipment vendor. This is not an official Government of Alberta form. If AADL asks for their own version, use the one at alberta.ca/aadl-forms-and-documents. A community tool, not legal or financial advice.", file: "/pdfs/aish-adap/fillable/AADL1859_fillable_Rev2026-09.pdf", released: "2026-12-24" },
  { streams: ["General Topics", "AISH / ADAP / CPP-D", "Income Support", "Seniors Benefits CPP/CPPD"], title: "NEW \u2014 AI And Your Information: Questions To Ask (Printable Wallet Cards)", desc: "**A wallet card for any appointment or office that might use AI.** It's 3 pages that print as cut-out cards: the 3 questions to ask every time (privacy, continuity, accountability), what to ask a government office (AISH, ADAP, Income Support), a doctor or clinic, or a business, what the law says right now, how to protect your own health record, and a visit log to fill in before you leave the parking lot. The Privacy Commissioner's phone numbers are on it. **Print it and cut along the lines.** It goes with the AI letter in Email a Letter and the Request to Record form.", file: "/pdfs/shared/guides/ADSB_AI_Questions_Card_Dec2026_PRINT.pdf", released: "2026-12-13" },
  { streams: ["General Topics", "AISH / ADAP / CPP-D", "Income Support", "Seniors Benefits CPP/CPPD"], title: "NEW \u2014 Petition To Civida: Our Homes, Our Power Bills, Our Sleep (Porch Lights And The CDB In Rent)", desc: "**For Civida tenants, and anyone who supports them.** In late 2026 Civida started replacing porch lights with dusk-to-dawn lights that stay on all night, and where they run on the tenant's own meter, the tenant pays for it. Tenants weren't asked. This petition asks Civida and the Minister of Assisted Living and Social Services for 4 things: let tenants opt out, take the lights off tenants' power bills, never count the Canada Disability Benefit (CDB) in rent, and talk to tenants first. **Print it, sign it, and collect signatures** (Civida tenants write their Civida address; anyone else writes \"supporter\"). Mail signed pages to the ADSB P.O. box on the form. Names and addresses go only to Civida and the Minister's office, never online.", file: "/pdfs/shared/civida_low_income_housing/Petition_Civida_Lights_and_CDB_Rent_Dec2026.pdf", released: "2026-12-10" },
  { streams: ["General Topics", "AISH / ADAP / CPP-D", "Income Support", "Seniors Benefits CPP/CPPD"], title: "NEW \u2014 Petition To The Legislative Assembly: Keep The CDB Out Of Social Housing Rent", desc: "**The formal petition to the Legislative Assembly of Alberta.** It asks the government to bring in a law that keeps the CDB out of the income used to set social housing rent, requires a tenant's written consent before a landlord installs anything that runs on electricity the tenant pays for, and requires consultation before changes to tenants' utility costs. **The Assembly's rules are strict:** print it single-sided, original signatures only (never a photocopy of a signed page), Alberta residents only, on paper. Names and addresses on it can become public. An MLA has to present it while the Assembly is sitting, so check the wording with an MLA's office before you collect signatures, so no signed pages are wasted.", file: "/pdfs/shared/civida_low_income_housing/Petition_Legislative_Assembly_Social_Housing_Dec2026.pdf", released: "2026-12-10" },
  { streams: ["Seniors Benefits CPP/CPPD", "AISH / ADAP / CPP-D"], title: "NEW \u2014 Apply For The Guaranteed Income Supplement (ISP-3025), With A Plain-Language Guide", desc: "**For seniors who get Old Age Security (OAS) but not the Guaranteed Income Supplement (GIS).** The GIS is tax-free federal money added on top of OAS for low-income seniors. This is a fillable working copy of Service Canada's GIS application (ISP-3025), with a plain-language guide added. It fills on any phone, tablet or computer. **Applying late costs money:** the GIS can only be paid back 11 months from the month Service Canada receives your form. **On AISH or ADAP and turning 65?** AISH and ADAP end when you become eligible for OAS, and putting off (deferring) OAS doesn't keep you on them. Page 2 explains. It also covers which form fits your situation, the income-drop rule, the sponsorship rules, partners on AISH or ADAP, and where to mail it from Alberta. Print it and sign by hand. Send it to Service Canada, never to ADSB, and keep a dated copy. This is not an official Service Canada form. If they ask for their own version, use the one at canada.ca/gis. A community tool, not legal or financial advice.", file: "/pdfs/seniors/fillable/Fillable_GIS_Application_ISP-3025_ADSB_Edition_Dec2026.pdf", released: "2026-12-08" },
  { streams: ["Children / FSCD"], title: "NEW \u2014 IPP Meeting Companion: Your Notes For The Meeting, Page By Page", desc: "**Walk into your child's IPP meeting with your notes already organized.** An IPP (Individualized Program Plan) is the written plan for a student with special education needs. This 6-page companion follows what Alberta Education's own standards say an IPP must contain: strengths and needs, current level of performance, classroom context, measurable goals with timelines, accommodations, coordinated support services (with the time provided), and a transition plan when a move is coming. Each page has short spaces for your notes, checklists of questions to ask, and \"helpful words to use\" at the table. The last page covers what your signature means: in Alberta a parent signature indicates informed consent, and you can ask for your concerns to be recorded first, or decline to sign. Complete only what's relevant. Print it and bring it, and keep it with your IPP records. If a concern stays unresolved, the usual order is teacher, principal, division, then a review by the board.", file: "/pdfs/fscd/fillable/IPP%20Meeting%20Companion%20-%20Alberta.pdf", released: "2026-12-03" },
  { streams: ["AISH / ADAP / CPP-D"], title: "NEW \u2014 Worked Before July 2? Ask Them To Use The Rules In Force When You Earned It", desc: "**For anyone on AISH or ADAP who worked before July 2, 2026, and was then told they were overpaid, or had their payment cut, because of that income.** On July 2 the job-income exemption (the part of your pay they don't count) got much smaller. For a single person on AISH, the first $1,072 a month used to be fully exempt; now it's $350. Some offices are applying the new, smaller exemption to income earned **before** July 2. Alberta's Interpretation Act says a repealed law still governs the months it was in force, so the months before July 2 should be counted under the old rules. This 4-page fill-in letter asks your local AISH or ADAP office to recalculate those months under the old rules, cancel any overpayment that exists only because the new exemption was used, and pay back anything already taken. It also asks for a month-by-month written calculation, for deductions to be put on hold while it's reviewed, and to switch you to monthly reporting so your payment is based on what you earn now. **Mind the 30 days:** if you got a written decision, file a Notice of Appeal inside 30 days too. Don't wait for a reply to this letter. Page 4 explains how to send it and what to do after. Send it to your local AISH or ADAP office, never to ADSB, and keep a dated copy. A community tool, not legal advice.", file: "/pdfs/aish-adap/fillable/Fillable_PreJuly_Income_Rules_Review_Request.pdf", released: "2026-11-11" },
  { streams: ["AISH / ADAP / CPP-D", "Children / FSCD", "PDD", "Seniors Benefits CPP/CPPD", "Continuing Care / Home Care", "Income Support", "General Topics"], title: "NEW \u2014 Get Copies Of Your Own Hospital Records: AHS Health Information Access Request (18577)", desc: "**Your records are your evidence.** This is how you ask Alberta Health Services for copies of your own hospital and health records, or someone else\u2019s if you have the legal authority to act for them (a parent of a child under 18, a guardian, trustee or power of attorney). They help when you apply for AISH or ask to move from ADAP to AISH, appeal a decision, apply for the Disability Tax Credit or CPP Disability, or start with a new doctor. Our fillable copy, rebuilt from the current official form (Rev2026-07), comes with a plain-language guide: try MyChart and MyHealth Records first, informal versus formal requests (both start at a $25 minimum fee, and only formal gets an independent review by the Privacy Commissioner), which records to ask for, what AHS does not hold (family doctor and walk-in clinic records, Covenant Health sites), what ID to send, and where to send it. **Do not send money with it**: the invoice comes with your records. It is NOT an official AHS form; if the Disclosure Help Line asks for the official one, copy your answers onto it. Once filled in it holds your health card number, so never post it or send it to ADSB.", file: "/pdfs/shared/fillable/ADSB_Fillable_AHS18577_Health_Information_Access_Request_Rev2026-07.pdf", original: "https://www.albertahealthservices.ca/frm-18577.pdf", originalLabel: "Official AHS form (on AHS\u2019s website)", released: "2026-11-05" },
  { streams: ["Continuing Care / Home Care"], title: "NEW \u2014 Self-Managed Care: Ask About Your Funding Rate", desc: "**For anyone on Self-Managed Care (SMC), or anyone managing it for a family member.** On October 1, 2026, the rate Alberta Blue Cross pays home care agencies under Client Directed Home Care Invoicing went up to $35.03 an hour. No SMC rate is published anywhere, and we found nothing public saying whether SMC funding changed too, or how SMC clients are told. This fill-in letter asks your Assisted Living Alberta case manager, in writing, for your current rate and how it\u2019s calculated, whether it changed on or after October 1 and from what date, whether any increase will be paid back to that date, how SMC clients are told about changes, a copy of your agreement and any funding letters, and a copy of the SMC Program Manual. Fills on a phone, or print it. Send it to your case manager (don\u2019t know who? call 1-855-371-4122), never to ADSB, and keep a dated copy. If someone helps you run payroll, give them a copy of the answer.", file: "/pdfs/self_managed_care/fillable/SMC_Funding_Rate_Letter_Fillable_Oct2026.pdf", released: "2026-10-29" },
  { streams: ["PDD", "Children / FSCD"], title: "NEW \u2014 PDD Intake Prep Kit: The 24 Adaptive Skills, One Fillable Page Each", desc: "**Getting ready for a PDD intake, one skill at a time.** PDD (Persons with Developmental Disabilities) funds supports like staffing and day programs for adults with a developmental disability. You can apply at 16, and services start at 18. To qualify, a person must meet three tests: the disability showed up before age 18, an IQ assessment of 70 or lower, and needing help with **6 or more of the 24 adaptive skills**. This kit is about that third test. It gives each of the 24 skills its own fillable page, with the government\u2019s own description and examples copied word for word from the PDD Adaptive Skills Inventory. The key line from the government\u2019s form: needing help **sometimes** counts, and help can be physical, showing or pointing, or reminders. So describe the worst day, not the best, count the reminders, and write what happens without help. A summary page at the end pulls it together for the intake meeting. It also covers the IQ test usually needing to be from the last 5 years, and asking for the decision in writing with how to appeal. This is a preparation worksheet, not a government form. PDD staff fill in the official assessment. It\u2019s yours to keep: don\u2019t send it to ADSB.", file: "/pdfs/pdd/fillable/ADSB_PDD_Adaptive_Skills_Prep_Kit.pdf", released: "2026-10-17" },
  { streams: ["AISH / ADAP / CPP-D"], title: "NEW \u2014 Repayment Agreement (DS0976): Read This Before You Sign Anything", desc: "**This is the agreement you sign when the government says you were overpaid and wants the money back.** Signing it turns the amount on it into a debt you have agreed to. Section 2 sets how much comes off your monthly cheque. The printed choices are 10 percent of the maximum benefit, or \u201cOther\u201d with an amount you write in. Nothing on the form says 10 percent is required, so if that would leave you unable to pay rent or eat, you can ask for a smaller amount. If you don\u2019t agree you were overpaid, or with the figure, that is an appealable decision, and this agreement is not the place to settle it. Make sure you leave with your own copy. Built from the current official version, Rev. 2026-07. It is NOT an official government form: ask your worker first whether they\u2019ll accept this working copy, and if not, ask them to email or mail you the official one. Send it to the government, never to ADSB, and keep a dated copy.", file: "/pdfs/aish-adap/fillable/ADSB_Fillable_DS0976_AISH_and_ADAP_Repayment_Agreement.pdf", released: "2026-10-17" },
  { streams: ["AISH / ADAP / CPP-D", "Income Support"], title: "NEW \u2014 Consent To Third Party Payment (DS5511): Paying Your Rent Or A Bill Directly", desc: "**This lets part of your money go straight to somebody else instead of to you.** Most often that\u2019s rent to a landlord or a bill to a utility, but it can also pay a vendor for an approved benefit, once or every month. You can cancel it any time, in writing. The consent can last a maximum of 5 years, so make sure the expiry date is filled in. It works for AISH, ADAP and Income Support. It isn\u2019t linked from any AISH or ADAP page we could find. Built from the current official version, Rev. 2026-07. It is NOT an official government form: ask your worker first whether they\u2019ll accept this working copy, and if not, ask them to email or mail you the official one. Send it to the government, never to ADSB, and keep a dated copy.", file: "/pdfs/aish-adap/fillable/ADSB_Fillable_DS5511_Consent_to_Third_Party_Payment.pdf", released: "2026-10-17" },
  { streams: ["AISH / ADAP / CPP-D", "Income Support"], title: "NEW \u2014 Direct Deposit Registration (EMP2443IS): Get Paid Into Your Bank Account", desc: "**This sets up or changes direct deposit for AISH, ADAP or Income Support.** Your money goes into only one bank account, and you have to tell the government right away if you change or close it. **You do not have to get the bank to stamp the government form.** The form itself says a voided personalized cheque works, and so does your bank\u2019s own direct deposit form, if it has your name and banking information on it. The guide explains the three numbers you need: branch (transit), bank (institution) and account. This form carries your bank account number, so send it only to your worker. Built from the current official version, Rev. 2026-08. It is NOT an official government form: ask your worker first whether they\u2019ll accept this working copy, and if not, ask them to email or mail you the official one. Send it to the government, never to ADSB, and keep a dated copy.", file: "/pdfs/aish-adap/fillable/ADSB_Fillable_EMP2443IS_Direct_Deposit_Registration.pdf", released: "2026-10-17" },
  { streams: ["AISH / ADAP / CPP-D", "Income Support", "Children / FSCD"], title: "NEW \u2014 Notice Of Appeal (AAS13358) For AISH, ADAP And Income Support: Mind The 30 Days", desc: "**This one form starts an appeal for AISH, ADAP, Income Support, the Alberta Child and Adult Health Benefits, and FSCD.** It goes to the Appeals Secretariat. **The time limit is 30 days** from when you were told of the decision, or 45 days for FSCD. If you\u2019re late, file anyway and explain why in the box on the form. Not every decision can be appealed. AISH medical eligibility decisions can\u2019t be, and neither can the July 2026 move from AISH to ADAP. But the form says the government will pay for one medical assessment if you apply to be assessed for AISH, with no time limit. Watch the \u201cno new information\u201d rule: the appeal panel can\u2019t look at anything AISH or ADAP hasn\u2019t already seen, so get new documents to your worker before you file. Built from the current official version, Rev. 2026-08. It is NOT an official government form: ask the Appeals Secretariat first whether they\u2019ll accept this working copy, and if not, ask them to email or mail you the official one. Send it to the government, never to ADSB, and keep a dated copy.", file: "/pdfs/aish-adap/fillable/ADSB_Fillable_AAS13358_Notice_of_Appeal.pdf", released: "2026-10-17" },
  { streams: ["AISH / ADAP / CPP-D", "Children / FSCD", "PDD", "Income Support"], title: "NEW \u2014 Consent To Release Information (AAS13391), Rebuilt From The July 2026 Version", desc: "**This is the consent that lets information about you move between the government and someone else**, like your advocate, a family member or your MLA\u2019s office. One form covers eleven programs, including AISH, ADAP, FSCD, PDD, Income Support and DRES. Be specific about what\u2019s released, who gives it, who gets it, and why, because a vague consent releases more than you meant. Set an expiry date. You can take it back in writing at any time. You can also sign for someone else if you are their authorized representative, like a guardian or trustee. Rebuilt from the current official version, Rev. 2026-07. It is NOT an official government form: ask your worker first whether they\u2019ll accept this working copy, and if not, ask them to email or mail you the official one. Send it to the government, never to ADSB, and keep a dated copy.", file: "/pdfs/aish-adap/fillable/ADSB_Fillable_AAS13391_Consent_to_Release_Information.pdf", released: "2026-10-17" },
  { streams: ["AISH / ADAP / CPP-D", "Income Support"], title: "NEW \u2014 Canada Revenue Agency Consent (DS2318A): Letting AISH Or ADAP Check Your Taxes", desc: "**This lets the Canada Revenue Agency send your tax information straight to AISH, ADAP or Income Support**, so they can check your income without asking you for paperwork each year. AISH and ADAP need one from you and one from your spouse or cohabiting partner. **It doesn\u2019t expire at the end of the year.** The form says it covers past tax years, the current one, and every year after that you get assistance. It asks for your Social Insurance Number, so send it only to your worker. It isn\u2019t linked from any public alberta.ca page we could find. Built from the current official version, Rev. 2026-07. It is NOT an official government form: ask your worker first whether they\u2019ll accept this working copy, and if not, ask them to email or mail you the official one. Send it to the government, never to ADSB, and keep a dated copy.", file: "/pdfs/aish-adap/fillable/ADSB_Fillable_DS2318A_Canada_Revenue_Agency_Consent.pdf", released: "2026-10-17" },
  { streams: ["AISH / ADAP / CPP-D"], title: "NEW \u2014 The AISH And ADAP Application (DS2444A), With An Explainer First", desc: "**The application for AISH and ADAP, with a plain-language explainer in front.** Since July 2, 2026 the two programs share one application, and both parts have to arrive: this one, which you fill in, and the Medical Report (DS2444B), filled in by a doctor or nurse practitioner. The explainer covers the four questions at the front that can shorten the application. **If you were moved from AISH to ADAP in July 2026**, you only fill in Information About You, Employment History and Education and Training History, plus a Medical Report. If you applied before July 2, 2026 and are still waiting, don\u2019t fill this in. Includes where to send it: online, fax, email or mail. Checked against the current official version, Rev. 2026-10. It is NOT an official government form: ask first whether they\u2019ll accept this working copy, and if not, ask them to email or mail you the official one. Send it to the government, never to ADSB, and keep a dated copy.", file: "/pdfs/aish-adap/fillable/ADSB_Fillable_DS2444A_Disability_Income_Assistance_Application.pdf", released: "2026-10-17" },
  { streams: ["AISH / ADAP / CPP-D"], title: "NEW \u2014 The AISH And ADAP Medical Report (DS2444B), With What The Government Tells Your Doctor", desc: "**Part B of the application, filled in by a doctor registered in Alberta or a nurse practitioner**, or the application won\u2019t be processed. The explainer quotes what the government tells your doctor, and prints the two rating scales word for word: Activities of Daily Living, and mental and emotional well-being. Those scales decide a great deal, and most people never see them written down. Attach reports about your condition, diagnosis and impairment, but don\u2019t send your entire medical record. The official version is now Rev. 2026-09. This working copy was built from Rev. 2026-07. The questions are the same, and the newer guidance for doctors is set out in the explainer. It is NOT an official government form: ask first whether they\u2019ll accept this working copy, and if not, ask them to email or mail you the official one. Send it to the government, never to ADSB, and keep a dated copy.", file: "/pdfs/aish-adap/fillable/ADSB_Fillable_DS2444B_Disability_Income_Assistance_Medical_Report.pdf", released: "2026-10-17" },
  { streams: ["AISH / ADAP / CPP-D"], title: "NEW \u2014 Funeral Benefits Application (DS12960) For AISH And ADAP Clients", desc: "**Help with funeral costs for an AISH or ADAP client who has died.** It covers funeral expenses up to $4,601, embalming up to $781, a ceremony up to $1,041, transportation at $1.13 a kilometre after the first 20 km, and a cemetery plot or other resting place. **If the funeral already happened and was paid for, you may still get the money back**, up to six months after the expense, with the paid invoices. You can ask for more than the listed rates in exceptional cases, on a separate form (EMP13237). The guide lists who can apply, in order of priority. It isn\u2019t linked from any public page we could find. Built from the current official version, Rev. 2026-07. It is NOT an official government form: ask the Health and Funeral Benefits Unit first whether they\u2019ll accept this working copy, and if not, ask them to email or mail you the official one. Send it to the government, never to ADSB, and keep a dated copy.", file: "/pdfs/aish-adap/fillable/ADSB_Fillable_DS12960_Funeral_Benefits_Application_AISH_ADAP.pdf", released: "2026-10-17" },
  { title: "NEW \u2014 Health Services Request (DS5551): Asking AISH To Cover Massage, Physio, Chiropractic Or Acupuncture", desc: "**This is how you ask AISH to pay for a health service your Health Benefits Card does not normally cover:** acupuncture, chiropractic, massage therapy, physiotherapy, or something else you name. The official form (DS5551) is not in either policy manual. It sits only on the government\u2019s forms site, and it only opens in Adobe Reader on a computer. This working copy fills on a phone, tablet or computer, with a plain-language guide first. Four people fill in parts of it: you, a witness, a doctor or health professional who is NOT giving the treatment, and the person who is. You also need a separate treatment plan with the cost, how often, how long, and the expected result. Incomplete forms cannot be processed. It is NOT an official government form, so ask your worker first: \u201cWill you accept this working copy of DS5551?\u201d **The official form is right beside it.** It is version Rev. 2026-07, four pages, and it now names both AISH and ADAP, so ADAP clients use it too. Our working copy is built from that same July 2026 version. **The official form has to be printed and filled in by hand.** It\u2019s locked, so you can\u2019t type into it. Send it to your worker, never to ADSB, and keep a dated copy.", file: "/pdfs/aish-adap/fillable/ADSB_Fillable_DS5551_Health_Services_Request_Rev2026-07.pdf", original: "/pdfs/aish-adap/government-form-originals/government-forms/DS5551.pdf", released: "2026-10-17" },
  { title: "NEW \u2014 Couples Paid At 88%: Request The Money You Were Underpaid", desc: "**The 88% couples rule is gone.** On 1 October 2026 the government made Order in Council 342/2026, filed the same day as Alberta Regulation 244/2026. It repeals section 8(4) of the AISH General Regulation \u2014 the rule that paid each partner 88% of the living allowance \u2014 and adds section 20(1.1), which says a client paid at the 88% amount is **treated as underpaid** for each month they were paid it, and that the director **must pay** the difference. The 88% amounts were $1,708 a month on AISH and $1,532 on ADAP; the full living allowance is $1,940 and $1,740. If your living allowance was one of those lower amounts in any month, this is for you. The duty is on the government, not on you \u2014 the regulation does not say you have to apply. But it also does not say when the money will be paid, and as of 5 October there has been no public announcement. This letter puts your request in writing, with a date, so there is a record: it asks for the payment, for the calculation, and for notice before anything is taken off it. **Each partner sends their own letter** \u2014 the regulation speaks of each client separately. Three pages, fills on a phone. Email it to the office that holds your file, keep a copy and the proof of sending, and keep every statement for the months you were paid at 88%.", file: "/pdfs/aish-adap/fillable/Fillable_Couples_Underpayment_Request_AR244_2026.pdf", released: "2026-10-05" },
  { title: "NEW \u2014 Asking Your Specialist For A Letter Or Your Reports", desc: "Your family doctor fills in the medical report, but a specialist often holds the findings that decide it. This asks for one of two things and says either will do: a short letter about your care, or copies of the reports they already sent your family doctor. The second matters, because a specialist is allowed to say no to writing something new \u2014 but records that already exist are different, and under Alberta\u2019s Health Information Act you have a right to your own. A specialist who sees you on a referral is expected to write back to the doctor who referred you, so that report usually already exists. You are not asking anyone to write a new word. **Leave the sentence about a formal access request on the form.** Some clinics offer a quicker informal request, but the right to have the Information and Privacy Commissioner review a refusal is attached to the formal one. The clinic has 30 days to answer, and can take up to 30 more only for set reasons and only if it tells you why. There can be a basic fee of $25 plus about 25 cents a page \u2014 if you cannot afford it, ask in writing to be let off, because they are allowed to say yes. A fee estimate gives you 20 days to accept it or ask for fewer records. A refusal must be in writing with the reason, and you have 60 days to ask the Commissioner to review it, free. **If they never answer at all, you can still ask for a review and the 60-day limit does not apply** \u2014 being ignored does not cost you your rights. Commissioner\u2019s office: 780-422-6860 or 1-888-878-4044. One page is for the clinician, explaining what the decision turns on and asking them to write only what their own records support. Send it to the clinic rather than the doctor, because front desk staff handle record requests, and keep a copy with the date.", file: "/pdfs/aish-adap/fillable/ADSB_Specialist_Letter_Request_Fillable_Oct2026.pdf", released: "2026-10-02" },
  { stream: "Seniors Benefits CPP/CPPD", title: "NEW \u2014 Seniors: Special Needs Assistance Request (Fills On A Phone)", desc: "Asks the government to pay for specific things a senior on a low income needs and cannot afford \u2014 an appliance that broke, health supplies, help with clean-up, moving a washer and dryer, and more. Five pages: guide pages first, then the form pages. A fillable working copy of the official form SNA3761 (July 2026), with everything it asks, in the same order, that opens and fills on any phone, tablet or computer. Not an official Government of Alberta form \u2014 the official version is at alberta.ca/seniors-financial-assistance or through Alberta Supports at 1-877-644-9992. If you are turned down, or paid less than you asked for, use the appeal packet.", file: "/pdfs/seniors/fillable/ADSB_Seniors_SNA_Request_Fillable_Oct2026.pdf", released: "2026-10-02" },
  { stream: "Seniors Benefits CPP/CPPD", title: "NEW \u2014 Seniors: SHARP Home Repair Loan And Grant Application", desc: "The Seniors Home Adaptation and Repair Program lends against the value of your home, at low interest, so you can pay for repairs and adaptations and stay where you are \u2014 a ramp, a bathroom you can use, a furnace that failed. Ten pages: the guide first, then the application and agreement. A fillable working copy of the official SHARP11230 (July 2026) that opens on a phone. Not an official Government of Alberta form; the official version is at alberta.ca/seniors-home-adaptation-repair-program or through Alberta Supports at 1-877-644-9992.", file: "/pdfs/seniors/fillable/ADSB_Seniors_SHARP_Loan_and_Grant_Application_Fillable_Oct2026.pdf", released: "2026-10-02" },
  { stream: "Seniors Benefits CPP/CPPD", title: "NEW \u2014 Seniors: Property Tax Deferral Application", desc: "Instead of paying your property taxes each year, the government pays them to your town or city for you, as a low-interest loan against your home, repaid when the home is sold. Seven pages: the guide first, then the loan application and agreement. A fillable working copy of the official SPTDP0010 (July 2026) that opens on a phone. Not an official Government of Alberta form; the official version is at alberta.ca/seniors-property-tax-deferral-program or through Alberta Supports at 1-877-644-9992.", file: "/pdfs/seniors/fillable/ADSB_Seniors_Property_Tax_Deferral_Application_Fillable_Oct2026.pdf", released: "2026-10-02" },
  { stream: "Seniors Benefits CPP/CPPD", title: "NEW \u2014 Seniors: Direct Deposit For The Alberta Seniors Benefit And Special Needs Assistance", desc: "Tells the province which bank account to pay your Alberta Seniors Benefit and any Special Needs Assistance into. Four pages, guide first. A fillable working copy of the official form 0880-16 (July 2026) that opens on a phone. Not an official Government of Alberta form; the official version is at alberta.ca/seniors-financial-assistance or through Alberta Supports at 1-877-644-9992.", file: "/pdfs/seniors/fillable/ADSB_Seniors_Direct_Deposit_ASB_and_SNA_Fillable_Oct2026.pdf", released: "2026-10-02" },
  { stream: "Seniors Benefits CPP/CPPD", title: "NEW \u2014 Seniors: Direct Deposit For SHARP", desc: "Tells the Seniors Home Adaptation and Repair Program which bank account to pay a home repair loan into. This is the SHARP version of form 0880-16 and it is a separate form from the Alberta Seniors Benefit one \u2014 sending the wrong one is an easy way to lose weeks. Four pages, guide first, fills on a phone. Not an official Government of Alberta form; the official version is at alberta.ca/seniors-home-adaptation-repair-program or by calling 1-877-644-9992.", file: "/pdfs/seniors/fillable/ADSB_Seniors_Direct_Deposit_SHARP_Fillable_Oct2026.pdf", released: "2026-10-02" },
  { stream: "Seniors Benefits CPP/CPPD", title: "NEW \u2014 Seniors: Appealing A Special Needs Assistance Decision", desc: "If Special Needs Assistance for Seniors turned you down, or paid you less than you asked for, this is how to push back. The program uses **three steps and you must do them in order**, each one a separate letter \u2014 and the Notice of Appeal used at Step 3 cannot be downloaded at all. The program only mails it to you after you finish Step 2. So Steps 1 and 2 are where your case is actually built, and this packet walks you through both. What the rules say, in plain words: you can appeal whether you qualify and how much you were paid; the appeal goes in writing to the Minister; the Minister **may** send it to a panel of up to three people, and the word is may, not must; **only the panel can pay you back for more than 11 months**; and the panel's decision is final. It also names section 8.2, which lets the Minister pay up to $5,000 for a senior who cannot meet the necessities of life \u2014 the regulation says $5,000 in each year, while the program page calls it one-time. If that might be you, name section 8.2 in your letter. Fill in what you can and leave the rest blank; a short letter still counts.", file: "/pdfs/seniors/fillable/ADSB_Seniors_Appeal_Packet_Fillable_Oct2026.pdf", released: "2026-10-02" },
  { stream: "Seniors Benefits CPP/CPPD", title: "NEW \u2014 Seniors: Appeal Packet, Large Print", desc: "The same Special Needs Assistance appeal packet, set in large print for easier reading. Same three steps, same wording, same fill-in spaces.", file: "/pdfs/seniors/fillable/ADSB_Seniors_Appeal_Packet_LARGE_PRINT_Fillable_Oct2026.pdf", released: "2026-10-02" },
  { stream: "Children / FSCD", title: "NEW \u2014 FSCD: Appeal A Decision (45 Days)", desc: "The appeal. An independent committee looks at an FSCD decision again \u2014 they can agree with FSCD, change the decision, or overturn it. **You have 45 days**, and the clock starts the day they told you, even if that was a phone call before the letter arrived. It goes to the Director, not just to your caseworker. Asking FSCD to look at it again does NOT stop this clock \u2014 only mediation does. If your 45 days is running out, file this as well as a review; you can cancel an appeal later. Opens and fills on a phone.", file: "/pdfs/fscd/fillable/ADSB_FSCD_Notice_of_Appeal_Fillable_Sept2026.pdf", released: "2026-09-28" },
  { stream: "PDD", title: "NEW — PDD: Appeal A Decision (45 Days)", desc: "The PDD appeal, in a form that opens on a phone. The government's own PDD0021 is a dynamic PDF that needs Adobe Reader on a computer — its first page says it will not work on a mobile device, on a form carrying a 45-day deadline set by law. This is the same form, word for word from the Schedule to AR 228/2013, which is the version the regulation itself contains. **The 45 days runs from the day you were told, and the Act does let the Minister extend it — s.15(6).** If you went to mediation first, it is 30 days from the day mediation ends instead. Every field has a label a screen reader reads out. Opens and fills on a phone.", file: "/pdfs/pdd/fillable/ADSB_PDD_Notice_of_Appeal_Fillable_Sept2026.pdf", released: "2026-09-28" },
  { stream: "Children / FSCD", title: "NEW \u2014 FSCD: Ask Them To Look Again (Review)", desc: "Two managers who did not make the first decision look at it again. They can keep it, change it, or overturn it, and it is free. **Read the warning on page one:** a review does not pause your 45-day appeal clock \u2014 the FSCD manual says so in its own words. Your 45 days runs from the day FSCD first told you, even if that was a phone call before the letter. If time is short, send this and the appeal both. Opens and fills on a phone.", file: "/pdfs/fscd/fillable/ADSB_FSCD_Request_for_Review_Fillable_Sept2026.pdf", released: "2026-09-28" },
  { streams: ["Children / FSCD", "PDD"], title: "NEW \u2014 FSCD or PDD: Ask For Mediation (The One That Protects The Clock)", desc: "Mediation is a meeting with a neutral person who does not work for the program. They help you and the program try to agree; the mediator decides nothing and cannot make you accept anything. It matters for one reason above all: **it is the only route that protects your appeal deadline.** For FSCD the 45 days pauses while mediation runs and then picks up where it stopped. For PDD it becomes 30 days from the day mediation ends. Asking the program to look at it again does neither. Opens and fills on a phone.", file: "/pdfs/fscd/fillable/ADSB_Request_for_Mediation_Fillable_Sept2026.pdf", released: "2026-09-28" },
  { stream: "Children / FSCD", title: "NEW \u2014 FSCD: Your Child\u2019s Daily Routine (The Form Almost Nobody Uses)", desc: "The FSCD rules list fifteen things a decision maker **must** consider, and most of them are about your household rather than your child\u2019s diagnosis \u2014 the effect on you, what your other children go without, who else can help, how far you travel. This is how those things get in front of them, in your words. It is a record of an ordinary week, and every section says which of the fifteen it feeds, so what you write lands against a rule they have to follow. Opens and fills on a phone.", file: "/pdfs/fscd/fillable/ADSB_Childs_Daily_Routine_Schedule_Fillable_Sept2026.pdf", released: "2026-09-28" },
  { stream: "Children / FSCD", title: "NEW \u2014 FSCD: Working Out The 2% Medical Benefits Amount", desc: "FSCD helps with some of your child\u2019s medical costs, but not all of them \u2014 you pay the first part yourself, and that first part is 2% of what you and the other parent earn. FSCD may cover costs above it. This sheet works out your number before the meeting so you can check theirs. It is a working sheet for you, not something you have to send in, though you can attach it. Not an official form; the government\u2019s own version is FSCD12556, in the reference library. Opens and fills on a phone.", file: "/pdfs/fscd/fillable/ADSB_FSCD_Medical_Benefits_Hardship_Fillable_Sept2026.pdf", released: "2026-09-28" },
  { streams: ["Children / FSCD", "PDD"], title: "NEW \u2014 FSCD or PDD: Consent To Release Information", desc: "A signed note letting one person or office share information with another. You are giving the permission, so you decide how far it goes: who can share, who can receive, exactly what, and for how long. **A consent with no limits and no end date is a blank cheque.** You can change it or cancel it in writing whenever you want. Opens and fills on a phone.", file: "/pdfs/fscd/fillable/ADSB_Consent_to_Release_Information_Fillable_Sept2026.pdf", released: "2026-09-28" },
  { title: "UPDATED \u2014 ATIA Request For Review: No Response Edition (Version 2.0, December 2026)", desc: "**Version 2.0, December 2026, rebuilt on the OIPC's new October 2026 form. Version 1.1 is retired, so if you downloaded it before, get this one.** For the common case: you asked for your AISH or ADAP file and heard nothing back. Under the Access to Information Act, silence past 30 business days with no extension counts as a refusal under s.13(2), and you can ask the Information and Privacy Commissioner (OIPC) to order a response. Eight pages, 67 fields, and the parts that stop people are already filled in: the public body set to Assisted Living and Social Services, the province and country, the No Response box on page 6 ticked (on the new form, that box is also your confirmation that you intend to proceed to inquiry), and a starting statement on page 7 giving the date of your request, that the time has passed with no response or extension, that this is a refusal, and the order you are asking for. The date and the program name are in brackets to swap out. Change anything in it. **What changed from version 1.1:** no separate expedited box; the No Response ground now asks you to attach your access request or tick that you don't have a copy; late reasons go in the page 7 box; and Section 3 now has 4 acknowledgements, which you tick yourself. **Send it twice:** to the OIPC and to the head of the public body. Section 59(1) requires both. You have 60 business days. Don't send your filled-in form to ADSB.", file: "/pdfs/aish-adap/fillable/Fillable_ATIA_Request_for_Review_No_Response_Edition.pdf", released: "2026-12-04" },
  { title: "NEW \u2014 ATIA Request For Review: General Edition", desc: "The same eight-page, 69-field form for every other reason you can ask the Information and Privacy Commissioner to review a decision \u2014 records withheld, a fee you think is wrong, a correction refused, a response you believe is incomplete, or an extension you want tested. Nothing is pre-ticked; you set out your own grounds. Use the No Response Edition instead if you simply never heard back. Both editions have to be sent twice: once to the OIPC and once to the public body. Keep the date you sent each one.", file: "/pdfs/aish-adap/fillable/september-2026-updates/Fillable_ATIA_Request_for_Review.pdf", released: "2026-09-23" },
  { title: "UPDATED \u2014 Underpayment: Request For Repayment", desc: "For any AISH or ADAP payment that came in lower than it should have. It does not matter what caused it \u2014 an underpayment can happen because someone made a mistake at the department, and it still has to be paid back to you, in full, for the whole period. Covers income or a change you reported that was never recorded, a benefit held, suspended or paid at zero, and a deduction that should not have come off. Five pages, fills on a phone, with the guide bound in.", file: "/pdfs/aish-adap/fillable/september-2026-updates/Fillable_Underpayment_Repayment_Request.pdf", released: "2026-09-15" },
  { title: "NEW \u2014 Consent To Release Information (AAS13391) \u2014 Accessible Fillable Copy", desc: "The form that lets someone else deal with your file. Without it, Alberta Supports will not discuss your case with your advocate, support worker, family member, friend or MLA\u2019s office \u2014 and people find that out at the worst possible moment. The government\u2019s own file carries a notice saying it must be opened in Adobe Acrobat Reader and will not work on a mobile device, so this is an accessible working copy that opens and fills on any phone. Every question from AAS13391 Rev. 2026-07 in the same order, nothing added, nothing removed, with a plain-language guide to each section, who counts as an authorised representative, where to send it, and how to cancel it. Not an official Government of Alberta form; if the office wants theirs, use theirs and fill this in first so you are not doing it cold.", file: "/pdfs/aish-adap/september-2026-docs/ADSB_AAS13391_Consent_to_Release_Fillable.pdf", released: "2026-09-13" },
  { title: "NEW \u2014 Active Application: Stop The Deduction Letter", desc: "For when Alberta deducted the flat $200 of Canada Disability Benefit income from your AISH or ADAP payment while your federal application had no decision yet. Alberta\u2019s own page says that if no decision had been made by February 28, 2026, the $200 came off starting with April 2026 benefits \u2014 whether or not you were receiving a cent of it. This letter tells them the application is still active, or was approved for less than $200, or was denied, and asks them to stop the deduction and repay what was taken. Comes with a plain-language guide bound in. Pair it with the CDB Underpayment Repayment Request for the months already gone.", file: "/pdfs/aish-adap/fillable/september-2026-updates/Fillable_Active_Application_Stop_Deduction_Letter_with_guide.pdf", released: "2026-09-13" },
  { title: "UPDATED \u2014 Move Fast, Break Things — Accountability Submission", desc: "An accountability submission to send to your MLA, the Minister, or any party leader \u2014 four examples from the government's own record (the ADAP cut, the Access to Information rollback, the 2.9-million-voter data breach, the AHS break-up) and one question: where do you stand, and what will you do?", file: "/pdfs/aish-adap/fillable/september-2026-updates/MoveFastBreakThings_Accountability_Submission_June2026_with_guide.pdf", released: "2026-09-13" },
  { title: "CDB $200 Deduction Correction Letter", desc: "File-correction letter for when the $200 Canada Disability Benefit amount was deducted but does not match the CDB status you reported. Updated July 2026 for the ADAP transition.", file: "/pdfs/aish-adap/fillable/Fillable_CDB_Deduction_Correction_Letter_v2_July2026.pdf", released: "2026-07-03" },
  { title: "UPDATED \u2014 CDB Underpayment Repayment Request", desc: "For when AISH deducted the $200 CDB amount but you were not actually receiving the federal benefit \u2014 denied, still pending, or more was taken than you received. Cites the AISH General Regulation rule that the director MUST repay an underpayment for the entire period, and asks them to put the calculation in writing and pay it back. The mirror of the repayment form: that one is for when you owe them, this one is for when they owe you.", file: "/pdfs/aish-adap/fillable/september-2026-updates/Fillable_CDB_Underpayment_Repayment_Request_with_guide.pdf", released: "2026-09-13" },
  { title: "UPDATED \u2014 Underpayment Notice", desc: "For when your benefit payment arrives short, or does not arrive at all \u2014 any reason, not just the CDB. It puts the underpayment on record in writing, asks for an itemized breakdown of how your payment was calculated, and requests that the outstanding amount be repaid for the full period it applied. Written is what gets these corrected, and the date on your email is what protects you. A broader companion to the CDB Underpayment Repayment Request above, which is specifically for the $200 CDB deduction.", file: "/pdfs/aish-adap/fillable/september-2026-updates/Fillable_Underpayment_Notice_July2026.pdf", released: "2026-09-13" },
  { title: "MLA Letter — Episodic Disability and AR 96/2026 s.15(4)", desc: "If your condition flares, read this. Section 16(a) of the ADAP regulation REQUIRES you to report reduced or terminated employment \u2014 and section 15(4)(a) makes that same fact a ground to refuse, suspend, vary or discontinue your benefit. You must report the very thing that can be used against you. The regulation draws no distinction between someone who will not work and someone who cannot; there is no exemption for illness, incapacity or symptom flare anywhere in it, \u201creasonable employment\u201d is never defined, and these decisions are exempt from appeal. This power applies to ADAP only, not to people who stayed on AISH. A ready-to-send letter to your MLA, quoting the regulation verbatim, with space to describe in your own words what a flare does to you. (To be precise: the power is discretionary \u2014 \u201cmay\u201d \u2014 and we are not aware of a case where it has been used. The finding is that the power exists and no protection is written against it.)", file: "/pdfs/aish-adap/fillable/Fillable_MLA_Letter_Episodic_Disability_s15-4.pdf", released: "2026-07-13" },
  { title: "UPDATED \u2014 MLA Letter \u2014 Episodic Disability (s.15(4)) \u2014 Letter Only", desc: "The send-ready version of the episodic-disability MLA letter \u2014 just the fillable letter itself, without the explainer pages, for when you already understand the trap and want to fill it in, sign, and send. Same verbatim regulation quotes (section 16(a) requires you to report reduced or terminated employment; section 15(4)(a) makes that same fact a ground to refuse, suspend, vary or discontinue your benefit), and the same space to describe in your own words what a flare does to you. Pairs with the full version above, which includes the background. ADAP only, not AISH.", file: "/pdfs/aish-adap/fillable/september-2026-updates/Fillable_MLA_Letter_s15-4_LetterOnly_with_guide.pdf", released: "2026-09-13" },
  { title: "Human Rights Complaint \u2014 Fillable Template (public)", desc: "A ready-to-adapt Alberta Human Rights Commission complaint for the AISH-to-ADAP transition \u2014 the discrimination-in-a-public-service and failure-to-accommodate arguments, with room for your own situation. The public, file-it-yourself companion to the Legal Package's draft complaint (Document 3).", file: "/pdfs/aish-adap/july-challenge/AHRC_Complaint_TEMPLATE_ADSB_public.pdf", released: "2026-07-17" },
  { title: "Human Rights Complaint \u2014 Step-by-Step Guide", desc: "A plain-language walkthrough of the Alberta Human Rights complaint form: what each section asks, the one-year limitation period, how to name the respondent, and how to describe the discrimination and the accommodation you needed. Read it alongside the fillable template.", file: "/pdfs/aish-adap/july-challenge/complaint-form -human-rights-complaint-guide.pdf", released: "2026-07-17" },
  { title: "UPDATED \u2014 Request to Record a Medical Appointment (Accommodation)", desc: "A consent-based request to audio-record your own medical appointment, so you have an accurate record of what was said. Built on the College of Physicians and Surgeons of Alberta's own guidance, which tells patients to explain their reason and ask the physician's consent first. You tick why you're asking (memory, cognition, anxiety, pain or medication, multiple providers, sharing with a caregiver) without disclosing a diagnosis, and it sets out fallbacks if recording is declined \u2014 a written summary before you leave, or permission to bring a support person to take notes. Includes your undertakings: you record only your own appointment, tell them each time, stop if asked, and never post it publicly. Two versions: fillable on any device, or a large-print copy to print and complete by hand.", file: "/pdfs/aish-adap/fillable/september-2026-updates/Fillable_Recording_Accommodation_Request_with_guide.pdf", released: "2026-09-13" },
  { title: "Before You See Your Doctor — Worksheet", desc: "A worksheet you fill in by hand at home and hand to your doctor at the start of the appointment, so the DS2444B medical report is built on your actual daily life instead of reconstructed from clinic notes in fifteen minutes. Ten sections: your conditions, what a bad day looks like, what an ordinary day looks like, how often the bad days come, what you used to do and cannot do now, help you need from another person, treatments tried and why any stopped, and your work history. It asks for the ordinary and specific — \u201cI nearly dropped my coffee cup because my arm gave out\u201d rather than \u201cweakness in my arm\u201d — and tells you not to leave anything out for seeming unrelated, because the assessment looks at your combined situation. The last page is a note to hand your doctor on what carries disproportionate weight and is commonly under-recorded: variability written as a range rather than a blended middle rating, permanence where further treatment will not restore capacity, accommodation where none can make sustained employment reliable, and the reason behind any limited adherence. Not a government form and not sent anywhere. Print it and write by hand.", file: "/pdfs/aish-adap/fillable/Before_You_See_Your_Doctor_Worksheet_July2026.pdf", released: "2026-07-18" },
  { title: "Travel Benefit Request \u2014 Getting to Medical Appointments", desc: "The travel benefit is a personal benefit with no government form and no box to tick \u2014 it has to be asked for in writing through your worker, which is why almost no one knows it exists. This letter does the asking. It quotes section 1 of Schedule 3 of AR 96/2026 and sets out the two routes that cover medical travel: Route A, regular access to serious care where going without would be life-threatening or permanently debilitating (which can include appointments across your own city \u2014 no travel outside your community required), and Route B, travelling outside your community for non-emergency care. You can claim both, plus a travel benefit for someone who has to accompany you. It answers the two objections before they are raised \u2014 that a similar benefit is available elsewhere, and that repayment might be a condition \u2014 and asks for the decision, the reason for any refusal, and any appeal route in writing. Do not send the completed letter to the campaign; it goes to your worker or regional office.", file: "/pdfs/aish-adap/fillable/Fillable_Travel_Benefit_Request_July2026.pdf", released: "2026-07-28" },
  { title: "Notice of Temporary Change of Availability", desc: "A form to tell the program, in writing, that your availability has temporarily changed — a flare, surgery, a hospital stay, a caregiving crisis. It puts on record that you are unavailable for a defined period for a health or circumstance reason, which is not the same as refusing to take part, and the rules treat those two very differently. Set your start and end dates, ask them to note it on your file, and keep a copy. Pairs with the phone script and the Barriers Notice.", file: "/pdfs/aish-adap/fillable/Notice_of_Temporary_Change_of_Availability.pdf", released: "2026-07-23" },
  { title: "Notice of Absence From Alberta", desc: "A form to tell the program, in writing, before you are temporarily away from Alberta. AISH and ADAP have residency rules, and an unreported absence can put your benefit at risk — this puts your dates and reason on the record beforehand and asks them to confirm in writing whether your benefit continues while you are away, and for how long. Ask before you go, not after, and keep a copy.", file: "/pdfs/aish-adap/fillable/Notice_of_Absence_From_Alberta.pdf", released: "2026-07-23" },
  { title: "When They Call — Phone Script", desc: "What to say when ADAP or a contracted navigator phones you about employment. The core move: being unable is not the same as refusing, and the rules treat those very differently — so the script keeps you from being recorded as refusing while you set out plainly what your health does not allow. Includes what to ask them to note on your file, what to write down during the call, and how to follow up in writing so your version is on the record. Keep it by the phone.", file: "/pdfs/aish-adap/july-2026-docs/ADSB_When_They_Call_Phone_Script.pdf", released: "2026-07-17" },
  { title: "ADAP Employment Participation — Barriers Notice (print and write)", desc: "The same formal notice in a print-and-write version, for anyone who would rather fill it in by hand than type into a PDF. Same content, same regulation citations, same six requests — including the Schedule 3 travel benefit most people are never told exists. Print it, write on it, and post or hand it in, or photograph it and email the photos. If you can fill in a PDF on screen, use the fillable version above instead.", file: "/pdfs/aish-adap/fillable/ADAP_Employment_Barriers_Notice_PrintAndWrite_July2026.pdf", released: "2026-07-22" },
  { title: "ADAP Employment Participation — Barriers Notice", desc: "A formal written notice to ADAP that your disability prevents you from taking part in employment programming or training, with a request for accommodation in writing. This is not refusing to participate \u2014 it is documenting that you are unable to. If ADAP grants accommodation, you get the exemption you need; if they refuse or don't respond, you hold written proof the program required participation and would not address the barrier. Either way the record is on your side. Two versions: fillable on any device, or print and write by hand. Current for the program as of July 2, 2026.", file: "/pdfs/aish-adap/fillable/Fillable_Employment_Barriers_Notice_July2026.pdf", released: "2026-07-04" },
  { title: "UPDATED \u2014 Disability Advocacy Consent Form", desc: "A consent form authorizing an advocate to act on your behalf \u2014 so someone you trust can speak to AISH, ADAP, the Appeals Secretariat, or a worker for you, and help with your file. You decide what it covers and you can withdraw it any time. Two versions: a fillable copy to complete on screen, or a print-and-fill copy to complete by hand.", file: "/pdfs/aish-adap/fillable/september-2026-updates/DISABILITY_Advocacy_Consent_Fillable_with_guide.pdf", released: "2026-09-13" },
  { title: "My Individual Plan — Self-Advocacy Worksheet", desc: "When you move to ADAP, someone will call you about employment services and ask you to help build a plan. This worksheet means you do not walk in cold. Fill it in first, at home, on your own terms, as the expert on your own life \u2014 your goals, what you can and cannot do, the accommodations you need, the barriers in your way, and the letters that back you up. Then the plan gets built around what YOU said. Includes plain-language pages on what to expect, a breakdown of what your ADAP letter really means, the Alberta Supports numbers, and an example for every section. Three versions: fill on screen (colour), fill on screen (printer-friendly), or print and write by hand. It is yours to keep \u2014 bring the original, let your worker take a copy.", file: "/pdfs/aish-adap/fillable/My_Individual_Plan_SelfAdvocacy_Worksheet.pdf", released: "2026-06-26" },
];

function withinWindow(dateStr) {
  if (!dateStr) return false;
  const released = new Date(dateStr + "T00:00:00");
  if (isNaN(released.getTime())) return false;
  const ageMs = Date.now() - released.getTime();
  const windowMs = JUST_DROPPED_DAYS * 24 * 60 * 60 * 1000;
  return ageMs >= 0 && ageMs <= windowMs;
}

function formatReleaseDate(dateStr) {
  const d = new Date(dateStr + "T00:00:00");
  if (isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString("en-CA", { year: "numeric", month: "short", day: "numeric" });
}

const TESTIMONIALS = [
  {
    title: "\u201CAll my focus is on surviving.\u201D",
    by: "Sarah-Jane",
    location: "Calgary",
    streams: ["AISH / ADAP / CPP-D"],
    body: `**Moved from AISH to ADAP**

## WHO I AM
I'm Sarah-Jane. I'm 39, 40 in July, and I live in Calgary with my husband.

## WHAT A NORMAL DAY LOOKS LIKE
I have many physical and mental disabilities. On a flare day I spend all day in bed resting and just trying to eat, hydrate, and do what I can for my pain. If it's not a flare day I spend some time talking to friends if I feel social. I rest even on good days a lot because the mental fallout from a flare day brings me down.

When I feel up to it, I like playing video games.

Without my husband doing what he can to care for me, I do not know if my psyche could handle my life. It is not a life anyone should have to live.

## WHAT HAPPENED
It started with hearing on social media about people who already got the letter and what it said, and the announcement from Danielle Smith about the change to ADAP.

Then I got my own letter. This is what it said:

_"If you refuse to participate in employment services your eligibility for continued ADAP financial assistance may be impacted."_

I lost $200 from not being on Canadian disability. I'm also having difficulties getting eye and dental care because coverage changed. The CPAP assessment used to be free. Now I can't get reassessed for my sleep apnea because I can't afford $75 for it, and though I need it, I can't afford to get a CPAP unless ADAP deems it necessary.

My first call from EmployNext was on August 19. I got an email first to schedule the call. I felt sick to my stomach leading up to, during, and after the call. I got a migraine from the stress, anxiety, and uncertainty of what they wanted from me.

I got a migraine from the stress almost every call. The frequency of the migraines I already deal with increased. I got more flare-ups, all because I was so stressed every day about call day with EmployNext. I hate trying to think fast on a call.

## WHAT I WANT PEOPLE TO UNDERSTAND
That I'm disabled, and as much as I would love to have a job, a sense of purpose, and doing something constructive, I know that is a fantasy world that I can never obtain. Disabled almost ALWAYS means they CAN'T work. Plus, they are taking away things that force companies to hire disabled people, and companies never want to deal with an employee that needs many accommodations. That's true for ALL the disabled people on ADAP. How do they expect us to work when we mentally and/or physically can't work and nobody will want to hire them? Many non-disabled people are even struggling to get a job.

## WHAT I WANT
I want them to stop pushing me into this EmployNext program because I am not capable of doing what they want. I just want to strive for what little happiness I can find in this awful body I'm stuck in. All my focus is on surviving. Making sure I eat, drink, and take care of myself. I do not have the capacity to also deal with thinking about getting a job. My stress can't handle all this new stress being added to me and other disabled people.

_Shared with permission, December 2026._`,
    released: "2026-12-09"
  },
  {
    title: "A Personal Story",
    by: "A member of our community",
    // body: "paste the story text here to show it inline as a quote (optional)",
    file: "/pdfs/aish-adap/personal-submission/Personal_Story_Submission.pdf",
    released: "2026-06-15"
  },
  {
    title: "In Memory of Bruce",
    by: "Bruce",
    file: "/pdfs/aish-adap/personal-submission/Bruce_Remembrance.pdf",
    readLabel: "Read Bruce's words",
    released: "2026-06-15"
  }
];

function collectJustDropped() {
  const items = [];

  // Documents
  DOCUMENTS.forEach(d => {
    if (withinWindow(d.released)) {
      items.push({
        kind: "Document",
        title: d.title,
        desc: d.desc,
        streams: streamsOf(d),
        href: encodePath(d.file),
        released: d.released,
        category: categoryLabel(d.cat)
      });
    }
  });

  // Reports (live in /pdfs/aish-adap/adsb-report-series/)
  REPORTS.forEach(r => {
    if (withinWindow(r.released)) {
      items.push({
        kind: "Report",
        title: r.title,
        desc: r.desc,
        streams: streamsOf(r),
        href: `/pdfs/aish-adap/adsb-report-series/${encodeURIComponent(r.file)}`,
        released: r.released,
        category: `Report ${r.num}`
      });
    }
  });

  // Audio (per-item)
  AUDIO_SERIES.forEach(series => {
    series.items.forEach(item => {
      if (withinWindow(item.released)) {
        items.push({
          kind: "Audio",
          title: item.title,
          desc: series.title,
          streams: streamsOf(item.streams || item.stream ? item : series),
          href: `/audio/${series.folder}/${encodeURIComponent(item.file)}`,
          released: item.released,
          category: series.title
        });
      }
    });
  });

  // Ministerial
  MINISTERIAL.forEach(m => {
    if (withinWindow(m.released)) {
      items.push({
        kind: "Ministerial",
        title: m.title,
        desc: m.desc,
        streams: streamsOf(m),
        href: `/pdfs/aish-adap/ministerial-correspondence/${encodeURIComponent(m.file)}`,
        released: m.released,
        category: m.type
      });
    }
  });

  // Take Action forms (fillables surfaced via ACTION_FORMS)
  ACTION_FORMS.forEach(f => {
    if (withinWindow(f.released)) {
      items.push({
        kind: "Form",
        title: f.title,
        desc: f.desc,
        streams: streamsOf(f),
        href: encodePath(f.file),
        released: f.released,
        category: "Take Action"
      });
    }
  });

  // Personal testimonials
  TESTIMONIALS.forEach(t => {
    if (withinWindow(t.released)) {
      items.push({
        kind: "Story",
        title: t.title || "A personal story",
        desc: t.by ? "Shared by " + (t.location ? t.by + ", " + t.location : t.by) : "A personal testimonial.",
        href: t.file ? encodePath(t.file) : "#testimonials",
        streams: streamsOf(t),
        released: t.released,
        category: "Personal Testimonial"
      });
    }
  });

  // Newest first
  items.sort((a, b) => b.released.localeCompare(a.released));
  return items;
}

function renderTestimonials() {
  const wrap = document.getElementById("testimonials-feed");
  if (!wrap || typeof TESTIMONIALS === "undefined" || !TESTIMONIALS.length) return;
  let html = "";
  TESTIMONIALS.forEach(t => {
    const byline = t.by ? (t.location ? t.by + ", " + t.location : t.by) : "";
    let inner = "";
    if (t.title) inner += '<h3 class="tm-title">' + dnEscape(t.title) + "</h3>";
    if (t.body) inner += '<div class="tm-quote">' + dnBodyToHtml(t.body) + "</div>";
    if (byline) inner += '<p class="tm-by">\u2014 ' + dnEscape(byline) + "</p>";
    if (t.file) inner += '<p class="tm-read"><a class="btn btn-primary" href="' + encodePath(t.file) + '" target="_blank" rel="noopener">' + dnEscape(t.readLabel || "Read the full story") + '</a></p>';
    html += '<article class="tm-card">' + inner + "</article>";
  });
  wrap.innerHTML = html;
}

// ─── Daily Accessible News ("Where Things Stand") ───
function dnFormatDate(d) {
  if (d.indexOf("-to-") !== -1) return "May 1\u201321, 2026";
  const parts = d.split("-").map(Number);
  const months = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  return months[parts[1]-1] + " " + parts[2] + ", " + parts[0];
}
function dnEscape(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
// Escape, then apply inline emphasis: **bold**, *italic*, _italic_,
// and links written as [text](https://...). Links are pulled out first so
// underscores or asterisks inside a web address are never read as emphasis.
function mdInline(s) {
  const links = [];
  const out = dnEscape(s)
    .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)"]+)\)/g, (m, text, url) => {
      links.push('<a href="' + url + '" target="_blank" rel="noopener">' + text + "</a>");
      return "\u0000" + (links.length - 1) + "\u0000";
    })
    .replace(/\*\*([^*]+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*]+?)\*/g, "<em>$1</em>")
    .replace(/_([^_]+?)_/g, "<em>$1</em>");
  return out.replace(/\u0000(\d+)\u0000/g, (m, i) => links[+i]);
}
function dnBodyToHtml(body) {
  const lines = body.split("\n");
  let html = "", para = [];
  const flush = () => { if (para.length) { html += "<p>" + mdInline(para.join(" ")) + "</p>"; para = []; } };
  lines.forEach(line => {
    const t = line.trim();
    if (t === "") { flush(); }
    else if (t.indexOf("## ") === 0) { flush(); html += '<h4 class="dn-h">' + mdInline(t.slice(3)) + "</h4>"; }
    else { para.push(t); }
  });
  flush();
  return html;
}
function renderDailyNews() {
  const wrap = document.getElementById("daily-news-feed");
  if (!wrap || typeof DAILY_NEWS === "undefined" || !DAILY_NEWS.length) return;
  const feed = DAILY_NEWS.filter(streamMatches);
  if (!feed.length) {
    wrap.innerHTML = streamChipRow("daily-news") +
      '<p class="stream-empty">No daily updates filed under <strong>' +
      dnEscape(streamLabel(activeStream)) + '</strong> yet.</p>';
    return;
  }
  const latest = feed[0];
  const rest = feed.slice(1);

  const dnItem = p => `
      <details class="dn-archive-item">
        <summary>${dnFormatDate(p.date)}</summary>
        <div class="dn-body">${dnBodyToHtml(p.body)}</div>
      </details>`;

  let html = streamChipRow("daily-news") + `
    <article class="dn-post dn-latest">
      <p class="dn-date">${dnFormatDate(latest.date)} \u00b7 latest</p>
      ${latest.title ? '<h3 class="dn-title">' + dnEscape(latest.title) + '</h3>' : ''}
      <div class="dn-body">${dnBodyToHtml(latest.body)}</div>
    </article>`;

  // Latest shown in full; every older post auto-grouped by its own month (newest month first).
  // Dynamic so new months (July, August, ...) never need a code change and no post is ever dropped.
  const MONTH_NAMES = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  const monthKeyOf = d => d.slice(0, 7); // "2026-07"
  const monthLabelOf = key => {
    const [y, m] = key.split("-");
    return `${MONTH_NAMES[parseInt(m, 10) - 1]} ${y}`;
  };

  // Preserve existing order (already newest-first) while bucketing by month
  const monthOrder = [];
  const byMonth = {};
  rest.forEach(p => {
    const key = monthKeyOf(p.date);
    if (!byMonth[key]) { byMonth[key] = []; monthOrder.push(key); }
    byMonth[key].push(p);
  });

  if (monthOrder.length) {
    html += `<h3 class="dn-archive-title">Earlier updates</h3>`;
    monthOrder.forEach(key => {
      const posts = byMonth[key];
      html += `
      <details class="dn-archive-item dn-month">
        <summary>${monthLabelOf(key)} \u2014 ${posts.length} earlier update${posts.length === 1 ? "" : "s"}</summary>
        <div class="dn-month-inner">${posts.map(dnItem).join("")}</div>
      </details>`;
    });
  }
  wrap.innerHTML = html;
}

function faqAnswerToHtml(a) {
  const lines = a.split("\n");
  let html = "", para = [], list = [];
  const flushP = () => { if (para.length) { html += "<p>" + mdInline(para.join(" ")) + "</p>"; para = []; } };
  const flushL = () => { if (list.length) { html += "<ul>" + list.map(li => "<li>" + mdInline(li) + "</li>").join("") + "</ul>"; list = []; } };
  lines.forEach(line => {
    const t = line.trim();
    if (t === "") { flushP(); flushL(); }
    else if (t.indexOf("- ") === 0) { flushP(); list.push(t.slice(2)); }
    else { flushL(); para.push(t); }
  });
  flushP(); flushL();
  return html;
}
function renderFAQ() {
  const wrap = document.getElementById("faq-list");
  if (!wrap || typeof FAQ === "undefined" || !FAQ.length) return;
  let html = streamChipRow("faq");
  // In the "All" view the categories are grouped under a heading for each
  // side, so the kids' questions read as their own set rather than being
  // appended to the adult ones. Filtered views need no heading.
  let lastHeading = null;
  FAQ.forEach(group => {
    const items = group.items.filter(streamMatches);
    if (!items.length) return;
    if (activeStream === "All") {
      const head = (group.stream || (items[0] && items[0].stream) || DEFAULT_STREAM);
      if (head !== lastHeading) {
        lastHeading = head;
        html += '<h3 class="faq-stream-head">' + dnEscape(streamLabel(head)) + "</h3>";
      }
    }
    html += '<div class="faq-cat"><h3 class="faq-cat-title">' + dnEscape(group.cat) + "</h3>";
    items.forEach(item => {
      html += `
      <details class="dn-archive-item faq-item">
        <summary>${dnEscape(item.q)}</summary>
        <div class="dn-body faq-a">${faqAnswerToHtml(item.a)}</div>
      </details>`;
    });
    html += "</div>";
  });
  wrap.innerHTML = html;
}

// ─── Email a Letter ───
function elComposeUrl(provider, to, cc, subject, body) {
  var t = encodeURIComponent(to || ""), c = encodeURIComponent(cc || ""),
      s = encodeURIComponent(subject || ""), b = encodeURIComponent(body || "");
  switch (provider) {
    case "gmail":   return "https://mail.google.com/mail/?view=cm&fs=1&to=" + t + "&cc=" + c + "&su=" + s + "&body=" + b;
    case "outlook": return "https://outlook.live.com/mail/0/deeplink/compose?to=" + t + "&cc=" + c + "&subject=" + s + "&body=" + b;
    case "yahoo":   return "https://compose.mail.yahoo.com/?to=" + t + "&cc=" + c + "&subject=" + s + "&body=" + b;
    default:        return "mailto:" + t + "?cc=" + c + "&subject=" + s + "&body=" + b;
  }
}
function elSend(id, provider) {
  var to = document.getElementById("el-to-" + id).value;
  var ccEl = document.getElementById("el-cc-" + id);
  var cc = ccEl ? ccEl.value : "";
  var subject = document.getElementById("el-subject-" + id).value;
  var body = document.getElementById("el-body-" + id).value;
  try { if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(body); } catch (e) {}
  var url = elComposeUrl(provider, to, cc, subject, body);
  if (provider === "default") { window.location.href = url; } else { window.open(url, "_blank", "noopener"); }
  var t = document.getElementById("el-toast-" + id);
  if (t) t.textContent = "Opened your email. The full letter is also copied to your clipboard, in case anything looks cut off.";
}
function elCopy(id) {
  var ta = document.getElementById("el-body-" + id);
  var btn = document.getElementById("el-copy-" + id);
  var done = function () {
    btn.textContent = "\u2713 Copied";
    btn.classList.add("copied");
    setTimeout(function () { btn.textContent = "Copy the whole letter"; btn.classList.remove("copied"); }, 2200);
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(ta.value).then(done).catch(function () { ta.focus(); ta.select(); try { document.execCommand("copy"); done(); } catch (e) {} });
  } else { ta.focus(); ta.select(); try { document.execCommand("copy"); done(); } catch (e) {} }
}
// AISH and ADAP offices have merged. There are no office-specific inboxes any
// more \u2014 every office routes to one of four zone inboxes. Letters that should go
// to a person's own office carry zonePicker:true and get this dropdown.
var AISH_ZONES = [
  { email: "ALSS.NorthZoneDIA@gov.ab.ca",      label: "North \u2014 Edmonton, St. Albert, Sherwood Park, Spruce Grove, Leduc, Grande Prairie, Fort McMurray, Cold Lake and the north" },
  { email: "calgaryaish@gov.ab.ca",        label: "Calgary \u2014 Calgary, Airdrie, Canmore, Claresholm" },
  { email: "aish.centralregion@gov.ab.ca", label: "Central \u2014 Red Deer, Camrose, Drumheller, Olds, Stettler, Wetaskiwin, Lloydminster, Wainwright, Rocky Mountain House" },
  { email: "southaish@gov.ab.ca",          label: "South \u2014 Lethbridge, Medicine Hat, Brooks, Taber, Pincher Creek, Crowsnest Pass" }
];
function elZoneOptions() {
  var o = '<option value="">Choose the zone that covers where you live\u2026</option>';
  AISH_ZONES.forEach(function (z) {
    o += '<option value="' + z.email + '">' + z.label + '</option>';
  });
  return o;
}
// Writes the chosen zone address into that letter's To box.
function elPickZone(id, email) {
  var to = document.getElementById("el-to-" + id);
  if (to) to.value = email;
}
function renderEmailLetters() {
  var wrap = document.getElementById("email-letters-list");
  if (!wrap || typeof EMAIL_LETTERS === "undefined" || !EMAIL_LETTERS.length) return;
  var html = "";
  EMAIL_LETTERS.forEach(function (L) {
    var ccField = (typeof L.cc !== "undefined") ?
      ('<div class="el-field"><label>Cc</label><input type="text" id="el-cc-' + L.id + '">' +
       (L.ccHint ? '<p class="el-hint">' + L.ccHint + '</p>' : '') + '</div>') : '';
    html +=
      '<article class="el-card' + (L.featured ? ' el-featured' : '') + '">' +
        (L.featured ? '<p class="el-badge">\u2605 Featured letter</p>' : '') +
        '<h3 class="el-title">' + dnEscape(L.title) + '</h3>' +
        '<p class="el-blurb">' + dnEscape(L.blurb) + '</p>' +
        '<details class="el-tools">' +
          '<summary>\u2709\ufe0f Fill it in and email it</summary>' +
          '<div class="el-body-wrap">' +
            (L.zonePicker ?
              '<div class="el-field"><label>Your AISH and ADAP office</label>' +
                '<select class="el-zone" id="el-zone-' + L.id + '" style="width:100%;padding:.6rem;font:inherit" onchange="elPickZone(\'' + L.id + '\', this.value)">' + elZoneOptions() + '</select>' +
                '<p class="el-hint">AISH and ADAP offices have merged, so there are no office-specific addresses any more. Pick your zone and it will fill in the To box below.</p>' +
              '</div>' : '') +
            '<div class="el-field"><label>To</label><input type="text" id="el-to-' + L.id + '">' +
              (L.toHint ? '<p class="el-hint">' + L.toHint + '</p>' : '') + '</div>' +
            ccField +
            '<div class="el-field"><label>Subject</label><input type="text" id="el-subject-' + L.id + '"></div>' +
            '<div class="el-field"><label>The letter (edit anything in [brackets], then send)</label>' +
              '<textarea id="el-body-' + L.id + '"></textarea></div>' +
            '<p class="el-picker-label">Which email do you use?</p>' +
            '<div class="el-providers">' +
              '<button class="el-prov" onclick="elSend(\'' + L.id + '\',\'gmail\')"><span class="el-dot g"></span>Gmail</button>' +
              '<button class="el-prov" onclick="elSend(\'' + L.id + '\',\'outlook\')"><span class="el-dot o"></span>Outlook</button>' +
              '<button class="el-prov" onclick="elSend(\'' + L.id + '\',\'yahoo\')"><span class="el-dot y"></span>Yahoo</button>' +
              '<button class="el-prov" onclick="elSend(\'' + L.id + '\',\'default\')"><span class="el-dot m"></span>Other / app</button>' +
            '</div>' +
            '<div class="el-btn-row">' +
              '<button class="btn btn-primary" id="el-copy-' + L.id + '" onclick="elCopy(\'' + L.id + '\')">Copy the whole letter</button>' +
              (L.pdf ? '<a class="el-pdf" href="' + encodePath(L.pdf) + '" target="_blank" rel="noopener">Prefer the PDF? \u2192</a>' : '') +
            '</div>' +
            '<div class="el-toast" id="el-toast-' + L.id + '"></div>' +
            (L.note ? '<div class="el-note">' + dnEscape(L.note) + '</div>' : '') +
          '</div>' +
        '</details>' +
      '</article>';
  });
  wrap.innerHTML = html;
  // populate field values from data (avoids HTML-escaping the letter bodies)
  EMAIL_LETTERS.forEach(function (L) {
    document.getElementById("el-to-" + L.id).value = L.to || "";
    var ccEl = document.getElementById("el-cc-" + L.id);
    if (ccEl) ccEl.value = L.cc || "";
    document.getElementById("el-subject-" + L.id).value = L.subject || "";
    document.getElementById("el-body-" + L.id).value = L.body || "";
  });
}

function renderJustDropped() {
  const section = document.getElementById("just-dropped");
  const grid = document.getElementById("just-dropped-grid");
  const empty = document.getElementById("just-dropped-empty");
  const countLabel = document.getElementById("just-dropped-count");
  if (!section || !grid) return;

  const items = collectJustDropped().filter(streamMatches);

  if (countLabel) {
    countLabel.textContent = items.length === 0
      ? `Nothing in the last ${JUST_DROPPED_DAYS} days`
      : items.length === 1
      ? `1 new item in the last ${JUST_DROPPED_DAYS} days`
      : `${items.length} new items in the last ${JUST_DROPPED_DAYS} days`;
  }

  if (items.length === 0) {
    grid.innerHTML = "";
    if (empty) empty.hidden = false;
    return;
  }
  if (empty) empty.hidden = true;

  grid.innerHTML = items.map(item => `
    <article class="card jd-card ${streamClass(item)}">
      <p class="card-num">
        <span class="jd-pill">New</span>${streamTag(item)}
        ${item.kind} · ${item.category} · ${formatReleaseDate(item.released)}
      </p>
      <h3 class="card-title">${item.title}</h3>
      <p class="card-desc">${mdBold(item.desc || "")}</p>
      <div class="card-actions">
        <a class="view" href="${item.href}" target="_blank" rel="noopener">${item.kind === "Audio" ? "Listen →" : "View →"}</a>
        <a download href="${item.href}">Download</a>
      </div>
    </article>
  `).join("");
}

function renderFlyers() {
  const grid = document.getElementById("flyer-grid");
  if (!grid) return;
  const shownFlyers = FLYERS.filter(streamMatches);
  if (!shownFlyers.length) { grid.innerHTML = streamEmpty("flyers"); return; }
  grid.innerHTML = shownFlyers.map(f => {
    const folder = f.path || "posters";
    const url = `/pdfs/aish-adap/flyers/${folder}/${encodeURIComponent(f.img)}`;
    return `
    <a class="flyer" href="${url}" target="_blank" rel="noopener" aria-label="${f.label} flyer">
      <img src="${url}" alt="${f.label} flyer" loading="lazy">
      <span class="flyer-label">${f.label}</span>
    </a>
  `;
  }).join("");
}

// ─── Render: Reports grid ───
function renderReports() {
  const grid = document.getElementById("reports-grid");
  if (!grid) return;
  const shownReports = REPORTS.filter(streamMatches);
  if (!shownReports.length) { grid.innerHTML = streamEmpty("reports"); return; }
  grid.innerHTML = shownReports.map(r => `
    <article class="card ${streamClass(r)}">
      <p class="card-num">Report ${r.num}</p>
      <h3 class="card-title">${r.title}</h3>
      <p class="card-desc">${mdBold(r.desc)}</p>
      <div class="card-actions">
        <a class="view" href="/pdfs/aish-adap/adsb-report-series/${encodeURIComponent(r.file)}" target="_blank" rel="noopener">View →</a>
        <a download href="/pdfs/aish-adap/adsb-report-series/${encodeURIComponent(r.file)}">Download</a>
      </div>
    </article>
  `).join("");
}

const REFERENCE_LIBRARY = [
  { cat: "form", streams: ["PDD", "Children / FSCD"], title: "NEW \u2014 PDD Intake Prep Kit: The 24 Adaptive Skills, One Fillable Page Each", desc: "**Getting ready for a PDD intake, one skill at a time.** PDD (Persons with Developmental Disabilities) funds supports like staffing and day programs for adults with a developmental disability. You can apply at 16, and services start at 18. To qualify, a person must meet three tests: the disability showed up before age 18, an IQ assessment of 70 or lower, and needing help with **6 or more of the 24 adaptive skills**. This kit is about that third test. It gives each of the 24 skills its own fillable page, with the government\u2019s own description and examples copied word for word from the PDD Adaptive Skills Inventory. The key line from the government\u2019s form: needing help **sometimes** counts, and help can be physical, showing or pointing, or reminders. So describe the worst day, not the best, count the reminders, and write what happens without help. A summary page at the end pulls it together for the intake meeting. It also covers the IQ test usually needing to be from the last 5 years, and asking for the decision in writing with how to appeal. This is a preparation worksheet, not a government form. PDD staff fill in the official assessment. It\u2019s yours to keep: don\u2019t send it to ADSB.", file: "/pdfs/pdd/fillable/ADSB_PDD_Adaptive_Skills_Prep_Kit.pdf", released: "2026-10-17" },
  { cat: "form", streams: ["AISH / ADAP / CPP-D"], title: "NEW \u2014 Repayment Agreement (DS0976): Read This Before You Sign Anything", desc: "**This is the agreement you sign when the government says you were overpaid and wants the money back.** Signing it turns the amount on it into a debt you have agreed to. Section 2 sets how much comes off your monthly cheque. The printed choices are 10 percent of the maximum benefit, or \u201cOther\u201d with an amount you write in. Nothing on the form says 10 percent is required, so if that would leave you unable to pay rent or eat, you can ask for a smaller amount. If you don\u2019t agree you were overpaid, or with the figure, that is an appealable decision, and this agreement is not the place to settle it. Make sure you leave with your own copy. Built from the current official version, Rev. 2026-07. It is NOT an official government form: ask your worker first whether they\u2019ll accept this working copy, and if not, ask them to email or mail you the official one. Send it to the government, never to ADSB, and keep a dated copy.", file: "/pdfs/aish-adap/fillable/ADSB_Fillable_DS0976_AISH_and_ADAP_Repayment_Agreement.pdf", released: "2026-10-17" },
  { cat: "form", streams: ["AISH / ADAP / CPP-D", "Income Support"], title: "NEW \u2014 Consent To Third Party Payment (DS5511): Paying Your Rent Or A Bill Directly", desc: "**This lets part of your money go straight to somebody else instead of to you.** Most often that\u2019s rent to a landlord or a bill to a utility, but it can also pay a vendor for an approved benefit, once or every month. You can cancel it any time, in writing. The consent can last a maximum of 5 years, so make sure the expiry date is filled in. It works for AISH, ADAP and Income Support. It isn\u2019t linked from any AISH or ADAP page we could find. Built from the current official version, Rev. 2026-07. It is NOT an official government form: ask your worker first whether they\u2019ll accept this working copy, and if not, ask them to email or mail you the official one. Send it to the government, never to ADSB, and keep a dated copy.", file: "/pdfs/aish-adap/fillable/ADSB_Fillable_DS5511_Consent_to_Third_Party_Payment.pdf", released: "2026-10-17" },
  { cat: "form", streams: ["AISH / ADAP / CPP-D", "Income Support"], title: "NEW \u2014 Direct Deposit Registration (EMP2443IS): Get Paid Into Your Bank Account", desc: "**This sets up or changes direct deposit for AISH, ADAP or Income Support.** Your money goes into only one bank account, and you have to tell the government right away if you change or close it. **You do not have to get the bank to stamp the government form.** The form itself says a voided personalized cheque works, and so does your bank\u2019s own direct deposit form, if it has your name and banking information on it. The guide explains the three numbers you need: branch (transit), bank (institution) and account. This form carries your bank account number, so send it only to your worker. Built from the current official version, Rev. 2026-08. It is NOT an official government form: ask your worker first whether they\u2019ll accept this working copy, and if not, ask them to email or mail you the official one. Send it to the government, never to ADSB, and keep a dated copy.", file: "/pdfs/aish-adap/fillable/ADSB_Fillable_EMP2443IS_Direct_Deposit_Registration.pdf", released: "2026-10-17" },
  { cat: "form", streams: ["AISH / ADAP / CPP-D", "Income Support", "Children / FSCD"], title: "NEW \u2014 Notice Of Appeal (AAS13358) For AISH, ADAP And Income Support: Mind The 30 Days", desc: "**This one form starts an appeal for AISH, ADAP, Income Support, the Alberta Child and Adult Health Benefits, and FSCD.** It goes to the Appeals Secretariat. **The time limit is 30 days** from when you were told of the decision, or 45 days for FSCD. If you\u2019re late, file anyway and explain why in the box on the form. Not every decision can be appealed. AISH medical eligibility decisions can\u2019t be, and neither can the July 2026 move from AISH to ADAP. But the form says the government will pay for one medical assessment if you apply to be assessed for AISH, with no time limit. Watch the \u201cno new information\u201d rule: the appeal panel can\u2019t look at anything AISH or ADAP hasn\u2019t already seen, so get new documents to your worker before you file. Built from the current official version, Rev. 2026-08. It is NOT an official government form: ask the Appeals Secretariat first whether they\u2019ll accept this working copy, and if not, ask them to email or mail you the official one. Send it to the government, never to ADSB, and keep a dated copy.", file: "/pdfs/aish-adap/fillable/ADSB_Fillable_AAS13358_Notice_of_Appeal.pdf", released: "2026-10-17" },
  { cat: "form", streams: ["AISH / ADAP / CPP-D", "Children / FSCD", "PDD", "Income Support"], title: "NEW \u2014 Consent To Release Information (AAS13391), Rebuilt From The July 2026 Version", desc: "**This is the consent that lets information about you move between the government and someone else**, like your advocate, a family member or your MLA\u2019s office. One form covers eleven programs, including AISH, ADAP, FSCD, PDD, Income Support and DRES. Be specific about what\u2019s released, who gives it, who gets it, and why, because a vague consent releases more than you meant. Set an expiry date. You can take it back in writing at any time. You can also sign for someone else if you are their authorized representative, like a guardian or trustee. Rebuilt from the current official version, Rev. 2026-07. It is NOT an official government form: ask your worker first whether they\u2019ll accept this working copy, and if not, ask them to email or mail you the official one. Send it to the government, never to ADSB, and keep a dated copy.", file: "/pdfs/aish-adap/fillable/ADSB_Fillable_AAS13391_Consent_to_Release_Information.pdf", released: "2026-10-17" },
  { cat: "form", streams: ["AISH / ADAP / CPP-D", "Income Support"], title: "NEW \u2014 Canada Revenue Agency Consent (DS2318A): Letting AISH Or ADAP Check Your Taxes", desc: "**This lets the Canada Revenue Agency send your tax information straight to AISH, ADAP or Income Support**, so they can check your income without asking you for paperwork each year. AISH and ADAP need one from you and one from your spouse or cohabiting partner. **It doesn\u2019t expire at the end of the year.** The form says it covers past tax years, the current one, and every year after that you get assistance. It asks for your Social Insurance Number, so send it only to your worker. It isn\u2019t linked from any public alberta.ca page we could find. Built from the current official version, Rev. 2026-07. It is NOT an official government form: ask your worker first whether they\u2019ll accept this working copy, and if not, ask them to email or mail you the official one. Send it to the government, never to ADSB, and keep a dated copy.", file: "/pdfs/aish-adap/fillable/ADSB_Fillable_DS2318A_Canada_Revenue_Agency_Consent.pdf", released: "2026-10-17" },
  { cat: "form", streams: ["AISH / ADAP / CPP-D"], title: "NEW \u2014 The AISH And ADAP Application (DS2444A), With An Explainer First", desc: "**The application for AISH and ADAP, with a plain-language explainer in front.** Since July 2, 2026 the two programs share one application, and both parts have to arrive: this one, which you fill in, and the Medical Report (DS2444B), filled in by a doctor or nurse practitioner. The explainer covers the four questions at the front that can shorten the application. **If you were moved from AISH to ADAP in July 2026**, you only fill in Information About You, Employment History and Education and Training History, plus a Medical Report. If you applied before July 2, 2026 and are still waiting, don\u2019t fill this in. Includes where to send it: online, fax, email or mail. Checked against the current official version, Rev. 2026-10. It is NOT an official government form: ask first whether they\u2019ll accept this working copy, and if not, ask them to email or mail you the official one. Send it to the government, never to ADSB, and keep a dated copy.", file: "/pdfs/aish-adap/fillable/ADSB_Fillable_DS2444A_Disability_Income_Assistance_Application.pdf", released: "2026-10-17" },
  { cat: "form", streams: ["AISH / ADAP / CPP-D"], title: "NEW \u2014 The AISH And ADAP Medical Report (DS2444B), With What The Government Tells Your Doctor", desc: "**Part B of the application, filled in by a doctor registered in Alberta or a nurse practitioner**, or the application won\u2019t be processed. The explainer quotes what the government tells your doctor, and prints the two rating scales word for word: Activities of Daily Living, and mental and emotional well-being. Those scales decide a great deal, and most people never see them written down. Attach reports about your condition, diagnosis and impairment, but don\u2019t send your entire medical record. The official version is now Rev. 2026-09. This working copy was built from Rev. 2026-07. The questions are the same, and the newer guidance for doctors is set out in the explainer. It is NOT an official government form: ask first whether they\u2019ll accept this working copy, and if not, ask them to email or mail you the official one. Send it to the government, never to ADSB, and keep a dated copy.", file: "/pdfs/aish-adap/fillable/ADSB_Fillable_DS2444B_Disability_Income_Assistance_Medical_Report.pdf", released: "2026-10-17" },
  { cat: "form", streams: ["AISH / ADAP / CPP-D"], title: "NEW \u2014 Funeral Benefits Application (DS12960) For AISH And ADAP Clients", desc: "**Help with funeral costs for an AISH or ADAP client who has died.** It covers funeral expenses up to $4,601, embalming up to $781, a ceremony up to $1,041, transportation at $1.13 a kilometre after the first 20 km, and a cemetery plot or other resting place. **If the funeral already happened and was paid for, you may still get the money back**, up to six months after the expense, with the paid invoices. You can ask for more than the listed rates in exceptional cases, on a separate form (EMP13237). The guide lists who can apply, in order of priority. It isn\u2019t linked from any public page we could find. Built from the current official version, Rev. 2026-07. It is NOT an official government form: ask the Health and Funeral Benefits Unit first whether they\u2019ll accept this working copy, and if not, ask them to email or mail you the official one. Send it to the government, never to ADSB, and keep a dated copy.", file: "/pdfs/aish-adap/fillable/ADSB_Fillable_DS12960_Funeral_Benefits_Application_AISH_ADAP.pdf", released: "2026-10-17" },
  { cat: "form", streams: ["AISH / ADAP / CPP-D"], title: "NEW \u2014 Health Services Request (DS5551) \u2014 Fillable Copy, With A Plain-Language Guide", desc: "**This is how you ask AISH to pay for a health service your Health Benefits Card does not normally cover:** acupuncture, chiropractic, massage therapy, physiotherapy, or something else you name. The official form (DS5551) is not in either policy manual. It sits only on the government\u2019s forms site, and it only opens in Adobe Reader on a computer. This working copy fills on a phone, tablet or computer, with a plain-language guide first. Four people fill in parts of it: you, a witness, a doctor or health professional who is NOT giving the treatment, and the person who is. You also need a separate treatment plan with the cost, how often, how long, and the expected result. Incomplete forms cannot be processed. It is NOT an official government form, so ask your worker first: \u201cWill you accept this working copy of DS5551?\u201d **The official form is right beside it.** It is version Rev. 2026-07, four pages, and it now names both AISH and ADAP, so ADAP clients use it too. Our working copy is built from that same July 2026 version. **The official form has to be printed and filled in by hand.** It\u2019s locked, so you can\u2019t type into it. Send it to your worker, never to ADSB, and keep a dated copy.", file: "/pdfs/aish-adap/fillable/ADSB_Fillable_DS5551_Health_Services_Request_Rev2026-07.pdf", released: "2026-10-17" },
  { cat: "form", streams: ["AISH / ADAP / CPP-D"], title: "Health Services Request (DS5551) \u2014 The Official Government Form, Rev. 2026-07", desc: "The Government of Alberta\u2019s own DS5551, version Rev. 2026-07. Four pages. It now names both AISH and ADAP, so ADAP clients use it too, and it names the Protection of Privacy Act. Our fillable copy listed just above is built from this same version, which has a plain-language guide. **This form has to be printed and filled in by hand.** It\u2019s locked, so you can\u2019t type into it on a phone or a computer. If you\u2019d rather type, use our fillable copy above, and ask your worker first whether they\u2019ll accept it. Send whichever your worker accepts to your worker, never to ADSB.", file: "/pdfs/aish-adap/government-form-originals/government-forms/DS5551.pdf", released: "2026-10-17" },
  { cat: "form", streams: ["General Topics", "AISH / ADAP / CPP-D", "Income Support", "Seniors Benefits CPP/CPPD"], title: "NEW \u2014 Civida Annual Income Review (Fillable)", desc: "**If you rent from Civida (community housing in Edmonton), this is the form you get every year to set your rent.** Our fillable copy, so you can fill it in on screen, keep a copy, and check it before it goes in. It is Civida\u2019s own form, scanned blank with the district and tenant codes blanked out; the fillable boxes were added by us. Nine pages: who lives with you, household members\u2019 income and student status, pets, income and the documents Civida asks for, all sources of income, emergency contacts, the smoking agreement, the authorization you sign, and a parking form. **Read the income pages before you sign.** Civida asks for documents on every household member aged 22 and older, and its list of income sources includes the **Canada Child Benefit and Alberta Child and Family Benefit**, the GST credit, AISH and Income Support stubs, CPP disability, and any one-time payment equal to or more than 10% of household income. The authorization lets Civida make inquiries to any government office to verify what you report, and says that not answering a request for more information may lead to a 90-day Notice to Terminate. Keep a copy of everything you hand in, and the date you handed it in.", file: "/pdfs/shared/fillable/Civida_Annual_Income_Review_2026_FILLABLE.pdf", released: "2026-10-13" },
  { cat: "form", streams: ["AISH / ADAP / CPP-D", "Seniors Benefits CPP/CPPD"], title: "NEW \u2014 Maintenance Medications Form \u2014 Fillable Copy, With A Guide To Read Before You Sign", desc: "**Since October 1, 2026, long-term medications are supposed to be filled as at least an 84-day supply (about 3 months). If you get shorter fills, your pharmacy has to have you sign this form.** This is our fillable copy, so you can read it and fill it in before you\u2019re at the counter. It holds the same information as the Alberta Blue Cross sample form (BE011-0157, September 2026), and it says at the top that it is not an Alberta Blue Cross document. Page 3 is our plain-language guide to what you are signing. Things to know: shorter fills \u201cmay result in additional dispensing fees\u201d \u2014 ask if you\u2019ll be charged, and how much, before you sign. You can refuse or withdraw consent at any time, in writing, by email or by telling your pharmacist. You get a copy of what you sign. Billing concerns: Alberta Blue Cross, 1-866-441-8477. Your pharmacy may use its own version, but it has to include the same information.", file: "/pdfs/aish-adap/fillable/Maintenance_Medications_Frequent_Dispensing_Form_fillable_ADSB.pdf", released: "2026-10-08" },
  { cat: "form", streams: ["AISH / ADAP / CPP-D", "Seniors Benefits CPP/CPPD"], title: "Maintenance Medications Form \u2014 The Alberta Blue Cross Original", desc: "**The official sample form, on the Alberta Blue Cross website. Our fillable copy with a plain-language guide is the entry just before this one.** Since October 1, 2026, long-term medications are supposed to be filled as at least an 84-day supply (about 3 months). If you get shorter fills, your pharmacy has to have you sign this form. Read it before you\u2019re at the counter. Shorter fills \u201cmay result in additional dispensing fees\u201d \u2014 ask if you\u2019ll be charged, and how much, before you sign. You can refuse or withdraw consent at any time, in writing, by email or by telling your pharmacist. You get a copy of what you sign. The form has to be signed again every 12 months. Billing concerns: Alberta Blue Cross, 1-866-441-8477. Your pharmacy may use its own version, but it has to include the same information. This button opens the official form on the Alberta Blue Cross website (form BE011-0157, revised September 2026).", file: "https://www.ab.bluecross.ca/pdfs/maintenance-med-fda-form.pdf", released: "2026-10-08" },
  { cat: "manual", title: "Policy Manual Update \u2014 Disability Related Employment Supports: Limits Capped, Exceptions Removed (CEIS-2026-002)", desc: "The government\u2019s own one-page update, issued 9 October 2026 by Kim Gill, Acting Executive Director, Income Services Branch, and Statutory Director, Income and Employment Supports, effective immediately. Disability Related Employment Supports (DRES) pays for supports that help people with disabilities study, train, look for work or keep a job. The update lists four changes: funding maximums are capped at their current rate; the provisions that let a Zone Director approve requests above the maximum are removed; the Review of Decision wording now sets out a Level 1 review by a Service Delivery Team Supervisor or Manager and a Level 2 review by the Statutory Director; and the policy suite is reworded for clarity. It does not give the dollar amounts. Five policy pages were updated, alongside the DRES Regulation and Ministerial Order.", file: "/pdfs/aish-adap/program-policy-manual-updates/PMUCEI09-10-2026.jpg", released: "2026-10-09" },
  { cat: "manual", title: "Program Policy Manual Update \u2014 2027 Rate Increase (2%), AISH and ADAP (DIA-Program-2026-012, December 18, 2026)", desc: "The government's own update, issued 18 December 2026, effective January 1, 2027. AISH and ADAP benefits go up 2%: AISH $1,940 to $1,979, ADAP $1,740 to $1,775, the ADAP transition benefit $200 to $204, and the child benefit amounts. The modified living allowance, the exempt part of a partner's pension income, and most personal benefits go up 2% too. The earnings exemptions are not on the list.", file: "/pdfs/aish-adap/program-policy-manual-updates/PPMUSIA%2018-12-2026.jpg", released: "2026-12-18" },
  { cat: "manual", streams: ["Income Support"], title: "Policy Manual Update \u2014 2027 Rate Increase (2%), Income Support (IS-ETW/BFE-2026-016, December 18, 2026)", desc: "The Income Support version, issued 18 December 2026, effective January 1, 2027. Core essential and core shelter benefits and most supplementary benefits go up 2%, including shelters and the Escaping Abuse start-up benefit, child supplement, child care, emergency allowance, funeral benefits and health benefits such as CPAP devices and special diets.", file: "/pdfs/aish-adap/program-policy-manual-updates/PMUIS%2018-12-2026.jpg", released: "2026-12-18" },
  { cat: "manual", streams: ["AISH / ADAP / CPP-D", "Income Support"], title: "Policy Update \u2014 Child Support Services: 2027 Rates in Income Calculations (CSS-2026-001, December 18, 2026)", desc: "For parents on AISH, ADAP or Income Support who use the government's Child Support Services program. Staff working out your yearly income for a child support court application use the new 2027 benefit rates, including on the Statement of Income from Social Assistance (CSS 11271). Effective January 1, 2027.", file: "/pdfs/aish-adap/program-policy-manual-updates/PPMUCSS%2018-12-2026.jpg", released: "2026-12-18" },
  { cat: "manual", streams: ["AISH / ADAP / CPP-D", "Income Support"], title: "Policy Update \u2014 Child Support Services Program Manual: 2027 Rates (CSS-Program-2026-001, December 18, 2026)", desc: "The companion update to CSS-2026-001, issued the same day, effective January 1, 2027. It updates the Child Support Services program manual so income calculations for court use the new 2027 AISH, ADAP and Income Support rates.", file: "/pdfs/aish-adap/program-policy-manual-updates/PMUCSS%2018-12-2026.jpg", released: "2026-12-18" },
  { cat: "manual", title: "Program Policy Manual Update \u2014 Manitoba Children\u2019s Special Allowance Settlement Exemption, AISH and ADAP (December 4, 2026)", desc: "The government's own update, issued 4 December 2026, effective immediately. Payments from the Manitoba Children's Special Allowance class action settlement (for people who were in Manitoba child welfare care between January 1, 2005 and March 31, 2019) are not counted as income on AISH or ADAP. A Ministerial Order also exempts them as an asset, including anything bought with them.", file: "/pdfs/aish-adap/program-policy-manual-updates/PPMUDIA%2004-12-2026.jpg", released: "2026-12-04" },
  { cat: "manual", streams: ["Income Support"], title: "Policy Manual Update \u2014 Manitoba Children\u2019s Special Allowance Settlement Exemption, Income Support (December 4, 2026)", desc: "The Income Support version, issued the same day, 4 December 2026, effective immediately. Under Ministerial Order 2026-042, the settlement payments are exempt as income and as an asset for Expected to Work and Barriers to Full Employment clients, including anything bought with them. Funeral Benefits for Low Income Albertans was updated too, so the payment doesn't count against survivors or the estate.", file: "/pdfs/income-support/PMUIS%2004-12-2026.jpg", released: "2026-12-04" },
  { cat: "manual", title: "Program Policy Manual Update \u2014 Foster Caregiver Payments and Canadian Armed Forces Settlement Exemption, AISH and ADAP (2026-009)", desc: "The government's own update, issued 19 November 2026 by Marika Giessen, Executive Director, Income Services Branch, effective immediately. It says two payments are not counted as income on AISH or ADAP: the $1,500 Government of Alberta foster caregiver payments (for referring a new foster home, or for becoming a fully licensed foster caregiver), and the Government of Canada Canadian Armed Forces racial discrimination and harassment settlement ($5,000 to $35,000). Ministerial Orders also exempt both as assets, including anything bought with them. Two policy pages were updated: the Income Type Exemption Table and Government Payments.", file: "/pdfs/aish-adap/program-policy-manual-updates/DIAPPMU%20-2026-009.jpg", released: "2026-11-19" },
  { cat: "manual", streams: ["Income Support"], title: "Policy Manual Update \u2014 Foster Caregiver Payments and Canadian Armed Forces Settlement Exemption, Income Support (IS-ETW/BFE-2026-014)", desc: "The Income Support version, issued the same day, 19 November 2026, effective immediately. Under Ministerial Orders 2026-037 (foster caregiver payments) and 2026-040 (Armed Forces settlement), both payments are not counted as a financial resource, an asset or a liquid asset for Expected to Work and Barriers to Full Employment clients, including anything bought with them. It also exempts them for responsible survivors and the estate under Funeral Benefits for Low Income Albertans.", file: "/pdfs/income-support/PMU-IS-IS-ETW_BFE-2026-014.jpg", released: "2026-11-19" },
  { cat: "manual", title: "Program Policy Manual Update \u2014 Alberta Energy Rebate Payment Exemption, AISH and ADAP (DIA-Program-2026-008)", desc: "The government\u2019s own one-page update, issued 14 October 2026 by Kim Gill, Acting Executive Director, Income Services Branch, effective immediately. It says the $100 Alberta Energy Rebate is not counted as income on AISH or ADAP, because it does not have to be reported to the Canada Revenue Agency, and that the Minister has signed a Ministerial Order exempting it as an asset, including anything bought with it. Two policy pages were updated: the Income Type Exemption Table and Government Payments.", file: "/pdfs/aish-adap/program-policy-manual-updates/PPMU14-10-2026.jpg", released: "2026-10-14" },
  { cat: "manual", streams: ["Income Support"], title: "Policy Manual Update \u2014 Alberta Energy Rebate Payment Exemption, Income Support (IS-ETW/BFE-2026-012)", desc: "The Income Support version, issued the same day, 14 October 2026, effective immediately. Under Ministerial Order 2026-035, the $100 Alberta Energy Rebate is not counted as a financial resource, an asset or a liquid asset for Income Support Expected to Work and Barriers to Full Employment clients, including anything bought with it. It also exempts the rebate for responsible survivors and the estate under Funeral Benefits for Low Income Albertans.", file: "/pdfs/aish-adap/program-policy-manual-updates/pmu14-10-2026.jpg", released: "2026-10-14" },
  { cat: "manual", title: "Program Policy Manual Update \u2014 Abbreviated Disability Income Assistance Application (DIA-Program-2026-006)", desc: "The government\u2019s own one-page update, issued 6 October 2026 by Kim Gill, Acting Executive Director, Income Services Branch, effective immediately. It says the digital and paper applications have been updated to support a shortened application for current ADAP clients who previously received AISH and are applying for AISH, using non-medical information already on file. The shortened application requires the Information about You, Employment History and Education/Training History sections, plus the DIA Medical Report. The policy page it updates is Applying for AISH and ADAP. Quote the update number when you ask for it.", file: "/pdfs/aish-adap/program-policy-manual-updates/PPMU10-06-2026.jpg" },
  { cat: "manual", title: "Program Policy Manual Update \u2014 The Couples Cut Removed, Fall 2026 Regulation Amendments (DIA-Program-2026-007)", desc: "The government\u2019s own one-page update, issued 6 October 2026 by Kim Gill, Acting Executive Director, Income Services Branch, effective immediately. It confirms that the provision authorising a reduced living allowance for couples where both partners were eligible for AISH or ADAP has been removed, and that these couples are now eligible for the applicable maximum living allowance, minus any non-exempt income. It also says a provision has been added that \u201callows\u201d underpayments to be issued to the clients affected. The regulation itself is stronger: section 20(1.1) says the director \u201cmust pay.\u201d Three policy pages were updated: Living Allowance, Cohabiting Partners, and Transition Benefit.", file: "/pdfs/aish-adap/program-policy-manual-updates/PPMU10-09-2026-2.jpg", released: "2026-10-06" },
  { cat: "form", stream: "Seniors Benefits CPP/CPPD", title: "Special Needs Assistance for Seniors \u2014 Request Form", desc: "The application itself. Help with one-time costs a senior on a low income cannot cover.", file: "/pdfs/seniors/government-form-originals/01_Seniors_Alberta/SNA_Special_Needs_Assistance_for_Seniors_Request_Form.pdf" },
  { cat: "form", stream: "Seniors Benefits CPP/CPPD", title: "Special Needs Assistance for Seniors \u2014 Program Information Sheet", desc: "What the program covers, who can apply, and how it works.", file: "/pdfs/seniors/government-form-originals/01_Seniors_Alberta/SNA_Program_Information_Sheet.pdf" },
  { cat: "form", stream: "Seniors Benefits CPP/CPPD", title: "Special Needs Assistance for Seniors \u2014 Funding Maximums", desc: "What the program will pay, item by item. Worth reading before you apply so you know what to ask for.", file: "/pdfs/seniors/government-form-originals/01_Seniors_Alberta/SNA_Funding_Maximums.pdf" },
  { cat: "form", stream: "Seniors Benefits CPP/CPPD", title: "Seniors Home Adaptation and Repair Program (SHARP) \u2014 guide, application and agreement", desc: "A low-interest home equity loan for repairs, adaptations and renovations, so a senior can stay in their own home.", file: "/pdfs/seniors/government-form-originals/01_Seniors_Alberta/SHARP_Information_Guide_Loan_Application_and_Agreement.pdf" },
  { cat: "form", stream: "Seniors Benefits CPP/CPPD", title: "SHARP \u2014 Direct Deposit Request", desc: "For having SHARP money paid into your bank account.", file: "/pdfs/seniors/government-form-originals/01_Seniors_Alberta/SHARP_Direct_Deposit_Request.pdf" },
  { cat: "form", stream: "Seniors Benefits CPP/CPPD", title: "Seniors Property Tax Deferral \u2014 guide, application and agreement", desc: "Defers your residential property tax through a low-interest home equity loan, repaid when the home is sold.", file: "/pdfs/seniors/government-form-originals/01_Seniors_Alberta/SPTD_Information_Guide_Loan_Application_and_Agreement.pdf" },
  { cat: "form", stream: "Seniors Benefits CPP/CPPD", title: "Alberta Seniors Benefit \u2014 Direct Deposit Request", desc: "For having your Alberta Seniors Benefit paid into your bank account.", file: "/pdfs/seniors/government-form-originals/01_Seniors_Alberta/ASB_Direct_Deposit_Request.pdf" },
  { cat: "form", stream: "Seniors Benefits CPP/CPPD", title: "Guaranteed Income Supplement application (ISP3025) \u2014 fillable", desc: "The federal top-up to Old Age Security for seniors on a low income. Fills on a computer.", file: "/pdfs/seniors/government-form-originals/02_Federal_OAS_GIS_CPP/ISP3025_Application_for_the_Guaranteed_Income_Supplement_FILLABLE.pdf" },
  { cat: "form", stream: "Seniors Benefits CPP/CPPD", title: "Guaranteed Income Supplement application (ISP3025) \u2014 print copy", desc: "The print version of the same form.", file: "/pdfs/seniors/government-form-originals/02_Federal_OAS_GIS_CPP/ISP3025_Application_for_the_Guaranteed_Income_Supplement_PRINT_COPY.pdf" },
  { cat: "form", stream: "Seniors Benefits CPP/CPPD", title: "Consent for Service Canada to collect personal information (ISP2502)", desc: "Lets someone else deal with Service Canada about your file \u2014 the federal equivalent of a consent to release.", file: "/pdfs/seniors/government-form-originals/02_Federal_OAS_GIS_CPP/ISP2502_Consent_for_Service_Canada_to_Collect_Personal_Information.pdf" },
  { cat: "form", stream: "Seniors Benefits CPP/CPPD", title: "Age Well at Home \u2014 application for funding (EMP5692)", desc: "Federal funding for organisations helping seniors stay in their homes. For groups, not individuals.", file: "/pdfs/seniors/government-form-originals/02_Federal_OAS_GIS_CPP/EMP5692_Age_Well_at_Home_Scaling_Up_Application_for_Funding.pdf" },
  { cat: "form", stream: "Seniors Benefits CPP/CPPD", title: "New Horizons for Seniors \u2014 regional committee application (NHSP0004)", desc: "Federal grants for community projects led by and for seniors.", file: "/pdfs/seniors/government-form-originals/02_Federal_OAS_GIS_CPP/NHSP0004_New_Horizons_for_Seniors_Regional_Committee_Application.pdf" },
  { cat: "form", stream: "Children / FSCD", title: "Individualized Family Support Plan (FSCD3593)", desc: "The IFSP. Required for Child-Focused Services, and not required for a Family Support Services agreement \u2014 a distinction families are rarely told.", file: "/pdfs/fscd/government-form-originals/01_FSCD_Alberta/FSCD3593_Individualized_Family_Support_Plan.pdf" },
  { cat: "form", stream: "Children / FSCD", title: "Request for Review of an FSCD Program Decision (FSCD3561)", desc: "The internal review. 30 days. Read the deadline carefully: a review does NOT pause the 45-day appeal clock.", file: "/pdfs/fscd/government-form-originals/01_FSCD_Alberta/FSCD3561_Request_for_Review_of_an_FSCD_Program_Decision.pdf" },
  { cat: "form", stream: "Children / FSCD", title: "Notice of Appeal (AAS13358)", desc: "The appeal itself. 45 days, and the deadline is statutory.", file: "/pdfs/fscd/government-form-originals/01_FSCD_Alberta/AAS13358_Notice_of_Appeal.pdf" },
  { cat: "form", stream: "Children / FSCD", title: "Request for Mediation of a PDD or FSCD Decision (PDDFSCD10925)", desc: "Mediation. 30 days, and the only route that does pause the appeal clock.", file: "/pdfs/fscd/government-form-originals/01_FSCD_Alberta/PDDFSCD10925_Request_for_Mediation.pdf" },
  { cat: "form", stream: "Children / FSCD", title: "Consent to Release Information (AAS13391)", desc: "Lets someone else deal with your file. Can be narrowed by person, by file and by date.", file: "/pdfs/fscd/government-form-originals/01_FSCD_Alberta/AAS13391_Consent_to_Release_Information.pdf" },
  { cat: "form", stream: "Children / FSCD", title: "Statement of Expense (FSCD1845)", desc: "The paper expense claim. The portal is the usual route, but this exists.", file: "/pdfs/fscd/government-form-originals/01_FSCD_Alberta/FSCD1845_Statement_of_Expense.pdf" },
  { cat: "form", stream: "Children / FSCD", title: "Confirmation of Medical Appointment or Hospital Stay (FSCD12859)", desc: "Proof of appointment, for travel, parking, meals and accommodation. Found on the Resources page, not the published forms list.", file: "/pdfs/fscd/government-form-originals/01_FSCD_Alberta/FSCD12859_Confirmation_of_Medical_Appointment_or_Hospital_Stay.pdf" },
  { cat: "form", stream: "Children / FSCD", title: "Request for Dental and Orthodontic Treatment Assistance (FSCD0056)", desc: "Dental and orthodontic. Paid direct to the provider by the dental review committee, and approval expires after one year.", file: "/pdfs/fscd/government-form-originals/01_FSCD_Alberta/FSCD0056_Request_for_Dental_and_Orthodontic_Treatment_Assistance.pdf" },
  { cat: "form", stream: "Children / FSCD", title: "Medical Benefits Significant Financial Hardship Calculation (FSCD12556)", desc: "The hardship worksheet, built on 2 per cent of net income.", file: "/pdfs/fscd/government-form-originals/01_FSCD_Alberta/FSCD12556_Medical_Benefits_Significant_Financial_Hardship_Calculation.pdf" },
  { cat: "form", stream: "Children / FSCD", title: "Specialized Services Checklist for Parents (FSCD12344)", desc: "Your side of the specialized services package.", file: "/pdfs/fscd/government-form-originals/01_FSCD_Alberta/FSCD12344_Specialized_Services_Checklist_for_Parents.pdf" },
  { cat: "form", stream: "Children / FSCD", title: "Specialized Services Coversheet (FSCD12348)", desc: "The front sheet for that package.", file: "/pdfs/fscd/government-form-originals/01_FSCD_Alberta/FSCD12348_Specialized_Services_Coversheet.pdf" },
  { cat: "form", stream: "Children / FSCD", title: "Specialized Services \u2014 Multi-Disciplinary Team Recommendations (FSCD12349)", desc: "What the multi-disciplinary team recommends. Ask for a copy of it.", file: "/pdfs/fscd/government-form-originals/01_FSCD_Alberta/FSCD12349_Specialized_Services_MDT_Recommendations.pdf" },
  { cat: "form", stream: "Children / FSCD", title: "Exceptional Consideration Authorization (FSCD12355)", desc: "The written route past a published maximum. It exists, and almost nobody is told so.", file: "/pdfs/fscd/government-form-originals/01_FSCD_Alberta/FSCD12355_Exceptional_Consideration_Authorization.pdf" },
  { cat: "form", stream: "Children / FSCD", title: "Child\u2019s Daily Routine Schedule (FSCD13335)", desc: "The most under-used form in the program. It feeds the fifteen factors an appeal committee must consider.", file: "/pdfs/fscd/government-form-originals/01_FSCD_Alberta/FSCD13335_Childs_Daily_Routine_Schedule.pdf" },
  { cat: "form", stream: "Children / FSCD", title: "Individualized Family Support Plan \u2014 Out of Home (FSCD12615)", desc: "The support plan where a child lives outside the family home.", file: "/pdfs/fscd/government-form-originals/01_FSCD_Alberta/FSCD12615_IFSP_Out_of_Home.pdf" },
  { cat: "form", stream: "Children / FSCD", title: "Out of Home Living Arrangement Request (FSCD12633)", desc: "The request itself.", file: "/pdfs/fscd/government-form-originals/01_FSCD_Alberta/FSCD12633_Out_of_Home_Living_Arrangement_Request.pdf" },
  { cat: "form", stream: "Children / FSCD", title: "Transition to Adulthood Pathway (FSCD0013)", desc: "Transition planning, for the years from 16. Not on the public forms list \u2014 found in the operational procedures.", file: "/pdfs/fscd/government-form-originals/01_FSCD_Alberta/FSCD0013_Transition_to_Adulthood_Pathway.pdf" },
  { cat: "form", stream: "Children / FSCD", title: "Tip Sheet \u2014 Key Elements of Integrated Transition Planning (FSCD0011)", desc: "Transition tip sheet. Not on the public forms list.", file: "/pdfs/fscd/government-form-originals/01_FSCD_Alberta/FSCD0011_Tip_Sheet_Key_Elements_of_Integrated_Transition_Planning.pdf" },
  { cat: "form", stream: "Children / FSCD", title: "Tip Sheet \u2014 Involving a Youth in the Case Conference (FSCD0012)", desc: "Transition tip sheet. Not on the public forms list.", file: "/pdfs/fscd/government-form-originals/01_FSCD_Alberta/FSCD0012_Tip_Sheet_Involving_a_Youth_in_the_Case_Conference.pdf" },
  { cat: "form", stream: "Children / FSCD", title: "Disability Tax Credit Certificate T2201 \u2014 fillable", desc: "The gateway form. Nothing downstream opens until the DTC is approved \u2014 not the Child Disability Benefit, not the RDSP.", file: "/pdfs/fscd/government-form-originals/02_Federal_DTC_RDSP_CDB/T2201_Disability_Tax_Credit_Certificate_FILLABLE.pdf" },
  { cat: "form", stream: "Children / FSCD", title: "Disability Tax Credit Certificate T2201 \u2014 print version", desc: "The print version of the same form.", file: "/pdfs/fscd/government-form-originals/02_Federal_DTC_RDSP_CDB/T2201_Disability_Tax_Credit_Certificate.pdf" },
  { cat: "form", stream: "Children / FSCD", title: "Disability Tax Credit Certificate T2201 \u2014 large print", desc: "The large-print edition. It exists, and it is almost never mentioned.", file: "/pdfs/fscd/government-form-originals/02_Federal_DTC_RDSP_CDB/T2201_Disability_Tax_Credit_Certificate_LARGE_PRINT.pdf" },
  { cat: "form", stream: "Children / FSCD", title: "Canada Child Benefits Application RC66 \u2014 fillable", desc: "The Canada child benefit application, which carries the Child Disability Benefit once the DTC is approved.", file: "/pdfs/fscd/government-form-originals/02_Federal_DTC_RDSP_CDB/RC66_Canada_Child_Benefits_Application_FILLABLE.pdf" },
  { cat: "form", stream: "Children / FSCD", title: "Canada Child Benefits Application RC66 \u2014 print version", desc: "The print version of the same form.", file: "/pdfs/fscd/government-form-originals/02_Federal_DTC_RDSP_CDB/RC66_Canada_Child_Benefits_Application.pdf" },
  { cat: "form", stream: "Children / FSCD", title: "Canada Disability Savings Grant and Bond Application (EMP5608)", desc: "RDSP grant and bond. The Bond pays in with no contribution from the family at all.", file: "/pdfs/fscd/government-form-originals/02_Federal_DTC_RDSP_CDB/EMP5608_Canada_Disability_Savings_Grant_and_Bond_Application.pdf" },
  { cat: "form", stream: "Children / FSCD", title: "RDSP Annex A \u2014 Joint Holder (EMP5609)", desc: "Annex A, where there is a joint holder.", file: "/pdfs/fscd/government-form-originals/02_Federal_DTC_RDSP_CDB/EMP5609_RDSP_Annex_A_Joint_Holder.pdf" },
  { cat: "form", stream: "Children / FSCD", title: "RDSP Annex B \u2014 Primary Caregiver (EMP5610)", desc: "Annex B, for the primary caregiver.", file: "/pdfs/fscd/government-form-originals/02_Federal_DTC_RDSP_CDB/EMP5610_RDSP_Annex_B_Primary_Caregiver.pdf" },
  { cat: "reg", title: "Assured Income for the Severely Handicapped Act (SA 2006, c A-45.1)", desc: "The full text of the AISH Act itself \u2014 the founding statute of the program, via CanLII. The law that defines AISH eligibility and benefits.", file: "/pdfs/aish-adap/government-form-originals/regulations/SA 2006, c A-45.1 _ Assured Income for the Severely Handicapped Act _ CanLII.pdf", released: "2026-07-05" },
  { cat: "reg", title: "Alberta Gazette, Part II — May 15, 2026", desc: "Official Gazette issue, Part II.", file: "/pdfs/aish-adap/government-form-originals/regulations/alberta-gazette-part-ii-may-15-2026.pdf" },
  { cat: "reg", title: "Alberta Gazette, Part I — May 30, 2026", desc: "Official Gazette issue, Part I.", file: "/pdfs/aish-adap/government-form-originals/regulations/alberta-gazette-part-i-may-30-2026.pdf" },
  { cat: "reg", title: "Ministerial Order 2026-001 — Assisted Living and Social Services", desc: "The Ministerial Order expanding appeal exemptions (filed as A.R. 87/2026), in force July 2, 2026.", file: "/pdfs/aish-adap/government-form-originals/regulations/ministerial-order-2026-001-assisted-living-and.pdf" },
  { cat: "reg", title: "Alberta Gazette, Part II — 2026 cumulative index", desc: "Cumulative index of regulations published in 2026.", file: "/pdfs/aish-adap/government-form-originals/regulations/alberta-gazette-part-ii-2026-cumulative-index.pdf" },
  { cat: "reg", title: "AISH Act - Applications and Appeals Ministerial Regulation (AR 89-2007)", desc: "Consolidated regulation text on the public record.", file: "/pdfs/aish-adap/government-form-originals/regulations/aish-act-applications-and-appeals-ministerial.pdf" },
  { cat: "reg", title: "AISH Act - General Regulation (AR 91-2007): REPEALED, for history only", desc: "This regulation is no longer law. AR 96/2026 repealed it and replaced it on July 2, 2026. We keep it in our archive so you can see what the old rules said. This copy is current as of December 18, 2025. For the rules in force now, use AR 96/2026.", file: "/pdfs/aish-adap/government-form-originals/regulations/aish-act-general-regulation-ar-91-2007.pdf" },
  { cat: "reg", title: "AISH Act - General Regulation (AR 96-2026 in force 2026-07-02 extract)", desc: "Consolidated regulation text on the public record.", file: "/pdfs/aish-adap/government-form-originals/regulations/aish-act-general-regulation-ar-96-2026-in-force.pdf" },
  { cat: "reg", title: "AISH Act as it stood on January 1, 2025 (before Bill 12): for history only", desc: "The Assured Income for the Severely Handicapped Act before Bill 12 rewrote it. This is not the law in force now. We keep it in our archive so you can compare the old and new rules. For the current AISH Act, use the one marked (incl AR 96-2026 notes).", file: "/pdfs/aish-adap/government-form-originals/regulations/aish-act-current-as-of-2025-01-01-before-bill-12.pdf" },
  { cat: "reg", title: "Assured Income for the Severely Handicapped Act (SA 2006 c A-45.1) (incl AR 96-2026 notes)", desc: "Consolidated statute text on the public record.", file: "/pdfs/aish-adap/government-form-originals/regulations/assured-income-for-the-severely-handicapped-act-2.pdf" },
  { cat: "reg", title: "Child Youth and Family Enhancement Act (RSA 2000 c C-12)", desc: "Consolidated statute text on the public record.", file: "/pdfs/aish-adap/government-form-originals/regulations/child-youth-and-family-enhancement-act-rsa-2000.pdf" },
  { cat: "reg", title: "Child Youth and Family Enhancement Act - Adoption Regulation (AR 187-2004)", desc: "Consolidated regulation text on the public record.", file: "/pdfs/aish-adap/government-form-originals/regulations/child-youth-and-family-enhancement-act-adoption.pdf" },
  { cat: "reg", title: "Child Youth and Family Enhancement Act - Court Rules and Forms Regulation (AR 39-2002)", desc: "Consolidated regulation text on the public record.", file: "/pdfs/aish-adap/government-form-originals/regulations/child-youth-and-family-enhancement-act-court.pdf" },
  { cat: "reg", title: "Child Youth and Family Enhancement Act - Enhancement Regulation (AR 160-2004)", desc: "Consolidated regulation text on the public record.", file: "/pdfs/aish-adap/government-form-originals/regulations/child-youth-and-family-enhancement-act.pdf" },
  { cat: "reg", title: "Child Youth and Family Enhancement Act - Publication Ban Regulation (AR 207-2014)", desc: "Consolidated regulation text on the public record.", file: "/pdfs/aish-adap/government-form-originals/regulations/child-youth-and-family-enhancement-act-2.pdf" },
  { cat: "reg", title: "Child Youth and Family Enhancement Act - Residential Facilities Licensing Regulation (AR 161-2004)", desc: "Consolidated regulation text on the public record.", file: "/pdfs/aish-adap/government-form-originals/regulations/child-youth-and-family-enhancement-act-3.pdf" },
  { cat: "reg", title: "Child Youth and Family Enhancement Act - Resource Rebate Regulation (AR 47-2006)", desc: "Consolidated regulation text on the public record.", file: "/pdfs/aish-adap/government-form-originals/regulations/child-youth-and-family-enhancement-act-resource.pdf" },
  { cat: "reg", title: "Continuing Care Act (SA 2022 c C-26.7)", desc: "Consolidated statute text on the public record.", file: "/pdfs/aish-adap/government-form-originals/regulations/continuing-care-act-sa-2022-c-c-26-7.pdf" },
  { cat: "reg", title: "Continuing Care Act - Ministerial Regulation (AR 44-2024)", desc: "Consolidated regulation text on the public record.", file: "/pdfs/aish-adap/government-form-originals/regulations/continuing-care-act-ministerial-regulation-ar.pdf" },
  { cat: "reg", title: "Continuing Care Act - Regulation (AR 21-2024)", desc: "Consolidated regulation text on the public record.", file: "/pdfs/aish-adap/government-form-originals/regulations/continuing-care-act-regulation-ar-21-2024.pdf" },
  { cat: "reg", title: "Convention on the Rights of Persons with Disabilities (CRPD)", desc: "UN convention text, via the Division for Inclusive Social Development.", file: "/pdfs/aish-adap/government-form-originals/regulations/convention-on-the-rights-of-persons-with.pdf" },
  { cat: "reg", title: "Early Learning and Child Care Act (SA 2007 c E-0.1)", desc: "Consolidated statute text on the public record.", file: "/pdfs/aish-adap/government-form-originals/regulations/early-learning-and-child-care-act-sa-2007-c-e-0.pdf" },
  { cat: "reg", title: "Early Learning and Child Care Act - Regulation (AR 143-2008)", desc: "Consolidated regulation text on the public record.", file: "/pdfs/aish-adap/government-form-originals/regulations/early-learning-and-child-care-act-regulation-ar.pdf" },
  { cat: "reg", title: "Family Support for Children with Disabilities Act (SA 2003 c F-5.3)", desc: "Consolidated statute text on the public record.", file: "/pdfs/aish-adap/government-form-originals/regulations/family-support-for-children-with-disabilities.pdf" },
  { cat: "reg", title: "Family Support for Children with Disabilities Act - Regulation (AR 140-2004)", desc: "Consolidated regulation text on the public record.", file: "/pdfs/aish-adap/government-form-originals/regulations/family-support-for-children-with-disabilities-2.pdf" },
  { cat: "reg", title: "Income and Employment Supports Act (SA 2003 c I-0.5)", desc: "Consolidated statute text on the public record.", file: "/pdfs/aish-adap/government-form-originals/regulations/income-and-employment-supports-act-sa-2003-c-i.pdf" },
  { cat: "reg", title: "Income and Employment Supports Act - Child and Adult Support Services Regulation (AR 61-2004)", desc: "Consolidated regulation text on the public record.", file: "/pdfs/aish-adap/government-form-originals/regulations/income-and-employment-supports-act-child-and.pdf" },
  { cat: "reg", title: "Income and Employment Supports Act - Disability-Related Employment Supports and Services Regulation (AR 117-2011)", desc: "Consolidated regulation text on the public record.", file: "/pdfs/aish-adap/government-form-originals/regulations/income-and-employment-supports-act-disability.pdf" },
  { cat: "reg", title: "Income and Employment Supports Act - Recovery Regulation (AR 43-2010)", desc: "Consolidated regulation text on the public record.", file: "/pdfs/aish-adap/government-form-originals/regulations/income-and-employment-supports-act-recovery.pdf" },
  { cat: "reg", title: "Income and Employment Supports Act - Support Agreement Regulation (AR 155-2005)", desc: "Consolidated regulation text on the public record.", file: "/pdfs/aish-adap/government-form-originals/regulations/income-and-employment-supports-act-support.pdf" },
  { cat: "reg", title: "Income and Employment Supports Act - Training Provider Regulation (AR 186-2011)", desc: "Consolidated regulation text on the public record.", file: "/pdfs/aish-adap/government-form-originals/regulations/income-and-employment-supports-act-training.pdf" },
  { cat: "reg", title: "Mental Health Services Protection Act (SA 2018 c M-13.2)", desc: "Consolidated statute text on the public record.", file: "/pdfs/aish-adap/government-form-originals/regulations/mental-health-services-protection-act-sa-2018-c.pdf" },
  { cat: "reg", title: "Mental Health Services Protection Act - Protection Regulation (AR 114-2021)", desc: "Consolidated regulation text on the public record.", file: "/pdfs/aish-adap/government-form-originals/regulations/mental-health-services-protection-act.pdf" },
  { cat: "reg", stream: "PDD", title: "Persons with Developmental Disabilities Services Act — statute text", desc: "Consolidated statute text (filename P09P5 — confirm citation).", file: "/pdfs/aish-adap/government-form-originals/regulations/persons-with-developmental-disabilities.pdf" },
  { cat: "reg", stream: "PDD", title: "PDD Services Act - Developmental Disabilities Regulation (AR 230-2013)", desc: "Consolidated regulation text on the public record.", file: "/pdfs/aish-adap/government-form-originals/regulations/pdd-services-act-developmental-disabilities.pdf" },
  { cat: "reg", stream: "PDD", title: "PDD Services Act - PDD Services Regulation (AR 228-2013)", desc: "Consolidated regulation text on the public record.", file: "/pdfs/aish-adap/government-form-originals/regulations/pdd-services-act-pdd-services-regulation-ar-228.pdf" },
  { cat: "extreport", title: "NEW \u2014 Understanding AISH & ADAP: A Practical Guide (CMHA Edmonton, updated July 29, 2026)", desc: "A 17-page guide written by the Canadian Mental Health Association in Edmonton, not by the government and not by us. It walks through who stayed on AISH and who was moved to ADAP, the application and the medical report, how to talk to your doctor about what goes in the report, the appeal routes and the two steps after an appeal (the Alberta Ombudsman and judicial review), assets and the $100,000 limit, the child benefit rates, the Canada Disability Benefit, ADAP employment supports, and a list of Edmonton services. **It was last updated July 29, 2026, so read it with three later changes in mind.** It says the medical report must be completed by a medical doctor; a nurse practitioner can now complete it too. It does not cover the shortened application for people moved from AISH to ADAP, which arrived October 6. And its chart of how income is treated is labelled \u201cproposed\u201d and \u201cnot finalized.\u201d", file: "/pdfs/aish-adap/government-form-originals/external-reports/AISH ADAP Practical Guide CMHA Edmonton Updated July 29 2026.pdf", released: "2026-10-08" },
  { cat: "extreport", stream: "PDD", title: "Denied by Design — Alberta Ombudsman investigation into PDD (May 2024)", desc: "The Ombudsman investigated after a young man was refused PDD on his IQ score alone. Three findings. The Regulation “prevents the PDD program from considering other information about an applicant, such as school records.” The appeal panel agreed his score was not valid, and the program’s inaction in response was “administratively unfair.” And the third, which is the one to read twice: if the Regulation is not updated, “appeal panels will continue to be prevented from changing the PDD program’s decisions when the applicant’s IQ score is invalid” — naming autism and FASD specifically — “therefore, the current Regulation is unreasonable and improperly discriminatory.” He recommended amendment aligned to the DSM-5, “immediately and in any event, no later than the expiry of the Regulation on September 30, 2024.” The Department accepted that in principle and rejected outright the recommendation to reconsider the young man’s own application. He was 21, and had been without PDD for three years. Read it beside the regulation itself.", file: "/pdfs/pdd/september-2026/government-originals/Alberta_Ombudsman_PDD_Investigation_2024-05-07.pdf" },
  { cat: "form", stream: "PDD", title: "PDD0021 — Notice of Appeal", desc: "The PDD appeal form. The clock is statutory: 45 days from the day you were notified of the decision, under section 15(3)(b) of the PDD Act, or 30 days from the day mediation ends if you went that route first. One caution and it matters: this is a dynamic Government of Alberta form that needs Adobe Reader on a computer — its own first page says it “will not work on a mobile device.” If you cannot open it, you are not stuck. The form is reproduced in full in the Schedule to AR 228/2013, which is plain text on the King’s Printer site and readable on any phone. Copy those fields onto paper and file that. Unlike FSCD, the PDD Act does allow the Minister to extend the deadline — section 15(6).", file: "/pdfs/pdd/september-2026/government-originals/PDD0021_Notice_of_Appeal.pdf" },
  { cat: "manual", stream: "PDD", title: "PDD Principles for Determining Individual Support Needs (2015)", desc: "The policy manual says service planning is “influenced and informed by” this document — so this is what decides how much support a person gets. It is one page. A foundation principle and five statements of value: supports should be “adequate, flexible and individualized”, staff should “follow their lead, rather than taking control.” There is no method in it, no scale, no criteria and no figures. It is a photocopier scan made in September 2015 with no text layer, which also means a screen reader cannot read it. Posted here exactly as the government publishes it, because the state it is in is the point.", file: "/pdfs/pdd/september-2026/government-originals/PDD_Principles_for_Determining_Individual_Support_Needs_2015.pdf" },
  { cat: "form", stream: "PDD", title: "PDD Family Managed Services Agreement", desc: "The agreement a family signs to manage services themselves. Worth opening before you sign anything. The administrator — usually a parent or someone close — is “not entitled to receive remuneration”, and must still hire, train, supervise and pay staff, follow Alberta’s employment standards and the Workers’ Compensation Act, keep business records seven years, pay for approved services first and claim reimbursement within 10 days after month-end, and submit to documentation reviews under the Financial Administration Act. An unpaid family member becomes a legal employer and floats the cost. The published template runs to about nine thousand characters, carries no Schedule B, and its one dollar figure is the placeholder $00.00.", file: "/pdfs/pdd/september-2026/government-originals/PDD_Family_Managed_Services_Agreement.docx" },
  { cat: "manual", stream: "PDD", title: "Your Companion Guide to the Family Managed Services Agreement", desc: "The government’s own walkthrough of the FMS Agreement. Read it with the agreement open, and pay attention to the parts about record-keeping and reimbursement — those are the obligations that fall on the administrator personally.", file: "/pdfs/pdd/september-2026/government-originals/PDD_FMS_Agreement_Companion_Guide.pdf" },
  { cat: "form", stream: "PDD", title: "PDD Service Provider Agreement", desc: "The contract between the Minister and an agency providing your services. Published here because of where the money is, and is not. Schedule B is the invoice format. The rate itself arrives by a separate route — a Referral Confirmation which “will indicate the payment rate per Individual for the types of Services as described in Schedule A.” The policy manual’s glossary says the rate is specified in Schedule B. The agreement says otherwise. Neither figure is published anywhere. The only dollar amounts in the whole document are insurance limits.", file: "/pdfs/pdd/september-2026/government-originals/PDD_Service_Provider_Agreement.docx" },
  { cat: "form", stream: "PDD", title: "PDD Notice of Decision letter — the template", desc: "The template the program uses to tell you yes or no. The manual requires that every decision affecting your services or your eligibility be given “in writing in a Notice of Decision letter” containing the decision, the reasons, the date, and your options for disputing it. If you were told by phone and never got this letter, that is worth raising — particularly since the 45-day appeal clock can be started by a phone call.", file: "/pdfs/pdd/september-2026/government-originals/PDD_Notice_of_Decision_Letter_Template.doc" },
  { cat: "form", stream: "PDD", title: "PDD Risk Analysis Form", desc: "The form used to record and evaluate risk for an individual receiving PDD services. Relevant if you are being told a support cannot be provided on safety grounds — ask whether a risk analysis was completed, and ask for it.", file: "/pdfs/pdd/september-2026/government-originals/PDD_Risk_Analysis_Form.pdf" },
  { cat: "manual", stream: "PDD", title: "PDD Risk Analysis Guide — how risk is evaluated and managed", desc: "The guidance behind the risk analysis form. Useful for understanding what the program is weighing when it decides something is too risky to support, and what it is supposed to do about a risk rather than simply decline.", file: "/pdfs/pdd/september-2026/government-originals/PDD_Risk_Analysis_Guide.pdf" },
  { cat: "reg", title: "Protection for Persons in Care Act (SA 2009 c P-29.1)", desc: "Consolidated statute text on the public record.", file: "/pdfs/aish-adap/government-form-originals/regulations/protection-for-persons-in-care-act-sa-2009-c-p.pdf" },
  { cat: "reg", title: "Protection for Persons in Care Act - Ministerial Regulation (AR 104-2010)", desc: "Consolidated regulation text on the public record.", file: "/pdfs/aish-adap/government-form-originals/regulations/protection-for-persons-in-care-act-ministerial.pdf" },
  { cat: "reg", title: "Protection for Persons in Care Act - Protection Regulation (AR 97-2010)", desc: "Consolidated regulation text on the public record.", file: "/pdfs/aish-adap/government-form-originals/regulations/protection-for-persons-in-care-act-protection.pdf" },
  { cat: "reg", title: "Public Health Act - Aids to Daily Living and Extended Health Benefits Regulation (AR 236-1985)", desc: "Consolidated regulation text on the public record.", file: "/pdfs/aish-adap/government-form-originals/regulations/public-health-act-aids-to-daily-living-and.pdf" },
  { cat: "reg", title: "Public Sector Compensation Transparency Act (SA 2015 c P-40.5)", desc: "Consolidated statute text on the public record.", file: "/pdfs/aish-adap/government-form-originals/regulations/public-sector-compensation-transparency-act-sa.pdf" },
  { cat: "reg", title: "Public Sector Compensation Transparency Act - Dissolved Public Sector Bodies Regulation (AR 113-2017)", desc: "Consolidated regulation text on the public record.", file: "/pdfs/aish-adap/government-form-originals/regulations/public-sector-compensation-transparency-act.pdf" },
  { cat: "reg", title: "Public Sector Compensation Transparency Act - General Regulation (AR 52-2016)", desc: "Consolidated regulation text on the public record.", file: "/pdfs/aish-adap/government-form-originals/regulations/public-sector-compensation-transparency-act-2.pdf" },
  { cat: "reg", title: "Assured Income for the Severely Handicapped Act — CanLII consolidation", desc: "Consolidated AISH Act text, CanLII.", file: "/pdfs/aish-adap/government-form-originals/regulations/assured-income-for-the-severely-handicapped-act-3.pdf" },
  { cat: "reg", title: "Seniors Benefit Act - General Regulation (AR 213-1994)", desc: "Consolidated regulation text on the public record.", file: "/pdfs/aish-adap/government-form-originals/regulations/seniors-benefit-act-general-regulation-ar-213.pdf" },
  { cat: "reg", title: "CRPD — Optional Protocol (English)", desc: "Optional Protocol to the UN Convention on the Rights of Persons with Disabilities.", file: "/pdfs/aish-adap/government-form-originals/regulations/crpd-optional-protocol-english.pdf" },
  { cat: "manual", title: "Health Professional's Guide — Completing the DIA Application (July 2026)", desc: "The government's guide for health professionals completing the Disability Income Assistance application \u2014 the instructions your doctor or practitioner follows when filling out the medical side (DS2444B). Useful to bring to your appointment so your provider knows exactly what's expected.", file: "/pdfs/aish-adap/government-form-originals/government-manuals/alss-health-professionals-guide-completing-disability-income-assistance-application-2026-07.pdf", released: "2026-07-06" },
  { cat: "manual", title: "Welcome to ADAP — Brochure (June 2026)", desc: "The government's welcome brochure for the new Alberta Disability Assistance Program \u2014 the friendly, plain-tone version of the program. Read it alongside the regulation and the manual to see how the tone shifts (see the \u201cWarmth, Stick, Law\u201d breakdown in Documents).", file: "/pdfs/aish-adap/government-form-originals/government-manuals/alss-welcome-to-adap-brochure-2026-06.pdf", released: "2026-07-05" },
  { cat: "manual", title: "AISH Adjudication Guide (April 2024)", desc: "The government's internal guide for how AISH eligibility decisions are actually made \u2014 the adjudication criteria and process behind an approval or denial. Useful for understanding what a reassessment is judged against.", file: "/pdfs/aish-adap/government-form-originals/government-manuals/scss-aish-adjudication-guide-2024-04.pdf", released: "2026-07-05" },
  { cat: "manual", title: "AISH Benefits Summary", desc: "A government summary of AISH benefits \u2014 the monthly living allowance, health benefits, and additional supports the program provides.", file: "/pdfs/aish-adap/government-form-originals/government-manuals/aish-benefits-summary.pdf", released: "2026-07-05" },
  { cat: "manual", title: "EmployNext Info Package (June 2026)", desc: "The information package for EmployNext, part of the ADAP employment-services framework \u2014 what the program says it offers and how it describes participation.", file: "/pdfs/aish-adap/government-form-originals/government-manuals/employnext-info-package-june-2026.pdf", released: "2026-07-05" },
  { cat: "manual", title: "Income and Employment Supports Manual (June 2026)", desc: "The government's policy manual for Income and Employment Supports \u2014 the rulebook behind Income Support and the employment-services framework, current to June 2026.", file: "/pdfs/aish-adap/government-form-originals/government-manuals/income-employment-supports-manual-2026-06.pdf", released: "2026-07-05" },
  { cat: "manual", title: "Reforming Disability Income Support in Alberta (HSP140)", desc: "A policy paper on reforming disability income support in Alberta \u2014 background and analysis relevant to the AISH-to-ADAP transition.", file: "/pdfs/aish-adap/government-form-originals/government-manuals/HSP140-ReformingDisabilityIncomeSupportinAlberta-FINAL.pdf", released: "2026-07-05" },
  { cat: "manual", stream: "PDD", title: "Supporting Safe and Inclusive Lives — PDD Consultation 2016 (plain language)", desc: "Plain-language report from the 2016 PDD safety-standards consultation.", file: "/pdfs/aish-adap/government-form-originals/government-manuals/supporting-safe-and-inclusive-lives-pdd.pdf" },
  { cat: "manual", title: "AISH Policy Manual", desc: "The full AISH program policy manual.", file: "/pdfs/aish-adap/government-form-originals/government-manuals/aish-policy-manual.pdf" },
  { cat: "manual", title: "AISH Policy Manual (July 2, 2026 edition)", desc: "The AISH Policy Manual as it stood on July 2, 2026 \u2014 the day the AISH-to-ADAP transition took legal effect. The government's own rulebook, current to the change. (See the plain-language Reader's Guide in Documents for how to navigate it.)", file: "/pdfs/aish-adap/government-form-originals/government-manuals/AISH Manual 07-02-2026.pdf", released: "2026-07-02" },
  { cat: "manual", title: "Alberta Regulation 122/2011 — Income Support, Training and Health Benefits", desc: "The full text of AR 122/2011, the regulation governing Income Support training and health benefits. (See the plain-language breakdown in Documents.)", file: "/pdfs/aish-adap/government-form-originals/government-manuals/ALBERTA REGULATION 122-2011.pdf", released: "2026-07-02" },
  { cat: "manual", stream: "PDD", title: "PDD Family Guide and Checklist (C2N2)", desc: "Family-facing guide and checklist for the PDD program.", file: "/pdfs/aish-adap/government-form-originals/government-manuals/pdd-family-guide-and-checklist-c2n2.pdf" },
  { cat: "manual", title: "ADAP Fact Sheet (May 12, 2026)", desc: "Government of Alberta fact sheet on the Alberta Disability Assistance Program.", file: "/pdfs/aish-adap/government-form-originals/government-manuals/adap-fact-sheet-may-12-2026.pdf" },
  { cat: "manual", title: "Transforming Disability Income Assistance — Discussion Guide", desc: "The August 2025 ADAP consultation discussion guide.", file: "/pdfs/aish-adap/government-form-originals/government-manuals/transforming-disability-income-assistance.pdf" },
  { cat: "manual", title: "Your Guide to AISH (September 2025)", desc: "Government of Alberta recipient guide to AISH.", file: "/pdfs/aish-adap/government-form-originals/government-manuals/your-guide-to-aish-september-2025.pdf" },
  { cat: "manual", title: "FSCD Policy and Procedures Manual (October 2023)", desc: "Family Support for Children with Disabilities program manual.", file: "/pdfs/aish-adap/government-form-originals/government-manuals/fscd-policy-and-procedures-manual-october-2023.pdf" },
  { cat: "manual", title: "Your Guide to AISH (May 2025)", desc: "Earlier edition of the recipient guide to AISH.", file: "/pdfs/aish-adap/government-form-originals/government-manuals/your-guide-to-aish-may-2025.pdf" },
  { cat: "manual", title: "Transforming Disability Income Assistance — Discussion Guide (small print)", desc: "Small-print edition of the ADAP discussion guide.", file: "/pdfs/aish-adap/government-form-originals/government-manuals/transforming-disability-income-assistance-2.pdf" },
  { cat: "form", title: "T2201 — Disability Tax Credit Certificate (Part A)", desc: "The CRA's Disability Tax Credit certificate, Part A (the section you complete). The DTC is the key that unlocks the federal Canada Disability Benefit. See the plain-language DTC guide in Documents for a walkthrough.", file: "/pdfs/aish-adap/government-form-originals/government-forms/T2201_DTC_PartA.pdf", released: "2026-07-05" },
  { cat: "form", title: "Access to Information Request Form (ATIA)", desc: "Alberta freedom-of-information request form.", file: "/pdfs/aish-adap/government-form-originals/government-forms/access-to-information-request-form-atia.pdf" },
  { cat: "form", title: "Appeals Secretariat Authorization Form", desc: "Government of Alberta form authorizing a representative to act on your behalf in an AISH appeal.", file: "/pdfs/aish-adap/government-form-originals/government-forms/alss-appeals-secretariat-authorization-form.pdf" },
  { cat: "form", title: "Appeal Time Extension Request Worksheet", desc: "Government of Alberta worksheet for requesting more time to file an AISH appeal.", file: "/pdfs/aish-adap/government-form-originals/government-forms/alss-time-extension-request-worksheet.pdf" },
  { cat: "form", title: "Health Information Access Request — Alberta Health Services", desc: "The AHS form for requesting your own health records. This is a different route from the ATIA personal-file request: ATIA gets you what the disability program holds on your file, this gets you what AHS holds on your health — hospital records, test results, assessments, clinical notes. Useful when you are building medical evidence for a reassessment or an appeal and need the records themselves rather than a summary. Save it and open it in Adobe Reader; government PDFs often will not open inside a web browser.", file: "/pdfs/aish-adap/government-form-originals/government-forms/Health Information Access Request Form AHS.pdf" },
  { cat: "form", title: "Health Benefit Exception — Client Form (AEHB3487)", desc: "The form you fill out to request coverage of a medication, dental, or optical item that isn't normally covered. For a medication, it goes in together with your doctor's form (AEHB3810). The Health Benefits Exception Committee reviews the request.", file: "/pdfs/aish-adap/government-form-originals/internal-forms/AEHB3487_Health_Benefit_Exception_FILLABLE.pdf" },
  { cat: "form", title: "Health Benefit Exception — Doctor's Form (AEHB3810)", desc: "The prescriber form the government requires whenever you're asking for a drug or nutritional product that isn't on the covered list. Your doctor fills it out to give the medical reason for the request, and it goes in along with your client form (AEHB3487).", file: "/pdfs/aish-adap/government-form-originals/internal-forms/AEHB3810_Prescriber_Exception_FILLABLE.pdf" },
  { cat: "form", title: "NEW \u2014 DS2444A (October 2026) \u2014 The Application, With The Short Route Back To AISH (Fillable)", desc: "**Our accessible fillable copy of the current application form, revised October 2026.** It asks everything the official DS2444A (Rev. 2026-10) asks, and it opens and fills on a phone, tablet or computer. It is not an official Government of Alberta form, and it says so at the top; the government\u2019s original is the next entry down. The change is on the page called Your Situation, near the front. It asks: are you a current ADAP client who transitioned from AISH to ADAP and want to apply for AISH? If you tick **Yes**, the form tells you to complete three sections only \u2014 Information About You, Employment History, and Education/Training History \u2014 plus the Disability Income Assistance Medical Report, filled in by a physician or nurse practitioner registered in Alberta. That means the sections on your spouse or partner, dependent children, trustee, income and assets are not asked of you. The form does not say whether the Declaration and Consents pages at the back are still needed on the short route; signing them does no harm. There is still no deadline to apply to go back to AISH.", file: "/pdfs/aish-adap/fillable/DS2444A_fillable_Rev2026-10.pdf", released: "2026-10-06" },
  { cat: "form", title: "DS2444A (October 2026) \u2014 The Government\u2019s Original", desc: "The application form exactly as the government published it, marked DS2444A Rev. 2026-10. Kept here so you can check our fillable copy against the original. This is the revision that adds the shortened application for people moved from AISH to ADAP who are applying to go back, as set out in policy update DIA-Program-2026-006.", file: "/pdfs/aish-adap/government-form-originals/government-forms/DS2444A Rev. 2026-10.pdf", released: "2026-10-06" },
  { cat: "form", title: "DS2444A — Disability Income Assistance Application (July 2026 revision, with guide)", desc: "**Replaced on 6 October 2026 by the October 2026 revision, listed above. Use that one if you are applying now.** The new combined AISH + ADAP application form, live as of July 2026 \u2014 the form you complete to apply (or reapply, through reassessment) for disability income assistance. Fillable to complete on screen. Goes in together with your health professional's medical report (DS2444B).", file: "/pdfs/aish-adap/fillable/september-2026-updates/DS2444A_fillable_with_guide_BOUND.pdf", released: "2026-09-13" },
  { cat: "form", title: "UPDATED \u2014 DS2444A Part A: How to Fill It Out (Plain-Language Guide, November 2026)", desc: "A step-by-step, plain-language walkthrough of Part A of the DS2444A application form \u2014 what each question is asking, what to put where, and the parts people most often get stuck on. **Updated November 2026** to replace the July guide. Printer-friendly. Read it alongside the form.", file: "/pdfs/aish-adap/november-2026-docs/ADSB_How_To_Fill_Out_Part_A_DS2444A_Nov2026_PRINTER_FRIENDLY.pdf", released: "2026-11-13" },
  { cat: "form", title: "UPDATED \u2014 DS2444B — Disability Assistance Medical Report", desc: "The medical half of the disability assistance application, completed by your health professional (doctor, and in some cases other practitioners). Fillable to complete on screen. Submitted alongside your own application form (DS2444A).", file: "/pdfs/aish-adap/fillable/september-2026-updates/DS2444B_fillable_with_guide_BOUND.pdf", released: "2026-09-13" },
  { cat: "form", title: "DS2444B — Medical Report Guide (for you and your doctor)", desc: "A plain-language guide to the DS2444B medical report \u2014 what the form asks your health professional to document, what makes a strong report for a reassessment, and how to help your doctor complete it well. Bring it to your appointment.", file: "/pdfs/aish-adap/july-2026-docs/DS2444B_Medical_Report_Guide.pdf", released: "2026-07-04" },
  { cat: "form", title: "Income and Employment Supports — Form", desc: "Government of Alberta form under the Income and Employment Supports framework.", file: "/pdfs/aish-adap/government-form-originals/internal-forms/INCOME AND EMPLOYMENT.pdf" },
  { cat: "infopage", title: "Coverage for Seniors Program (Alberta.ca)", desc: "Government info page on the Coverage for Seniors drug and health benefit program.", file: "/pdfs/aish-adap/government-form-originals/info-pages/Coverage for Seniors Program _ Alberta.ca.pdf", released: "2026-07-05" },
  { cat: "infopage", title: "Non-Group Coverage (Alberta.ca)", desc: "Government info page on Alberta's Non-Group Coverage health benefit plan.", file: "/pdfs/aish-adap/government-form-originals/info-pages/Non-Group Coverage _ Alberta.ca.pdf", released: "2026-07-05" },
  { cat: "infopage", title: "Balancing Drug Coverage for the Long Term (Alberta.ca)", desc: "Government info page on changes to drug coverage \u2014 relevant to understanding what stays covered through the transition.", file: "/pdfs/aish-adap/government-form-originals/info-pages/Balancing drug coverage for the long-term _ alberta.ca.pdf", released: "2026-07-05" },
  { cat: "infopage", title: "Pharmacy Providers (Alberta Blue Cross)", desc: "Alberta Blue Cross info page on pharmacy providers and prescription coverage.", file: "/pdfs/aish-adap/government-form-originals/info-pages/Pharmacy providers _ Alberta Blue Cross\u00ae.pdf", released: "2026-07-05" },
  { cat: "infopage", title: "Pharmacy Benefact 1256", desc: "Alberta Blue Cross pharmacy bulletin (Benefact 1256) on prescription benefit details.", file: "/pdfs/aish-adap/government-form-originals/info-pages/pharmacy-benefact-1256.pdf", released: "2026-07-05" },
  { cat: "infopage", title: "Foot Care Help in Alberta for a Low-Income Adult", desc: "Information on accessing foot care in Alberta for low-income adults \u2014 the source behind the plain-language foot-care guide in Documents.", file: "/pdfs/aish-adap/government-form-originals/info-pages/Foot Care Help in Alberta for a Low-Income Adult.pdf", released: "2026-07-05" },
  { cat: "infopage", title: "About the Citizen's Appeal Panel (Alberta.ca)", desc: "Government info page on the appeal panel.", file: "/pdfs/aish-adap/government-form-originals/info-pages/about-the-citizens-appeal-panel-alberta-ca.pdf" },
  { cat: "infopage", title: "Government Correspondence — DIA Forms (July 2026)", desc: "Email correspondence confirming the new DS2444 disability income assistance forms and submission details.", file: "/pdfs/aish-adap/government-form-originals/info-pages/Mail - Outlook.pdf", released: "2026-07-02" },
  { cat: "infopage", title: "Alberta Disability Assistance Program (Alberta.ca)", desc: "Government program page for ADAP.", file: "/pdfs/aish-adap/government-form-originals/info-pages/alberta-disability-assistance-program-alberta-ca.pdf" },
  { cat: "infopage", title: "Citizen's Appeal Panel (Alberta.ca)", desc: "Government info page on the appeal panel.", file: "/pdfs/aish-adap/government-form-originals/info-pages/citizens-appeal-panel-alberta-ca.pdf" },
  { cat: "infopage", title: "Empowering Albertans with Disabilities (Alberta.ca)", desc: "Government communications page.", file: "/pdfs/aish-adap/government-form-originals/info-pages/empowering-albertans-with-disabilities-alberta.pdf" },
  { cat: "infopage", title: "Expanding Support for Albertans with Disabilities (Alberta.ca)", desc: "Government communications page.", file: "/pdfs/aish-adap/government-form-originals/info-pages/expanding-support-for-albertans-with.pdf" },
  { cat: "infopage", title: "The Tribunal Process (Alberta Human Rights Commission)", desc: "Info page on the human-rights tribunal process.", file: "/pdfs/aish-adap/government-form-originals/info-pages/the-tribunal-process-alberta-human-rights.pdf" },
  { cat: "infopage", title: "Citizen's Appeal Panel — Compensation Disclosure (CSV)", desc: "Public-sector compensation disclosure data for the appeal panel (CSV download).", file: "/pdfs/aish-adap/government-form-originals/info-pages/citizens-appeal-panel-compensation-disclosure.csv" },
  { cat: "extreport", title: "The Work Capability Assessment for ESA (UK House of Commons Library)", desc: "A UK House of Commons Library briefing on the Work Capability Assessment for Employment and Support Allowance \u2014 the British experience with disability employment assessments, relevant as a cautionary parallel to ADAP's approach.", file: "/pdfs/aish-adap/government-form-originals/external-reports/The Work Capability Assessment for Employment and Support Allowance - House of Commons Library.pdf", released: "2026-07-05" },
  { cat: "extreport", title: "Disability Poverty Report Card 2025", desc: "Campaign 2000 and Disability Without Poverty, drawing on Statistics Canada and Maytree.", file: "/pdfs/aish-adap/government-form-originals/external-reports/disability-poverty-report-card-2025.pdf" },
  { cat: "extreport", title: "Disability Poverty Report Card 2024", desc: "Prior-year national disability-poverty report card.", file: "/pdfs/aish-adap/government-form-originals/external-reports/disability-poverty-report-card-2024.pdf" },
  { cat: "extreport", title: "Auditor General report — CPP Disability", desc: "Federal Auditor General report on the CPP Disability program.", file: "/pdfs/aish-adap/government-form-originals/external-reports/auditor-general-report-cpp-disability.pdf" },
  { cat: "extreport", title: "OAPD Strategic Plan 2025-2027", desc: "Office of the Advocate for Persons with Disabilities strategic plan.", file: "/pdfs/aish-adap/government-form-originals/external-reports/oapd-strategic-plan-2025-2027.pdf" },
  { cat: "extreport", title: "Compassionate Intervention: A Path to Recovery — Alberta Recovery Model (Apr 2025)", desc: "Government of Alberta Mental Health and Addiction report setting out the recovery-oriented model behind the Compassionate Intervention framework. Companion to Bill 53, the Compassionate Intervention Act.", file: "/pdfs/aish-adap/government-form-originals/external-reports/mha-alberta-recovery-model-compassionate-intervention-path-to-recovery-2025-04.pdf" },
  { cat: "extreport", title: "Disability Workforce Strategy — Full Data Package (Martin)", desc: "Full supporting data package for a disability and workforce-strategy analysis.", file: "/pdfs/aish-adap/government-form-originals/external-reports/Martin_Disability_Workforce_Strategy_Full_Data_Package.pdf" },
  { cat: "legislature", title: "Bill 53 — Compassionate Intervention Act", desc: "Text of Bill 53, the Compassionate Intervention Act, introduced by the Minister of Mental Health and Addiction (31st Legislature, 1st Session).", file: "/pdfs/aish-adap/government-form-originals/legislature/20230530_bill-053.pdf" },
  { cat: "legislature", title: "Alberta Hansard — April 15, 2025 (afternoon sitting)", desc: "Official transcript of Assembly proceedings, 31st Legislature, 1st Session.", file: "/pdfs/aish-adap/government-form-originals/legislature/20250415_1330_01_han.pdf" },
  { cat: "legislature", title: "Alberta Hansard — April 29, 2025 (evening sitting)", desc: "Official transcript of Assembly proceedings, 31st Legislature, 1st Session.", file: "/pdfs/aish-adap/government-form-originals/legislature/20250429_1930_01_han.pdf" },
  { cat: "legislature", title: "Alberta Hansard — May 1, 2025 (afternoon sitting)", desc: "Official transcript of Assembly proceedings, 31st Legislature, 1st Session.", file: "/pdfs/aish-adap/government-form-originals/legislature/20250501_1330_01_han.pdf" },
  { cat: "legislature", title: "Alberta Hansard — May 6, 2025 (afternoon sitting)", desc: "Official transcript of Assembly proceedings, 31st Legislature, 1st Session.", file: "/pdfs/aish-adap/government-form-originals/legislature/20250506_1330_01_han.pdf" },
  { cat: "legislature", title: "Alberta Hansard — May 7, 2025 (evening sitting)", desc: "Official transcript of Assembly proceedings, 31st Legislature, 1st Session.", file: "/pdfs/aish-adap/government-form-originals/legislature/20250507_1930_01_han.pdf" },
  { cat: "legislature", title: "Alberta Hansard — May 13, 2025 (evening sitting)", desc: "Official transcript of Assembly proceedings, 31st Legislature, 1st Session.", file: "/pdfs/aish-adap/government-form-originals/legislature/20250513_1930_01_han.pdf" },
  { cat: "finstmt", title: "Consolidated Financial Statements 2017-2018", desc: "Audited financial statements on the public record.", file: "/pdfs/aish-adap/government-form-originals/financial-statements/consolidated-financial-statements-2017-2018.pdf" },
  { cat: "finstmt", title: "Audited Financial Statements 2019-2020", desc: "Audited financial statements on the public record.", file: "/pdfs/aish-adap/government-form-originals/financial-statements/audited-financial-statements-2019-2020.pdf" },
  { cat: "finstmt", title: "The Mustard Seed Society — Financial Statements (to March 31, 2021)", desc: "Signed audited financial statements.", file: "/pdfs/aish-adap/government-form-originals/financial-statements/the-mustard-seed-society-financial-statements.pdf" },
  { cat: "finstmt", title: "The Mustard Seed Society — Financial Statements (to March 31, 2022)", desc: "Signed audited financial statements.", file: "/pdfs/aish-adap/government-form-originals/financial-statements/the-mustard-seed-society-financial-statements-2.pdf" },
  { cat: "finstmt", title: "The Mustard Seed Society — Financial Statements (to March 31, 2023)", desc: "Signed audited financial statements.", file: "/pdfs/aish-adap/government-form-originals/financial-statements/the-mustard-seed-society-financial-statements-3.pdf" },
  { cat: "finstmt", title: "The Mustard Seed Society — Financial Statements (to March 31, 2024)", desc: "Signed audited financial statements.", file: "/pdfs/aish-adap/government-form-originals/financial-statements/the-mustard-seed-society-financial-statements-4.pdf" },
  { cat: "finstmt", title: "The Mustard Seed Society — Financial Statements (to March 31, 2025)", desc: "Signed audited financial statements.", file: "/pdfs/aish-adap/government-form-originals/financial-statements/the-mustard-seed-society-financial-statements-5.pdf" },
  { cat: "finstmt", title: "Audited Financial Statements (signed)", desc: "Audited financial statements on the public record.", file: "/pdfs/aish-adap/government-form-originals/financial-statements/audited-financial-statements-signed.pdf" },
  { cat: "finstmt", title: "Audited Financial Statements 2018-2019", desc: "Audited financial statements on the public record.", file: "/pdfs/aish-adap/government-form-originals/financial-statements/audited-financial-statements-2018-2019.pdf" },
  { cat: "finstmt", title: "Government of Alberta — Travel & Expense Disclosure (full dataset, CSV)", desc: "The province’s own published travel and expense disclosure — the source data behind “Paid to Govern, Paid to Survive” (CSV download).", file: "/pdfs/aish-adap/government-form-originals/financial-statements/goa_expenses.csv" },
  { cat: "finstmt", title: "Government of Alberta — Travel & Expense Disclosure (extract, CSV)", desc: "A smaller extract of the Government of Alberta travel and expense disclosure dataset (CSV download).", file: "/pdfs/aish-adap/government-form-originals/financial-statements/goa-expenses-extract.csv" },
  { cat: "news", title: "Backgrounder: Supporting Canadians with Disabilities — Canada Disability Benefit (Canada.ca)", desc: "Federal backgrounder on the Canada Disability Benefit.", file: "/pdfs/aish-adap/government-form-originals/news-articles/backgrounder-supporting-canadians-with.pdf" },
  { cat: "news", title: "Disabled Albertans to receive AISH eligibility letters (Red Deer Advocate)", desc: "Press coverage of the AISH-to-ADAP transition letters.", file: "/pdfs/aish-adap/government-form-originals/news-articles/disabled-albertans-to-receive-aish-eligibility.pdf" },
  { cat: "news", title: "Motion passed to request paused ADAP implementation", desc: "Press coverage of a municipal motion on ADAP.", file: "/pdfs/aish-adap/government-form-originals/news-articles/motion-passed-to-request-paused-adap.pdf" },
  { cat: "news", title: "St. Albert to discuss asking province to pause ADAP (St. Albert News)", desc: "Press coverage of the St. Albert council motion.", file: "/pdfs/aish-adap/government-form-originals/news-articles/st-albert-to-discuss-asking-province-to-pause.pdf" },
  { cat: "advocacy", title: "Inclusion Alberta media release — ADAP could deepen poverty", desc: "Inclusion Alberta's media release on ADAP.", file: "/pdfs/aish-adap/government-form-originals/advocacy/inclusion-alberta-media-release-adap-could.pdf" },
  { cat: "engagement", title: "ADAP Engagement Page — Forensic Capture Set", desc: "The 14-snapshot Internet Archive capture set of the Government of Alberta ADAP engagement page (August 2025 to April 2026) underlying “Designed Based on Input?” — documenting the page’s rewrite, the changed survey end date, the 206-day freeze, and its removal from archiving.", file: "/pdfs/aish-adap/government-form-originals/adap-engagement/adap-engagement.pdf" },
];

// ─── Render: Reference Library (filterable) ───
function renderReference(filter = "all") {
  const grid = document.getElementById("reference-grid");
  if (!grid) return;
  const items = filter === "all" ? REFERENCE_LIBRARY : REFERENCE_LIBRARY.filter(d => d.cat === filter);
  const shown = items.filter(streamMatches);
  grid.innerHTML = shown.map(d => `
    <article class="card ${streamClass(d)}" data-cat="${d.cat}">
      <p class="card-num">${streamTag(d)}${categoryLabel(d.cat)}</p>
      <h3 class="card-title">${d.title}</h3>
      <p class="card-desc">${mdBold(d.desc)}</p>
      <div class="card-actions">
        <a class="view" href="${encodePath(d.file)}" target="_blank" rel="noopener">View →</a>
        <a download href="${encodePath(d.file)}">Download</a>
      </div>
      ${d.extra ? `<p class="card-extra">${d.extra}</p>` : ""}
    </article>
  `).join("");
}

// ─── Render: Document library (filterable) ───
function renderDocs(filter = "all") {
  const grid = document.getElementById("doc-grid");
  if (!grid) return;
  const docs = (filter === "all" ? DOCUMENTS : DOCUMENTS.filter(d => d.cat === filter))
    .filter(streamMatches);
  if (!docs.length) {
    grid.innerHTML = '<p class="stream-empty">Nothing filed under <strong>' +
      dnEscape(streamLabel(activeStream)) + '</strong> yet. This section is being built \u2014 ' +
      'if you have something that belongs here, tell us.</p>';
    return;
  }
  grid.innerHTML = docs.map(d => `
    <article class="card ${streamClass(d)}" data-cat="${d.cat}">
      <p class="card-num">${streamTag(d)}${categoryLabel(d.cat)}</p>
      <h3 class="card-title">${d.title}</h3>
      <p class="card-desc">${mdBold(d.desc)}</p>
      <div class="card-actions">
        <a class="view" href="${encodePath(d.file)}" target="_blank" rel="noopener">View →</a>
        <a download href="${encodePath(d.file)}">Download</a>
      </div>
      ${d.extra ? `<p class="card-extra">${d.extra}</p>` : ""}
    </article>
  `).join("");
}

function encodePath(path) {
  return path.split("/").map((seg, i) => i === 0 ? seg : encodeURIComponent(seg)).join("/");
}

function categoryLabel(cat) {
  const map = {
    compilations: "Compilation",
    may2026: "May 2026 ADAP",
    greatness: "From Greatness to Betrayal",
    building: "Building Up",
    cage: "The Cage Doesn't End",
    separation: "Separation Risk",
    indigenous: "Indigenous Disability",
    systematic: "Systematic Exclusion",
    compound: "Compound Failure",
    plain: "Plain Language",
    legal: "Legal Analysis",
    briefs: "Sourced Brief",
    new: "New ADSB Doc",
    info: "Information Asymmetry",
    access: "Access Gap",
    reg: "Regulations & Legislation",
    manual: "Government Manual",
    form: "Government Form",
    infopage: "Info Page",
    extreport: "External Report", consent: "Consent Was Never the Point", legislature: "Hansard & Bills",
    finstmt: "Financial Statement",
    news: "News Coverage",
    advocacy: "Advocacy",
    engagement: "Engagement Record"
  };
  return map[cat] || cat;
}

// ─── Render: Provincial grid ───
function renderProvinces() {
  const grid = document.getElementById("prov-grid");
  if (!grid) return;
  const shownProv = PROVINCES.filter(streamMatches);
  if (!shownProv.length) { grid.innerHTML = streamEmpty("forms"); return; }
  grid.innerHTML = shownProv.map(p => `
    <a class="prov" href="/pdfs/aish-adap/fillable/${encodeURIComponent(p.file)}" target="_blank" rel="noopener">
      <span class="prov-name">${p.name}</span>
      <span class="prov-num">${p.num}</span>
    </a>
  `).join("");
}

// ─── Render: Ministerial Correspondence grid ───
function renderMinisterial() {
  const grid = document.getElementById("ministerial-grid");
  if (!grid) return;
  const shownMin = MINISTERIAL.filter(streamMatches);
  if (!shownMin.length) { grid.innerHTML = streamEmpty("correspondence"); return; }
  grid.innerHTML = shownMin.map(m => `
    <article class="card ${streamClass(m)}">
      <p class="card-num">${m.type} · ${m.date}</p>
      <h3 class="card-title">${m.title}</h3>
      <p class="card-desc">${mdBold(m.desc)}</p>
      <div class="card-actions">
        <a class="view" href="/pdfs/aish-adap/ministerial-correspondence/${encodeURIComponent(m.file)}" target="_blank" rel="noopener">View →</a>
        <a download href="/pdfs/aish-adap/ministerial-correspondence/${encodeURIComponent(m.file)}">Download</a>
      </div>
    </article>
  `).join("");
}

// ─── Render: Audio recordings (grouped by series) ───
function renderAudio() {
  const grid = document.getElementById("audio-grid");
  if (!grid) return;
  const baseUrl = window.location.origin;
  grid.innerHTML = AUDIO_SERIES.map(series => `
    <section class="audio-series" id="audio-${series.id}">
      <header class="audio-series-head">
        <h3 class="audio-series-title">${series.title}</h3>
        <p class="audio-series-blurb">${series.blurb}</p>
        <p class="audio-series-count"><span class="audio-count-pill">${series.items.length} recordings</span></p>
      </header>
      <ol class="audio-list">
        ${series.items.map(item => {
          const path = `/audio/${series.folder}/${encodeURIComponent(item.file)}`;
          const fullUrl = `${baseUrl}${path}`;
          const videoBlock = item.youtube ? `
              <div class="audio-video">
                <iframe
                  src="https://www.youtube.com/embed/${item.youtube}"
                  title="${item.title} — music video"
                  allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerpolicy="strict-origin-when-cross-origin"
                  allowfullscreen
                  loading="lazy"></iframe>
              </div>
          ` : "";
          return `
            <li class="audio-row${item.youtube ? " audio-row-video" : ""}">
              <div class="audio-meta-line">
                <span class="audio-num">${item.num}</span>
                <span class="audio-title">${item.title}</span>
              </div>
              ${videoBlock}
              <audio class="audio-player" controls preload="none" src="${path}">
                Your browser does not support the audio element. <a href="${path}">Download the file</a>.
              </audio>
              <div class="audio-actions">
                <a class="btn btn-ghost-sm audio-download" download href="${path}" aria-label="Download ${item.title}">Download</a>
                <button class="btn btn-ghost-sm audio-share" type="button" data-share-url="${fullUrl}" data-share-title="${item.title}" aria-label="Share ${item.title}">Share</button>
                <span class="audio-share-status" role="status" aria-live="polite"></span>
              </div>
            </li>
          `;
        }).join("")}
      </ol>
    </section>
  `).join("");
  bindAudioShare();
}

// ─── Audio share: Web Share API with copy-link fallback ───
function bindAudioShare() {
  document.querySelectorAll(".audio-share").forEach(btn => {
    btn.addEventListener("click", async () => {
      const url = btn.dataset.shareUrl;
      const title = btn.dataset.shareTitle;
      const status = btn.parentElement.querySelector(".audio-share-status");
      const showStatus = (msg) => {
        if (!status) return;
        status.textContent = msg;
        clearTimeout(btn._statusTimer);
        btn._statusTimer = setTimeout(() => { status.textContent = ""; }, 2400);
      };
      // Try Web Share API first (mobile + modern browsers)
      if (navigator.share) {
        try {
          await navigator.share({
            title: `The Alberta Disability System Breakdown — ${title}`,
            text: `${title} — audio recording from The Alberta Disability System Breakdown.`,
            url: url
          });
          return;
        } catch (err) {
          // User cancelled — silent return; fall through to copy only on real failure
          if (err && err.name === "AbortError") return;
        }
      }
      // Fallback: copy link to clipboard
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(url);
          showStatus("Link copied");
        } else {
          // Last-resort fallback: temporary textarea
          const ta = document.createElement("textarea");
          ta.value = url;
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          document.body.removeChild(ta);
          showStatus("Link copied");
        }
      } catch (e) {
        showStatus("Could not copy — long-press the Download link instead");
      }
    });
  });
}

// ─── Filter chip behaviour ───
function bindFilterChips() {
  document.querySelectorAll(".filter-bar").forEach(bar => {
    const chips = bar.querySelectorAll(".chip");
    const target = bar.dataset.target || "documents";
    chips.forEach(chip => {
      chip.addEventListener("click", () => {
        chips.forEach(c => c.classList.remove("active"));
        chip.classList.add("active");
        if (target === "reference") {
          renderReference(chip.dataset.filter);
        } else {
          renderDocs(chip.dataset.filter);
        }
        chip.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
      });
    });
  });
}

// ─── Desktop drop-down menus: keep each one on the screen ───
// A long menu (the AISH one has 15 links) can run past the bottom of a laptop screen,
// and the menus at the right end can run past the right edge. This fits them when they open.
function bindNavMenuFit() {
  const fits = [];
  document.querySelectorAll(".nav-group").forEach(g => {
    const menu = g.querySelector(".nav-menu");
    if (!menu) return;
    const fit = () => {
      if (window.innerWidth <= 940) { menu.style.maxHeight = ""; g.classList.remove("menu-right"); return; }
      const btn = g.querySelector(".nav-group-btn").getBoundingClientRect();
      menu.style.maxHeight = Math.max(160, window.innerHeight - btn.bottom - 18) + "px";
      g.classList.remove("menu-right");
      if (btn.left + menu.offsetWidth > window.innerWidth - 8) g.classList.add("menu-right");
    };
    g.addEventListener("mouseenter", fit);
    g.addEventListener("focusin", fit);
    fits.push(fit);
  });
  // Run once now and on resize, so a closed menu never sits past the right edge and widens the page.
  const all = () => fits.forEach(f => f());
  all();
  window.addEventListener("resize", all);
}

// ─── Tea Time player ───
// Shows a still picture first. The YouTube player (privacy-enhanced, youtube-nocookie.com)
// only loads when someone presses play, so the page stays fast and YouTube isn't contacted
// for people who never watch.
function bindTeaTime() {
  document.querySelectorAll(".tt-player").forEach(box => {
    const btn = box.querySelector(".tt-play");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const v = encodeURIComponent(box.dataset.video || "");
      const l = encodeURIComponent(box.dataset.list || "");
      const f = document.createElement("iframe");
      f.src = "https://www.youtube-nocookie.com/embed/" + v + "?autoplay=1&rel=0" + (l ? "&list=" + l : "");
      f.title = "Saturday Tea Time with Chantal, YouTube playlist";
      f.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      f.allowFullscreen = true;
      f.referrerPolicy = "strict-origin-when-cross-origin";
      box.replaceChildren(f);
      f.focus();
    });
  });
}

// ─── Mobile nav toggle ───
function bindNavToggle() {
  const toggle = document.querySelector(".nav-toggle");
  if (!toggle) return;
  toggle.addEventListener("click", () => {
    const open = document.body.classList.toggle("nav-open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    if (open) {
      // On a phone the alert bar sits above the header, which pushed the bottom of the
      // menu off the screen. Bring the header to the top, then fit the menu to what's left.
      const header = document.querySelector(".site-header");
      const nav = document.querySelector(".primary-nav");
      if (header && nav) {
        const top = header.getBoundingClientRect().top;
        if (top > 0) window.scrollTo(0, window.scrollY + top);
        nav.style.maxHeight = Math.max(200, window.innerHeight - header.getBoundingClientRect().bottom) + "px";
      }
    }
  });
  document.querySelectorAll(".primary-nav a").forEach(a => {
    a.addEventListener("click", () => {
      document.body.classList.remove("nav-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

// ─── Active section highlight on scroll ───
function bindScrollSpy() {
  const navLinks = document.querySelectorAll(".primary-nav a");
  // Only in-page anchors can be looked up. A nav link to another page
  // ("/fcssaa") is not a valid CSS selector, and passing one to
  // querySelector throws a SyntaxError that takes out the rest of
  // startup — including bindSearch(), which runs immediately after this.
  const sections = Array.from(navLinks)
    .map(a => {
      const href = a.getAttribute("href") || "";
      if (!href.startsWith("#") || href.length < 2) return null;
      try { return document.querySelector(href); } catch (e) { return null; }
    })
    .filter(Boolean);

  if (!("IntersectionObserver" in window) || sections.length === 0) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(a => {
          a.classList.toggle("current", a.getAttribute("href") === `#${id}`);
        });
      }
    });
  }, { rootMargin: "-40% 0px -55% 0px", threshold: 0 });

  sections.forEach(s => observer.observe(s));
}

// ─── Init ───
// ─── Search across the library (titles + descriptions) ───
let _searchIndex = null;
function buildSearchIndex() {
  const idx = [];
  REPORTS.forEach(r => idx.push({
    label: "Report " + r.num, title: r.title, desc: r.desc,
    href: "/pdfs/aish-adap/adsb-report-series/" + encodeURIComponent(r.file)
  }));
  DOCUMENTS.forEach(d => idx.push({
    label: categoryLabel(d.cat), title: d.title, desc: d.desc, href: encodePath(d.file)
  }));
  REFERENCE_LIBRARY.forEach(d => idx.push({
    label: categoryLabel(d.cat), title: d.title, desc: d.desc, href: encodePath(d.file)
  }));
  MINISTERIAL.forEach(m => idx.push({
    label: "Ministerial · " + m.type, title: m.title, desc: m.desc,
    href: "/pdfs/aish-adap/ministerial-correspondence/" + encodeURIComponent(m.file)
  }));
  // Personal testimonials
  if (typeof TESTIMONIALS !== "undefined") {
    TESTIMONIALS.forEach(t => {
      idx.push({
        label: "Personal Testimonial",
        title: t.title || "A personal story",
        desc: (t.body || "") + " " + (t.by || ""),
        href: t.file ? encodePath(t.file) : "#testimonials"
      });
    });
  }
  // Take Action fillable forms — read straight from the cards on the page,
  // so every form (current and future) is searchable with no duplicate data.
  if (typeof document !== "undefined") {
    document.querySelectorAll("#take-action .action-card").forEach(card => {
      const h = card.querySelector("h3");
      const a = card.querySelector("a[href]");
      if (!h || !a) return;
      const p = card.querySelector("p");
      idx.push({
        label: "Take Action",
        title: h.textContent.trim(),
        desc: p ? p.textContent.trim() : "",
        href: a.getAttribute("href")
      });
    });
  }
  return idx;
}
function searchIndex() {
  if (!_searchIndex) _searchIndex = buildSearchIndex();
  return _searchIndex;
}
function renderSearch(q) {
  const grid = document.getElementById("search-grid");
  if (!grid) return;
  const count = document.getElementById("search-count");
  const empty = document.getElementById("search-empty");
  const query = (q || "").trim().toLowerCase();
  if (query.length < 2) {
    grid.innerHTML = "";
    if (count) count.textContent = "";
    if (empty) empty.hidden = true;
    return;
  }
  const tokens = query.split(/[\s_\-./%]+/).filter(Boolean);
  const results = searchIndex().filter(it => {
    let hay = (it.title + " " + it.desc + " " + it.label + " " + (it.href || "")).toLowerCase();
    // Normalize so filenames match too: decode %20 etc., turn separators into spaces
    try { hay = decodeURIComponent(hay); } catch (e) {}
    hay = hay.replace(/[_\-./%]+/g, " ");
    return tokens.every(t => hay.includes(t));
  });
  if (count) count.textContent = results.length + (results.length === 1 ? " match" : " matches");
  if (empty) empty.hidden = results.length !== 0;
  grid.innerHTML = results.map(it => `
    <article class="card">
      <p class="card-num">${it.label}</p>
      <h3 class="card-title">${it.title}</h3>
      <p class="card-desc">${mdBold(it.desc)}</p>
      <div class="card-actions">
        <a class="view" href="${it.href}" target="_blank" rel="noopener">View →</a>
        <a download href="${it.href}">Download</a>
      </div>
    </article>
  `).join("");
}
function bindSearch() {
  const input = document.getElementById("search-input");
  if (!input) return;
  input.addEventListener("input", e => renderSearch(e.target.value));
}

// ─── Field Notes ───
let fnActiveCat = "All";
function fnFilterBtn(c) {
  return '<button type="button" class="fn-filter' + (fnActiveCat === c ? " active" : "") +
    '" onclick="fnFilter(\'' + c.replace(/'/g, "\\'") + '\')">' + dnEscape(c) + "</button>";
}
function fnFilter(c) { fnActiveCat = c; renderFieldNotes(); }
/* ── Stream filtering ──────────────────────────────────────────────────
   Nav links and the chip rows set the active stream. An item matches when
   streamsOf() contains it, so a straddler tagged streams: [...] shows in
   both without being duplicated. "All" shows everything.              */
let activeStream = "All";

function streamMatches(item) {
  if (activeStream === "All") return true;
  return streamsOf(item).indexOf(activeStream) !== -1;
}

/* Each stream has its own colour down the left edge of a card, so a
   reader can tell at a glance which side of the site a document is for.
   A straddler takes the colour of its first stream. */
const STREAM_CLASS = {
  "AISH / ADAP / CPP-D": "s-aish",
  "Children / FSCD": "s-kids",
  "PDD": "s-kids",
  "Seniors Benefits CPP/CPPD": "s-seniors",
  "Continuing Care / Home Care": "s-care",
  "Veterans": "s-vets",
  "Income Support": "s-income",
  "General Topics": "s-general"
};

// How a stream's name is SHOWN. The stored name stays the same so every existing post still files correctly.
function streamLabel(s) {
  return s === "Seniors Benefits CPP/CPPD" ? "Seniors Benefits CPP/CPP-D" : s;
}

// Each side of the site has a colour AND a shape AND a name, so nobody has to rely on colour alone.
const STREAM_MARK = {
  "AISH / ADAP / CPP-D": ["\u25CF", "AISH / ADAP"],
  "Children / FSCD": ["\u25B2", "Kids & FSCD"],
  "PDD": ["\u2605", "PDD"],
  "Continuing Care / Home Care": ["\u25C6", "Care & Home Care"],
  "Seniors Benefits CPP/CPPD": ["\u25A0", "Seniors"],
  "Veterans": ["\u272A", "Veterans"],
  "Income Support": ["\u25BC", "Income Support"],
  "General Topics": ["\u25CB", "General"]
};

// Which side an item is shown as: the active filter if the item belongs to it, otherwise its first side.
function streamKey(item) {
  const s = streamsOf(item);
  if (typeof activeStream !== "undefined" && activeStream !== "All" && s.indexOf(activeStream) !== -1) return activeStream;
  return s[0];
}

function streamTag(item) {
  const k = streamKey(item);
  const m = STREAM_MARK[k];
  if (!m) return "";
  return '<span class="stream-tag ' + (STREAM_CLASS[k] || "s-aish") + '"><span aria-hidden="true">' + m[0] + "</span> " + m[1] + "</span>";
}

function streamClass(item) {
  return STREAM_CLASS[streamKey(item)] || "s-aish";
}

function streamEmpty(what) {
  return '<p class="stream-empty">No ' + what + ' filed under <strong>' +
    dnEscape(streamLabel(activeStream)) + '</strong> yet. This section is being built \u2014 ' +
    'if you have something that belongs here, tell us.</p>';
}

function streamChipRow(idPrefix) {
  let html = '<div class="fn-filters stream-filters" data-stream-row="' + idPrefix + '">';
  html += '<button type="button" class="fn-filter' + (activeStream === "All" ? " is-active" : "") +
          '" data-stream="All">All</button>';
  STREAMS.forEach(s => {
    html += '<button type="button" class="fn-filter' + (activeStream === s ? " is-active" : "") +
            '" data-stream="' + dnEscape(s) + '">' + (STREAM_MARK[s] ? '<span aria-hidden="true">' + STREAM_MARK[s][0] + "</span> " : "") + dnEscape(streamLabel(s)) + "</button>";
  });
  return html + "</div>";
}

function setStream(name) {
  activeStream = name || "All";
  renderFieldNotes();
  renderFAQ();
  renderDailyNews();
  renderJustDropped();
  renderReports();
  renderFlyers();
  renderProvinces();
  renderMinisterial();
  const activeRef = document.querySelector('#ref-filters .chip.is-active, #ref-filters [aria-pressed="true"]');
  renderReference(activeRef ? (activeRef.getAttribute("data-filter") || "all") : "all");
  const active = document.querySelector("#doc-filters .chip.is-active, #doc-filters [aria-pressed=\"true\"]");
  renderDocs(active ? (active.getAttribute("data-filter") || "all") : "all");
  const row = document.getElementById("doc-stream-row");
  if (row) row.innerHTML = streamChipRow("documents");
}

function bindStreamControls() {
  document.addEventListener("click", (e) => {
    const chip = e.target.closest ? e.target.closest("[data-stream]") : null;
    if (!chip) return;
    const s = chip.getAttribute("data-stream");
    if (!s) return;
    setStream(s);
    const target = chip.getAttribute("data-scroll-to");
    if (target) {
      const el = document.querySelector(target);
      if (el) { e.preventDefault(); el.scrollIntoView({ behavior: "smooth", block: "start" }); }
    }
  });
}

function renderFieldNotes() {
  const wrap = document.getElementById("field-notes-list");
  if (!wrap || typeof FIELD_NOTES === "undefined" || !FIELD_NOTES.length) return;

  let bar = streamChipRow("field-notes");
  bar += '<div class="fn-filters">' + fnFilterBtn("All");
  FIELD_NOTES.forEach(g => { bar += fnFilterBtn(g.cat); });
  bar += "</div>";

  let html = "";
  FIELD_NOTES.forEach(group => {
    const show = (fnActiveCat === "All" || fnActiveCat === group.cat);
    html += '<div class="fn-cat"' + (show ? "" : ' style="display:none"') + ">";
    html += '<h3 class="faq-cat-title">' + dnEscape(group.cat) + "</h3>";
    if (group.blurb) html += '<p class="fn-blurb">' + dnEscape(group.blurb) + "</p>";
    const items = group.items.filter(streamMatches)
      .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
    if (!items.length) { html += "</div>"; return; }
    items.forEach(item => {
      const src = item.source
        ? '<p class="fn-source"><a href="' + item.source + '" target="_blank" rel="noopener">View original post</a></p>'
        : "";
      const doc = item.doc
        ? '<p class="fn-source"><a href="' + item.doc + '" target="_blank" rel="noopener">Read the full document (PDF) &rarr;</a></p>'
        : "";
      html += '<details class="dn-archive-item faq-item"><summary>' +
        dnEscape(item.title) + ' <span class="fn-date">' + dnFormatDate(item.date) + "</span></summary>" +
        '<div class="dn-body faq-a">' + dnBodyToHtml(item.body) + doc + src + "</div></details>";
    });
    html += "</div>";
  });
  wrap.innerHTML = bar + html;
}

// ─── Render: Take Action cards from ACTION_FORMS ───
// Adds a card for every ACTION_FORMS entry that has no hand-written card yet,
// newest first, at the top of the Take Action grid. Long descriptions show a
// short lead with the rest behind "More".
function renderActionFormCards() {
  const grid = document.querySelector("#take-action .action-grid");
  if (!grid || typeof ACTION_FORMS === "undefined") return;
  const existing = new Set(Array.from(grid.querySelectorAll("a[href]")).map(a => {
    try { return decodeURIComponent(a.getAttribute("href")); } catch (e) { return a.getAttribute("href"); }
  }));
  const todo = ACTION_FORMS
    .filter(f => f && f.file && !existing.has(f.file))
    .slice()
    .sort((a, b) => String(b.released || "").localeCompare(String(a.released || "")));
  const cut = (text) => {
    const t = String(text || "");
    if (t.length <= 280) return [t, ""];
    const m = t.slice(120).search(/[.!?]\s/);
    const at = m === -1 ? -1 : 120 + m + 1;
    return at > 0 && at < t.length - 40 ? [t.slice(0, at), t.slice(at).trim()] : [t, ""];
  };
  const frag = document.createDocumentFragment();
  todo.forEach(f => {
    const [lead, rest] = cut(f.desc);
    const card = document.createElement("article");
    card.className = "action-card " + streamClass(f);
    card.innerHTML =
      '<p class="action-stream">' + streamTag(f) + "</p>" +
      "<h3>" + mdInline(f.title) + "</h3>" +
      "<p>" + mdInline(lead) + "</p>" +
      (rest ? '<details class="action-more"><summary>More</summary><p>' + mdInline(rest) + "</p></details>" : "") +
      '<a class="btn btn-primary" href="' + encodePath(f.file) + '" target="_blank" rel="noopener">' + (f.original ? "Our fillable copy, with guide" : "Open form") + '</a>' +
      (f.original ? ' <a class="btn btn-ghost" href="' + encodePath(f.original) + '" target="_blank" rel="noopener">' + dnEscape(f.originalLabel || "Official form (print it)") + "</a>" : "");
    frag.appendChild(card);
  });
  grid.insertBefore(frag, grid.firstChild);
}

document.addEventListener("DOMContentLoaded", () => {
  applyStreamDefaults();
  try { renderActionFormCards(); } catch (e) { console.error("renderActionFormCards failed:", e); }
  renderJustDropped();
  renderDailyNews();
  renderFAQ();
  renderFieldNotes();
  renderEmailLetters();
  renderTestimonials();
  renderFlyers();
  renderReports();
  renderDocs("all");
  const docRow = document.getElementById("doc-stream-row");
  if (docRow) docRow.innerHTML = streamChipRow("documents");
  renderReference("all");
  renderProvinces();
  renderMinisterial();
  renderAudio();
  // Each binding is isolated. Before this, a throw in any one of them
  // silently killed every binding after it — that is how search broke.
  [bindFilterChips, bindNavToggle, bindNavMenuFit, bindTeaTime, bindScrollSpy, bindSearch, bindStreamControls].forEach(fn => {
    try { fn(); } catch (e) { console.error(fn.name + " failed:", e); }
  });
});
