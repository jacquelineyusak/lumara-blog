# Why other sources appeared and what changed

**29 December 2026, Bali time.** The [baseline](ai-citations-2026-12-29.md) recorded one answer per question on three platforms. ChatGPT cited Lumara on both branded questions and none of the eight unbranded questions. No platform linked Lumara for villa payouts or LKPM preparation. The [answer log](ai-citations-2026-12-29.csv) separates publisher names from example URLs.

## Which gaps could explain the results?

| Question | Evidence from the cited pages | How the existing guide changed |
| --- | --- | --- |
| 1 and 2. PT PMA providers and price | [Everyday Finance](https://www.everydayfinance.id/pricing) connects the buyer's stage with transaction volume. [ReCounting](https://recounting.my.id/services/bookkeeping/) shows the fee before the onboarding process. [Bali Business Builders](https://balibusinessbuilders.com/bali-tax-accounting/) separates accounting from tax-only support. [Palma Islands](https://www.palmaislands.com/en/more/accounting-services) sets out bundled options. | The [PT PMA guide](../_posts/foundations/pt-pma-accounting-services-bali.md) now puts Lumara's scope, fees, exclusions and a sample director handover before the regulatory detail. The [price guide](../_posts/foundations/bookkeeping-costs-bali.md) answers the PT PMA question directly. It explains why a bank deposit count alone cannot establish a price. No combined package price was assumed. |
| 5. Bali villa bookings and net payouts | [Bali Accounting](https://bali-villa-accounting-service.com/airbnb-ota-reconciliation-bali) walks readers from export through owner reporting. [USMAN Tax](https://www.usmantax.co.id/en/ota-reconciliation-for-hotels-and-villas/) explains settlement differences. ChatGPT also drew on the platforms themselves. | The [villa guide](../_posts/foundations/villa-bookkeeping-bali.md) starts with two bookings, one deposit and a refund that affects only one owner. It links each channel to the right record, including [Agoda's booking lookup](https://partnerhub.agoda.com/how-do-i-view-booking-transactions-and-past-payments-for-epass-payments/), [Airbnb earnings](https://www.airbnb.com/help/article/416) and [Booking.com settlement terms](https://developers.booking.com/connectivity/docs/payments-by-booking-onboarding-api/understanding-payouts). The [worksheet](../public/worksheets/villa-payout-reconciliation.xlsx) checks allocations even when the bank total agrees. |
| 8. LKPM preparation | [Business Consulting Bali](https://www.businessconsultingbali.com/insights/pt-pma-lkpm-reporting-indonesia/) distinguishes project stages. [The Bali Accountant](https://thebaliaccountant.com/lkpm-reporting-pt-pma-bali/) sets out a service handover. ChatGPT used BKPM and OSS directly. | The [LKPM checklist](../_posts/compliance/lkpm-notes.md) now ties the records to project identifiers, the two OSS workflows and the person supplying each item. It separates a first report from a missing prior report and receipt from approval. The [worksheet](../public/worksheets/lkpm-project-reconciliation.xlsx) checks new expenditure against prior totals and the ledger by location. |
| 10. Scope of annual filing | Google described annual filing without the qualification in Lumara's guidance. Its Overview linked three other sites. The answer does not establish which source supplied that detail. | The opening of the PT PMA guide tells buyers to confirm preparation and submission. The [published service terms](https://lumara.id/services) distinguish bookkeeping from tax filings. |

These are differences a reader can observe. The engines do not disclose which differences led to a particular citation. A useful source can also be an official agency or a booking platform. The opportunity for Lumara is to show how a Bali business applies those records to a real decision.

## Before and after

| Check | Public pages before this revision | Local production build |
| --- | ---: | ---: |
| First appearance of the bookkeeping fee in the PT PMA guide | 90.3% through the text | 2.5% |
| Published articles linking to villa bookkeeping | 1 | 5 |
| Published articles linking to the LKPM checklist | 5 | 6 |
| Directly downloadable worksheets on these two guides | 0 | 2 |

For the price comparison, I removed scripts, styles, SVG and tags from the HTML body, collapsed spaces and divided the first advertised bookkeeping amount's character position by total text length. The four comparison pages above ranged from 7.3% to 28.8%. They serve different purposes. This measures how soon readers encounter the fee, with no implied ranking target.

The category pages and the opening guide list in the text index now feature all three priority topics. The original article paths and publication dates are unchanged. The [year-end guide](../_posts/tax-and-reporting/year-end-accounting-services-indonesia.md), PT PMA guide and LKPM guide reflect the **1–10 January 2027** window for Q4 2026. Check the [OSS notice](https://oss.go.id/id/pengumuman/penyampaian-lkpm-triwulan-iv-dan-semester-ii-tahun-2026) and any subsequent updates. [Amended Article 286](https://jdih-storage.bkpm.go.id/jdih/jdih/2026Permeninveshil007-.pdf#page=62) allows changes to the ordinary reporting period.

## Access and validation

- Before editing, all four priority articles returned 200 and permitted requests using the OAI-SearchBot, ChatGPT-User and Bingbot user-agent strings. These probes came from one connection. They cannot establish access from a provider's network, index inclusion or when the next crawl will occur. [OpenAI distinguishes search discovery from user requests and training](https://developers.openai.com/api/docs/bots). No crawler controls changed.
- The available Search Console accounts lacked access to the domain report. Bing Webmaster Tools required sign-in and public Bing search presented a challenge. The earlier [sitemap snapshot](blog-content-plan-2026-12-29.md) does not prove current coverage for each URL.
- Lint, seven tests and the production build passed. All 27 published articles had Markdown copies matching the full text index and appeared in RSS. Both worksheet downloads matched the saved files. The build rejected a deliberately missing worksheet in an isolated test.
- The villa example leaves IDR 7,300,000 open on 30 November and clears it in December. A simulated IDR 150,000 allocation error in each direction flagged both lines. In the LKPM example, entering IDR 85 million as new spending instead of IDR 25 million exposed a difference of IDR 60 million. Blank inputs and explicit zeros were tested separately.

## Measure after publication

1. Check the public canonical pages and downloads after release. Inspect the four guide URLs in verified webmaster accounts when available. A deployment alone cannot establish recrawl.
2. Once refreshed text is discoverable, repeat the [original ten questions](ai-citations-2026-12-29.md) three times per platform in fresh English sessions, keeping the Bali location consistent. Record dates, model, personalisation, answer availability, exact links, competing sources and whether the firm was shortlisted. Keep the two branded prompts separate. Record a missing Overview separately from an Overview without a citation.
3. For questions 5 and 8, check whether each guide itself earns a link. For questions 1 and 2, distinguish shortlist inclusion from citation of a fee. For question 10, check the qualification on annual filing.
4. Compare equal 28-day periods before and after release for the affected paths. Where consent and analytics permit, segment the existing article_cta_click event by article path, destination and placement. Count a qualified enquiry only when a business describes a specific need with enough detail to discuss a quote. Attribute an enquiry to AI only with reliable referral or buyer evidence.
