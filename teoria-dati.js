/* © Dott. Salvatore Trono — Tutti i diritti riservati. Riproduzione vietata (L. 633/1941).
   Teoria a schede: Addetto alla conduzione di carrelli elevatori semoventi con conducente a bordo. */
window.TEORIA = {
  titolo: "Carrelli elevatori — Teoria",
  sottotitolo: "Le conoscenze per guidare in sicurezza un carrello elevatore semovente con conducente a bordo: norme, stabilità, guida, controlli ed emergenze.",
  area: "sicurezza",
  etichettaArea: "Sicurezza",
  qualifica: "Formatore · Sicurezza sul lavoro",
  test: "index.html",
  aree: [
    {
      titolo: "Norme, abilitazione e responsabilità",
      icona: "⚖️",
      descrizione: "Chi può guidare il carrello e chi risponde della sicurezza.",
      schede: [
        {
          titolo: "Le norme e l'abilitazione",
          sintesi: "Art. 73 D.Lgs. 81/2008 e Accordo Stato-Regioni 2025",
          html:
            "<p>Il carrello elevatore è un'<b>attrezzatura di lavoro</b> (art. 69). Per le attrezzature che richiedono conoscenze particolari l'<b>art. 73</b> obbliga il datore di lavoro a informare, formare e addestrare gli operatori; il <b>comma 5</b> prevede una vera e propria <b>abilitazione</b>.</p>" +
            "<h3>Il corso</h3>" +
            "<p>Durata e contenuti sono fissati dall'<b>Accordo Stato-Regioni del 17 aprile 2025</b> (in vigore dal 24 maggio 2025), che ha sostituito anche l'Accordo del 22 febbraio 2012 sulle attrezzature.</p>" +
            "<ul><li>Corso base per carrelli industriali semoventi: <b>12 ore</b> tra modulo normativo, modulo tecnico e modulo pratico.</li>" +
            "<li>Verifica finale <b>teorica</b> e <b>prova pratica</b> su un carrello della categoria.</li>" +
            "<li><b>Aggiornamento ogni 5 anni</b>: senza aggiornamento l'abilitazione non è più valida.</li></ul>" +
            "<h3>L'attestato</h3>" +
            "<p>È <b>personale e nominativo</b> e vale in tutta Italia. Quando si cambia azienda o modello di carrello servono comunque informazione e addestramento su quei mezzi, quei luoghi e quelle procedure.</p>" +
            "<p>Il <b>transpallet manuale</b> non richiede l'abilitazione, ma il lavoratore va comunque formato e addestrato a usarlo.</p>",
          ricorda: [
            "Abilitazione: art. 73, comma 5 D.Lgs. 81/2008.",
            "Corso base 12 ore con prova teorica e pratica; aggiornamento ogni 5 anni.",
            "L'attestato è personale ma non sostituisce l'addestramento in ogni nuova azienda."
          ]
        },
        {
          titolo: "Chi risponde della sicurezza",
          sintesi: "Datore di lavoro, preposto e carrellista",
          html:
            "<h3>Il datore di lavoro</h3>" +
            "<ul><li>mette a disposizione carrelli <b>conformi</b> e adatti al lavoro (art. 70);</li><li>ne garantisce la <b>manutenzione</b> secondo il fabbricante e la registra (art. 71);</li><li>fa guidare solo lavoratori <b>formati, abilitati e autorizzati</b>;</li><li>valuta nel DVR i rischi di circolazione e di interferenza con i pedoni e stabilisce le regole (percorsi, velocità, precedenze).</li></ul>" +
            "<h3>Il preposto</h3>" +
            "<p>Vigila che le regole siano rispettate. Se vede una manovra pericolosa interviene subito e, se il comportamento continua, <b>interrompe l'attività</b> (art. 19).</p>" +
            "<h3>Il carrellista</h3>" +
            "<ul><li>usa il carrello come insegnato e solo per gli usi previsti;</li><li>fa i controlli prima del turno;</li><li><b>segnala subito</b> guasti e anomalie;</li><li><b>non manomette</b> né disattiva i dispositivi di sicurezza;</li><li>non lascia guidare colleghi non abilitati (art. 20).</li></ul>" +
            "<p>Far guidare un lavoratore non formato espone il datore di lavoro a <b>sanzioni penali</b> e, in caso di infortunio, a gravi responsabilità.</p>",
          ricorda: [
            "Manutenzione e regole di circolazione: compito del datore di lavoro.",
            "Il preposto può fermare il lavoro pericoloso.",
            "Il carrellista segnala i guasti e non tocca i dispositivi di sicurezza."
          ]
        }
      ]
    },
    {
      titolo: "Il carrello e la stabilità",
      icona: "🏗️",
      descrizione: "Come è fatto il carrello e perché si ribalta.",
      schede: [
        {
          titolo: "Com'è fatto il carrello frontale",
          sintesi: "Le parti principali e i dispositivi di sicurezza",
          html:
            "<ul><li><b>Montante</b>: la struttura verticale su cui scorrono le forche; si inclina in avanti e all'indietro.</li>" +
            "<li><b>Forche</b> e piastra porta-forche: sostengono il carico.</li>" +
            "<li><b>Contrappeso</b>: la massa posteriore che bilancia il carico.</li>" +
            "<li><b>Tettuccio di protezione</b> (FOPS): protegge il conducente dalla caduta di oggetti.</li>" +
            "<li><b>Sistema di ritenuta</b> (cintura o cabina): tiene il conducente dentro la zona protetta se il carrello si ribalta.</li>" +
            "<li><b>Dispositivi di segnalazione</b>: clacson, luci, lampeggiante, cicalino di retromarcia.</li>" +
            "<li><b>Sensore di presenza</b> sul sedile: impedisce i movimenti se il conducente non è seduto.</li></ul>" +
            "<p>I carrelli possono essere <b>elettrici</b> (a batteria) o con <b>motore endotermico</b> (diesel o GPL). In ambienti chiusi si preferiscono quelli elettrici, che non producono gas di scarico.</p>",
          ricorda: [
            "Tettuccio e cintura proteggono il conducente: non si tolgono mai.",
            "Sensore di presenza, cicalino e luci sono dispositivi di sicurezza."
          ]
        },
        {
          titolo: "La stabilità e il triangolo",
          sintesi: "Il principio della bilancia e il baricentro",
          html:
            "<p>Il carrello frontale funziona come una <b>bilancia</b>: il fulcro sono le ruote anteriori, da una parte c'è il carico sulle forche, dall'altra il contrappeso.</p>" +
            "<h3>Il triangolo di stabilità</h3>" +
            "<p>È l'area che ha i vertici nelle due ruote anteriori e nel perno dell'assale posteriore. Il <b>baricentro</b> dell'insieme carrello + carico deve restare <b>dentro</b> il triangolo; se esce, il carrello si ribalta.</p>" +
            "<h3>Che cosa sposta il baricentro</h3>" +
            "<ul><li>il <b>peso</b> del carico;</li><li>l'<b>altezza</b> a cui è sollevato;</li><li>la <b>distanza</b> del carico dal montante;</li><li>il carico <b>sbilanciato</b> di lato;</li><li>le <b>curve</b> veloci (forza centrifuga), le frenate brusche e le pendenze.</li></ul>" +
            "<h3>Ribaltamenti</h3>" +
            "<ul><li><b>In avanti</b>: sovraccarico, carico troppo lontano, frenata brusca con carico alto, montante inclinato in avanti con carico alto.</li>" +
            "<li><b>Laterale</b>: curva veloce, sterzata su pendenza, carico alto o decentrato, ruota in una buca.</li></ul>",
          ricorda: [
            "Il baricentro deve restare dentro il triangolo di stabilità.",
            "Peso, altezza, distanza e velocità in curva lo spostano.",
            "Il carico si porta sempre basso, centrato e contro il dorso delle forche."
          ]
        },
        {
          titolo: "La targhetta e il diagramma di carico",
          sintesi: "Come leggere la portata reale",
          html:
            "<p>Il costruttore applica sul carrello la <b>targhetta di portata</b> con il <b>diagramma di carico</b>. Indica il peso massimo sollevabile in base a due valori:</p>" +
            "<ul><li>l'<b>altezza di sollevamento</b>;</li><li>la <b>distanza del baricentro del carico</b> dal dorso delle forche (il «centro di carico», di solito 500 o 600 mm).</li></ul>" +
            "<p>Esempio: «1.800 kg a 500 mm» significa che il carrello porta 1.800 kg solo se il baricentro del carico è a 500 mm dal dorso delle forche. Se il carico è più lungo e il baricentro più lontano, o se lo alzi di più, la <b>portata reale diminuisce</b>.</p>" +
            "<p>Il <b>sovraccarico è vietato</b>: provoca ribaltamento in avanti e cedimenti di forche, catene e montante. Prima di sollevare bisogna sempre conoscere il peso del carico.</p>" +
            "<p>Gli <b>accessori</b> (pinze, prolunghe delle forche, traslatori) cambiano il baricentro e riducono la portata: si montano solo se previsti dal costruttore, con il loro diagramma di carico.</p>",
          ricorda: [
            "La portata dipende da altezza e centro di carico.",
            "Carico più lontano o più alto = portata più bassa.",
            "Accessori solo se previsti dal costruttore."
          ]
        }
      ]
    },
    {
      titolo: "La guida sicura",
      icona: "🚦",
      descrizione: "Controlli, movimentazione del carico e circolazione.",
      schede: [
        {
          titolo: "I controlli prima del turno",
          sintesi: "La lista di controllo quotidiana",
          html:
            "<p>Prima di iniziare il carrellista fa un <b>controllo visivo e funzionale</b>, seguendo la lista del fabbricante e dell'azienda:</p>" +
            "<ul><li><b>freni</b> di servizio e di stazionamento;</li><li><b>sterzo</b>;</li><li><b>clacson</b>, luci, lampeggiante, cicalino di retromarcia;</li><li><b>forche</b> integre, senza crepe o deformazioni, e ben bloccate;</li><li><b>catene</b> e montante;</li><li>ruote e pneumatici;</li><li>perdite di olio, liquidi o acido;</li><li>livello di carica della batteria o del carburante;</li><li>cintura di sicurezza e sensore di presenza.</li></ul>" +
            "<p>Se trovi un difetto ai freni, allo sterzo o ai dispositivi di sicurezza, il carrello va <b>messo fuori servizio</b> e segnalato. Non si tentano riparazioni improvvisate.</p>" +
            "<p>Anche durante il lavoro: rumori o vibrazioni anomale → ci si ferma in sicurezza e si segnala.</p>",
          ricorda: [
            "Controllo pre-uso ogni giorno, anche se il carrello ha lavorato ieri.",
            "Freni o sterzo difettosi: fuori servizio e segnalazione."
          ]
        },
        {
          titolo: "Prendere, trasportare e depositare il carico",
          sintesi: "Le manovre corrette con le forche",
          html:
            "<h3>Prendere il carico</h3>" +
            "<ul><li>verificare il peso e lo stato del pallet: se è rotto o la merce sporge, prima si sistema;</li><li>regolare la distanza tra le forche e inserirle fino in fondo, con il carico <b>centrato</b> e contro il dorso;</li><li>sollevare con movimenti <b>graduali</b>, a carrello fermo, poi inclinare il montante all'indietro.</li></ul>" +
            "<h3>Trasportare</h3>" +
            "<ul><li>forche <b>basse, a circa 15 cm da terra</b>, con il montante inclinato all'indietro, anche a vuoto;</li><li>mai sollevare o abbassare in marcia;</li><li>nessuno deve stare o passare sotto un carico sollevato.</li></ul>" +
            "<h3>Depositare in alto</h3>" +
            "<ul><li>avvicinarsi piano e fermarsi davanti allo scaffale;</li><li>sollevare con il montante <b>verticale</b>;</li><li>avanzare, depositare con delicatezza, sfilare le forche e solo dopo abbassarle;</li><li>mai inclinare in avanti il montante con il carico in alto.</li></ul>",
          ricorda: [
            "Carico centrato, contro il dorso, sollevato a carrello fermo.",
            "In marcia forche a circa 15 cm e montante indietro.",
            "In alto si lavora con il montante verticale."
          ]
        },
        {
          titolo: "Circolare in magazzino",
          sintesi: "Velocità, incroci, visibilità, rampe",
          html:
            "<ul><li>Rispettare le <b>regole di circolazione</b> dell'azienda: percorsi, sensi di marcia, velocità e precedenze indicate dalla segnaletica.</li>" +
            "<li><b>Velocità</b> sempre adeguata a spazi, pavimento, carico e presenza di persone; lo spazio di frenata cresce molto con la velocità.</li>" +
            "<li>Agli <b>incroci</b> e nei punti ciechi: rallentare, suonare il clacson, passare solo se è libero.</li>" +
            "<li>Se il carico <b>copre la visuale</b>: procedere in retromarcia guardando nella direzione di marcia o farsi guidare da un segnalatore a terra.</li>" +
            "<li>Niente <b>cellulare</b> durante la guida.</li>" +
            "<li>Su pavimenti sconnessi, bagnati o all'aperto con pioggia: velocità ridotta e carico basso.</li></ul>" +
            "<h3>Le rampe</h3>" +
            "<ul><li>con il carico, il carico sta sempre <b>a monte</b>: in salita si va in avanti, in discesa in retromarcia;</li><li>a vuoto, al contrario, le forche stanno a valle;</li><li>non si sterza e non si gira sulla rampa; il carico resta basso e inclinato all'indietro.</li></ul>",
          ricorda: [
            "Carico che copre la vista: retromarcia o segnalatore.",
            "In rampa con il carico: carico sempre a monte.",
            "Mai sterzare su una pendenza."
          ]
        },
        {
          titolo: "Persone, pedoni e parcheggio",
          sintesi: "Cosa non si fa mai con il carrello",
          html:
            "<h3>Persone</h3>" +
            "<ul><li><b>Vietato sollevare persone</b> sulle forche o su pallet: servono attrezzature costruite e certificate per questo.</li>" +
            "<li>Vietato trasportare passeggeri, salvo posto apposito previsto dal costruttore.</li>" +
            "<li>Pedoni: percorsi separati, attenzione agli incroci, mai nessuno sotto il carico.</li></ul>" +
            "<h3>Salire e scendere</h3>" +
            "<p>Si usano gradino e maniglia, con tre punti di appoggio; non si salta giù.</p>" +
            "<h3>Usi non previsti</h3>" +
            "<p>Il carrello non si usa per trainare, spingere o come gru, se il costruttore non lo prevede.</p>" +
            "<h3>Parcheggio</h3>" +
            "<ul><li>forche <b>appoggiate a terra</b> e leggermente inclinate in avanti;</li><li>freno di stazionamento inserito;</li><li>motore spento e <b>chiave tolta</b>;</li><li>mai davanti a uscite di emergenza, estintori, quadri elettrici o sulle vie di passaggio.</li></ul>",
          ricorda: [
            "Mai persone sulle forche.",
            "Parcheggio: forche a terra, freno, chiave tolta.",
            "Uscite, estintori e quadri sempre liberi."
          ]
        }
      ]
    },
    {
      titolo: "Rischi, manutenzione ed emergenze",
      icona: "🛡️",
      descrizione: "Ribaltamento, energia, manutenzione, incendio.",
      schede: [
        {
          titolo: "Se il carrello si ribalta",
          sintesi: "Il comportamento che salva la vita",
          html:
            "<p>La causa più frequente di morte nei ribaltamenti è il conducente che <b>salta giù</b> e viene schiacciato dal montante o dal tettuccio.</p>" +
            "<p>Con la <b>cintura allacciata</b> (o la cabina chiusa):</p>" +
            "<ul><li><b>restare seduti</b>;</li><li>tenersi forte al volante;</li><li>puntare i piedi;</li><li>inclinarsi dalla parte <b>opposta</b> al ribaltamento.</li></ul>" +
            "<p>Per questo la cintura va allacciata <b>sempre</b>, quando il carrello ne è dotato.</p>",
          ricorda: [
            "Non saltare mai giù.",
            "Seduti, mani sul volante, piedi puntati, corpo dalla parte opposta.",
            "Cintura sempre allacciata."
          ]
        },
        {
          titolo: "Batterie, GPL e gas di scarico",
          sintesi: "I rischi legati all'alimentazione",
          html:
            "<h3>Batterie al piombo</h3>" +
            "<ul><li>durante la carica si sviluppa <b>idrogeno</b>, infiammabile ed esplosivo;</li><li>la ricarica si fa in un'<b>area dedicata, ventilata e segnalata</b>, lontano da fiamme e scintille, senza fumare;</li><li>l'elettrolito è <b>acido</b>: servono guanti, occhiali e grembiule, e un lavaocchi vicino.</li></ul>" +
            "<h3>Bombole GPL</h3>" +
            "<ul><li>si cambiano all'aperto o in zona ventilata, a motore spento, senza fiamme;</li><li>dopo il montaggio si verifica che non ci siano perdite;</li><li>il GPL è più pesante dell'aria e si accumula in basso.</li></ul>" +
            "<h3>Gas di scarico</h3>" +
            "<p>I motori diesel e GPL producono <b>monossido di carbonio</b>, inodore e pericoloso. In ambienti chiusi servono carrelli elettrici o una ventilazione adeguata.</p>" +
            "<h3>Vibrazioni</h3>" +
            "<p>Le vibrazioni al corpo intero (Titolo VIII D.Lgs. 81/2008) si riducono con sedile ammortizzato e regolato, pavimenti in buono stato e velocità adeguata.</p>",
          ricorda: [
            "Ricarica: zona ventilata, niente fiamme, DPI contro l'acido.",
            "GPL: motore spento, niente fiamme, controllo delle perdite.",
            "Al chiuso meglio i carrelli elettrici."
          ]
        },
        {
          titolo: "Manutenzione e modifiche",
          sintesi: "Cosa può fare e cosa non deve fare il carrellista",
          html:
            "<ul><li>La manutenzione si fa secondo il <b>manuale del fabbricante</b> e va <b>registrata</b>: è responsabilità del datore di lavoro.</li>" +
            "<li>Ricambi <b>idonei</b>, montati da personale competente.</li>" +
            "<li>Dopo un urto forte o un incidente il carrello va <b>controllato da un tecnico</b> prima di tornare al lavoro.</li>" +
            "<li>È vietato modificare il carrello o <b>disattivare</b> i dispositivi di sicurezza (sensore di presenza, limitatori, cicalino).</li>" +
            "<li>Se il carrello urta una scaffalatura, si segnala: il montante dello scaffale può essersi danneggiato.</li></ul>",
          ricorda: [
            "Manutenzione secondo il fabbricante e registrata.",
            "Dopo un incidente, verifica tecnica prima di ripartire.",
            "Mai manomettere i dispositivi di sicurezza."
          ]
        },
        {
          titolo: "Incendio ed emergenze",
          sintesi: "Come comportarsi",
          html:
            "<ul><li>Se c'è un <b>pericolo grave e immediato</b> il carrellista può interrompere il lavoro e allontanarsi senza subire conseguenze (art. 44).</li>" +
            "<li>Incendio nella zona di ricarica: allontanarsi, <b>dare l'allarme</b>, seguire il piano di emergenza; <b>mai acqua</b> su impianti elettrici e batterie.</li>" +
            "<li>Principio d'incendio sul carrello: se si è formati e in sicurezza, estintore a <b>polvere o CO₂</b>; altrimenti evacuare.</li>" +
            "<li>Mai parcheggiare il carrello davanti a uscite di emergenza, estintori o idranti.</li></ul>",
          ricorda: [
            "Prima la propria sicurezza e l'allarme.",
            "Niente acqua su parti elettriche.",
            "Vie di fuga ed estintori sempre liberi."
          ]
        }
      ]
    }
  ]
};
