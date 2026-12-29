---
title: "A Bali hotel night audit that crosses midnight"
seoTitle: "Hotel Night Audit Checklist for Bali Properties"
excerpt: "A late dinner crosses midnight and part of the bill goes to a guest’s room. Check the hotel business date, correct the charge and leave a morning handover."
coverImage: "/assets/blog/lumara-editorial.png"
date: "2027-07-31"
author:
  name: "Jacqueline Yusak"
  picture: "/assets/blog/jacqueline.jpg"
---

For a hotel night audit, match each outlet check to the payment split, room posting and hotel business date. Check late card receipts against the terminal’s calendar date. Before checkout, confirm that any manual correction appears once on the final guest account and that the next shift knows what remains open.

At 12.12 am a guest signs a restaurant bill for IDR 620,000. A card receipt for IDR 200,000 is stapled to it. The front desk has already put IDR 620,000 on the guest’s room. In a few hours the guest will check out for an early flight.

Before the night audit ends, **match the signed amount charged to the room with the guest’s account**. In this case the guest owes the hotel another IDR 420,000 for dinner. The restaurant still sold IDR 620,000 of food and drinks.

## Which day does the dinner belong to?

At this fictional hotel in Legian, the night team closes the 30 June business date at 2 am on 1 July. The restaurant and front desk both assign late service to 30 June until that close. The card terminal records the calendar date.

| Record | Date on the record | What to keep |
| --- | --- | --- |
| Restaurant check R86 | 30 June business date | Full bill and payment split |
| Card receipt C19 | 1 July at 12.12 am | IDR 200,000 paid |
| Signed room slip R86 | 1 July at 12.12 am | IDR 420,000 to room 207 |
| Guest account for room 207 | 30 June business date | Charge linked to R86 |

Keep both dates when you export the reports. Looking only at card transactions dated 30 June would leave the night team searching for C19. Looking only at 1 July’s restaurant checks would hide the dinner.

Check how your hotel closes its business date. For example, [Oracle’s OPERA Cloud end-of-day description](https://docs.oracle.com/en/industries/hospitality/opera-cloud/25.5/ocsuh/c_endofday_procedures.htm) explains that the date can advance while other closing tasks for the previous business date continue. Save the report time as well as the date shown at the top.

## Correct the room charge before checkout

The restaurant’s [shift report](/blog/foundations/restaurant-bookkeeping-bali) already splits R86 between card and room. The front desk entered the full amount by hand when the automatic posting failed. The night manager checks the signed slip and the guest’s name against the reservation for room 207.

The guest account, also called a folio, had an unpaid balance of IDR 1,800,000 before dinner. The room charge for the night adds IDR 1,200,000. There are no other movements.

| Room 207 | Before review | After review |
| --- | ---: | ---: |
| Balance before dinner | IDR 1,800,000 | IDR 1,800,000 |
| Nightly room charge | IDR 1,200,000 | IDR 1,200,000 |
| R86 charged to the room | IDR 620,000 | IDR 420,000 |
| **Due at checkout** | **IDR 3,620,000** | **IDR 3,420,000** |

The authorised supervisor corrects the dinner entry and keeps the original posting reference, the reason and the approval. The restaurant keeps the full sale. Its card payment will go through the usual bank reconciliation. Refunding the card would undo a valid payment.

If your systems exchange room charges, check the queue of unsent restaurant bills before making a manual entry. A later retry could post the same charge again. [Oracle’s room charge guide](https://docs.oracle.com/en/industries/food-beverage/simphony/simcg/c_opera_connection.htm) describes how a restaurant can send all or part of a bill to a room.

### What if the automatic posting arrives after the correction?

If the system sends a second IDR 420,000 for R86, the guest’s balance rises from IDR 3,420,000 to IDR 3,840,000. Look for two entries with the same restaurant reference. Have the supervisor confirm which entry to reverse and save both posting references. The original IDR 200,000 card payment still belongs on the restaurant’s settlement list.

## Leave the morning team a short exception list

A useful night audit handover lets the next person see exactly what remains to be checked. Copy one row for each late bill or manual posting.

| Business date and check | Action taken | Next check | Responsible person |
| --- | --- | --- | --- |
| 30 June · R86 | Room charge corrected to IDR 420,000 | Confirm one R86 on the final folio before checkout | Morning receptionist |
| 30 June · C19 | Card receipt filed with R86 | Match to the 1 July terminal report and later bank credit | Bookkeeper |
| | | | |

Send the final folio and outlet report into the [hotel’s daily revenue reconciliation](/blog/foundations/hotel-revenue-reconciliation-bali). Keep any pending bank match on the [month-end list](/blog/foundations/monthly-rhythm) with the reference to the July receipt.

Include unresolved night audit items in the [monthly records for your accountant](https://lumara.id/checklist/monthly-accountant). If you want help matching the hotel and restaurant reports, [tell Lumara which systems you use and how late bills reach the front desk](https://lumara.id/contact). Keep guest names and folios out of the first message.
