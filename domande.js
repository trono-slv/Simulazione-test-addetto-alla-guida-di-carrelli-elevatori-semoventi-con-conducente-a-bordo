/* © Dott. Salvatore Trono — Tutti i diritti riservati. Riproduzione vietata (L. 633/1941).
   Banca dati: Addetto alla conduzione di carrelli elevatori semoventi con conducente a bordo.
   Regola: in ogni domanda la risposta GIUSTA è sempre la prima; il programma mescola l'ordine. */
window.QUIZ = {
  titolo: "Carrelli elevatori — Test di autovalutazione",
  sottotitolo: "Addetti alla conduzione di carrelli elevatori semoventi con conducente a bordo · Art. 73 D.Lgs. 81/2008 e Accordo Stato-Regioni 17 aprile 2025",
  area: "sicurezza",
  etichettaArea: "Sicurezza",
  qualifica: "Formatore · Sicurezza sul lavoro",
  numeroDomande: 20,
  minuti: 25,
  soglia: 70,
  teoria: "teoria.html",
  collegamenti: [
    { icona: "📝", titolo: "Test di formazione generale", testo: "La parte normativa di base del D.Lgs. 81/08", url: "https://trono-slv.github.io/test-SSL---BASE/" }
  ],
  nota: "Test didattico di autovalutazione: non sostituisce il corso di abilitazione né la sua verifica finale teorica e pratica.",
  domande: [
    /* ===== Normativa e abilitazione ===== */
    { d: "Quale articolo del D.Lgs. 81/2008 prevede la formazione specifica e l'abilitazione per chi usa attrezzature che richiedono conoscenze particolari?",
      r: ["L'art. 73", "L'art. 18", "L'art. 36", "L'art. 41"],
      s: "L'art. 73 obbliga il datore di lavoro a informare, formare e addestrare gli operatori; il comma 5 prevede l'abilitazione per attrezzature come i carrelli elevatori.",
      rif: "Art. 73, comma 5 D.Lgs. 81/2008" },

    { d: "Quale accordo stabilisce oggi durata e contenuti del corso per carrellisti?",
      r: ["L'Accordo Stato-Regioni del 17 aprile 2025, in vigore dal 24 maggio 2025",
          "La Legge 626 del 1994",
          "Il Codice della strada",
          "Un regolamento interno di ogni azienda"],
      s: "L'Accordo del 2025 ha unificato tutti i corsi sulla sicurezza, compresi quelli per le attrezzature che prima erano regolati dall'Accordo del 22 febbraio 2012.",
      rif: "Accordo Stato-Regioni 17/04/2025 (Rep. atti n. 59/CSR)" },

    { d: "Quanto dura il corso base per carrelli industriali semoventi con conducente a bordo?",
      r: ["12 ore, tra teoria e pratica, più la verifica finale", "4 ore solo teoriche", "1 ora pratica", "40 ore"],
      s: "Il corso comprende un modulo giuridico-normativo, uno tecnico e uno pratico, con verifiche finali.",
      rif: "Accordo Stato-Regioni 17/04/2025" },

    { d: "Com'è strutturato il corso di abilitazione per carrellisti?",
      r: ["Modulo normativo, modulo tecnico e modulo pratico, con verifica teorica e prova pratica",
          "Solo la lettura del manuale d'uso",
          "Solo una prova pratica senza teoria",
          "Solo un video su internet"],
      s: "Per ottenere l'attestato bisogna superare sia la verifica teorica sia la prova pratica su un carrello della categoria.",
      rif: "Accordo Stato-Regioni 17/04/2025" },

    { d: "Ogni quanto va aggiornata l'abilitazione alla conduzione dei carrelli elevatori?",
      r: ["Ogni 5 anni, con un corso di aggiornamento", "Ogni anno", "Mai, vale per sempre", "Solo dopo un incidente"],
      s: "Senza l'aggiornamento quinquennale l'abilitazione non è più valida.",
      rif: "Accordo Stato-Regioni 17/04/2025" },

    { d: "L'attestato di abilitazione per carrelli elevatori:",
      r: ["È personale e nominativo, e vale su tutto il territorio nazionale",
          "Appartiene all'azienda e si può prestare ai colleghi",
          "Vale solo nell'azienda in cui è stato rilasciato",
          "Vale solo nella regione dove si è fatto il corso"],
      s: "L'attestato segue la persona; il nuovo datore di lavoro deve comunque informarla e addestrarla sui mezzi e sui luoghi della propria azienda.",
      rif: "Art. 73 D.Lgs. 81/2008 · Accordo Stato-Regioni" },

    { d: "Quale di queste attrezzature NON richiede l'abilitazione prevista dall'art. 73, comma 5?",
      r: ["Il transpallet manuale", "Il carrello elevatore frontale", "La piattaforma di lavoro elevabile", "La gru a torre"],
      s: "Per il transpallet manuale bastano informazione, formazione e addestramento sull'uso corretto.",
      rif: "Art. 73 D.Lgs. 81/2008" },

    { d: "Un carrellista già abilitato viene assunto in una nuova azienda. Può guidare subito?",
      r: ["Solo dopo la verifica dell'attestato e un addestramento sui mezzi, sui luoghi e sulle procedure della nuova azienda",
          "Sì, basta che firmi il DVR",
          "Sì, perché l'esperienza vale più del corso",
          "No, deve rifare tutto il corso da capo"],
      s: "L'abilitazione resta valida, ma ogni azienda ha mezzi, percorsi e regole diverse che vanno spiegati e provati.",
      rif: "Artt. 36 e 73 D.Lgs. 81/2008" },

    { d: "Prima di usare un modello di carrello diverso da quello abituale, il carrellista deve:",
      r: ["Ricevere informazione e addestramento su quel modello", "Provarlo da solo in un corridoio", "Chiedere a un collega come si guida", "Guidarlo solo più piano"],
      s: "Comandi, portata e dispositivi di sicurezza cambiano da un modello all'altro.",
      rif: "Art. 73 D.Lgs. 81/2008" },

    { d: "Il carrello elevatore, per la legge, è:",
      r: ["Un'attrezzatura di lavoro", "Un dispositivo di protezione individuale", "Un impianto fisso", "Un veicolo per il trasporto di persone"],
      s: "Come attrezzatura di lavoro deve essere conforme, idonea all'uso e mantenuta in sicurezza dal datore di lavoro.",
      rif: "Artt. 69 e 70 D.Lgs. 81/2008" },

    /* ===== Responsabilità ===== */
    { d: "Chi deve garantire che il carrello sia sempre in buono stato e sottoposto a manutenzione?",
      r: ["Il datore di lavoro", "Il carrellista, a sue spese", "L'RLS", "Il cliente che riceve la merce"],
      s: "Il datore di lavoro deve far eseguire la manutenzione secondo il fabbricante e tenerne traccia.",
      rif: "Art. 71, comma 4 D.Lgs. 81/2008" },

    { d: "Il datore di lavoro può far guidare il carrello a un lavoratore:",
      r: ["Solo se è formato, abilitato e autorizzato", "Se ha la patente dell'auto", "Se è maggiorenne", "Se dice di saperlo guidare"],
      s: "Formazione, abilitazione e autorizzazione del datore di lavoro sono tutte necessarie.",
      rif: "Artt. 71 e 73 D.Lgs. 81/2008" },

    { d: "Il preposto vede un carrellista che guida con le forche alte. Che cosa deve fare?",
      r: ["Intervenire subito per far correggere la manovra e, se continua, interrompere l'attività",
          "Annotarlo e parlarne alla riunione annuale",
          "Far finta di niente se non ci sono pedoni",
          "Guidare lui al posto del carrellista"],
      s: "Il preposto deve vigilare e, in caso di comportamento pericoloso che persiste, fermare il lavoro.",
      rif: "Art. 19 D.Lgs. 81/2008" },

    { d: "Quale obbligo ha il carrellista?",
      r: ["Usare il carrello come insegnato nella formazione e seguire le istruzioni ricevute",
          "Modificare il carrello se lo ritiene utile",
          "Far guidare il carrello a un collega non abilitato",
          "Togliere i dispositivi di sicurezza che rallentano il lavoro"],
      s: "Il lavoratore risponde anche personalmente se non rispetta istruzioni e procedure.",
      rif: "Art. 20 D.Lgs. 81/2008" },

    { d: "Dove va valutato il rischio di interferenza tra carrelli e pedoni?",
      r: ["Nel documento di valutazione dei rischi (DVR) dell'azienda", "Nel libretto del carrello", "Nel contratto di lavoro", "Nella busta paga"],
      s: "Nel DVR si stabiliscono percorsi, velocità, segnaletica e regole di circolazione.",
      rif: "Artt. 17 e 28 D.Lgs. 81/2008" },

    { d: "Far guidare il carrello a un lavoratore non formato espone il datore di lavoro a:",
      r: ["Sanzioni penali e, in caso di infortunio, gravi responsabilità", "Nessuna conseguenza", "Solo un richiamo verbale", "Una multa al lavoratore"],
      s: "La mancata formazione è sanzionata penalmente ed è un elemento centrale nelle indagini dopo un infortunio.",
      rif: "Art. 55 D.Lgs. 81/2008" },

    /* ===== Stabilità ===== */
    { d: "Che cos'è il «triangolo di stabilità» del carrello?",
      r: ["L'area dentro cui deve restare il baricentro di carrello e carico perché il mezzo non si ribalti",
          "Il cartello triangolare di pericolo",
          "L'angolo massimo di sterzata",
          "La zona in cui si parcheggia"],
      s: "Il triangolo ha i vertici nelle due ruote anteriori e nel perno dell'assale posteriore: se il baricentro esce, il carrello si ribalta.",
      rif: "Manuale d'uso e formazione tecnica" },

    { d: "A che cosa serve il contrappeso posteriore del carrello frontale?",
      r: ["A bilanciare il carico sulle forche e garantire la stabilità in avanti", "A rendere il carrello più veloce", "A proteggere il conducente dalla pioggia", "A trainare rimorchi"],
      s: "Carrello e carico funzionano come una bilancia con il fulcro sulle ruote anteriori.",
      rif: "Manuale d'uso e formazione tecnica" },

    { d: "Come cambia il baricentro dell'insieme carrello-carico?",
      r: ["In base al peso e all'altezza del carico e alla sua distanza dal montante", "In base alla marca del carrello", "In base al colore della vernice", "Non cambia mai"],
      s: "Più il carico è pesante, alto e lontano, più il baricentro si sposta in avanti e in alto e la stabilità diminuisce.",
      rif: "Manuale d'uso e formazione tecnica" },

    { d: "Che cosa succede se si supera la portata del carrello?",
      r: ["Il carrello può ribaltarsi in avanti e le sue strutture possono cedere", "Aumenta la stabilità", "Consuma solo un po' di più", "Nulla, c'è sempre un margine"],
      s: "Il sovraccarico è vietato: la portata indicata dal costruttore è un limite, non un consiglio.",
      rif: "Art. 71 D.Lgs. 81/2008 · manuale d'uso" },

    { d: "Dove si legge la portata del carrello?",
      r: ["Sulla targhetta di portata (diagramma di carico) applicata dal costruttore", "Sul libretto di circolazione dell'auto", "Sul DVR", "Si stima a occhio"],
      s: "Il diagramma indica il carico massimo in base all'altezza di sollevamento e al baricentro del carico.",
      rif: "Art. 70 D.Lgs. 81/2008 · manuale d'uso" },

    { d: "Sulla targhetta c'è scritto «1.800 kg a 500 mm». Che cosa indicano i 500 mm?",
      r: ["La distanza tra il dorso delle forche e il baricentro del carico", "La lunghezza delle forche", "L'altezza da terra delle forche", "La larghezza del carrello"],
      s: "Se il baricentro del carico è più lontano dei 500 mm indicati, la portata reale si riduce.",
      rif: "Manuale d'uso e diagramma di carico" },

    { d: "Un carico sbilanciato lateralmente sulle forche:",
      r: ["Riduce la stabilità laterale e aumenta il rischio di ribaltamento", "Migliora la stabilità", "Non ha effetti", "Aumenta la portata"],
      s: "Il carico va centrato sulle forche e spinto fino al dorso.",
      rif: "Manuale d'uso e formazione tecnica" },

    { d: "Qual è una causa frequente di ribaltamento laterale?",
      r: ["Una curva presa troppo veloce, soprattutto con il carico alto", "Usare il lampeggiante", "Guidare con il carico basso", "Viaggiare a vuoto lentamente"],
      s: "In curva la forza centrifuga spinge il baricentro fuori dal triangolo di stabilità.",
      rif: "Formazione tecnica" },

    { d: "Quale combinazione è la più pericolosa?",
      r: ["Carico instabile e alto, in una curva stretta fatta velocemente", "Carico basso e centrato in una curva ampia", "Carrello vuoto che procede piano", "Carico centrato con velocità ridotta"],
      s: "Altezza, velocità e curva stretta si sommano e fanno uscire il baricentro dal triangolo di stabilità.",
      rif: "Formazione tecnica" },

    { d: "Guidare con le forche sollevate:",
      r: ["Alza il baricentro e aumenta il rischio di ribaltamento", "Migliora la visibilità e la sicurezza", "Non cambia nulla", "Riduce i consumi"],
      s: "In marcia le forche devono stare basse, sia con il carico sia a vuoto.",
      rif: "Formazione tecnica" },

    /* ===== Tecnica di guida ===== */
    { d: "A che altezza vanno tenute le forche durante la marcia?",
      r: ["Basse, a circa 15 cm da terra, con il montante leggermente inclinato all'indietro",
          "Il più in alto possibile",
          "Strisciando sul pavimento",
          "A metà altezza del montante"],
      s: "Così si evita di urtare il pavimento e si mantiene basso il baricentro.",
      rif: "Manuale d'uso e formazione tecnica" },

    { d: "Il carico è così voluminoso da coprire la visuale davanti. Come si procede?",
      r: ["In retromarcia, guardando nella direzione di marcia, o con l'aiuto di un segnalatore a terra",
          "In avanti, sporgendosi dal posto di guida",
          "Più veloci, per liberare prima il corridoio",
          "A zig-zag per vedere ai lati"],
      s: "Non si guida mai «alla cieca»: se nemmeno la retromarcia basta, serve una persona che guidi da terra.",
      rif: "Formazione tecnica" },

    { d: "Su una rampa, con il carrello carico, come si procede?",
      r: ["Con il carico sempre a monte: in salita in avanti, in discesa in retromarcia",
          "Con il carico sempre a valle",
          "Di traverso rispetto alla pendenza",
          "In folle per non sforzare il motore"],
      s: "Con il carico a monte non scivola dalle forche e il carrello non si ribalta in avanti. Sulle rampe non si sterza e non si gira.",
      rif: "Manuale d'uso e formazione tecnica" },

    { d: "Sulle pendenze, il carico va tenuto:",
      r: ["Basso e inclinato all'indietro", "Alto per non toccare la rampa", "Inclinato in avanti", "Spostato da un lato"],
      s: "Su una pendenza il baricentro si sposta: tenerlo basso e verso il conducente aumenta la stabilità.",
      rif: "Formazione tecnica" },

    { d: "Agli incroci e nei punti senza visibilità il carrellista deve:",
      r: ["Rallentare, segnalare con il clacson e procedere solo se il passaggio è libero", "Accelerare", "Procedere senza segnalare", "Spegnere il lampeggiante"],
      s: "La maggior parte degli investimenti avviene agli incroci e nelle uscite dalle corsie.",
      rif: "Formazione tecnica" },

    { d: "Come si solleva correttamente un carico?",
      r: ["Con movimenti graduali e controllati, a carrello fermo", "Con movimenti bruschi per fare prima", "Sollevando mentre si sterza", "Con il montante inclinato in avanti durante la marcia"],
      s: "Sollevare in marcia o con scatti fa oscillare il carico e sposta il baricentro.",
      rif: "Manuale d'uso" },

    { d: "Come si deposita un carico su uno scaffale alto?",
      r: ["Ci si avvicina piano con il montante verticale, si deposita con delicatezza e si sfilano le forche prima di abbassarle",
          "Si inclina in avanti e si lascia cadere il pallet",
          "Si alza il carico mentre il carrello è ancora in movimento",
          "Si spinge il pallet contro lo scaffale per sistemarlo"],
      s: "Il montante inclinato in avanti con il carico in alto è una delle manovre più pericolose.",
      rif: "Manuale d'uso e formazione tecnica" },

    { d: "Un pallet è rotto e la merce sporge. Che cosa si fa?",
      r: ["Si sistema l'unità di carico in modo sicuro prima di movimentarla", "Si inforca solo per metà", "Si procede molto piano", "Si solleva più in alto"],
      s: "Un carico instabile può cadere sul conducente o su chi è vicino.",
      rif: "Art. 20 D.Lgs. 81/2008" },

    { d: "Su un pavimento sconnesso è corretto:",
      r: ["Procedere lentamente con il carico basso", "Accelerare per superare gli ostacoli", "Alzare il carico per non urtare", "Sterzare bruscamente"],
      s: "Buche e dislivelli fanno oscillare il carrello: velocità ridotta e carico basso limitano il rischio.",
      rif: "Formazione tecnica" },

    { d: "Lo spazio necessario per fermare il carrello dipende soprattutto da:",
      r: ["Velocità, peso, aderenza del pavimento e stato dei freni", "Solo dal tipo di batteria", "Solo dal freno di stazionamento", "Dal colore dei pneumatici"],
      s: "A velocità doppia lo spazio di frenata aumenta molto di più del doppio: per questo la velocità va sempre adeguata.",
      rif: "Formazione tecnica" },

    { d: "In uno spazio stretto, tra scaffali e merci, il carrellista deve:",
      r: ["Fare manovre lente controllando continuamente gli ingombri", "Mantenere una velocità alta e costante", "Alzare le forche per vedere meglio", "Sterzare bruscamente"],
      s: "Gli urti contro le scaffalature possono danneggiare i montanti e provocare crolli.",
      rif: "Formazione tecnica" },

    { d: "All'aperto, con pioggia o pavimento bagnato, l'operatore deve:",
      r: ["Ridurre la velocità e adeguare la guida alle condizioni", "Mantenere la stessa velocità", "Accelerare per finire prima", "Spegnere le luci"],
      s: "L'aderenza diminuisce e lo spazio di frenata aumenta.",
      rif: "Formazione tecnica" },

    { d: "Durante la guida si può usare il telefono cellulare?",
      r: ["No: distrae e aumenta il rischio di incidenti", "Sì, con l'auricolare", "Sì, se la chiamata è breve", "Sì, a bassa velocità"],
      s: "Per telefonare ci si ferma in sicurezza, con il carrello parcheggiato correttamente.",
      rif: "Art. 20 D.Lgs. 81/2008" },

    { d: "Si possono far passare persone sotto un carico sollevato?",
      r: ["No: l'area sotto il carico va tenuta libera e interdetta", "Sì, se passano in fretta", "Sì, dopo averle avvisate a voce", "Sì, se il carico è leggero"],
      s: "Il carico può cadere: nessuno deve sostare o transitare sotto le forche alzate.",
      rif: "Allegato VI D.Lgs. 81/2008" },

    { d: "Il carrello elevatore si può usare come gru, per trainare o per spingere altri mezzi?",
      r: ["Solo se il costruttore lo prevede, con le attrezzature e le istruzioni previste", "Sì, sempre", "Sì, se il carrellista è esperto", "Sì, se non c'è nessuno intorno"],
      s: "Ogni attrezzatura va usata solo per gli usi previsti dal fabbricante.",
      rif: "Art. 71 D.Lgs. 81/2008" },

    /* ===== Sicurezza del conducente e delle persone ===== */
    { d: "La cintura di sicurezza del carrello va allacciata:",
      r: ["Sempre, quando il carrello ne è dotato", "Solo all'aperto", "Solo con carichi pesanti", "Mai, rallenta il lavoro"],
      s: "In caso di ribaltamento la cintura trattiene il conducente nella cabina di protezione.",
      rif: "Allegato VI D.Lgs. 81/2008" },

    { d: "Il carrello si sta ribaltando di lato. Che cosa deve fare il conducente?",
      r: ["Restare seduto con la cintura, tenersi al volante, puntare i piedi e inclinarsi dalla parte opposta",
          "Saltare giù dal lato verso cui cade",
          "Alzarsi in piedi",
          "Lasciare il volante e sganciare la cintura"],
      s: "Chi salta giù rischia di finire schiacciato dal montante o dal tettuccio: è la causa più frequente di morte.",
      rif: "Formazione tecnica" },

    { d: "Si può sollevare una persona sulle forche o su un pallet?",
      r: ["No: si usano solo attrezzature costruite e certificate per sollevare persone", "Sì, per lavori brevi", "Sì, se il collega si tiene", "Sì, se il carrello va piano"],
      s: "Il carrello non è un'attrezzatura per sollevare persone. Esistono cestelli o piattaforme solo se previsti dal costruttore e conformi.",
      rif: "Allegato VI D.Lgs. 81/2008" },

    { d: "Si possono trasportare colleghi sul carrello, ad esempio in piedi sul gradino?",
      r: ["No, salvo che il carrello abbia un posto apposito previsto dal costruttore", "Sì, per brevi tratti", "Sì, se si tengono", "Sì, a fine turno"],
      s: "Un passeggero può cadere ed essere investito, e disturba la guida.",
      rif: "Allegato VI D.Lgs. 81/2008" },

    { d: "Come si sale correttamente sul carrello?",
      r: ["Usando il gradino e la maniglia, con tre punti di appoggio", "Saltando direttamente sul sedile", "Arrampicandosi sul montante", "Salendo dal contrappeso"],
      s: "Le cadute salendo o scendendo dal carrello sono frequenti e spesso sottovalutate.",
      rif: "Manuale d'uso" },

    { d: "A che cosa serve il lampeggiante del carrello?",
      r: ["A segnalare a pedoni e colleghi che il mezzo è in movimento", "A illuminare il magazzino", "A far andare più veloce il carrello", "A ridurre i consumi"],
      s: "Lampeggiante, luci e cicalino di retromarcia rendono il carrello visibile e udibile.",
      rif: "Formazione tecnica" },

    { d: "Il cicalino di retromarcia non funziona. Che cosa fa il carrellista?",
      r: ["Lo segnala subito e segue le istruzioni ricevute prima di usare il carrello",
          "Guida con più attenzione e non dice niente",
          "Lo segnala solo se ci sono pedoni",
          "Lo ripara da solo"],
      s: "Un dispositivo di sicurezza guasto va segnalato: il carrello può essere usato solo se lo decide chi è responsabile.",
      rif: "Art. 20 D.Lgs. 81/2008" },

    { d: "Si può disattivare il sensore di presenza dell'operatore sul sedile perché «blocca il lavoro»?",
      r: ["No, è vietato manomettere i dispositivi di sicurezza", "Sì, per le urgenze", "Sì, temporaneamente", "Sì, se lo fa il carrellista più esperto"],
      s: "Se il dispositivo dà problemi va verificato da un tecnico autorizzato.",
      rif: "Art. 20, comma 2, lett. f) D.Lgs. 81/2008" },

    { d: "Quando il conducente scende dal carrello, che cosa deve fare?",
      r: ["Abbassare le forche a terra, mettere il freno di stazionamento, spegnere e togliere la chiave",
          "Lasciare le forche alzate per ripartire prima",
          "Lasciare il motore acceso",
          "Fermarsi davanti a un'uscita di emergenza"],
      s: "Così nessuno può usarlo senza autorizzazione e le forche non diventano un ostacolo.",
      rif: "Manuale d'uso" },

    { d: "Le forche, a carrello fermo e parcheggiato, devono essere:",
      r: ["Appoggiate a terra, con le punte inclinate verso il pavimento", "Sollevate a mezz'aria", "All'altezza delle ginocchia", "Alzate al massimo"],
      s: "Forche sollevate sono un pericolo di urto e di inciampo per chi passa.",
      rif: "Manuale d'uso" },

    /* ===== Controlli e manutenzione ===== */
    { d: "Che cosa deve fare il carrellista prima di iniziare il turno?",
      r: ["Un controllo visivo e funzionale di freni, sterzo, clacson, luci, forche, catene e perdite",
          "Controllare solo il carburante",
          "Nulla, se il carrello ha lavorato il giorno prima",
          "Solo pulire la cabina"],
      s: "Il controllo pre-uso, seguendo la lista del fabbricante, permette di fermare subito un mezzo difettoso.",
      rif: "Art. 71 D.Lgs. 81/2008 · manuale d'uso" },

    { d: "Dove si trovano le istruzioni per usare e controllare correttamente il carrello?",
      r: ["Nel manuale d'uso e manutenzione del fabbricante", "Nel DVR", "Nell'attestato del corso", "Nel registro delle presenze"],
      s: "Il manuale deve essere disponibile e il carrellista deve conoscerne le parti che lo riguardano.",
      rif: "Artt. 70 e 71 D.Lgs. 81/2008" },

    { d: "Lo sterzo non risponde bene. Che cosa si fa?",
      r: ["Si mette il carrello fuori servizio e lo si segnala", "Si finisce il turno guidando piano", "Si compensa usando il freno", "Si prova a ripararlo"],
      s: "Un carrello con sterzo o freni difettosi non deve circolare.",
      rif: "Art. 71 D.Lgs. 81/2008" },

    { d: "Durante la marcia si sente una vibrazione anomala. Che cosa fa il carrellista?",
      r: ["Si ferma in sicurezza e segnala subito il problema", "Prosegue fino a fine turno", "Accelera per stabilizzare il mezzo", "Rallenta e non dice niente"],
      s: "Una vibrazione anomala può indicare guasti a ruote, catene o montante.",
      rif: "Art. 20 D.Lgs. 81/2008" },

    { d: "La manutenzione del carrello va fatta:",
      r: ["Secondo le indicazioni del fabbricante e registrata", "Solo quando si rompe", "Quando lo decide il carrellista", "Una volta ogni dieci anni"],
      s: "La registrazione dimostra che il mezzo è stato mantenuto in condizioni di sicurezza.",
      rif: "Art. 71, comma 4 D.Lgs. 81/2008" },

    { d: "I pezzi di ricambio del carrello devono essere:",
      r: ["Idonei e conformi alle indicazioni del fabbricante, montati da personale competente", "I più economici disponibili", "Adattati dall'operatore", "Sostituiti con il motore acceso"],
      s: "Ricambi non idonei possono alterare portata, freni o stabilità.",
      rif: "Art. 71 D.Lgs. 81/2008" },

    { d: "Montare sul carrello un'attrezzatura non prevista dal costruttore (ad esempio prolunghe delle forche):",
      r: ["Cambia le caratteristiche di sicurezza e la portata: serve la verifica e l'autorizzazione del costruttore",
          "Migliora sempre le prestazioni",
          "Non cambia nulla",
          "È consentito se lo decide il carrellista"],
      s: "Ogni accessorio modifica il baricentro e quindi la portata: il diagramma di carico va aggiornato.",
      rif: "Art. 71 D.Lgs. 81/2008 · manuale d'uso" },

    { d: "Dopo un urto forte o un incidente, il carrello:",
      r: ["Va controllato da un tecnico prima di essere usato di nuovo", "Può tornare subito al lavoro", "Va solo lavato", "Va guidato più piano per qualche giorno"],
      s: "Danni non visibili a montante, catene o forche possono provocare cedimenti improvvisi.",
      rif: "Art. 71 D.Lgs. 81/2008" },

    { d: "Durante una manovra il carrello urta una scaffalatura. Che cosa si fa?",
      r: ["Si segnala subito e si fa verificare la struttura prima di riprendere", "Si riprende il lavoro se non si vede nulla", "Si raddrizza lo scaffale a mano", "Si nasconde il danno"],
      s: "Un montante deformato riduce molto la portata della scaffalatura e può farla crollare.",
      rif: "Art. 20 D.Lgs. 81/2008 · UNI EN 15635" },

    /* ===== Ambiente, energia, emergenze ===== */
    { d: "Dove vanno ricaricate le batterie dei carrelli elettrici?",
      r: ["In un'area dedicata, ventilata e segnalata, lontano da fiamme e scintille", "In qualsiasi punto del magazzino", "In ufficio", "Vicino al locale caldaia"],
      s: "Durante la carica si sviluppa idrogeno, un gas infiammabile ed esplosivo.",
      rif: "Formazione tecnica · manuale della batteria" },

    { d: "Qual è il rischio principale durante la ricarica delle batterie al piombo?",
      r: ["Lo sviluppo di idrogeno che può incendiarsi o esplodere", "L'emissione di monossido di carbonio", "Il congelamento dell'acido", "Il rumore eccessivo"],
      s: "Nel locale di ricarica: niente fiamme libere né fumo, ventilazione, DPI contro l'acido e lavaocchi.",
      rif: "Formazione tecnica" },

    { d: "In un magazzino chiuso, perché si preferiscono i carrelli elettrici?",
      r: ["Perché non producono gas di scarico come il monossido di carbonio", "Perché sono più rumorosi", "Perché non servono controlli", "Perché si possono guidare senza corso"],
      s: "I motori diesel e a gas in ambienti chiusi richiedono una ventilazione adeguata.",
      rif: "Titolo IX D.Lgs. 81/2008" },

    { d: "Quando si sostituisce la bombola GPL di un carrello, che cosa si deve fare?",
      r: ["Operare all'aperto o in area ventilata, a motore spento, senza fiamme, controllando che non ci siano perdite",
          "Accendere subito il motore per provarla",
          "Lavorare vicino a una fonte di calore",
          "Usare attrezzi improvvisati per stringere il raccordo"],
      s: "Il GPL è più pesante dell'aria e si accumula in basso: una perdita può incendiarsi.",
      rif: "Manuale d'uso e formazione tecnica" },

    { d: "Le vibrazioni trasmesse al corpo intero del carrellista sono valutate:",
      r: ["Secondo il Titolo VIII del D.Lgs. 81/2008", "Secondo il Codice della strada", "Non vanno valutate", "Solo dal medico di famiglia"],
      s: "Sedile ammortizzato e regolato, pavimenti in buono stato e velocità adeguata riducono le vibrazioni.",
      rif: "Titolo VIII, Capo III D.Lgs. 81/2008" },

    { d: "A che cosa serve la segnaletica orizzontale (strisce a terra) nel magazzino?",
      r: ["A separare i percorsi pedonali da quelli dei mezzi e a delimitare le aree", "A decorare il pavimento", "A indicare i turni di lavoro", "A indicare dove fumare"],
      s: "Percorsi separati sono la misura più efficace contro gli investimenti.",
      rif: "Titolo V D.Lgs. 81/2008" },

    { d: "Chi stabilisce le regole di circolazione dei carrelli in azienda (percorsi, velocità, precedenze)?",
      r: ["Il datore di lavoro, in base alla valutazione dei rischi", "Ogni carrellista da solo", "I clienti", "Nessuno: si va a buon senso"],
      s: "Le regole vanno scritte, segnalate e spiegate a carrellisti e pedoni.",
      rif: "Artt. 18 e 28 D.Lgs. 81/2008" },

    { d: "L'illuminazione di una zona di lavoro è insufficiente. Che cosa si fa?",
      r: ["Si segnala e si aspetta che venga corretta prima di movimentare i carichi", "Si guida più veloce per uscire prima dalla zona", "Si ignora", "Si usa la torcia del telefono mentre si guida"],
      s: "Con poca luce aumentano urti, investimenti ed errori di inforcamento.",
      rif: "Allegato IV D.Lgs. 81/2008" },

    { d: "In caso di incendio nella zona di ricarica delle batterie, il carrellista deve:",
      r: ["Allontanarsi in sicurezza, dare l'allarme e seguire il piano di emergenza", "Continuare la ricarica", "Spegnere con l'acqua", "Intervenire a fine turno"],
      s: "Sugli impianti elettrici non si usa l'acqua; intervengono solo gli addetti formati, se possibile in sicurezza.",
      rif: "D.M. 2 settembre 2021" },

    { d: "Quale estintore si usa su un principio d'incendio di un carrello?",
      r: ["Un estintore adatto, a polvere o a CO₂", "Un secchio d'acqua", "Sabbia bagnata", "Nessuno: si lascia bruciare"],
      s: "Su parti elettriche e carburanti l'acqua è pericolosa; polvere e CO₂ sono gli estintori più diffusi per questi fuochi.",
      rif: "D.M. 2 settembre 2021" },

    { d: "Il carrellista ritiene che ci sia un pericolo grave e immediato. Può interrompere il lavoro?",
      r: ["Sì, e non può subire conseguenze per essersi allontanato dal pericolo", "No, deve finire il turno", "Solo con il permesso scritto del datore", "Solo se lo chiede un collega"],
      s: "Allontanarsi da un pericolo grave, immediato e inevitabile è un diritto tutelato.",
      rif: "Art. 44 D.Lgs. 81/2008" }
  ]
};
