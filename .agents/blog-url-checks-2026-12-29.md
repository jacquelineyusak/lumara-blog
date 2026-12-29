# Lumara URL checks • 29 December 2026

**Fixed on the main site.** All 28 paths in the [Search Console 404 report](https://search.google.com/search-console/index/drilldown?resource_id=sc-domain%3Alumara.id&item_key=CAMYDSAC) returned 404 before the change. [Main-site commit 22cdfc8](https://github.com/jacquelineyusak/lumara/commit/22cdfc869ca7a58472d2161c37c41182cff859da) added an exact permanent redirect for each path. Direct production GETs on 29 December confirmed one HTTP 308 to the paired destination, followed by HTTP 200 and a self-referencing canonical. Existing service redirects and sample query strings also passed.

Google’s 404 report was last updated on 25 December. Search Console confirmed **Validation Started** on 29 December. Check the report for Google’s result before treating the reported issue as closed.

| Source on lumara.id, HTTP 404 → 308 | Verified destination, HTTP 200 |
| --- | --- |
| `/compliance` | [/blog/compliance](https://lumara.id/blog/compliance) |
| `/compliance/compliance-checklist` | [/blog/compliance/compliance-checklist](https://lumara.id/blog/compliance/compliance-checklist) |
| `/compliance/lkpm-notes` | [/blog/compliance/lkpm-notes](https://lumara.id/blog/compliance/lkpm-notes) |
| `/foundations` | [/blog/foundations](https://lumara.id/blog/foundations) |
| `/foundations/bookkeeping-costs-bali` | [/blog/foundations/bookkeeping-costs-bali](https://lumara.id/blog/foundations/bookkeeping-costs-bali) |
| `/foundations/choosing-accounting-services-bali` | [/blog/foundations/choosing-accounting-services-bali](https://lumara.id/blog/foundations/choosing-accounting-services-bali) |
| `/foundations/clean-start` | [/blog/foundations/clean-start](https://lumara.id/blog/foundations/clean-start) |
| `/foundations/monthly-rhythm` | [/blog/foundations/monthly-rhythm](https://lumara.id/blog/foundations/monthly-rhythm) |
| `/foundations/pt-pma-accounting-services-bali` | [/blog/foundations/pt-pma-accounting-services-bali](https://lumara.id/blog/foundations/pt-pma-accounting-services-bali) |
| `/foundations/pt-pma-month-end-close-checklist` | [/blog/foundations/pt-pma-month-end-close-checklist](https://lumara.id/blog/foundations/pt-pma-month-end-close-checklist) |
| `/foundations/switching-accountants` | [/blog/foundations/switching-accountants](https://lumara.id/blog/foundations/switching-accountants) |
| `/foundations/villa-bookkeeping-bali` | [/blog/foundations/villa-bookkeeping-bali](https://lumara.id/blog/foundations/villa-bookkeeping-bali) |
| `/posts/first-30-days` | [/blog/posts/first-30-days](https://lumara.id/blog/posts/first-30-days) |
| `/tax-and-reporting` | [/blog/tax-and-reporting](https://lumara.id/blog/tax-and-reporting) |
| `/tax-and-reporting/annual-tax-reporting-indonesia` | [/blog/tax-and-reporting/annual-tax-reporting-indonesia](https://lumara.id/blog/tax-and-reporting/annual-tax-reporting-indonesia) |
| `/tax-and-reporting/corporate-income-tax-return-indonesia` | [/blog/tax-and-reporting/corporate-income-tax-return-indonesia](https://lumara.id/blog/tax-and-reporting/corporate-income-tax-return-indonesia) |
| `/tax-and-reporting/individual-income-tax-return-indonesia` | [/blog/tax-and-reporting/individual-income-tax-return-indonesia](https://lumara.id/blog/tax-and-reporting/individual-income-tax-return-indonesia) |
| `/tax-and-reporting/monthly-tax-reporting-indonesia` | [/blog/tax-and-reporting/monthly-tax-reporting-indonesia](https://lumara.id/blog/tax-and-reporting/monthly-tax-reporting-indonesia) |
| `/tax-and-reporting/pph-21-employee-income-tax-indonesia` | [/blog/tax-and-reporting/pph-21-employee-income-tax-indonesia](https://lumara.id/blog/tax-and-reporting/pph-21-employee-income-tax-indonesia) |
| `/tax-and-reporting/pph-21-year-end-withholding-indonesia` | [/blog/tax-and-reporting/pph-21-year-end-withholding-indonesia](https://lumara.id/blog/tax-and-reporting/pph-21-year-end-withholding-indonesia) |
| `/tax-and-reporting/pph-23-withholding-tax-indonesia` | [/blog/tax-and-reporting/pph-23-withholding-tax-indonesia](https://lumara.id/blog/tax-and-reporting/pph-23-withholding-tax-indonesia) |
| `/tax-and-reporting/pph-25-corporate-income-tax-instalments-indonesia` | [/blog/tax-and-reporting/pph-25-corporate-income-tax-instalments-indonesia](https://lumara.id/blog/tax-and-reporting/pph-25-corporate-income-tax-instalments-indonesia) |
| `/tax-and-reporting/pph-26-withholding-tax-foreign-payments-indonesia` | [/blog/tax-and-reporting/pph-26-withholding-tax-foreign-payments-indonesia](https://lumara.id/blog/tax-and-reporting/pph-26-withholding-tax-foreign-payments-indonesia) |
| `/tax-and-reporting/pph-4-2-final-income-tax-indonesia` | [/blog/tax-and-reporting/pph-4-2-final-income-tax-indonesia](https://lumara.id/blog/tax-and-reporting/pph-4-2-final-income-tax-indonesia) |
| `/tax-and-reporting/ppn-vat-indonesia-business-guide` | [/blog/tax-and-reporting/ppn-vat-indonesia-business-guide](https://lumara.id/blog/tax-and-reporting/ppn-vat-indonesia-business-guide) |
| `/tax-and-reporting/tax-calendar` | [/blog/tax-and-reporting/tax-calendar](https://lumara.id/blog/tax-and-reporting/tax-calendar) |
| `/tax-and-reporting/tax-ready` | [/blog/tax-and-reporting/tax-ready](https://lumara.id/blog/tax-and-reporting/tax-ready) |
| `/tax-and-reporting/year-end-accounting-services-indonesia` | [/blog/tax-and-reporting/year-end-accounting-services-indonesia](https://lumara.id/blog/tax-and-reporting/year-end-accounting-services-indonesia) |
