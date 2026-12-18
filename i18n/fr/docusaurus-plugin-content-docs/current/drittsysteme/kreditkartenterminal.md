---
title: 'Terminal de paiement par carte'
slug: '/drittsysteme/kreditkartenterminal'
description: 'Associer un Verifone UX700 au compte eCarUp pour que les conducteurs paient à la borne de recharge par carte de crédit ou de débit.'
sidebar_label: 'Terminal de paiement par carte'
---
En quatre étapes, vous associez un Verifone UX700 à votre compte eCarUp et lui attribuez des points de recharge. Les conducteurs paient ensuite directement à la borne de recharge par carte de crédit ou de débit, sans application ni compte.

:::info Suisse uniquement
Les terminaux de paiement sont actuellement disponibles uniquement en Suisse et nécessitent la licence eCarUp Premium.

Pour une offre sans engagement, contactez notre service commercial : [sales@ecarup.com](mailto:sales@ecarup.com)
:::

![Variantes d'utilisation : terminal autonome pour plusieurs points de recharge ou intégré dans une borne de recharge DC](/img/drittsysteme-kreditkartenterminal/01_FR.png)

## Préparation

<div className="row">
<div className="col col--8">

- Un Verifone UX700, allumé et connecté à Internet par LAN ou WLAN. Une connexion par carte SIM n'est pas encore possible pour le moment.
- Un accès au portail eCarUp avec le compte auquel le terminal doit appartenir
- eCarUp Premium pour les points de recharge que le terminal doit proposer
- Un groupe de stations ou une station avec des points de recharge publics
- Un emplacement en Suisse

Les frais de transaction restent inchangés : en tant qu'exploitant de la station, vous recevez 90 %.

</div>
<div className="col col--4 text--center">

![Terminal de paiement Verifone UX700](/img/drittsysteme-kreditkartenterminal/02.png)

</div>
</div>

## Intégration dans des bornes de recharge DC

Le terminal peut aussi être intégré directement dans une borne de recharge DC. Cela a été testé avec des bornes de recharge DC de ces fabricants :

- EVTEC
- Alpitronic
- Siemens
- Evbee

L'intégration est à la charge du maître d'ouvrage. Clarifiez-la au préalable avec le fabricant ou votre partenaire d'installation. L'association avec eCarUp se déroule ensuite exactement comme décrit ci-dessous.

## Procédure

### 1. Démarrer le terminal et lire le code

Allumez le terminal et connectez-le à Internet par LAN ou WLAN. La téléphonie mobile par carte SIM ne fonctionne pas encore pour le moment. Le terminal affiche alors un code d'enregistrement composé de trois mots, par exemple « ganz-folgen-schick ».

Le code n'est valable que peu de temps et ne fonctionne qu'une seule fois. Vous obtenez un nouveau code dans le menu d'administration du terminal : balayez de la gauche de l'écran vers la droite et ouvrez **Paramètres** (Einstellungen).

![Dialogue Enregistrer le terminal dans le portail eCarUp](/img/drittsysteme-kreditkartenterminal/03.png)

### 2. Enregistrer le terminal dans le portail

Dans le portail eCarUp, ouvrez **Stations › Terminaux de paiement** (Stationen › Kartenterminals) et cliquez sur **Enregistrer le terminal** (Terminal registrieren). Saisissez ces informations dans le dialogue :

| Champ | Contenu |
| --- | --- |
| Code d'enregistrement (Registrierungscode) | Le code affiché par le terminal, avec les tirets |
| Désignation (Bezeichnung) | Un nom que vous reconnaissez, par exemple « Parking Nord » |
| Rue et numéro, NPA, localité (Strasse und Nummer, PLZ, Ort) | L'emplacement du terminal, Suisse uniquement |
| Langue du terminal (Sprache am Terminal) | Dans cette langue, le terminal guide les conducteurs lors de la sélection et du paiement |

Cliquez ensuite sur **Enregistrer** (Registrieren).

![Dialogue rempli avec code d'enregistrement, désignation, emplacement et langue](/img/drittsysteme-kreditkartenterminal/04.png)

### 3. Attribuer une offre

Le terminal apparaît dans la liste avec le statut **En ligne** (Online). Dans la colonne **Offre** (Angebot), il est encore indiqué « Aucune attribution » (Nichts zugeordnet). Sous **Modifier** (Bearbeiten), cliquez sur les trois points et choisissez **Attribuer une offre** (Angebot zuordnen).

![Liste des terminaux de paiement avec menu ouvert : Attribuer une offre, Numéros des points de recharge, Afficher le PIN admin, Supprimer le terminal](/img/drittsysteme-kreditkartenterminal/05.png)

Choisissez les points de recharge que le terminal doit proposer :

- **Groupe de stations** (Stationsgruppe) **:** tous les points de recharge publics d'un groupe, par exemple tout un parking
- **Station individuelle** (Einzelne Station) **:** une seule station, par exemple pour un terminal intégré dans une borne de recharge DC
- **Rien** (Nichts) **:** le terminal ne propose temporairement rien

Choisissez le groupe ou la station dans la liste et cliquez sur **Enregistrer** (Speichern).

![Dialogue Attribuer une offre avec un groupe de stations sélectionné](/img/drittsysteme-kreditkartenterminal/06.png)

### 4. Attribuer les points de recharge

Pour que les conducteurs choisissent le bon point de recharge au terminal, vous attribuez un numéro à chaque point de recharge. Sous **Modifier** (Bearbeiten), cliquez sur les trois points et choisissez **Numéros des points de recharge** (Ladepunkt-Nummern). Reprenez de préférence les numéros déjà présents sur place, par exemple « U1-14 », ou marquez les points de recharge, par exemple avec des autocollants.

Un numéro comporte de 1 à 8 lettres ou chiffres, avec entre eux un espace, `-` ou `.`, par exemple « 12 », « U1-14 », « B 04 » ou « 2.08 ». Cliquez ensuite sur **Enregistrer** (Speichern).

![Dialogue Numéros des points de recharge avec un numéro par point de recharge](/img/drittsysteme-kreditkartenterminal/08.png)

#### Ce que les conducteurs voient au terminal

- Le terminal ne propose que des points de recharge publics. Les conducteurs qui paient au terminal n'ont pas de compte eCarUp et ne peuvent pas activer des points de recharge restreints ou privés.
- Jusqu'à quatre points de recharge, les conducteurs touchent directement le point de recharge.
- Le terminal affiche 4 points de recharge par page. S'il y en a davantage, les conducteurs touchent « Autres points de recharge » (Weitere Ladepunkte).
- Les points de recharge avec une voiture branchée apparaissent en premier, puis les occupés, puis les libres.

## Contrôle

L'association a réussi si le terminal figure dans la liste avec le statut **En ligne** (Online) et affiche votre groupe ou votre station dans la colonne **Offre** (Angebot). À côté, vous voyez le numéro de série, la version du logiciel et le moment où le terminal a été vu pour la dernière fois.

![Terminal en ligne avec groupe de stations attribué](/img/drittsysteme-kreditkartenterminal/07.png)

Par les trois points sous **Modifier** (Bearbeiten), vous accédez plus tard aussi à :

- **Numéros des points de recharge** (Ladepunkt-Nummern) **:** modifier les numéros des points de recharge, voir l'étape 4
- **Afficher le PIN admin** (Admin-PIN anzeigen) **:** le PIN du menu d'administration du terminal
- **Supprimer le terminal** (Terminal entfernen) **:** supprime l'association. Vous obtenez le PIN d'un terminal supprimé auprès du support eCarUp.
