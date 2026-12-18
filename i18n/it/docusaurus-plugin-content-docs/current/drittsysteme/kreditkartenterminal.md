---
title: 'Terminale per carte di credito'
slug: '/drittsysteme/kreditkartenterminal'
description: 'Collegare un Verifone UX700 all''account eCarUp, in modo che i conducenti possano pagare alla stazione di ricarica con carta di credito o di debito.'
sidebar_label: 'Terminale per carte di credito'
---
In quattro passaggi colleghi un Verifone UX700 al tuo account eCarUp e gli assegni dei punti di ricarica. Dopodiché i conducenti pagano direttamente alla stazione di ricarica con carta di credito o di debito, senza app e senza account.

:::info Solo Svizzera
I terminali per carte sono attualmente disponibili solo in Svizzera e richiedono la licenza eCarUp Premium.

Per un'offerta senza impegno contatta il nostro ufficio vendite: [sales@ecarup.com](mailto:sales@ecarup.com)
:::

![Varianti di impiego: terminale standalone per più punti di ricarica oppure integrato in una stazione di ricarica DC](/img/drittsysteme-kreditkartenterminal/01_EN.png)

## Preparazione

<div className="row">
<div className="col col--8">

- Un Verifone UX700, acceso e collegato a Internet tramite LAN o WLAN. Un collegamento tramite scheda SIM non è ancora possibile.
- Accesso al portale eCarUp con l'account a cui deve appartenere il terminale
- eCarUp Premium per i punti di ricarica che il terminale deve offrire
- Un gruppo di stazioni o una stazione con punti di ricarica pubblici
- Un'ubicazione in Svizzera

Le commissioni sulle transazioni restano invariate: in qualità di gestore della stazione ricevi il 90 %.

</div>
<div className="col col--4 text--center">

![Terminale per carte Verifone UX700](/img/drittsysteme-kreditkartenterminal/02.png)

</div>
</div>

## Installazione in stazioni di ricarica DC

Il terminale può anche essere installato direttamente in una stazione di ricarica DC. Ciò è stato verificato con stazioni di ricarica DC di questi produttori:

- EVTEC
- Alpitronic
- Siemens
- Evbee

L'installazione è a carico del committente. Chiariscila in anticipo con il produttore o con il tuo partner di installazione. Il collegamento con eCarUp avviene poi esattamente come descritto di seguito.

## Procedura

### 1. Avviare il terminale e leggere il codice

Accendi il terminale e collegalo a Internet tramite LAN o WLAN. La rete mobile tramite scheda SIM non è ancora supportata. Il terminale mostra quindi un codice di registrazione composto da tre parole, ad esempio „ganz-folgen-schick".

Il codice è valido solo per breve tempo e funziona una sola volta. Un nuovo codice lo ottieni nel menu di amministrazione del terminale: scorri dal bordo sinistro dello schermo verso destra e apri **Impostazioni** (**Einstellungen**).

![Finestra di dialogo Registra terminale nel portale eCarUp](/img/drittsysteme-kreditkartenterminal/03.png)

### 2. Registrare il terminale nel portale

Nel portale eCarUp apri **Stazioni › Terminali per carte** (**Stationen › Kartenterminals**) e clicca su **Registra terminale** (**Terminal registrieren**). Nella finestra di dialogo inserisci questi dati:

| Campo | Contenuto |
| --- | --- |
| Codice di registrazione (Registrierungscode) | Il codice del terminale, con i trattini |
| Denominazione (Bezeichnung) | Un nome che riconosci, ad esempio „Parcheggio Nord" |
| Via e numero, NPA, località (Strasse und Nummer, PLZ, Ort) | L'ubicazione del terminale, solo Svizzera |
| Lingua del terminale (Sprache am Terminal) | In questa lingua il terminale guida i conducenti nella scelta e nel pagamento |

Clicca quindi su **Registra** (**Registrieren**).

