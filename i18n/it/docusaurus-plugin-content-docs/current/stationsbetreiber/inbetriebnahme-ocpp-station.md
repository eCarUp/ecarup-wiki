---
title: 'Messa in servizio stazione OCPP'
slug: '/stationsbetreiber/inbetriebnahme-ocpp-station'
description: 'eCarUp consiglia la seguente procedura:'
sidebar_label: 'Messa in servizio stazione OCPP'
---
## eCarUp consiglia la seguente procedura:

### 1\. Installazione della stazione

<BildText bildRechts>

![Messa in servizio stazione OCPP – Figura 1](/img/stationsbetreiber-inbetriebnahme-ocpp-station/01.png)

- Assicurati che la tua stazione di ricarica sia compatibile con eCarUp. Un elenco sempre aggiornato è disponibile in questa [pagina del Wiki](/ocpp-ladestationen). 

- Installa la tua stazione ed eseguine la messa in servizio. Le stazioni devono disporre di una connessione Internet stabile e la porta 53 (DNS) e la porta 80 (o la porta configurata sulla stazione) devono essere aperte in uscita. Per un'integrazione riuscita, le stazioni devono poter comunicare con i nostri server. Assicurati che la comunicazione non venga bloccata (ad es. da firewall ecc.).

- Se stai ancora cercando una scheda SIM, ti consigliamo le schede SIM del nostro [partner](/drittsysteme/provider-sim-karte).

- Devi avere accesso all'interfaccia della stazione e trovarti nella stessa rete.


⚠️Importante: se la tua stazione non compare nell'elenco delle stazioni compatibili, contattaci.

</BildText>

### 2\. Attivazione e registrazione

- Crea un account eCarUp: [Registrazione](https://admin.ecarup.com/authentication/login).

- Tieni a portata di mano l'URL OCPP per la connessione tra stazione e account. 

- WS, WSS e WSS con Basic Auth. Scopri di più qui: [Portale web](/stationsbetreiber/webportal)


Importante: per utilizzare WSS e WSS con Basic, la stazione desiderata deve supportarli. 

URL OCPP: 

![Messa in servizio stazione OCPP – Figura 2](/img/stationsbetreiber-inbetriebnahme-ocpp-station/02.png)

- Per poter effettuare il conteggio tramite carta di credito e ricevere denaro dagli incassi, devi verificare il tuo account. Le informazioni in merito sono disponibili in questa [pagina](/stationsbetreiber/account-verifizieren).

- Utilizza la nostra guida per collegare la tua stazione OCPP al [backend eCarUp](/ocpp-ladestationen).


⚠️Importante: eCarUp non crea punti di misura in anticipo, ma solo alla prima comunicazione tra stazione e backend. Ciò significa che, finché la stazione non invia informazioni tramite il protocollo OCPP, eCarUp non sa che questa stazione di ricarica esiste.  

Ciò può verificarsi nei seguenti casi:

- -   1.  -   nessuna connessione Internet

            - il firewall blocca la comunicazione in uscita

            - la scheda SIM non è attiva o non trova una connessione

- Non appena la stazione ha stabilito attivamente la comunicazione con eCarUp, il sistema crea un punto di misura nel tuo account (gestione stazioni (Stationsmanagement)).


### 3\. Configurare il punto di ricarica

Puoi configurare il punto di ricarica in base alle tue esigenze.

- Definisci [prezzi, ubicazione, utenti speciali e altri parametri](/stationsbetreiber/webportal).

- Per consentire agli utenti di ricaricare nel modo più semplice possibile, puoi dotare le stazioni di [codici QR e di un'etichettatura](/stationsbetreiber/qr-code).

- Se desideri utilizzare anche [tag RFID/NFC](/fahrer/rfid-nfc-tags-carid), qui trovi tutte le informazioni.

- Se la stazione deve essere pubblicata facoltativamente nella [rete di roaming](/funktionen/roaming), qui trovi tutte le informazioni. Tieni presente le relative limitazioni riguardo a orari di apertura e prezzi.

- eCarUp consiglia di eseguire sempre una ricarica di prova alla fine.




![Messa in servizio stazione OCPP – Figura 3](/img/stationsbetreiber-inbetriebnahme-ocpp-station/03.png)
