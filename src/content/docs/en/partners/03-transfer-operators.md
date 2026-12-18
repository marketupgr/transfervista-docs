---
title: Transfer Operators
description: Add external partner companies as operators and assign them to transfer bookings
---

Transfer Operator Partners are external companies (e.g. other operators or subcontracted fleets) that can be **assigned** to fulfill transfer bookings. They are managed as **Operators** linked to a Partner record, and they can accept or decline assignments by email.

## Adding a Partner Operator

### 1. Create the partner

If the company is not in your partner list yet, go to **Members > Partners** and click **New Partner**.

- **Name/Business/Title** – How the partner appears in the system and to customers.
- **Contact Name**, **Contact Email**, **Contact Phone** (optional) – The partner's primary contact. Assignment notifications are sent to the partner's **Contact Email**, so make sure it is set if the partner should receive assignment requests.

Click **Save**.

:::tip
Partner operators can have **multiple user accounts**. On the partner's page under **Members > Partners**, use the **Users** section and click **Invite User** to invite additional users by display name and email.
:::

### 2. Add an Operator for the partner

Go to **Members > Operators** and click **New Operator**. In the **Member** card, choose the partner in the **Partner** dropdown instead of selecting a team member. If the partner is not listed, use the **Create one here** link to add it first.

Configure the operator's acceptance setting, commission, vehicles, and details as described in [Operators](/docs/en/team/02-drivers), then click **Save**.

![New Operator form — choose the partner in the Partner dropdown, configure Operator Assignment, commission, vehicles, and Operator Details](../../../../assets/screenshots/transfer-operators-new-operator.png)

The partner operator now appears in the **Operators** list and can be selected in the **Assign to** dropdown on [Booking Details](/docs/en/bookings/02-booking-details), grouped under the partner's name.

## Assignment notifications for partners

When a Partner Operator is assigned to a transfer, the assignment notification email is sent to the partner's **Contact Email**. If **Operator must accept or deny assigned transfers** is enabled, the email includes **Accept Transfer** and **Decline Transfer** links so the partner can accept or decline the assignment. See [Operators](/docs/en/team/02-drivers) for the full assignment workflow and [Email Templates](/docs/en/communications/01-email-templates) to enable the notification email.

## Difference from Member Operators

- **Member Operators** – Created under **Members > Operators** by selecting a **Member**. If the member has the **Driver** role (or a more privileged role), they can log in to the driver app to view and manage their assignments. See [Operators](/docs/en/team/02-drivers) and [Members](/docs/en/team/01-members).
- **Partner Operators** – Created under **Members > Operators** by selecting a **Partner**. They belong to an external company rather than a team member account, their partner record appears in the **Partners** tab, and they receive assignment notifications at the partner's contact email with accept/decline links.

## Related pages

- [Partners Overview](/docs/en/partners/01-overview)
- [Booking Partners](/docs/en/partners/02-booking-partners) - Partners who book with commission
- [Operators](/docs/en/team/02-drivers) - Add and manage operators, commissions, vehicles, and assignment settings
- [Members](/docs/en/team/01-members) - Invite team members and assign roles
- [Assigning Operators](/docs/en/bookings/03-assigning-operators) - How to assign an operator to a booking