![Finestra di dialogo compilata con codice di registrazione, denominazione, ubicazione e lingua](/img/drittsysteme-kreditkartenterminal/04.png)

### 3. Assegnare l'offerta

Il terminale compare nell'elenco con lo stato **Online**. Nella colonna **Offerta** (**Angebot**) è ancora indicato „Nulla assegnato" („Nichts zugeordnet"). Sotto **Modifica** (**Bearbeiten**) clicca sui tre puntini e scegli **Assegna offerta** (**Angebot zuordnen**).

![Elenco dei terminali per carte con menu aperto: Assegna offerta, Numeri dei punti di ricarica, Mostra PIN amministratore, Rimuovi terminale](/img/drittsysteme-kreditkartenterminal/05.png)

Scegli quali punti di ricarica deve offrire il terminale:

- **Gruppo di stazioni (Stationsgruppe):** tutti i punti di ricarica pubblici di un gruppo, ad esempio un intero parcheggio
- **Singola stazione (Einzelne Station):** una sola stazione, ad esempio nel caso di un terminale integrato in una stazione di ricarica DC
- **Nulla (Nichts):** il terminale temporaneamente non offre nulla

Scegli il gruppo o la stazione dall'elenco e clicca su **Salva** (**Speichern**).

![Finestra di dialogo Assegna offerta con gruppo di stazioni selezionato](/img/drittsysteme-kreditkartenterminal/06.png)

### 4. Assegnare i punti di ricarica

Affinché i conducenti scelgano al terminale il punto di ricarica giusto, assegni un numero a ogni punto di ricarica. Sotto **Modifica** (**Bearbeiten**) clicca sui tre puntini e scegli **Numeri dei punti di ricarica** (**Ladepunkt-Nummern**). La cosa migliore è riprendere i numeri già presenti sul posto, ad esempio „U1-14", oppure contrassegnare i punti di ricarica, ad esempio con degli adesivi.

Un numero è composto da 1 a 8 lettere o cifre, separate da uno spazio, `-` o `.`, ad esempio „12", „U1-14", „B 04" o „2.08". Clicca quindi su **Salva** (**Speichern**).

![Finestra di dialogo Numeri dei punti di ricarica con un numero per ogni punto di ricarica](/img/drittsysteme-kreditkartenterminal/08.png)

#### Cosa vedono i conducenti al terminale

- Il terminale offre solo punti di ricarica pubblici. I conducenti che pagano al terminale non hanno un account eCarUp e non possono sbloccare punti di ricarica con accesso limitato o privati.
- Con un massimo di quattro punti di ricarica, i conducenti toccano direttamente il punto di ricarica.
- Per ogni pagina il terminale mostra 4 punti di ricarica. Se ce ne sono di più, i conducenti toccano „Altri punti di ricarica" („Weitere Ladepunkte").
- I punti di ricarica con un'auto collegata compaiono per primi, poi quelli occupati, poi quelli liberi.

## Verifica

Il collegamento è riuscito se il terminale compare nell'elenco con lo stato **Online** e nella colonna **Offerta** (**Angebot**) mostra il tuo gruppo o la tua stazione. Accanto vedi il numero di serie, la versione del software e quando il terminale è stato visto l'ultima volta.

![Terminale online con gruppo di stazioni assegnato](/img/drittsysteme-kreditkartenterminal/07.png)

Tramite i tre puntini sotto **Modifica** (**Bearbeiten**) accedi in seguito anche a:

- **Numeri dei punti di ricarica (Ladepunkt-Nummern):** modificare i numeri dei punti di ricarica, vedi il passaggio 4
- **Mostra PIN amministratore (Admin-PIN anzeigen):** il PIN per il menu di amministrazione del terminale
- **Rimuovi terminale (Terminal entfernen):** scioglie il collegamento. Il PIN di un terminale rimosso lo ottieni dal supporto eCarUp.
