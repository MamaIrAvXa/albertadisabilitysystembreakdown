/* ───────────────────────────────────────────────────────────────
   Frequently Asked Questions — mirrors the Facebook group Q&A.
   Plain-language answers to the questions people keep asking.

   TO EDIT: each category is { cat: "...", items: [ ... ] }.
   Each question is { q: `question`, a: `answer` }.
   In an answer: blank lines separate paragraphs; a line that starts
   with "- " is a bullet; **text** is bold; *text* or _text_ is italic.
   Add a new question by copying one { q, a } block into a category.
   ─────────────────────────────────────────────────────────────── */
const FAQ = [
  {
    cat: "The AISH → ADAP transition",
    items: [
      {
        q: `What happened on July 2, 2026?`,
        a: `Alberta split its disability income support into two programs. On July 2, a large share of AISH clients were moved to the new Alberta Disability Assistance Program (ADAP). If you were one of them, you did not have to do anything for the move itself — the government notified every AISH recipient in mid-May with a letter specific to their situation, telling them whether they were staying on AISH, moving to ADAP, or affected by a rule change. (The automatic-approval criteria you may have read about — severe and profound developmental disability or PDD eligibility, palliative or terminal conditions, living in continuing care, or being 60 or older — are the criteria for **staying on AISH**, not for being moved.)

**How many were moved:** the government's own news release, "Expanding support for Albertans with disabilities" (May 12, 2026), says: "About 50,000 Albertans will transition to the new ADAP, and 30,000 current AISH clients will automatically remain on AISH." The 79,290 figure you'll see on this site is the total number of people on AISH in September 2025, so it's everyone the transition affected, not the number moved. A news figure of about 46,000 moved has also been reported, but it isn't from a government document. _(Corrected December 20, 2026: this answer used to say we couldn't trace the 50,000 figure to any government document. The May 12 release has it.)_ The 26,800 figure you may also see is from the employment contracts — an estimate of referrals over three years, not a count of who moved in July. _(May notification and the automatic-approval criteria confirmed against the ADAP fact sheet, August 2026; transitioned headcount per the Government of Alberta news release, May 12, 2026)_`
      },
      {
        q: `If I was moved to ADAP, should my payment be different right now?`,
        a: `No — not right now. If you were moved, a monthly transition top-up fills the gap, so your total should match AISH through to December 31, 2027. The top-up is **$200 a month** until December 31, 2026, and **$204 a month** from January 1, 2027, because the AISH and ADAP rates both go up that day.

Be careful with the date here, because a wrong one is circulating. The drop arrives with the **January 2028** payment, not January 2027. If someone has told you your money falls this winter, they are a year out.

One timing detail so you are watching the right deposit: AISH and ADAP usually pay **4 business days before the first of the month**, and the payment for January can come earlier than that. The January 2027 payment was dated **December 18, 2026**. The last date on the government's 2027 list is **December 22, 2027**. The table labels it "December," but by the 4-business-day rule it looks like the payment for January 2028. The government has not cleared that up. So December 22, 2027 is the deposit to check for the top-up stopping, not one in January.

There is one wrinkle at the other end worth checking. The government's own two sources do not quite line up: the ADAP page says clients who moved in July 2026 receive the top-up, while the policy manual says the benefit is available "from August 2026 to December 2027." If you moved in July and your July deposit looked light, that is worth a written question — do not assume it was correct.

Brand-new applicants — people who were never on AISH and apply for the first time after the switch — start at the lower amount with no top-up. If your money *did* change and you were moved, that is worth a written question to the program; it should not have. _(top-up amounts and the December 31, 2027 end date per the Alberta Disability Assistance Program page and the DIA Policy Manual, Transition Benefit; payment timing per the government's payment dates page and holiday closure page; the point about which month December 22, 2027 pays for is our reading; all read December 27, 2026)_`
      },
      {
        q: `If I stay on AISH but choose to move to ADAP later, do I keep the transition top-up?`,
        a: `Yes — good news, and this is confirmed straight from the government's own policy manual. If you were on AISH (or approved for AISH) before July 2, 2026, you can move to ADAP later and you are **not** treated like a brand-new applicant. You get the top-up through to December 2027. It is **$200 a month** until December 31, 2026, and **$204 a month** from January 1, 2027. Two things worth knowing:

- If you and your partner both get AISH or ADAP, the reduced couples rate that was applied to the base living allowance from August has been reversed. See the couples answer in the Money section below.
- The usual $5,000 non-exempt asset limit that applies to most personal benefits is **waived** for the transition benefit — you can hold more than $5,000 and still receive it.

Two limits in the same policy that nobody mentions out loud. If you receive the **modified** living allowance — the reduced rate for people living in a facility — you are not eligible for the transition benefit. And if you come off ADAP and are approved again later, the top-up does **not** come back. So if you are thinking about a change that might interrupt your eligibility, ask in writing what it does to your top-up before you do it.

As a general habit with any benefit, ask the program to note your top-up in writing. If your own deposit does not match, ask for a written breakdown rather than assuming. _(DIA Policy Manual, Transition Benefit and Living Allowance, read December 27, 2026)_`
      }
    ]
  },
  {
    cat: "Money — living allowance, transition benefit, rebates, clawbacks",
    items: [
      {
        q: `How much do AISH and ADAP go up in January 2027?`,
        a: `By 2 percent. The program adjusts its rates every January 1, and on December 18, 2026 it published the new amounts. From **January 1, 2027**, the monthly maximums are:

- **AISH living allowance:** $1,979 (was $1,940)
- **ADAP living allowance:** $1,775 (was $1,740)
- **Transition top-up**, if you were moved from AISH to ADAP: $204 (was $200), until December 31, 2027
- **Personal allowance**, if you live in a facility: $381 (was $373)
- **Child benefit:** $306, $120, $90 and $61 for the first four children, and $31 for each one after that

If you were moved to ADAP, $1,775 plus $204 comes to $1,979, the same as AISH. If you and your partner are both on AISH or ADAP, you each get your own full maximum, minus any income that counts.

**If a website says there is no 2027 increase, it is wrong.** At least one page published in late December says that. The government's policy manual and its own ADAP page show the new rates.

**What did not go up:** the amount you can earn from work before it affects your benefits. That is still $350 on AISH, $700 on ADAP, $1,100 on ADAP with children, and $1,500 for a partner who works. The Canada Disability Benefit is federal and changes every July.

**When you will see it:** the government calls the December 18, 2026 deposit the January 2027 payment, so it should be the first one at the new rates, but we have not seen the government say so. Check that statement. If it shows the old amount, ask your local office in writing when the difference will be paid. The next payment is **January 26, 2027**. _(policy update DIA-Program-2026-012, December 18, 2026; DIA Policy Manual, "Living Allowance," "Modified Living Allowance," "Child Benefit" and "Transition Benefit"; AISH and ADAP Financial Benefits Summary, effective January 1, 2027; Alberta Disability Assistance Program page; payment dates and holiday closure pages; all read December 27, 2026)_`
      },
      {
        q: `When is my next AISH or ADAP payment? I got paid on December 18.`,
        a: `**Tuesday, January 26, 2027.** The deposit you got on December 18 was your January payment. It came early because of the holidays, so it has to last 39 days. Do not expect a separate payment at the start of January.

If you are on Income Support, your January payment was dated December 22, and your next one is January 26 too.

The government's payment-dates page is confusing right now. It still has a 2026 heading, it labels January 26 as "January," and the "days between payments" beside it are wrong. By its own rule, 4 business days before the first of the month, January 26 looks like the payment **for February**. That is our reading. The government has not cleared it up.

**The 2027 dates it lists:** January 26, February 23, March 24, April 27, May 26, June 25, July 27, August 26, September 24, October 26, November 25 and December 22.

**If you run out before January 26:** call the 24-hour Income Support Contact Centre at **1-866-644-5135** (780-644-5135 in Edmonton). It covers emergency food, shelter, clothing and transportation for people on AISH, ADAP and Income Support. Write down the date, who you spoke to, and what they said. _(alberta.ca AISH, ADAP and Income Support payment dates page and holiday closure page, read December 27, 2026)_`
      },
      {
        q: `Does the October 1 change help single people, or couples where only one partner is on AISH or ADAP?`,
        a: `No. The order does one thing: it removes the 88 percent rate for couples where **both** partners are on AISH or ADAP, and says the difference is owed for the months it was paid.

It does not change:
- the living allowance for a single person
- how a working partner's wages are counted
- the employment income exemptions
- the Canada Disability Benefit deduction

If one of those is what is cutting your payment, this order does not touch it. Each has its own answer on this page. _(Order in Council 342/2026, filed as Alberta Regulation 244/2026, October 1, 2026)_`
      },
      {
        q: `Do I have to apply to get the couples back pay?`,
        a: `No. The regulation says the director "must pay" the difference to anyone who was paid at the 88 percent amount. It does not say you have to apply, and the money is owed whether you ask or not.

What the regulation does not give is a date. So we made a request letter you can send if you want a record: the **Request for Payment of Underpaid Living Allowance**. It is not an application. It asks three things in writing: when and how you will be paid, the month-by-month calculation, and notice before anything is deducted. Each partner sends their own, to the office that holds their file.

If you would rather wait and see, that is a fair choice. Keep your payment statements from August on either way. _(section 20(1.1) of the AISH General Regulation, added by Alberta Regulation 244/2026, October 1, 2026)_

**Update, October 11, 2026:** the government has now said something about timing. In a news release on **October 6, 2026**, it said affected couples will receive retroactive payments "fully reimbursing the difference back to the August 2026 period of assistance," that "no action is required," and that clients "will receive their retroactive payment before the end of the year." That is the government's own statement of what it intends, and it has not given a payment day, a method, or a total. It also has not said whether anything can be taken out of the repayment first, so the notice-before-deductions question in our request letter still stands.

You still do not have to apply, and the request letter is still a fair way to keep a dated record. Keep your payment statements from August on, and check your deposits dated October 27, November 25 and December 18, 2026, and the ones after, to see which amount you are being paid. _(news release "Stronger supports for Albertans with disabilities," October 6, 2026, re-read December 27, 2026)_

Where the worry about deductions comes from: the government's general page on underpayments says AISH and ADAP "pays the full amount of an underpayment," and also says money from an underpayment "may be used to pay debts you have to the Alberta government." That page says nothing specific about the couples repayment. But the regulation that orders the repayment says the same thing in law. Section 20(2) says a director "may deduct from the outstanding amount" any benefit you have to repay and "a debt due to the Government." So a deduction is allowed. It is not automatic, and the government has not said it will be done to the couples repayment.

Two things follow from that. A decision to deduct under section 20(2) is on the short list of decisions that **cannot be appealed**, so the time to raise it is before the money is paid, not after. The underpayment itself is different: if you think the amount you were repaid is wrong, that decision can be appealed, in writing, within 30 days of the date you receive notice of it. That is why our request letter asks for notice in writing before anything is deducted. If you have an overpayment or a debt on file, ask in writing now whether any of it will come out of your repayment, and how much. _(AR 96/2026, section 20(1), (1.1) and (2), and AR 89/2007, section 6(i), both read at the Alberta King's Printer November 15, 2026; AISH Act, section 10.1(1); Alberta "AISH and ADAP overpayments and underpayments" page, read November 15, 2026)_`
      },
      {
        q: `Does the $100 Alberta energy rebate count against my AISH or ADAP, and can I still get it?`,
        a: `**It does not count against you.** The program put this in writing. Policy update **DIA-Program-2026-008** says the $100 rebate is not considered income on AISH or ADAP, and a Ministerial Order exempts it as an asset, including anything you bought with it. The policy manual lists the rebate as "Fully Exempt."

**It is closed.** The deadline to apply was extended once, to **October 31, 2026**. When we last read the government's rebate page, on December 13, it said no payments would be issued after **November 30, 2026**. The page has since been taken down.

**If you think you were owed one and it never came:** the policy manual says AISH and ADAP clients got the rebate with their regular benefit, so check your statements from July on. We have found nothing that says late claims will be accepted. You can still ask Alberta Supports at 1-877-644-9992 (toll free in Alberta). Write down the date and who you spoke to.

**If your benefit went down after the rebate landed,** ask your local AISH or ADAP office in writing why, and quote DIA-Program-2026-008. Then bring the answer here and we will help you word the next step.

Keep it separate from the fuel-tax relief in the next answer, which needs no application. _(DIA-Program-2026-008, October 14, 2026, and the DIA Policy Manual, Income Type Exemption Table, read December 27, 2026; the October 31 deadline per the government's September 30, 2026 news release; the November 30 date per the Alberta Energy Rebate page as read December 13, 2026)_`
      },
      {
        q: `Is there other help with costs this winter, besides the energy rebate?`,
        a: `One thing, and it applies to everyone, not just people on AISH or ADAP: Alberta's fuel-tax relief has been **extended to March 31, 2027**. The province stopped collecting its full **13 cents a litre** on gasoline and diesel on October 1, 2026, and on December 17 it said that will continue through the end of March. You do not have to apply for it — it is taken off at the pump.

What happens on April 1 has not been decided. The government says it will keep watching oil prices as part of its regular quarterly fuel-tax review. We will update this answer when it announces something.

Keep it separate from the $100 energy rebate, which was a one-time payment and is now closed (see the rebate answer above). _(Treasury Board and Finance news release "Albertans continue to fuel up for less," December 17, 2026)_

**Winter heat protection.** In Alberta, natural gas can't be disconnected for not paying from November 1 to April 14, and electricity can't be fully disconnected from October 15 to April 15. The Utilities Consumer Advocate's tip sheet lists one exception: a long enough stretch of nights above zero. You can still be put on a load limiter, which caps how much power you can use at once, and unpaid bills still add up. If your service was already off before the winter rules started, the rules do not turn it back on, so call for help. If you're behind, call your provider and ask for a payment plan. The Utilities Consumer Advocate helps for free: 310-4822. Its phone line is closed for the holidays and reopens January 4, 2027. _(Utilities Consumer Advocate winter rules page and tip sheet, and the alberta.ca holiday closure page, read December 27, 2026)_`
      },
      {
        q: `Once my Canada Disability Benefit is approved, how much does Alberta deduct?`,
        a: `Your real CDB amount, dollar for dollar. That is what the rule says, and we can now point you at it. The regulation counts the Canada Disability Benefit you receive as income (AR 96/2026, Schedule 1, section 1(1)(e)). The $150 supplement is left out, because the same rule does not count CDB money paid to offset the cost of applying for the Disability Tax Credit. And if you receive the **modified** living allowance, the rate for people living in a facility, the policy manual says the CDB is exempt for you.

The $200 you may have read about is something else. It is what comes off for people who have **not applied** for the CDB or **not reported** the outcome. It is not the ordinary deduction once your CDB is approved and on file.

We have seen member statements that do not match that rule, including a flat $200 taken against a confirmed CDB of a smaller amount. If that is you, see *My CDB is less than $200, but AISH is taking $200. Is that right?* further down this page for what to send and how to ask for the difference back.

Either way, compare your CDB deposit against the CDB line on your AISH or ADAP statement. If they do not match, ask in writing why, and bring the answer to us so we can compare notes. _(AR 96/2026, Schedule 1, section 1(1)(e), read at the Alberta King's Printer November 15, 2026; the modified-allowance exemption per the DIA Policy Manual, Pension Income, read November 15, 2026; the $200 for not applying or not reporting per the government's "Apply for federal disability supports" page, read November 15, 2026; the mismatched statements come from members' own account statements, not a government source)_`
      },
      {
        q: `My partner and I both get AISH or ADAP — did our money drop, and will we be repaid?`,
        a: `Yes, it dropped, and the government has now said it is putting it right.

From the **August 2026** payment, couples where both partners get AISH or ADAP were paid a reduced rate on the base living allowance — about 88 cents on the dollar each. In a news release on **October 6, 2026**, the government said it is restoring full benefit amounts for those couples and will issue retroactive payments reimbursing the difference back to the August 2026 period. It said no action is required and that clients will receive the retroactive payment before the end of the year. The government's ADAP page, republished October 9, no longer describes the reduced rate.

What the government has not said is the payment date, how the money will be paid, the total, or whether anything you owe it can be taken out first. The government's general page on underpayments says money from an underpayment may be used to pay debts you have to the Alberta government. Our answer above, *Do I have to apply to get the couples back pay?*, explains where that worry comes from and gives you a letter that asks for notice in writing before any deduction.

What to do now: keep every payment statement from August on. Look at your deposits dated October 27, November 25 and December 18, 2026, and the ones after, to see which amount you are being paid. December 18 was the last scheduled AISH and ADAP deposit of 2026. Several members told us the back pay arrived on October 27 as its own separate deposit marked "Underpayment." The government has not announced a payment date or total, so your own statement is the record that counts. If you're still being paid the reduced amount, tell us. If the end of December comes and you have not been repaid, ask in writing for the payment date and a month-by-month calculation of what you are owed, and bring the answer here so we can compare notes.

This applies to couples where **both** partners are on AISH or ADAP. If only one of you is, or if you are single, this change does not apply to you; the answer *Does the October 1 change help single people…* above lists what it leaves alone.

**If Google or an AI tool tells you the 88 percent rule still stands:** it is out of date. See the question about that further down this page. _(news release "Stronger supports for Albertans with disabilities," October 6, 2026; Alberta Disability Assistance Program page, published October 9, 2026; Alberta "AISH and ADAP overpayments and underpayments" page; all read October 25, 2026)_`
      },
      {
        q: `My partner gets a pension — how much of it counts against my benefits?`,
        a: `Less than it used to, and this is one of the few recent changes that went the right way. The first **$1,200 a month** of a spouse or cohabiting partner's pension income is fully exempt until December 31, 2026. From **January 1, 2027**, that rises to **$1,224 a month**. On top of that, **25 percent of whatever is left** is exempt as well. Only the remainder is counted. This is for a partner who is not on AISH or ADAP themselves.

Pension income here means things like the Canada Disability Benefit, CPP and CPP Disability, Employment Insurance and Workers' Compensation paid to your partner — not their wages from a job.

The manual says this amount is adjusted every year in line with the core benefit adjustments, so it should move again each January.

Wages are a separate rule. Your partner's **employment** income has its own exemption of **$1,500 a month**, published in the government's earnings table. That one did **not** go up in January 2027. See the earnings question further down for the full table. _(DIA Policy Manual, Pension Income; policy update DIA-Program-2026-012, December 18, 2026; Alberta Disability Assistance Program page and AISH and ADAP Financial Benefits Summary, effective January 1, 2027; all read December 27, 2026)_`
      },
      {
        q: `Do I have to apply for the Canada Disability Benefit if Alberta just takes it back?`,
        a: `Yes — apply anyway, and report the outcome. The Canada Disability Benefit (CDB) maximum is **$204.20 a month** for July 2026 through June 2027. It re-indexes every July, so the number moves.

Watch for this: Alberta's own "Apply for federal disability supports" page still says the CDB pays "up to $200 per month." That is last year's rate. If a worker quotes you $200, the federal page is the one to go by.

Alberta counts the monthly CDB as income and deducts it dollar for dollar, so for most people there is no net gain from it at all — the federal increase to $204.20 does not reach you. Keep that separate from the $200 below, which is a penalty for not applying, not the ordinary deduction.

But there is one piece of clear good news, and we have checked it in the policy itself. The federal government's **$150 supplement**, paid to help cover the cost of the DTC medical form, is **not** deducted. Alberta's rule counts CDB money except money "not paid for the purpose of offsetting a person's cost of applying for a disability tax credit" — which is precisely what the $150 is. You keep it. See the separate question below for the timing.

Applying is not optional: the AISH/ADAP rules require you and your partner to apply for the CDB and the Disability Tax Credit and to tell the program the outcome. Alberta has already reduced provincial benefits for people who did not have a CDB decision in time — clients without a CDB decision by February 28, 2026 had $200 taken off their benefits starting in April 2026. Applying and reporting is what protects you from that reduction. _(CDB maximum and the supplement per canada.ca, September 2026; the exemption for DTC-cost money per the DIA Policy Manual, Pension Income; apply-and-report requirement and the $200 reduction per the government's "Apply for federal disability supports" page)_`
      },
      {
        q: `I need to send disability tax credit papers to CRA — has that changed?`,
        a: `Yes. The old online way to upload disability tax credit (DTC) documents to CRA has changed. If you need to send DTC papers, ask CRA or your doctor's office for the current method before you file anything. To apply for the CDB you must first be approved for the DTC, which means filing your taxes and having a medical practitioner complete the medical part of the form.

Here is the part people miss. Your doctor can charge you for filling in that medical section, and **AISH and ADAP will cover that cost** for eligible clients. Bring an invoice or a written cost estimate from the medical professional to your local AISH or ADAP office; the program issues it as a supplemental benefit and you pay the practitioner. Be ready for the catch: you are required to repay the program once the federal government reimburses you for the fee. If the up-front cost is what is stopping you from applying, say so to your local AISH or ADAP office — that is the exact situation this is for.

One more, if you were turned down before: if you were denied the DTC **before 2025**, you are required to reapply, because the federal government broadened the eligibility criteria in 2025. An old "no" is not a current no. _(confirmed on the government's "Apply for federal disability supports" page, August 2026; CRA upload method not re-confirmed this month — ask CRA directly)_`
      },
      {
        q: `My DTC was approved for past years. Why is it taking so long to get the money back from CRA?`,
        a: `You are not imagining it, and it is not just you. On **December 3, 2026**, the federal Taxpayers' Ombudsperson said that at the beginning of December the Canada Revenue Agency was "taking up to 29 weeks to process complex requests," compared with a standard of 20 weeks. The statement names people "approved for the disability tax credit (DTC) for previous years" as a group these delays can hit, because going back more than three years can make the reassessment a complex one.

What you can do:

- Keep the date of your DTC approval letter and the date CRA started the reassessment.
- If it has gone past the times above, you can make a service complaint to CRA. If that does not fix it, you can complain to the Office of the Taxpayers' Ombudsperson, which works independently from CRA.

One thing to keep in mind on AISH or ADAP: you still have to tell the program when your Canada Disability Benefit is approved or denied, or your DTC is denied, even while the CRA refund is held up. Use the form on the government's "Apply for federal disability supports" page, and keep a copy. _(Office of the Taxpayers' Ombudsperson, statement of December 3, 2026; alberta.ca "Apply for federal disability supports"; both read December 27, 2026)_`
      },
      {
        q: `There is a $150 federal payment — is it real, when does it come, and will Alberta take it?`,
        a: `It is real, you do not have to apply for it, and Alberta should not deduct it. That is good news, with two cautions at the end you should read before you count the money as yours.

The federal government has added a **$150 supplement** to the Canada Disability Benefit, to help cover what a doctor charges for filling in the medical part of the Disability Tax Credit form. The rule change took legal effect on **September 1, 2026**, and the first payments went out on **September 17, 2026**.

Two things people are getting wrong about it.

**On whether it comes only once.** The government's own wording pulls both ways, so we will give you both halves rather than pick one. Its news release calls this "a one-time supplemental payment of $150." The same release, and the canada.ca payment page, also say you are eligible for $150 **for each approved Disability Tax Credit certificate** that qualifies you for the benefit — and the second payment phase expressly includes people approved for a **new** certificate. So: one payment per approved certificate, rather than one payment per person forever. We will not tell you it repeats on a schedule, because no government source says that.

**On when yours arrives.** There are two phases, and only the first has a date.

- **September 17, 2026** — if you received a Canada Disability Benefit payment at any point between July 2025 and June 2026.
- **Winter 2027** — if you became eligible for a payment any time since July 2026, or you were approved for a new Disability Tax Credit certificate. The government has named no month. If you see "February 2027" or "March 2027" circulating — including from us, in an earlier version of this answer — that date is in no government source.

Who gets it: anyone with an approved Disability Tax Credit certificate that entitles them to a monthly Canada Disability Benefit payment. That includes people whose payment is **$20 or less a month** and arrives as a single lump sum for a whole payment period. If you received a payment at any point before September 2026 you are still eligible, even if you no longer receive one. **There is nothing to apply for**, and a letter should arrive with information about the payment. One exclusion is stated plainly: the supplement is **not payable for anyone who died before September 2026**.

Now the part that matters most here. Alberta counts your monthly Canada Disability Benefit as income and deducts it dollar for dollar — but the rule has a carve-out written into it. Alberta counts that money *except* money "not paid for the purpose of offsetting a person's cost of applying for a disability tax credit." That is precisely what this $150 is. So it should not be deducted, and it should not reduce your AISH or ADAP.

As always: check your statement. If $150 shows up as income against you, that looks wrong to us — ask in writing for a breakdown and point at the pension income policy. Bring it here and we will help you word it.

Two cautions before you count it as yours.

**First**, if AISH covered the cost of your Disability Tax Credit medical assessment, the government says that money is issued to you to pay the doctor, and that you will be required to repay the full amount once the federal government reimburses you. That makes it an advance, not a grant. What nobody has yet answered is whether the federal $150 then goes to repaying Alberta or stays with you. We are asking. In the meantime, if you are offered help with an assessment fee, ask in writing whether it is repayable and how, and keep the answer. Keep this separate from the covered medical report for a reassessment, which is a different thing and is not described as repayable.

**Second**, Alberta's own "Apply for federal disability supports" page has not caught up. It still calls the $150 an announced *intention* to pay "by March 2027," and it still says the benefit pays "up to $200 per month." Both lines were written before the September rules took effect, and both are wrong now. If a worker reads either one off a screen, the federal pages are the ones to go by. _(the supplement, its September 1, 2026 legal effect, the per-certificate rule, the $20-or-less lump sum, the death exclusion and the no-application rule per canada.ca, About the Canada Disability Benefit program and How much you could receive; the September 17, 2026 date and the two payment phases per the federal news release of September 10, 2026 and the Service Canada benefits payment dates calendar; the exemption from Alberta's deduction per the DIA Policy Manual, Pension Income; Alberta's two stale figures read on the "Apply for federal disability supports" page — all confirmed September 2026)_

**Update, October 5, 2026:** we have now read the rule itself, so we can say it plainly rather than "should not." Section 1(1)(e)(i) of Schedule 1 to the AISH General Regulation counts a Canada Disability Benefit only if it is "not paid for the purpose of offsetting a person's cost of applying for a disability tax credit." The $150 is exactly that, so it is **not counted as income** on AISH or ADAP. If it shows up as income on your statement, ask in writing why. _(AR 96/2026, Schedule 1, section 1(1)(e)(i), read at the Alberta King's Printer)_`
      },
      {
        q: `I heard my child benefits will start counting toward my rent — is that true?`,
        a: `Yes, and we have now read the instrument rather than the reporting, so we can tell you exactly what it does.

The rule is **Alberta Regulation 180/2026**, the Social Housing Accommodation Amendment Regulation, made by **Ministerial Order 2026-018** on June 29, filed July 9, published in the Gazette on July 31, 2026, and in force **January 1, 2027**.

What it does is wider than the announcement suggested. It lets the Minister count any income **not included in line 15000 of your Notice of Assessment** — the total income line — when your rent is worked out. Child benefits are not reported on line 15000. That phrase reaches exactly the money that does not appear on a tax return, and it has no other obvious purpose.

Notice what it does **not** do. It names no benefit at all. So the decision to count a specific one does not have to be filed, published or indexed anywhere, and there is no second rule to watch for. Once this is in force, the counting can begin with nothing further made public.

The practical effect: rent in social housing is 30 percent of household income, so as a rough guide about **$30 a month more rent for every $100 counted**. The dates being reported are January 1, 2027 for the Rent Assistance Benefit and January 1, 2028 for all community housing. Those dates come from news coverage. We have not found them on the government's rent assistance page, which we read again on December 27, 2026.

Two other things came in the same regulation, on the same date. Government-sponsored refugees and people with a pending refugee or immigration claim are no longer named as an eligible group for community housing. And a minimum rent floor was set, so basic rent cannot go below a prescribed minimum, which limits reductions some seniors previously received.

Nothing changes on your rent today, and none of this reaches you until your own annual review. What you can do now: if you are in community housing or on the Rent Assistance Benefit and you get child benefits, ask your housing provider **in writing** what your rent will be on January 1, 2027 and on what basis, and keep the answer. The first sign that child benefits are being counted will not be a new law. It will be a rent notice. _(AR 180/2026 made by Ministerial Order 2026-018, amending AR 244/1994; The Alberta Gazette, Part II, July 31, 2026; verified against the King's Printer, August 2026)_`
      },
      {
        q: `Are the child benefit amounts changing?`,
        a: `Yes, twice in five months. The rates changed in August 2026, and they go up again on **January 1, 2027**.

**Until December 31, 2026:** $300 for the first child, $117 for the second, $88 for the third, $59 for the fourth, and $30 for each additional child.

**From January 1, 2027:** **$306** for the first child, **$120** for the second, **$90** for the third, **$61** for the fourth, and **$31** for each additional child. That applies on both AISH and ADAP.

The January increase is the yearly adjustment. The government says it is 2 percent, and the published amounts are whole dollars.

**If you have four or more children, do the arithmetic.** Before the change, AISH paid $232 for the first child and $117 for each one after that. Here is the monthly total under each set of rates:

- **1 child:** was $232, then $300, now $306
- **2 children:** was $349, then $417, now $426
- **3 children:** was $466, then $505, now $516
- **4 children:** was $583, then $564, now $577
- **5 children:** was $700, then $594, now $608

So families with one to three children gained, and families with four or more get less than they did under the old rates, even after the January increase. If your statement does not match these numbers, ask in writing for a breakdown of how your child benefit was calculated. _(DIA Policy Manual, Child Benefit, current rates and rate history; policy update DIA-Program-2026-012, December 18, 2026; Alberta Disability Assistance Program page; all read December 27, 2026; the family totals are our arithmetic from those rates)_`
      },
      {
        q: `I was denied the DTC or the CDB. How do I get the $200 back?`,
        a: `**Send AISH or ADAP your denial letter.** Email a copy to your local AISH/ADAP office with your full name and file number in the subject line. Once they have it on file, the $200 deduction should stop.

**The money already taken comes back as a "benefit underpayment."** That means they're paying you what they should have paid you all along. It usually shows up as its own separate deposit. In a case we helped with, it took about 2 months from sending the denial letter to getting paid back. Copying (CC) your MLA on the email helps make sure it isn't lost or ignored.

**If it doesn't come on its own, ask in writing.** Ask for the amount, the months it covers, and the date it will be paid. You can use our Underpayment Repayment Request form.

A note: the government's page tells you to report a denial, but it does not spell out the repayment. Keep a copy of everything you send, and the date. _(alberta.ca/aish-apply-for-federal-disability-supports, republished November 3, 2026, read November 8, 2026; repayment from a case ADSB assisted)_`
      },
      {
        q: `If I apply for the DTC, am I automatically applied for the CDB?`,
        a: `**No. They are 2 separate applications.** The Disability Tax Credit (DTC) goes to the Canada Revenue Agency and comes first. The Canada Disability Benefit (CDB) is a separate application to Service Canada, and you can only get it once you've been approved for the DTC. Being approved for the DTC does not apply you for the CDB.

**Once your DTC is approved, apply for the CDB:** online at canada.ca (the fastest way), by phone at Service Canada 1-833-486-3007, in person at a Service Canada office, or on paper using form CDB0004.

Report every answer you get to AISH or ADAP, approved or denied. _(canada.ca Canada Disability Benefit "Eligibility" and "How to apply" pages, read November 1, 2026)_`
      },
      {
        q: `Can I just not apply for the DTC and CDB, so nothing gets deducted?`,
        a: `**No. Not applying does not stop the deduction.** The government's fact sheet says the $200 comes off for people who don't apply, and for people who don't send proof of where their application stands.

**Applying is a rule of staying on AISH or ADAP.** The policy manual lists what clients must do to stay eligible, including: "Make use of or claim income to which they are entitled." The fact sheet says: "Albertans receiving AISH are expected to apply for all income they may be eligible for."

**Refusing can cost you more than $200.** The manual says AISH or ADAP "may refuse, vary, suspend, or discontinue a benefit" if a client doesn't meet those responsibilities. The manual also says those decisions "are not appealable," but the appeals regulation, which is the law, only exempts one of these responsibilities from appeal: not claiming CPP or Old Age Security. If you're told you can't appeal a cut like this, ask in writing which rule says so.

So the only way to stop the deduction is to apply, and to get a denial. _(DIA Policy Manual, "Maintaining Eligibility"; CDB and DTC fact sheet for AISH recipients, April 2026; both read November 1, 2026; AR 89/2007 s.6, read November 1, 2026)_`
      },
      {
        q: `My CDB is less than $200, but AISH is taking $200. Is that right?`,
        a: `**No.** The regulation counts the CDB you receive as income (AR 96/2026, Schedule 1, section 1(1)(e)). If your CDB is $152, the deduction should be $152, not $200.

**What to do:** send your local AISH/ADAP office a copy of your federal letter showing your CDB amount, with your full name and file number in the subject line. Ask them to correct the deduction, to pay back the extra for every month it was taken, and to answer you in writing. You can use our CDB Deduction Correction Letter.

If they refuse, that written answer is what you need to appeal. You have 30 days from the date you receive notice of the decision. _(AR 96/2026, Sch.1 s.1(1)(e); AISH Act s.10.1(1)(b); read November 1, 2026)_`
      },
      {
        q: `My spouse gets long-term disability (LTD) from work. Does that count against my ADAP?`,
        a: `**It depends on who paid for the insurance.** The policy manual treats long-term disability 2 different ways:

- **If your spouse paid the whole premium themselves**, for example it came off their paycheque and the employer paid nothing, the manual calls it an income protection plan and lists it as **"Fully Exempt."** It should not count at all.
- **If the employer paid all or part of the premium**, the manual says it gets the **"Employment Exemption."** It's counted like work income, so part of it is protected. It should not come off dollar for dollar.

**What to do:** ask the insurance company or the employer's HR, in writing, who paid the premiums. Send that letter to your local AISH/ADAP office and ask them to show you, in writing, how they're counting it.

CPP Disability is different. If it's paid to the AISH or ADAP client, it counts in full. _(DIA Policy Manual, "Income Type Exemption Table", read November 1, 2026)_`
      },
      {
        q: `Does the federal budget change my AISH, ADAP or Canada Disability Benefit?`,
        a: `Not your monthly amounts. But one piece of the November 2026 budget is now law and puts money in people's hands, and another could make the Disability Tax Credit easier to get.

**The grocery top-up is law.** On **December 16, 2026**, a one-time supplement to the Canada Groceries and Essentials Benefit became law. That benefit is the new name for the GST/HST credit. It is worth up to **$339** for a single person with no children and up to **$679** for a couple with two children. The government says it is coming in **early 2027**.

**Be careful with the date.** Some websites say the top-up lands on January 5. That is the day of the **regular** Groceries and Essentials payment. The Canada Revenue Agency has not posted a day for the top-up, so do not plan around it yet.

**Will Alberta take it?** The policy manual lists the Groceries and Essentials Benefit as "Fully Exempt" on AISH and ADAP. It does not mention the one-time supplement by name. So we expect it to be left alone, but we have not seen that in writing. If it shows up as income on your statement, ask in writing why, and bring it to us.

**The Disability Tax Credit changes are not law yet.** They are in **Bill C-43**, which passed second reading on December 7 and is now with a House of Commons committee. Its summary says it would improve the application process for people diagnosed with certain long-lasting medical conditions, and add to the list of practitioners who can certify. If it passes, that could help people reach the Canada Disability Benefit too, because the tax credit is the first step to it.

**What has not changed:** the Canada Disability Benefit maximum is still **$204.20** a month until June 2027, and Alberta still counts the monthly benefit as income. If a post tells you the budget changed either one, ask which page of which document says so. _(Department of Finance Canada news release, December 16, 2026; LEGISinfo and the summary of Bill C-43; canada.ca payment dates and Canada Disability Benefit amount pages; DIA Policy Manual, Income Type Exemption Table and Pension Income; all read December 27, 2026)_`
      }
    ]
  },
  {
    cat: "Getting back to AISH — reassessment and the medical report",
    items: [
      {
        q: `I was moved to ADAP but I cannot work — how do I get back to AISH?`,
        a: `The way back is to apply for AISH. It is not automatic — you have to ask, and if you were moved from AISH to ADAP you can use a shortened application. The government now says plainly that it covers the cost of **one** medical assessment for people who were moved to ADAP and later choose to be assessed for AISH, and that this support **is not time-limited** — it is there whenever you decide to use it.

Ask for it in writing anyway, and keep the answer. Not because we doubt the policy, but because a written record of what you were promised is what protects you if a worker tells you something different later. If your condition means you cannot work at all, this is the path, and you do not have to do it alone. _(one covered medical assessment and the "not time-limited" wording confirmed on the government's ADAP page, ADAP fact sheet and ADAP appeal page, September 2026)_

**Update, October 11, 2026:** three things have been added. The government's October 6 release says **nurse practitioners can now complete and sign** the medical report, in addition to physicians. If you used to be on AISH, you can now use a **shortened application**: the program uses the non-medical information it already has on file (see the next answer for what that means on the form). And the ADAP page says to get **preapproval from a worker first** for the covered report, so ask for that in writing before you book the appointment. The covered report is still one report, with no time limit. _(news release "Stronger supports for Albertans with disabilities," October 6, 2026; Alberta Disability Assistance Program page, October 11, 2026; policy update DIA-Program-2026-006, October 6, 2026)_`
      },
      {
        q: `Is there a deadline to move back to AISH?`,
        a: `No. There is no clock on it — that door has no deadline. You apply when your medical picture supports it, and the clearer and fresher your medical evidence is, the stronger your case.`
      },
      {
        q: `Someone told me only four groups of people can still get AISH. Is that right?`,
        a: `No. Those four groups — severe and profound developmental disability or eligibility for Persons with Developmental Disabilities services, palliative or terminal conditions, living in continuing care, and being 60 or older — are the people who **stayed on AISH automatically**, without a new assessment (and even they could choose ADAP). They are what decided who was moved in July. In our reading, they are not the test for getting AISH now.

If your condition means you cannot work, the way in is still an application, with the medical report and an assessment of how your disability affects your ability to work. If you were moved to ADAP, the government's ADAP page says it covers the cost of one medical report for people who ask to be assessed for AISH, with no time limit, and that former AISH clients should get **preapproval from a worker first**. It also says former AISH clients get a shortened application that uses non-medical information already on file, though a complete medical report is still required. Ask for the preapproval in writing and keep the answer. _(the four automatic categories, the covered report, the shortened application and the preapproval step per the government's Alberta Disability Assistance Program page, read October 18, 2026; the point that the four categories are not the test for getting AISH now is our reading)_`
      },
      {
        q: `What does the AISH application look like?`,
        a: `It is one application in two parts. Part A is yours — the part you fill out about yourself, your income, and your living details (the form is called the DS2444A). Part B is the medical report your doctor or nurse practitioner fills out about your condition and how it affects you (the DS2444B). Both parts go in together — one application, two halves. If filling them out feels like a lot, bring your questions to this community and we will take them apart one piece at a time.

**Update, October 11, 2026:** if you used to be on AISH and were moved to ADAP, there is now a shorter route. The DS2444A was revised in October 2026. On the page called **Your Situation**, near the front, it asks whether you are a current ADAP client who transitioned from AISH to ADAP and want to apply for AISH. If you tick **Yes**, you complete three sections only: **Information About You**, **Employment History**, and **Education/Training History**, plus the medical report. The sections on a spouse or partner, children, trustee, income and assets are not asked of you. Check that your copy says **Rev. 2026-10** at the bottom, because older copies do not have that question. A nurse practitioner can fill out the medical half, as well as a doctor. _(DS2444A, Rev. 2026-10; policy update DIA-Program-2026-006, October 6, 2026; news release "Stronger supports for Albertans with disabilities," October 6, 2026)_`
      }
    ]
  },
  {
    cat: "Appeals — what can and cannot be appealed",
    items: [
      {
        q: `Can I appeal a benefit cut under the new employment rules?`,
        a: `Yes. A benefit cut under the employment provision — section 15(4) — is **not** on the list of decisions that are exempt from appeal. On the published regulation, that kind of cut **is** appealable. If your benefit is reduced under the new employment rules, you have the right to appeal it — in writing, within 30 days of the date you receive notice of the decision.

We have now read both regulations side by side, word for word. Section 15(4) is the provision that lets a director cut an ADAP benefit if they believe you refused, reduced or ended reasonable employment, or would not take part in an employment support. The exempt list has eleven items. Exactly one of them is a decision to refuse, suspend, vary or discontinue a benefit — and it is a cut under section 15(1)(b)(i), for failing to claim or assign a federal benefit like CPP or Old Age Security. Section 15(4) is not on the list anywhere.

If anyone tells you otherwise, ask them in writing which instrument makes it non-appealable. _(read from the Applications and Appeals (Ministerial) Regulation, AR 89/2007, section 6, as amended by AR 87/2026 — consolidated text current as of July 2, 2026, Alberta King's Printer; section 15(4) read from the Assured Income for the Severely Handicapped General Regulation, AR 96/2026)_`
      },
      {
        q: `What cannot be appealed?`,
        a: `We can now answer this properly, because we have read the current exempt list in the regulation rather than a four-year-old copy of it.

Two big ones are barred outright:

- **The move from AISH to ADAP itself.** It happened automatically, so there was never a decision to appeal.
- **The AISH Medical Review Panel's finding that you are not medically eligible for AISH.** That one is final. But watch the step before it. If a program adjudicator decides **not to send** your application to that panel at all, the policy manual says you **can** appeal that decision to the Medical Appeal Panel, in writing, within 30 days.

The regulation also shuts out ten narrower things, mostly about money already paid: whether to let you off repaying a benefit, how a debt gets collected, a demand to repay a personal benefit, deducting a debt out of your benefit, spreading your income over a different period, a finding that you refused a transfer out of hospital, two specific exemption decisions, the decision **to grant** a personal benefit, and a cut for failing to apply for a federal benefit like CPP or Old Age Security (section 15(1)(b)(i) only, not the employment cut in section 15(4)).

Here is a distinction worth holding onto, because it is where people get talked out of appealing. Two different things can put a decision out of reach, and they are not the same. Some decisions are on the regulation's exempt list. Others are simply not the Director's to make — they belong to the Minister, and an appeal panel cannot touch a Minister's decision at all. There is a third limit too: a panel has no power to rule on whether a decision is constitutional. So "you cannot appeal that" can mean three quite different things, and only one of them is the exempt list.

That is why the question to ask is always the same. If you are told a decision cannot be appealed, do not take it as final: ask, in writing, **which instrument makes this decision exempt from appeal**. Get the answer in writing. A great deal is **not** barred — including the employment-related cut under section 15(4). And whatever else you do, file within **30 days** of the date you receive notice of the decision. Bring it to this community and we will help you word it. _(exempt list read from the Applications and Appeals (Ministerial) Regulation, AR 89/2007, section 6, as amended by AR 87/2026 — consolidated text current as of July 2, 2026, Alberta King's Printer; the three limits on the panel's reach per the DIA Policy Manual, Limits to the Appeal Panel's Authority; transition and medical-panel bars also confirmed on the government's ADAP appeal page, September 2026; the right to appeal a decision not to refer you to the panel per the DIA Policy Manual, Medical Review Panel, and Citizen Appeal Panel and Medical Appeal Panel, read December 27, 2026)_`
      },
      {
        q: `I have new medical evidence — should I send it in or file my appeal first?`,
        a: `Send it in first. This is the trap in the whole appeal system, and almost nobody is told about it.

The moment your Notice of Appeal is filed, two doors shut at once. The program stops considering new information about the decision you are appealing. And the appeal panel is barred by the regulation from looking at **anything** the program did not already have when it made the decision. So if your fresh report from your specialist arrives after you file, the panel is not allowed to read it — no matter how much it would have changed the outcome.

So the order matters:

- **First**, give the program every piece of new information you have — the new report, the changed diagnosis, the corrected financial detail. Tell them in writing if something is coming and you are still waiting on it.
- **Then**, if the answer is still wrong, file your appeal.

If you have already filed and then something new comes in, you are not stuck — but you may have to **withdraw** the appeal so the program can look at the new material and make a fresh decision. Contact the Appeals Secretariat right away if that is your situation, and ask them in writing what withdrawing does to your timeline before you do it.

Here is the clock nobody mentions, and it is the one that can close your file. If you were denied, you have **12 months from the date you were notified of that decision** to give the program additional information supporting your application or showing your situation has changed. After 12 months, sending more information is no longer enough — you have to submit a whole new Disability Income Assistance application and begin again. And the policy says plainly that this same 12-month limit applies to you if you **withdrew your appeal** so the program could review new material. Withdrawing is a real option and often the right one, but it does not stop that clock. Work out what date you are counting from before you choose.

And if the 30 days is the thing standing in your way: you can ask for more time. Put the reason on the Notice of Appeal form — it is form AAS13358 — or write to the Appeals Secretariat, saying when you got the decision, when you learned about the 30 days, and why you could not file in time. It is decided by the Minister's delegate at the Appeals Secretariat and you get the answer in writing. Do not treat it as a reason to relax — ask early, and file as soon as you can. Bring it here and we will help you word either one. _(the bar on new information from the Applications and Appeals (Ministerial) Regulation, AR 89/2007, section 5(1.1), current to July 2, 2026, re-read November 1, 2026; the 12-month limit and its application to withdrawn appeals from the DIA Policy Manual, Limits to the Appeal Panel's Authority; the withdraw route, the AAS13358 form and the time extension from the government's ADAP appeal page and the DIA Policy Manual, Appealing a Decision, September 2026)_`
      }
    ]
  },
  {
    cat: "Your rights — accommodations and communication",
    items: [
      {
        q: `My payment was put on hold and nobody told me why. What do I do?`,
        a: `Put it in writing the same day. Email the office that holds your file and ask three things: why the payment is on hold, exactly what they need from you, and the date it will be released. An email is a record. A phone call is not.

If they say a report or document is missing and you already sent it, forward your original email so the date and the attachments show, and say so plainly.

If the hold means you cannot cover rent, food or medication, say that in the email in plain words, and call the Income Support Contact Centre.

Keep a list: the date of each hold, who you dealt with, and what they said caused it. If it happens more than once, that list is what turns a mistake into a pattern. Your MLA's constituency office can also send a request straight to the ministry, whichever party they belong to.

If a payment arrives late or short, you are still owed the full amount. The regulation says that where a director determines a client was underpaid, the director must pay it. _(AR 96/2026, section 20(1))_`
      },
      {
        q: `Can I ask AISH or ADAP to communicate with me in a way that works for my disability?`,
        a: `Yes, and it is not you being difficult. If long, dense letters are hard for you, you can ask them to call. If you do better in writing, ask for that. If you need a support person on a call, or need to take things one piece at a time, you can ask. Put your request in writing, keep their answer, and keep a record. This is accessibility — the system is supposed to adapt to you, not the other way around.`
      },
      {
        q: `Is asking for an accommodation asking for special treatment?`,
        a: `No. AISH and ADAP exist to serve disabled people — we are the reason these programs exist. Asking for the process to be accessible to you is how it is supposed to work, not a favour you are begging for. Do not talk yourself out of asking. Ask, in writing, clearly, and keep the answer.`
      }
    ]
  },
  {
    cat: "Special benefits and equipment",
    items: [
      {
        q: `I have private or work drug or dental coverage too. Does it have to be billed before my AISH or ADAP health benefits?`,
        a: `Plan on yes. This answer used to say "no," and we are correcting it, because we have now read government sources instead of industry summaries.

**If AISH or ADAP is your only coverage,** the government says nothing changed for you. Its October 1, 2026 news release says there are "no changes for Albertans who only have government-sponsored drug coverage."

**If you also have a private or employer plan,** yours or through a spouse:

- **Drugs:** the same release says people with private or employer drug insurance "will use those benefits before government-sponsored drug plans apply." It does not mention AISH or ADAP by name, either as included or as left out. It also says that if the private coverage is not available or runs out, government coverage continues for eligible people and eligible drugs.
- **Dental:** the AISH and ADAP policy manual is direct. If you have another dental plan, your dental office applies to that plan first. If it pays less than the government's dental fee schedule, AISH or ADAP covers the difference up to that schedule.
- **In general:** the government's benefits summary says clients get health benefits "unless they receive coverage through the federal government or full coverage from their employer."

**What to do:** tell your pharmacy and your dental office about every plan you have. Then ask your local AISH or ADAP office in writing which one is billed first, and how the leftover cost gets covered. If you are refused, ask for the refusal in writing with the rule it is based on. _(Government of Alberta news release "Pharmacy changes take effect in Alberta," October 1, 2026; DIA Policy Manual, dental benefits, "Coordination of Benefits"; AISH and ADAP Financial Benefits Summary, effective January 1, 2027; all read December 27, 2026)_`
      },
      {
        q: `If I am on ADAP, do I still get medical equipment cost-free through AADL?`,
        a: `This one moved, and it moved the right way — but AISH and ADAP are not in the same position, and the difference is worth knowing before a big equipment bill lands.

Alberta Aids to Daily Living (AADL) has clients pay a 25% cost-share, up to $500 per family per benefit year (July 1 to June 30). Respiratory benefits carry no cost-share at all.

**If you are on AISH**, the government's own AISH page now says it without hedging: you do not have to pay the cost-share amount for AADL-approved items.

**If you are on ADAP**, ADAP is now named on the AADL cost-sharing page, in both places it should be — that is the change, and it is a real one. But read the wording, because it is not the same promise. The page says clients on these programs "may contact AADL directly to determine eligibility for cost-share exemption." That is a door, not an automatic exemption, and there is no flat statement anywhere that ADAP clients do not pay. Contact AADL and get your status confirmed **in writing** before you commit to an item.

The exempt-programs list has also grown, from three programs to five. It now names Income Support, AISH, ADAP, the **Alberta Adult Health Benefit** and Children and Family Services (for minors in foster care). The Alberta Adult Health Benefit is worth noticing: it is where AISH clients land if their earnings take them off the program, so this door does not close the moment your monthly benefit does.

If that route does not work for you, there are others. You may qualify on income alone — taxable income (line 26000 of your most recent return) of $20,970 or less for a single person, $33,240 for a family with no children, or $39,250 for a family with children. There is a temporary exemption if your finances have just changed or you have extraordinary disability-related expenses. And if you are refused and paying would cause you hardship, you can appeal your cost-share status with AADL's own notice of appeal form.

Three situations close the door on a cost-share exemption altogether, and they are easy to miss. You cannot apply if you are a new or returning resident from outside Canada who has not yet lived in Alberta for 12 consecutive months, if you are exempt from paying income tax for religious, charitable or communal reasons, or if you are a foreign student temporarily residing in Canada. _(the cost-share, the five named programs, the income thresholds, the temporary exemption, the notice of appeal form and the three exclusions confirmed on the government's AADL cost-sharing page; the flat AISH statement confirmed on the government's "What you get with AISH" page — both read September 2026)_`
      },
      {
        q: `I have a medical appointment out of town, but I can't afford to pay up front. Do I have to?`,
        a: `**The policy does not say you have to pay first.** AISH and ADAP have a travel benefit for health services outside your community. The manual says personal benefits, which include travel, are normally issued "at the end of the month for the following month," and "may be issued through a third party." So ask your office to set the money up before you go, or to pay the cab or hotel directly.

**What you need:** a letter from your health services provider that says what the service is, where it is, how long it will take, and how often you need to go.

**What it covers:** the cheapest public transit. If you can't reasonably take transit, or there isn't any, it covers the cost of a taxi or a rate for a private vehicle: **37 cents a kilometre** until December 31, 2026, and **38 cents** from January 1, 2027. If you have to be away more than 24 hours, it can cover a hotel and food (**$27 a day** for an adult and **$21** for a dependent child from January 1, 2027). You can also ask for someone to go with you.

**Ask early, in writing.** Email your local AISH/ADAP office with your full name and file number in the subject line, attach the letter, and ask for the travel to be approved ahead of time. If they say no, ask for the reason in writing. For an emergency on an evening, weekend or holiday, the 24-hour line is 1-866-644-5135. _(DIA Policy Manual, "Travel" and "Personal Benefits," and the Contact AISH and ADAP page, read December 27, 2026)_`
      }
    ]
  },
  {
    cat: "The employment side — the contractors and the action plan",
    items: [
      {
        q: `The government is opening simulated worksites. Do I have to go to one if I am on ADAP?`,
        a: `Nothing we have read says you have to. On **November 18, 2026**, the government announced **$35 million** to support **35 simulated worksites** across the province. Its news release says simulated worksites "are among the employment supports available" to Albertans with disabilities, including people on ADAP. It does not say anyone will be required to attend one.

Here is why it still matters to you. The policy manual says ADAP clients "are required to participate in or make use of employment supports within the limitations of their impairment," and an ADAP benefit can be cut under section 15(4) of the regulation if the program decides you did not. So if you are offered a placement and you cannot do it, do not just say no out loud.

- Put your reasons in writing: what your disability stops you from doing, and what you could do instead.
- Ask, in writing, whether the placement is required or offered, and ask for accommodation.
- Keep every message.

If your benefit is cut under section 15(4), that decision **can be appealed**. It is not on the list of decisions exempt from appeal. File in writing within 30 days of the date you receive notice of it. The government's own ADAP page also says that if you are unable to find a job after receiving employment supports, you "will continue to receive" your financial and health benefits. _(news release "Opening doors to employment across Alberta," November 18, 2026; DIA Policy Manual, employment supports for ADAP clients; Alberta Disability Assistance Program page; all read December 27, 2026; the appeal right per AR 89/2007, section 6, as amended by AR 87/2026, and the AISH Act, section 10.1(1), last read on the Alberta King's Printer site December 20, 2026)_`
      },
      {
        q: `Who runs the ADAP employment side now?`,
        a: `The people who assess you and build your ADAP job plan work for two large private contractors hired by the province — one Australian-owned, one UK-affiliated (AKG Canada in the north, Serco Canada in the south). That is who decides your employment plan now, not your old AISH caseworker. Keep a record of every meeting and everything they ask of you.`
      },
      {
        q: `Is the ADAP action plan optional?`,
        a: `The law doesn't use the words "action plan." What the regulation says is that a director **may** reduce or stop your ADAP benefit if, in the director's opinion, you refused or neglected to take part in an employment support (AR 96/2026 s.15(4)(b)). The government's own policy manual goes further. It says ADAP clients "are required to participate in or make use of employment supports within the limitations of their impairment." So treat it as expected of you, but with real limits that work in your favour.

What is on your side: the same policy says participation is "not based on fixed hours or standardized requirements." If you do not take part, it says the program "will first work with the client to identify and address barriers," and that supportive approaches come before "compliance measures." If your health means you can't take part, get that in writing from your doctor and send it to your local AISH or ADAP office. If your benefit is cut under section 15(4), you **can appeal**, in writing, within 30 days of the date you receive notice of the decision. _(DIA Policy Manual, employment supports for ADAP clients, read December 27, 2026; the appeal right per AR 89/2007, section 6, last read on the Alberta King's Printer site December 20, 2026)_

**Correction, October 13, 2026:** this answer used to say the action plan "is a condition of your benefits." The law doesn't say that, and we should not have. The answer above replaces it. _(AR 96/2026 s.15(4)(b); Disability Income Assistance Policy Manual)_`
      },
      {
        q: `The government says every ADAP client will be contacted by an employment worker. What does that mean for me?`,
        a: `In its October 6, 2026 news release, the government said **every ADAP client will be contacted by an employment supports worker**, to help identify your strengths and the supports you need. The government's ADAP page lists the supports as career planning, assistive technology, supported job placements and employer accessibility resources. That is a statement of what the government intends. It did not say when the contact will happen.

If you are contacted, you can still say in writing what you can and cannot reliably do, and ask for accommodation before any plan is set. If you have not been contacted and want a plan, ask in writing. Either way, keep every message. _(news release "Stronger supports for Albertans with disabilities," October 6, 2026; Alberta Disability Assistance Program page, read October 25, 2026)_`
      },
      {
        q: `What if my disability means I cannot take part in the employment programming at all?`,
        a: `You can send a formal written notice to ADAP saying so and requesting accommodation in writing. Here is why it is worth doing: if they accommodate you, you get the exemption you need; if they refuse or go silent, you now hold written proof that they required participation and would not address the barrier that makes it impossible. Either way, the record lands on your side.`
      },
      {
        q: `How much can I earn before it affects my AISH or ADAP?`,
        a: `The government has now published the whole table, so we can give you all four figures instead of three. This is how much you can earn each month before it touches your benefits. These amounts did **not** go up in January 2027 when the benefit rates did:

- **AISH**, single or parent: **$350**
- **ADAP**, single: **$700**
- **ADAP**, with one or more dependent children: **$1,100**
- **A cohabiting partner** of an AISH or ADAP client: **$1,500**

On AISH, anything above $350 comes off dollar for dollar. On ADAP, earnings above your threshold are deducted on a sliding scale, and you can earn up to **$45,600** a year and still receive some benefit — the government calls this the highest such limit in Canada. _(Updated December 21, 2026: this answer said $45,240 until the government's December 2026 client guide raised it to $45,600.)_

Here is what is still missing, and we will not guess at it. The government describes the sliding scale as starting at less than a cent per dollar and increasing sharply as you approach $45,000 a year, but **it has never published the schedule**. So nobody — not us, not a worker reading off a screen — can tell you what your deduction will be at a given wage. The government's benefit estimator will give you a figure for your own situation; that is the closest thing to an answer that exists right now.

One hard rule underneath all of this: **report every pay on time**. The policy manual is blunt — if income has not been reported in a timely manner, or has been **willfully** misrepresented, "these exemptions are not applied." Not reduced. Not applied. That is the single most expensive mistake available to you, and it is entirely avoidable. Note the word *willfully*: a plain mistake you own and correct is not the same thing as hiding income, so if you got something wrong, tell them and fix it rather than saying nothing.

A note on how partners are counted: if you and your partner are both on AISH or ADAP, your income is assessed separately on each file and you do not report each other's earnings. If your partner is not on the program, you each get your own fully exempt amount, they cannot be shared, and whatever is left over from both of you is added together for the partial exemption. _(AISH $350, ADAP $700, ADAP parent $1,100 and cohabiting partner $1,500 per the government's ADAP page earnings table and the ADAP fact sheet; reporting rule and partner treatment per the DIA Policy Manual, Employment and Self-Employment Income, September 2026. These are published government policy — the ministerial order that sets them has still not been published, and under the regulation the figures rise whenever the minimum wage rises, not on a fixed January 1 date)_

_(Update, October 5, 2026: the regulation says these amounts rise automatically whenever the minimum wage rises, rounded up to the next dollar — AR 96/2026, Schedule 1, section 4(3) — rather than on a fixed January 1 date.)_

_(Update, December 27, 2026: the four monthly amounts are unchanged on the Alberta Disability Assistance Program page, which now shows the January 2027 benefit rates, and in the government's benefits summary effective January 1, 2027.)_`
      },
      {
        q: `Can they cut my ADAP benefit if my health forces me to reduce my work hours?`,
        a: `If your benefit is cut because your health affects your work, that kind of cut — the employment one under section 15(4) — is appealable, so you do not have to accept it without a fight. File in writing within 30 days of the date you receive notice of the decision.

Read the wording, because it matters to you specifically. The provision reaches someone who "refused to seek or accept or has reduced or terminated" their reasonable employment. Cutting your hours is named in there. But it turns on what the director *thinks* you did — and a reduction forced on you by your health is not a refusal. That is the argument, and it is a good one.

Better still, get ahead of it. Put your limits in writing before anything happens and request accommodation, so the barrier is on record before any cut is made. The policy manual is on your side here: it says the program should first work with you to identify and address barriers, and that supportive approaches come before compliance measures. Quote that back at them. Bring it to this community and we will help you word it. _(section 15(4) read from the Assured Income for the Severely Handicapped General Regulation, AR 96/2026; appealability from the Applications and Appeals (Ministerial) Regulation, AR 89/2007, section 6, as amended by AR 87/2026, current to July 2, 2026; barriers-first language from the DIA Policy Manual, Employment Supports — carried forward from an earlier review, not re-confirmed this run)_`
      },
      {
        q: `If I earn too much and lose my benefits, do I lose my health coverage too?`,
        a: `No — and this is worth knowing before you turn down a shift out of fear. But which program you land in depends on why you came off, and the government's own documents do not fully agree, so get it in writing.

**If you were on ADAP and your own job or self-employment takes you off,** you may receive **Enduring Health Benefits**. The manual says these can last until you turn 65, as long as you still live in Alberta and you and your partner stay at or under the $100,000 asset limit.

**If you were on ADAP and it was your partner's earnings or CPP Disability that took you off,** you may get the **Alberta Adult Health Benefit** instead.

**If you were on AISH and your own earnings take you off,** the manual gives two answers. One section says you will be enrolled in the Alberta Adult Health Benefit. Another says you are transferred to ADAP. You should have health coverage either way, but the program matters. Ask in writing which one applies to you before you commit to the job.

**Watch the renewal date.** The manual says the Alberta Adult Health Benefit year runs October 1 to September 30. The government's benefits summary says it ends **June 30**. If you are on it, ask which date applies to you, and until you have an answer, plan around the earlier one.

**What you do lose:** personal benefits, such as special diets and medical travel, are not provided through either of these health programs.

**If your earnings drop back down,** AISH and ADAP can be reopened without a full application if you have been off for less than 24 months and did not leave because your medical condition changed. The manual calls this rapid reinstatement.

One more caution. If you are on AISH and your job income cuts your AISH benefit by a lot for a long time, the manual says you **may** be moved to ADAP, and the benefits summary says you **will** be. So earning more can change which program you are on, not only how much you receive. _(DIA Policy Manual, "Employment and Self-Employment Income," "Alberta Adult Health Benefit," "Enduring Health Benefits" and "Rapid Reinstatement"; AISH and ADAP Financial Benefits Summary, effective January 1, 2027; all read December 27, 2026)_`
      }
    ]
  },
  {
    cat: "Spotting misinformation",
    items: [
      {
        q: `Someone contacted me about the government data breach and offered credit monitoring. Is it real?`,
        a: `The breach is real, and so is the credit monitoring. But be very careful about who is contacting you, because this is exactly what a scammer would pretend to be offering.

**What the government has said:** someone got into government systems, took information and published some of it online. It may include names, dates of birth, addresses, Alberta health care numbers and social insurance numbers. Up to about **350,000 people** could be affected, and that number may go up or down. If the government confirms you are affected, it says it will **contact you directly** and offer credit monitoring through Equifax.

**What it has not said:** how it will contact you, or which programs' records were involved. We do not know whether AISH, ADAP or Income Support records are in it, and we will not guess.

**How to tell a real contact from a scam:** the government says it will **not** call, text or email you to ask for your social insurance number, banking information or passwords, or to ask you to pay anything because of this. If anyone does, stop there.

- Do not click links or open attachments in an unexpected message.
- Do not call back the number they give you. Look up the number yourself and call that one. Alberta Supports is 1-877-644-9992 (toll free in Alberta).
- Check your bank statements. If something looks wrong, call your bank, and ask Equifax Canada and TransUnion Canada about a fraud alert. You do not have to wait for a notice to do that.
- If you think someone has used your social insurance number, contact Service Canada.
- Report scams to local police and the Canadian Anti-Fraud Centre at 1-888-495-8501.

If you have moved or changed your phone number or email, tell your local AISH or ADAP office in writing, so a real notice can reach you. _(alberta.ca "Cybersecurity incident" page, last updated December 22, 2026, and Government of Alberta news release, December 19, 2026; both read December 27, 2026)_`
      },
      {
        q: `Google or an AI tool told me the 88 percent couples rule is still in place. Who is right?`,
        a: `The order is. Search engines and AI tools summarize what has already been published online, and as of October 5, 2026 almost nothing online had caught up. The government's online copy of the regulation still showed the old text and was marked "Current as of May 12, 2026." The government's policy manual and ADAP page still described the 88 percent rule. There had been no news release.

The change can be read in one place: Order in Council 342/2026 on the Alberta King's Printer site. It is two pages. On page 2, look for "by repealing subsection (4)" and "the director must pay."

A good rule for any of this: when a summary and the document disagree, go with the document. That goes for our summaries too, which is why we name the source every time. _(Order in Council 342/2026, Alberta King's Printer; King's Printer consolidation of AR 96/2026 as shown October 5, 2026)_

**Update, October 11, 2026:** this has moved on. The government issued a news release on **October 6, 2026** saying full amounts are being restored for couples and repaid back to August 2026, and its Alberta Disability Assistance Program page, republished October 9, no longer describes the 88 percent rule. If a tool or a post still tells you the rule stands, it is out of date. The part nobody has published yet is the payment date and method: the release says payments are expected before the end of 2026. _(news release "Stronger supports for Albertans with disabilities," October 6, 2026; Alberta Disability Assistance Program page, October 11, 2026)_`
      },
      {
        q: `I saw an official-looking post with AISH/ADAP numbers — can I trust it?`,
        a: `Be careful. Some of what is circulating out there, including some very official-sounding posts, is AI-generated and mixes real facts with invented numbers. If a number matters to your life, get it from the source document, or ask here. Our whole strength is that everything we put out traces back to a real regulation.`
      }
    ]
  },
  {
    cat: "Getting into FSCD",
    stream: "Children / FSCD",
    items: [
      {
        q: `Do I need a diagnosis before I apply to FSCD?`,
        a: `**No.** This is the single most missed line in the whole manual, and waiting for a diagnosis costs families months they do not get back.

The manual says medical documentation must confirm the child **"has a disability or is awaiting a diagnosis."** If your child is on an assessment waitlist, you can apply now. The two waits then run at the same time instead of back to back.

If your child is waiting on a diagnosis, what you send is information about the provisional diagnosis, condition or impairment that indicates the child may have a disability. That is the whole bar. _(confirmed against the FSCD policy manual, section 4.1, archived copy of 16 September 2026)_`
      },
      {
        q: `I applied and then heard nothing. Is there a deadline on me?`,
        a: `Yes, and it is the one that quietly closes files.

**If your supporting documents do not arrive within 90 calendar days of your application, the file is closed.** And if you send documents without an application attached, they are destroyed after 90 days — not held, not matched up later. Destroyed.

So put a date in your phone for 80 days after you apply. If anything is still outstanding, chase it in writing before the clock runs out. _(confirmed against the FSCD policy manual, section 6.1, archived 16 September 2026 — the manual's own words are "the file will be closed" and "will be destroyed after 90 calendar days")_`
      },
      {
        q: `My file was closed. Do I have to start all over again?`,
        a: `Probably not, and this saves people a great deal of work.

**If your file has been closed for less than 180 days, you do not need to submit a new application.** You contact the FSCD caseworker named in your decision letter and ask to have it reopened.

Past 180 days it is a fresh application. So if you are somewhere in that window, do not wait — the difference between day 179 and day 181 is an entire application. _(confirmed against the FSCD policy manual, sections 6.1 and 6.14, archived 16 September 2026)_`
      },
      {
        q: `Will FSCD pay for the assessment or the doctor's letter it is asking me for?`,
        a: `No, and the manual is blunt about it: **"The FSCD program is not responsible for costs associated with obtaining medical letters or assessment reports."** The same goes for clinical and medical assessments.

Before you pay for anything new, go through the paperwork you already have. A specialist letter, a discharge summary, an existing assessment — if it names the condition, who diagnosed it and when, it may already do the job.

Worth knowing alongside this: parents are also responsible for the costs of psychological testing under the counselling benefit. _(all three confirmed against the FSCD policy manual, sections 4.1 and 7.2, archived 16 September 2026)_`
      }
    ]
  },
  {
    cat: "While you are waiting",
    stream: "Children / FSCD",
    items: [
      {
        q: `How long is the wait, really?`,
        a: `Longer than anyone tells you at the start. From the largest survey done on this — **746 families across 81 of Alberta's 87 electoral districts**, October and November 2024:

- The **eligibility decision alone** averaged 7 and a half months
- **Total wait to full services**: roughly 21 months

And the part that is not a waiting problem at all: **79% of families who had Family Support Services and needed Child-Focused Services were never told how to access it.** Seventy-three per cent never received an explanation of it. That is not a queue. That is a door nobody mentioned.

If you have an FSS agreement and nobody has ever explained Child-Focused Services to you, ask about it by name. _(confirmed against Inclusion Alberta, "Too Little, Too Late," January 2025 — sample at p. 2, staged waits at pp. 6–7, the 79% at p. 2 and the 73% at p. 10)_`
      },
      {
        q: `Is there anything my child can get right now, while we wait?`,
        a: `Yes, and you do not need FSCD or a diagnosis for it.

**Pediatric Community Rehabilitation** gives occupational therapy, physiotherapy, speech language pathology, social work and dietitian services, and **you can book without a doctor's referral** — AHS's own words are "Patients may call a clinic directly to book an appointment without a doctor referral."

Two things to know before you call, because they get left out when this gets passed around. It runs **0 to 18**, but from 6 to 18 there is an added requirement of a significant change in your child's condition, injury, surgery or illness — so it is not open-ended for older kids. And **it is not entirely free**: AHS says "You may have to pay other fees for materials or supplies used for treatment."

Also worth starting now, because it takes a while and unlocks other things: the **Disability Tax Credit**, which opens the Child Disability Benefit and the RDSP. _(the referral wording, age range and fees confirmed against the AHS Pediatric Community Rehabilitation service page, read 28 September 2026)_`
      },
      {
        q: `Do I have to apply to other programs before FSCD will fund something?`,
        a: `Yes — and this catches people, because the requirement is stricter than it sounds.

Before FSCD funds something another program might cover, you have to show the other support was **fully used** or **formally denied** — and that you went through that program's own appeal or review process first. A denial letter on its own is not always enough if you did not appeal it.

So the practical habit is: apply everywhere, keep every denial letter, and appeal the denials even when you expect to lose. Those letters are what unlock FSCD. _(confirmed against the FSCD policy manual, section 5.3, and the FSCD Regulation AR 140/2004 s.6(2))_`
      }
    ]
  },
  {
    cat: "What FSCD pays for",
    stream: "Children / FSCD",
    items: [
      {
        q: `How much respite can I get?`,
        a: `Up to **240 hours a year** under family support respite, described in the manual as "based on, but not limited to 20 hours a month."

Here is the part most people never hear: **240 is not the ceiling on everything.** If your child has an individually assessed need beyond that, child-focused respite can be provided **over and above** the 240. The manual says so directly. So if you have been told 240 is the maximum, full stop, that is only true of the first kind.

What FSCD does not do is find you the person. It funds the hours; the search is yours. _(both halves confirmed against the FSCD policy manual, sections 7.5 and 8.2, archived 16 September 2026)_`
      },
      {
        q: `Can I be paid to look after my own child?`,
        a: `No. A parent or guardian cannot be paid to provide FSCD services to their own child. Extended family can be, in some circumstances.

This is one of the most common and most painful misunderstandings in these groups, and it is worth saying gently when it comes up, because people hear it as an accusation rather than a rule. _(confirmed against the FSCD Regulation AR 140/2004 s.2.1)_`
      },
      {
        q: `Can FSCD fund a tutor, or an aide to help with schoolwork?`,
        a: `Not through aide supports. The manual rules it out by name: **"Aide supports are not intended for the purpose of tutoring, academic support, assistance in a school program or lunchtime supervision at school."**

That is an express exclusion, not an oversight. Reading and literacy support for a coded student is the school authority's job through the IPP — so before you pay privately, ask the school two questions: what does the IPP say for literacy, and what funding does my child's code generate for this school. _(confirmed against the FSCD policy manual, aide supports section, archived 16 September 2026)_`
      },
      {
        q: `What does FSCD pay per hour for a therapist or a respite worker?`,
        a: `Nobody in the group can tell you, and it turns out that is not because nobody has looked.

**The rate is not published.** It is not in the policy manual. And it is not in the internal operational procedures either — those leave it as a literal blank for the caseworker to fill in. The respite clause reads *"not to exceed $ (rate) per"*. The travel clause reads *"a rate of $ (rate per hour)"*. Across all 176 pages there are **549 fill-in placeholders and 13 dollar figures in total**, six of which are fines for privacy offences.

So when a provider quotes you a price and says FSCD covers it to here and you pay the rest, **there is no published figure you can check that against.** What you can do is ask the provider in writing, before the first session, whether they bill FSCD directly at the FSCD rate and whether any balance comes to you. Get it in writing, keep it, and bring it to the group — comparing several families' answers is currently the only way anyone can see the rate at all. _(confirmed against the FSCD Internal Operational Procedures targeted extract of 27 January 2025 and the full policy manual text; the manual was searched for rate schedule, maximum rate, approved rate and cost difference, with no hits)_`
      }
    ]
  },
  {
    cat: "When FSCD says no",
    stream: "Children / FSCD",
    items: [
      {
        q: `They said no. What are my options?`,
        a: `Three, and they are not the same thing:

- **Concern resolution** — talk to the caseworker and their manager. Informal, no form, no clock.
- **Review of an FSCD program decision** — internal, by managers who were not involved. **30 calendar days** to request.
- **Appeal** — an arm's-length committee appointed by the Minister. **45 calendar days** to file.

You can use all three. Read the next answer before you choose an order, because the order matters more than anything else on this page. _(confirmed against the FSCD policy manual, sections 10.1, 10.2 and 10.4, archived 16 September 2026)_`
      },
      {
        q: `If I ask for a review first, does that pause my 45 days to appeal?`,
        a: `**No. It does not.** Read that twice, because this is where people lose their appeal without ever being told they had one.

The manual says it outright: *"The 45 calendar day time limit for submission of a notice of appeal is not suspended when a parent or guardian requests a review of an FSCD program decision."*

So people request a review, wait politely for an answer, and discover the appeal window shut while they were waiting.

**File the notice of appeal first. Then ask for the review.** You can always withdraw the appeal if the review fixes it. You cannot reopen a window that has closed. _(confirmed against the FSCD policy manual, section 10.2, archived 16 September 2026)_`
      },
      {
        q: `Do my services stop while I appeal?`,
        a: `No. *"Other agreed upon FSCD services will continue to be provided while a parent or guardian is appealing a decision."*

And one more thing worth using: you have **a right to have an advocate or other support person present at the hearing.** Bring someone. Nobody should do this alone, and nobody has to. _(confirmed against the FSCD policy manual, section 10.4, archived 16 September 2026)_`
      },
      {
        q: `What if the problem is the process itself, not the decision?`,
        a: `The manual names two routes: a lawyer, for legal remedies — or the **Office of the Alberta Ombudsman**, which looks at whether a public body treated you fairly in how it decided, rather than at whether the decision was right.

The Ombudsman is free. _(confirmed against the FSCD policy manual, section 10.4, archived 16 September 2026)_`
      }
    ]
  },
  {
    cat: "School — coding, funding and what the school owes your child",
    stream: "Children / FSCD",
    items: [
      {
        q: `What is PUF, and how long does my child get it?`,
        a: `Program Unit Funding is early childhood funding for children with a severe disability or severe language delay.

**A maximum of three years, and the kindergarten year counts as one of them.** To get the full three, a child has to enter ECS at a minimum age of 2 years 8 months and be under 6.

Be careful with a figure that circulates: that public boards give two years and private schools give three. **The funding manual says three for both.** The two-year experience is real for many families, but it comes from when boards choose to open a placement, not from a rule. If a public board tells you that you only get two years of PUF, the funding manual does not say that. _(confirmed against the Funding Manual for School Authorities 2026/27, sections C2.7.1 and D2.4.1)_`
      },
      {
        q: `What is my child's code worth to the school?`,
        a: `For 2026/27, per student:

- Mild or moderate disability: **$12,975.71**
- Severe disability, base: **$8,403.28**
- Severe disabilities funding, on approval: **$19,979.34** on top

So a severe-coded student carries roughly **$28,382** in public money into that building.

Two caveats, said plainly. This money goes to the **authority**, not to your child — it is not an account with their name on it, and no school is obliged to spend that exact sum on that exact child. And knowing the number does not by itself get you an aide. What it does is change the conversation when a school says there is no money: there is a number, it is published, and you can say it out loud. _(confirmed against the Funding Manual for School Authorities 2026/27, rate tables, local copy in the archive)_`
      },
      {
        q: `If I move my child to home education or online schooling, does the disability funding follow them?`,
        a: `No, and this is the one that surprises people most.

Severe disabilities funding is **excluded** for home education and online students. Home education and shared responsibility students are also excluded from the enrolment count that drives the main grants.

This does not touch your FSCD at all — FSCD runs off your child's disability and your family's needs, not off where they are schooled. But the school-side money is a different pot, and it does not travel with the child when you take them out. Decide with that in front of you rather than after. _(confirmed against the Funding Manual for School Authorities 2026/27, sections C2.1 and D2.3)_`
      },
      {
        q: `The school says there is no money for an aide. Is that true?`,
        a: `We cannot tell you what is in any one school's budget, and we are not going to pretend otherwise.

What we can tell you is what the province puts in. See the coding answer above: a severe-coded student generates roughly $28,382, and the rates are published in a document anyone can download. The funding is not tagged to your child, so a school is not breaking a rule by spending it across a group of students.

What is worth asking for, in writing: what does my child's IPP say they need, what is in place today, and what is the gap. An IPP that names a support the child is not receiving is a far more useful document than any funding figure. _(funding rates confirmed against the Funding Manual for School Authorities 2026/27; no claim is made here about any individual school's budget)_`
      }
    ]
  },
  {
    cat: "Home educating a child with a disability",
    stream: "Children / FSCD",
    items: [
      {
        q: `Does home educating my child affect my FSCD?`,
        a: `No. FSCD eligibility runs off your child's disability and your family's assessed needs. Nothing in the FSCD Act or Regulation ties a benefit to school enrolment.

The school funding question is a separate one and the answer there is different — see the schooling answer above. _(the FSCD Act and AR 140/2004 were searched for any enrolment condition; none found)_`
      },
      {
        q: `Do I have to teach the whole Alberta curriculum?`,
        a: `No. The regulation says a parent **may** follow the Alberta Programs of Study — may, not must.

If you do not follow them, your program answers to **twenty lettered outcomes** instead, set out in a Schedule to the regulation and running from (a) through to (t), the last being that the student "have the desire and realize the need for lifelong learning." Twenty outcomes. That is the entire alternative.

One caution on a number you will hear in the group: people compare this to "1,400 outcomes" in the Programs of Study. That figure is an estimate used as a comparison — it is not a requirement and it is not language the regulation uses, so do not quote it as though it were. _(confirmed against AR 89/2019, section 3 and the Schedule)_`
      },
      {
        q: `Can my home education board help with a psycho-educational assessment?`,
        a: `There is a duty you can point at, and at least one family in these groups has already used it.

AR 89/2019 requires an associate board to **"advise parents… of the services and resources of the associate board or associate independent school that are available for use by the parents and students."**

That is an opening to ask what they have — it is not an entitlement, and boards differ enormously. Ask in writing, name the section, and ask what is available rather than whether they will pay. _(confirmed against AR 89/2019 s.5(d); amendment trail AR 89/2019 s5;145/2020;136/2025)_`
      }
    ]
  },
  {
    cat: "Turning 18 — the cliff",
    stream: "Children / FSCD",
    items: [
      {
        q: `When is transition planning supposed to start?`,
        a: `**At 16, for every youth — not on request.**

At 16 the Transition to Adulthood Plan replaces the Individualized Family Support Plan and is kept on the file. FSCD leads it, but it is meant to pull in adult programs, Education, Health and others so that supports are in place **when the youth turns 18**, not started then.

If your child is 16 and nobody has raised transition planning, ask for it by name. It is the expectation, not a favour. _(confirmed against the FSCD policy manual, sections 8.1 and 9.1, and the Essential Program Standards)_`
      },
      {
        q: `What happens when my child turns 18?`,
        a: `The FSCD file ends. In Alberta, 18 is legal adulthood, and the children's system stops there.

What comes next is the adult system — AISH or ADAP for income, PDD for disability services, and the guardianship and trusteeship questions if your child will need decisions made with or for them. **Those are covered in the AISH and ADAP sections of this FAQ**, and they are a different world with different rules, different appeal clocks and different money.

The single most useful thing you can do is start at 16 rather than 17 and a half. Adult programs have their own waits, and they do not begin the day the FSCD file closes. _(FSCD's end at 18 confirmed against the policy manual; the adult programs are covered elsewhere in this FAQ)_`
      }
    ]
  },
  {
    cat: "Spotting misinformation — the kids' side",
    stream: "Children / FSCD",
    items: [
      {
        q: `I saw a wait-time figure going around. Can I trust it?`,
        a: `Check where it came from before you repeat it, because a wrong number is the fastest way to lose an argument you should win.

Here is a live example. A well-run campaign site states that families in 2019 typically waited months and that many now wait **over four years**. The report that same page cites gives approximately **21 months** to full services, and its media release says "up to three years." Four years is longer than either, and no source is given for it.

We are not saying the four years is invented — it may come from a later source, or from what families are living through now. We are saying it is **not supported by the document sitting on the same page**, so it can be knocked down.

Use the staged numbers instead: 7 and a half months to an eligibility decision, roughly 21 months to full services, from a named survey of 746 families with page numbers attached. Those cannot be argued with. _(the discrepancy confirmed by comparing the campaign page against Inclusion Alberta's "Too Little, Too Late," January 2025, p. 7, and its media release of 20 January 2025)_`
      }
    ]
  },
  {
    cat: "Veterans — VAC money, AISH and ADAP, and where to get help",
    stream: "Veterans",
    items: [
      {
        q: `I'm a veteran on AISH. Does my Veterans Affairs money come off my cheque?`,
        a: `Some of it does and some of it does not, and the difference is not where most people expect it.

**Left alone completely:** Pain and Suffering Compensation, Additional Pain and Suffering Compensation, War Veterans Allowance, Civilian War Pension and Merchant Navy Veteran's Compensation. All fully exempt as income.

**The Disability Pension** (the older Pension Act benefit) isn't named in Alberta's table. If your pension is for **war service**, it fits the fully exempt row for "compensation due to disability or death due to war service." If it's for **peacetime service**, that row's wording doesn't clearly cover you, and we found nothing else in the table that names it. Either way, ask in writing how your office is counting it, and keep the answer.

**Taken off your cheque dollar for dollar:** anything Alberta files under "Veteran's Affairs: Financial Benefits." Once it is counted as income, section 11(1)(b) of AR 96/2026 deducts it from your living allowance.

Here is the problem with that second bucket. The policy manual names it as "Earnings Loss Benefit, Permanent Impairment Allowance and Supplementary Retirement Benefit." **None of those exists any more.** They were replaced on 1 April 2019 by the Income Replacement Benefit and the Additional Pain and Suffering Compensation. So the benefit most disabled veterans are on today is not named anywhere in Alberta's table.

If you are on the Income Replacement Benefit, ask your local AISH or ADAP office **in writing** how they are counting it, and keep the answer. It is taxable and monthly, so on any sensible reading it belongs in that bucket, but Alberta has not said so and we are not going to say it for them. _(income treatment per the DIA Policy Manual income exemption table; the deduction per AR 96/2026 s.11(1)(b); the 2019 benefit change per Veterans Affairs Canada)_`
      },
      {
        q: `There's a VAC payment that doesn't reduce my cheque but can still cost me AISH. What is it?`,
        a: `**Additional Pain and Suffering Compensation.** APSC. And almost nobody knows this.

It is a monthly payment for life, for a severe and permanent impairment. At the top grade it is **$1,851.93 a month in 2026**, tax free. VAC sets its rates by calendar year, so check VAC's rates page for the amount from January 1, 2027.

Alberta does **not** count it as income, so it does not reduce your cheque. But the policy manual says, word for word:

"Veterans Affairs Canada Additional Pain and Suffering Compensation payments received from the Government of Canada are non-exempt assets."

So every dollar of it sitting in your bank account counts toward the **$100,000 asset limit** in section 4(1)(c)(i) of the regulation.

Now compare that with Pain and Suffering Compensation, where the manual says the opposite: "These payments are exempt as assets, including any assets purchased with these payments."

**Two veterans, same bank, same balance.** The one saving PSC money is invisible to Alberta. The one saving APSC money is walking toward the asset limit. The difference is one line, in a note, in a table, in a manual that is not the law.

If you receive APSC, ask in writing how your local AISH or ADAP office is counting it, and keep the answer. _(both quotes from the DIA Policy Manual, income exemption table and exempt asset list; asset limit per AR 96/2026 s.4(1)(c)(i); 2026 rate per Veterans Affairs Canada's rates page; manual and rates page read December 27, 2026)_`
      },
      {
        q: `Why did AISH refuse to cover a medication that Veterans Affairs also covers?`,
        a: `Because the regulation tells them to refuse it. This one is not a mistake and it is not a worker being difficult.

AR 96/2026, Schedule 3, section 13(2), word for word:

"A health benefit must not be provided to a person who is eligible to receive the same or similar benefit, equal to a health benefit that may be provided under subsection (1)(a), from another program or source."

**Must not.** Not "may decline." If you hold a VAC health care card and VAC covers the drug, the dental work, the glasses, the hearing aids or the supplies, Alberta is not allowed to cover them too.

There is a top-up rule at section 13(3): where VAC's coverage is smaller than Alberta's would have been, a director **may** provide the difference, as "the payor of last resort." Note the *may*.

What to do with that: work out which card pays first for every regular cost you have, before you are standing at a counter with a prescription. And if you are refused, ask for the refusal in writing with the section number on it. The same rule removes the AISH funeral benefit where the Last Post Fund covers a veteran's funeral. _(AR 96/2026 Schedule 3 s.13(2) and 13(3); Last Post Fund per the DIA Policy Manual, funeral benefits)_`
      },
      {
        q: `Is there anything in the AISH law about veterans at all?`,
        a: `No. We checked, and we want to be precise about what we checked.

We searched the Assured Income for the Severely Handicapped General Regulation, AR 96/2026, the King's Printer consolidation current as of 1 October 2026, for the words **veteran**, **war pension**, **Pension Act** and **Canadian Forces**.

**Zero matches.**

Every rule about how a veteran's federal money is treated for AISH and ADAP lives in the policy manual. The manual is guidance. It can be rewritten without notice, without debate and without anyone being told.

That matters here more than usual, because the two rules that decide the most, the APSC asset rule and the "Financial Benefits" deduction, are both manual-only, and one of them names three benefits that have not existed since 2019. _(searched against AR 96/2026, office consolidation current as of 1 October 2026, held in our research library)_`
      },
      {
        q: `I'm a veteran and I need help now. Where do I go in Alberta?`,
        a: `Start with a **Legion service officer**. Free, and you do **not** have to be a Legion member. They do VAC applications and appeals for a living, and they are the most useful door in this province and the least used one. **1-877-534-4666.**

The Legion's **Poppy Fund** can pay for food, heating, clothing, prescription medication, medical equipment, essential home repairs and emergency shelter. If you are homeless or at risk, it can cover first and last month's rent, rental arrears and furnishings. The form is the Benevolent Fund Application and you get it at a branch.

**If you need to talk to someone tonight:** the VAC Assistance Service is free, 24 hours a day, on **1-800-268-7708**. No application, no VAC file needed. Their own page says "You do not need to be receiving other services from Veterans Affairs Canada." Open to veterans, former RCMP, their families and caregivers.

**Veterans Association Food Bank**, Edmonton: more than food. Help with rent, utilities and medical bills, help with My VAC accounts and claims, free tax preparation, a thrift store, and peer support dinners. Crisis line **1-833-422-8387**, 24/7.

**Valour Place**, Edmonton: free accommodation if you live outside the Edmonton area and need treatment in the city. 11109 111 Ave NW, **(780) 455-7707**.

**Homes for Heroes**: tiny-home villages with on-site case workers, in Calgary and Edmonton. **(403) 452-0888**.

And help at home that Alberta does not offer at all: the **Veterans Independence Program** funds snow removal, lawn mowing, cleaning, laundry, meal preparation and errands. Because AISH and ADAP have no equivalent, there is nothing for Alberta to offset against. _(Legion and VAC contact details and program descriptions per their own pages, December 2026; we could not confirm the Alberta-NWT Command's direct number, or Homes for Heroes rent and application process)_`
      },
      {
        q: `Does the Government of Alberta do anything for veterans?`,
        a: `Almost nothing, and we would rather say that than pad the list.

What we found on alberta.ca: a **Support our Troops or Veterans licence plate**, applied for when you register a vehicle. The **Alex Decoteau Award of Honour**, $5,000 toward post-secondary study for CAF members, veterans and families. **Military Family Resource Centres** at Calgary, Cold Lake, Edmonton, Suffield and Wainwright. A Military Liaison to the CAF, reachable by email.

**No property tax concession. No registry concession. No provincial veterans benefit.** Nothing that puts money in a veteran's hand.

One loose end, and we are flagging it rather than quietly leaving it out. A 2018 Government of Alberta document describes a **$3 million Veterans Service Centre** pilot at 12325 97 Street in Edmonton, with transitional housing for stays of up to six months, run with VETS Canada and the Legion. We could not confirm whether it still exists. The alberta.ca page that should describe it would not load, and the current military family page does not mention it. If you know, tell us.

Everything else a veteran gets in this province is federal, or it comes from the Legion and the charities. _(alberta.ca military family resources page, published 13 November 2026; Veterans Housing and Service Centre document, published November 2018)_`
      }
    ]
  }
];
