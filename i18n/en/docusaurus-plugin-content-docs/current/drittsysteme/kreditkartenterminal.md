---
title: 'Credit card terminal'
slug: '/drittsysteme/kreditkartenterminal'
description: 'Link a Verifone UX700 to your eCarUp account so that drivers can pay with a credit or debit card at the charging station.'
sidebar_label: 'Credit card terminal'
---
In four steps, you link a Verifone UX700 to your eCarUp account and assign charge points to it. Drivers can then pay with a credit or debit card directly at the charging station, without an app and without an account.

:::info Switzerland only
Card terminals are currently only available in Switzerland and require the eCarUp Premium licence.

For a non-binding quote, contact our sales team: [sales@ecarup.com](mailto:sales@ecarup.com)
:::

![Deployment options: standalone terminal for several charge points or integrated into a DC charging station](/img/drittsysteme-kreditkartenterminal/01_EN.png)

## Preparation

<div className="row">
<div className="col col--8">

- A Verifone UX700, switched on and connected to the internet via LAN or Wi-Fi. A connection via SIM card is not yet possible.
- Access to the eCarUp portal with the account that will own the terminal
- eCarUp Premium for the charge points the terminal will offer
- A station group or station with public charge points
- A location in Switzerland

The transaction fees remain unchanged: as the station operator, you receive 90 %.

</div>
<div className="col col--4 text--center">

![Card terminal Verifone UX700](/img/drittsysteme-kreditkartenterminal/02.png)

</div>
</div>

## Installation in DC charging stations

The terminal can also be installed directly in a DC charging station. This has been tested with DC charging stations from these manufacturers:

- EVTEC
- Alpitronic
- Siemens
- Evbee

The installation is carried out on site by the customer. Clarify it in advance with the manufacturer or your installation partner. Linking to eCarUp then works exactly as described below.

## Procedure

### 1. Start the terminal and read the code

Switch on the terminal and connect it to the internet via LAN or Wi-Fi. Mobile data via SIM card is not yet possible. The terminal then shows a registration code made up of three words, for example "ganz-folgen-schick".

The code is only valid for a short time and works only once. You can get a new code in the terminal's admin menu: swipe from the left edge of the screen to the right and open **Settings (Einstellungen)**.

![Register terminal dialog in the eCarUp portal](/img/drittsysteme-kreditkartenterminal/03.png)

### 2. Register the terminal in the portal

In the eCarUp portal, open **Stations › Card terminals (Stationen › Kartenterminals)** and click **Register terminal (Terminal registrieren)**. Enter the following details in the dialog:

| Field | Content |
| --- | --- |
| Registration code (Registrierungscode) | The code from the terminal, with hyphens |
| Name (Bezeichnung) | A name you will recognise, for example "North car park" |
| Street and number, postcode, town (Strasse und Nummer, PLZ, Ort) | The location of the terminal, Switzerland only |
| Terminal language (Sprache am Terminal) | The language in which the terminal guides drivers through selection and payment |

Then click **Register (Registrieren)**.

![Completed dialog with registration code, name, location and language](/img/drittsysteme-kreditkartenterminal/04.png)

### 3. Assign the offering

The terminal appears in the list with the status **Online**. The **Offering (Angebot)** column still shows "Nothing assigned (Nichts zugeordnet)". Under **Edit (Bearbeiten)**, click the three dots and select **Assign offering (Angebot zuordnen)**.

![List of card terminals with open menu: assign offering, charge point numbers, show admin PIN, remove terminal](/img/drittsysteme-kreditkartenterminal/05.png)

Choose which charge points the terminal will offer:

- **Station group (Stationsgruppe):** all public charge points in a group, for example an entire car park
- **Single station (Einzelne Station):** only one station, for example for a terminal in a DC charging station
- **Nothing (Nichts):** the terminal temporarily offers nothing

Select the group or station from the list and click **Save (Speichern)**.

![Assign offering dialog with a station group selected](/img/drittsysteme-kreditkartenterminal/06.png)

### 4. Assign charge points

So that drivers select the correct charge point at the terminal, you give each charge point a number. Under **Edit (Bearbeiten)**, click the three dots and select **Charge point numbers (Ladepunkt-Nummern)**. Ideally, use the numbers already displayed on site, for example "U1-14", or mark the charge points, for example with stickers.

A number has 1 to 8 letters or digits, separated by a space, `-` or `.`, for example "12", "U1-14", "B 04" or "2.08". Then click **Save (Speichern)**.

![Charge point numbers dialog with one number per charge point](/img/drittsysteme-kreditkartenterminal/08.png)

#### What drivers see at the terminal

- The terminal only offers public charge points. Drivers who pay at the terminal have no eCarUp account and cannot unlock restricted or private charge points.
- With up to four charge points, drivers tap the charge point directly.
- The terminal shows 4 charge points per page. If there are more, drivers tap "More charge points (Weitere Ladepunkte)".
- Charge points with a connected car are listed first, then occupied ones, then free ones.

## Verification

The link was successful if the terminal appears in the list with the status **Online** and the **Offering (Angebot)** column shows your group or station. Next to it you can see the serial number, software version and when the terminal was last seen.

![Terminal online with assigned station group](/img/drittsysteme-kreditkartenterminal/07.png)

Later, the three dots under **Edit (Bearbeiten)** also give you access to:

- **Charge point numbers (Ladepunkt-Nummern):** change the charge point numbers, see step 4
- **Show admin PIN (Admin-PIN anzeigen):** the PIN for the admin menu on the terminal
- **Remove terminal (Terminal entfernen):** removes the link. You can get the PIN of a removed terminal from eCarUp support.
