import type { CourseModule } from "./types";

export const module2: CourseModule = {
  title: "Modulo 2 — Concetti SMC e ICT",
  summary: "Liquidità, order block, fair value gap, premium e discount: le definizioni operative, come si individuano e dove falliscono.",
  lessons: [
    {
      slug: "liquidita-e-stop-hunt",
      title: "Liquidità: buy-side, sell-side e sweep",
      summary: "Perché il prezzo tende a raggiungere i livelli dove si accumulano gli stop, e come si riconosce uno sweep.",
      minutes: 9,
      blocks: [
        { h: "Cos'è la liquidità", p: [
          "Per comprare o vendere una grande quantità serve qualcuno dall'altra parte. Gli ordini si concentrano in punti prevedibili: gli stop loss dei trader sono sopra i massimi recenti (per chi è short) e sotto i minimi recenti (per chi è long). Questi ordini sono 'liquidità': carburante per i grandi partecipanti che devono eseguire size importanti.",
          "È una spiegazione plausibile del perché il prezzo spesso 'va a prendere' i massimi e i minimi evidenti. È un'ipotesi, non una legge: ricordalo sempre."] },
        { h: "Buy-side e sell-side", ul: [
          "Buy-side liquidity: sopra i massimi (gli stop dei venditori e gli ordini di breakout dei compratori)",
          "Sell-side liquidity: sotto i minimi (gli stop dei compratori e gli ordini di breakout dei venditori)"] },
        { h: "Dove si accumula", ul: [
          "Equal highs e equal lows: due o più massimi (o minimi) quasi allo stesso livello",
          "Massimi e minimi del giorno, della settimana e del mese precedente",
          "Massimi e minimi delle sessioni (per esempio il range asiatico)",
          "Livelli tondi e trendline molto toccate"] },
        { h: "Lo sweep", p: [
          "Lo sweep (o 'stop hunt') avviene quando il prezzo supera un livello di liquidità con lo stelo e poi rientra, chiudendo dal lato opposto. Rispetto a una vera rottura, la candela chiude di nuovo dentro il range.",
          "Uno sweep da solo non è un segnale. Diventa interessante quando è seguito da uno spostamento di struttura (MSS) nella direzione opposta, come vedremo nel modello operativo del modulo 3."] },
        { h: "Attenzione ai falsi segnali", p: [
          "Non tutte le rotture sono sweep. Spesso il prezzo supera un livello e continua. Un livello di liquidità è un'area in cui aspettarsi attività, non una garanzia di inversione."] },
        { h: "Esercizio", ul: [
          "Su M15 evidenzia i massimi e minimi del giorno precedente e del range asiatico per 20 giorni",
          "Conta quante volte il prezzo li ha sweeppati durante Londra o New York e quante volte ha continuato",
          "Annota la percentuale: è la tua base statistica, non una sensazione"] },
      ],
    },
    {
      slug: "order-block",
      title: "Order block: definizione, uso e limiti",
      summary: "Cos'è un order block, come si individua senza soggettività eccessiva e perché non è un rimbalzo garantito.",
      minutes: 9,
      blocks: [
        { h: "Definizione", p: [
          "Un order block è, nella versione più diffusa, l'ultima candela contraria prima di un movimento impulsivo che ha rotto la struttura. Un order block rialzista è l'ultima candela ribassista prima di un forte rialzo; un order block ribassista è l'ultima candela rialzista prima di un forte ribasso.",
          "L'idea è che in quella zona siano stati piazzati molti ordini, e che il prezzo, tornandoci, possa reagire."] },
        { h: "Come identificarlo in modo ripetibile", ul: [
          "Trova un movimento impulsivo con candele grandi che rompe uno swing (BOS o MSS)",
          "Risali alla candela contraria che lo ha originato",
          "Marca la zona: dal massimo al minimo della candela, oppure dal corpo, deciso a priori",
          "Valuta se il movimento ha lasciato anche un fair value gap: molti la considerano una conferma di forza"] },
        { h: "Come si usa", p: [
          "Si attende il ritorno del prezzo nella zona e si cerca una conferma sul timeframe inferiore (per esempio un piccolo MSS) prima di entrare, con lo stop oltre la zona. Il target è di solito il successivo swing o un'area di liquidità."] },
        { h: "Limiti onesti", ul: [
          "La definizione ha molte varianti (corpo, stelo, candela singola o gruppo): due trader disegnano zone diverse",
          "Ogni grafico ha decine di order block passati, e a posteriori se ne trova sempre uno che ha 'funzionato': è un bias di selezione",
          "Molte zone vengono attraversate senza reazione: uno stop loss è indispensabile"] },
        { h: "Esercizio", ul: [
          "Scrivi la tua definizione precisa di order block in tre righe",
          "Applicala in modo meccanico a 50 casi storici, senza scegliere i migliori",
          "Registra: reazione, attraversamento o mitigazione parziale. Questa è la statistica vera"] },
      ],
    },
    {
      slug: "fair-value-gap",
      title: "Fair Value Gap (imbalance)",
      summary: "Come nasce un fair value gap, come si misura e come si tratta nel piano operativo.",
      minutes: 8,
      blocks: [
        { h: "Definizione", p: [
          "Un fair value gap (FVG), detto anche imbalance, è un'area di inefficienza in una sequenza di tre candele: il tratto di prezzo che la seconda candela, molto grande, ha attraversato lasciando 'vuoto' tra la prima e la terza.",
          "FVG rialzista: il massimo della candela 1 è più basso del minimo della candela 3. La zona compresa tra i due è il gap. FVG ribassista: il minimo della candela 1 è più alto del massimo della candela 3."] },
        { h: "Perché interessa", p: [
          "L'ipotesi è che un movimento così rapido abbia lasciato ordini non eseguiti, e che il prezzo tenda a tornare a 'riempire' almeno in parte quell'area. Nella pratica si osserva spesso un ritorno, ma non sempre e non fino in fondo."] },
        { h: "Usare il FVG", ul: [
          "Come area di ingresso: attendere il ritorno nel gap a favore del movimento (mitigazione)",
          "Come conferma: un FVG creato dallo spostamento che rompe la struttura rafforza il setup",
          "Come target: un FVG contrario non ancora riempito è una possibile calamita per il prezzo"] },
        { h: "Punti di attenzione", ul: [
          "Ignora i gap troppo piccoli rispetto alla volatilità (per esempio sotto una frazione dell'ATR)",
          "Un FVG contro il trend del timeframe alto ha meno peso",
          "Su alcuni strumenti gli spread e le differenze tra broker cambiano la forma delle candele: usa sempre gli stessi dati"] },
        { h: "Esercizio", ul: [
          "Con la regola dei tre candele, marca tutti i FVG dell'ultima settimana su M15",
          "Calcola quanti sono stati riempiti almeno al 50%, e in quanto tempo",
          "Ripeti su tre coppie diverse: i risultati variano molto e ti mostrano quanto è instabile ogni 'regola'"] },
      ],
    },
    {
      slug: "premium-discount-ote",
      title: "Premium, discount ed equilibrium",
      summary: "Dividere il range a metà per capire se il prezzo è caro o economico, e il concetto di optimal trade entry.",
      minutes: 7,
      blocks: [
        { h: "Il range di riferimento", p: [
          "Prendi l'ultimo movimento significativo, dal minimo al massimo (o viceversa), e dividilo a metà con uno strumento come il Fibonacci. Il punto centrale è l'equilibrium (50%)."] },
        { h: "Premium e discount", ul: [
          "Sopra il 50%: premium, zona 'cara' in cui, in ottica ribassista, si cercano vendite",
          "Sotto il 50%: discount, zona 'economica' in cui, in ottica rialzista, si cercano acquisti"] },
        { h: "Optimal Trade Entry (OTE)", p: [
          "Nell'approccio ICT l'OTE è la zona di ritracciamento tra il 62% e il 79% del movimento (con il 70,5% spesso indicato come livello centrale). Si tratta di livelli di Fibonacci scelti perché coincidono spesso con un buon rapporto rischio/rendimento: stop corto, target lungo.",
          "Non ci sono prove che questi livelli specifici abbiano un potere predittivo superiore ad altri; il loro pregio pratico è dare un criterio di ingresso chiaro e ripetibile."] },
        { h: "Regola pratica", p: [
          "Evita di comprare in premium e vendere in discount, a meno che tu non stia deliberatamente operando un rovesciamento. Questo filtro elimina molti ingressi di bassa qualità."] },
        { h: "Esercizio", ul: [
          "Per 30 setup storici annota se l'ingresso era in premium o in discount rispetto al range H4",
          "Confronta il risultato medio (in R) dei due gruppi: c'è differenza?"] },
      ],
    },
    {
      slug: "breaker-e-mitigation-block",
      title: "Breaker block e mitigation block",
      summary: "Varianti dell'order block: cosa sono, quando compaiono e come non complicarsi la vita.",
      minutes: 6,
      blocks: [
        { h: "Breaker block", p: [
          "Un order block che viene rotto (il prezzo lo attraversa con chiusura oltre) può diventare un breaker: la zona cambia ruolo e, se ritestata dal lato opposto, si comporta da resistenza al posto del supporto (o viceversa). È l'equivalente, in linguaggio SMC, del classico 'supporto rotto che diventa resistenza'."] },
        { h: "Mitigation block", p: [
          "È simile, ma nasce da un movimento che fallisce nel creare un nuovo estremo: la zona in cui si concentrano le posizioni perdenti, che il prezzo può tornare a testare per 'mitigare' le perdite. Nella pratica la distinzione dal breaker è sottile e spesso soggettiva."] },
        { h: "Consiglio", p: [
          "Non moltiplicare i concetti. Molti trader principianti si perdono a distinguere tra order block, breaker, mitigation, rejection block, propulsion block. Padroneggiare struttura, liquidità, order block e FVG basta per costruire un piano completo. Le varianti si aggiungono solo se i dati mostrano che migliorano il risultato."] },
        { h: "Esercizio", ul: [
          "Riprendi i 50 order block del test precedente e segna quanti sono stati rotti",
          "Per quelli rotti, verifica se un ritorno sulla zona ha prodotto una reazione dal lato opposto"] },
      ],
    },
  ],
};
