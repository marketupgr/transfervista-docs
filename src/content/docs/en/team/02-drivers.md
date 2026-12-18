---
title: Operators
description: Add and manage operators with profiles, commissions, vehicles, and assignment settings
---

**Operators** are the people or businesses that fulfill transfer bookings. You add them under **Members > Operators** so they can be [assigned](/docs/en/bookings/03-assigning-operators) to bookings. An operator can be linked to a **Member** (an internal driver) or to a **Partner** (an external company). See [Transfer Operators](/docs/en/partners/03-transfer-operators) for partner-specific details.

## Giving an operator a login ("Driver" role)

To let a driver log in to the [driver app](/docs/en/drivers/01-overview) (view assignments, mark Picked Up/Completed), invite them as a **Member** with the **Driver** role. In **Members**, click **New Member**, choose **Role: Driver**, enter their **Email** and **Name**, then **Add and Send Invite** or **Add without Invite**. The UI describes the Driver role: *"Drivers can view and operate on their assigned transfers."*

![New Member form with Driver role selected — Role, Email, Name; Add and Send Invite, Add without Invite](../../../../assets/screenshots/team-drivers-new-member.png)

Then create an Operator under **Members > Operators** and select that member in the **Member** dropdown so their operator profile is linked to their login.

## Adding an Operator

Open **Members > Operators** and click **New Operator**. In the **Member** card, choose either:

- **Member** – Link the operator to a team member (an internal driver).
- **Partner** – Link the operator to a partner company. See [Transfer Operators](/docs/en/partners/03-transfer-operators).

Use the links in the card if the member or partner is not listed yet.

Configure the operator:

- **Operator must accept or deny assigned transfers** – If enabled, the operator receives a notification for each assigned transfer and must accept or decline it. If disabled, assigning the operator immediately marks the booking as assigned.
- **Fixed Commission** and **Percent Commission** – The amount paid to the operator for fulfilling a booking. Used to calculate the commission automatically when assigning; it can still be adjusted per booking.
- **Vehicles** – Optional vehicles (name and plate number) that can be selected when assigning this operator to a booking.
- **Operator Details** – **Photo**, **Name** (as the customer will see it), **Phone** (visible to customers), and optional legal details (**Full legal name**, **Government ID**, **License number**).

Click **Save**.

The Operators list shows each operator's **Photo**, **Name**, linked **Member** or **Partner**, and **Commission**, with actions to **Edit**, **Impersonate** (for linked members), or **Delete**. An operator cannot be deleted while they have assigned transfers.

## Assigning and acceptance workflow

Operators appear in the **Assign to** dropdown when assigning a booking on [Booking Details](/docs/en/bookings/02-booking-details), grouped under their partner's name (or under **Members** for member operators).

When an operator is assigned to a transfer, an assignment notification email is sent. The email template must be enabled in [Email Templates](/docs/en/communications/01-email-templates).

- **If acceptance is required** – The booking moves to **Assignment Requested**. The notification email includes **Accept Transfer** and **Decline Transfer** links. Accepting moves the booking to **Assigned**; declining marks the assignment as rejected so you can assign someone else.
- **If acceptance is not required** – The booking moves straight to **Assigned** and the operator receives the assignment details.

Notifications are sent to the linked member's email, or to the partner's **Contact Email** for partner operators.

## Related pages

- [Members](/docs/en/team/01-members) - Invite users and set roles
- [Transfer Operators](/docs/en/partners/03-transfer-operators) - Set up partner companies as operators
- [Assigning Operators](/docs/en/bookings/03-assigning-operators) - Assign an operator to a booking
- [Driver Experience](/docs/en/drivers/01-overview) - What drivers see when they log in
- [Permissions](/docs/en/settings/05-permissions) - Hide price or commission from drivers
