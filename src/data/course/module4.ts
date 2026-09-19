import type { CourseModule } from "./types";

export const module4: CourseModule = {
  title: "Modulo 4 — Validare ciò che impari",
  summary: "Backtest, statistiche e una lezione onesta sulle prove a favore (e contro) di ICT e SMC. È il modulo che distingue chi impara da chi si illude.",
  lessons: [
    {
      slug: "backtest-manuale",
      title: "Backtest manuale senza ingannarti",
      summary: "Come testare un setup a mano sul grafico storico evitando i bias che fanno sembrare vincente qualunque metodo.",
      minutes: 9,
      blocks: [
        { h: "Perché testare", p: [
          "Sui social ogni metodo sembra funzionare, perché si mostrano solo gli esempi riusciti. L'unico modo di sapere se un setup ha un vantaggio è misurarlo su molti casi, registrati con regole fissate in anticipo."] },
        { h: "Procedura", ul: [
          "Scrivi le regole di ingresso, stop e target prima di guardare i dati",
          "Scorri il grafico storico candela per candela nascondendo il futuro (con la funzione replay o coprendo lo schermo)",
          "Quando le condizioni si verificano, registra l'operazione: ingresso, stop, target, esito in R",
          "Non saltare i casi scomodi e non cambiare le regole mentre testi",
          "Raccogli almeno 100 operazioni su periodi diversi (trend, range, alta e bassa volatilità)"] },
        { h: "I bias da evitare", ul: [
          "Look-ahead: vedere il seguito e 'riconoscere' il setup a posteriori",
          "Selezione: registrare solo i setup belli",
          "Overfitting: ritoccare le regole finché il passato torna, e poi scoprire che non funziona sul futuro",
          "Costi ignorati: spread, commissioni e slippage riducono ogni operazione, soprattutto sui timeframe bassi",
          "Campione piccolo: 20 operazioni non dicono nulla"] },
        { h: "Dividere i dati", p: [
          "Usa una parte dei dati per sviluppare le regole e un'altra, mai guardata, per verificarle. Se il risultato crolla sul secondo campione, le regole erano adattate al rumore."] },
        { h: "Esercizio", ul: [
          "Testa il modello del modulo 3 su 100 operazioni storiche di una coppia",
          "Sottrai 1 pip di costo a ogni operazione e ricalcola il risultato",
          "Ripeti su un altro periodo e su un'altra coppia, senza cambiare le regole"] },
      ],
    },
    {
      slug: "statistiche-del-trader",
      title: "Le statistiche che contano: R, expectancy e drawdown",
      summary: "Come leggere il risultato di un sistema: multipli di R, aspettativa, profit factor, drawdown e incertezza del campione.",
      minutes: 10,
      blocks: [
        { h: "Misurare in R", p: [
          "R è il rischio iniziale di un'operazione. Se rischi 50 euro, una vincita di 100 euro è +2R e una perdita di 50 euro è -1R. Misurare in R rende confrontabili operazioni di dimensione diversa e sistemi diversi."] },
        { h: "Aspettativa (expectancy)", p: [
          "Expectancy = (percentuale di vincite x vincita media in R) - (percentuale di perdite x perdita media in R). Se è positiva, in media ogni operazione guadagna quel numero di R. Esempio: 40% di vincite con vincita media 2,5R e perdita media 1R dà 0,4 x 2,5 - 0,6 x 1 = +0,4R per operazione."] },
        { h: "Altre misure", ul: [
          "Profit factor: somma dei guadagni diviso somma delle perdite (in valore assoluto). Sopra 1 significa che guadagna, ma valori molto alti su pochi dati sono sospetti",
          "Drawdown massimo: il calo più grande dal picco del capitale. Serve a capire se saresti in grado di sopportarlo",
          "Serie di perdite consecutive: più lunga della tua fantasia. Con il 40% di vincite, una serie di 8-10 perdite di fila è possibile"] },
        { h: "L'incertezza del campione", p: [
          "Su 100 operazioni con una percentuale di vincite osservata del 50%, l'errore standard è circa 5 punti: la vera percentuale potrebbe stare, con buona probabilità, tra il 40% e il 60%. Pochi dati producono numeri instabili: non festeggiare né disperarti dopo 20 operazioni."] },
        { h: "Simulazione Monte Carlo (idea)", p: [
          "Prendi le tue operazioni in R, rimescolane l'ordine molte volte e osserva quanti drawdown diversi possono nascere dagli stessi risultati. Ti mostra il range realistico di ciò che potresti vivere, non solo la sequenza storica fortunata o sfortunata."] },
        { h: "Esercizio", ul: [
          "Calcola su un foglio di calcolo win rate, R medio delle vincite, R medio delle perdite ed expectancy delle tue ultime 100 operazioni (anche in demo)",
          "Calcola il drawdown massimo in R e la serie di perdite più lunga"] },
      ],
    },
    {
      slug: "evidenze-e-limiti-di-ict-smc",
      title: "Cosa sappiamo davvero di ICT e SMC: evidenze e limiti",
      summary: "Una lezione critica: cosa è plausibile, cosa non è provato e come usare questi concetti con un atteggiamento scientifico.",
      minutes: 8,
      blocks: [
        { h: "Cosa dicono le prove", p: [
          "ICT e SMC sono insiemi di concetti diffusi soprattutto da educatori e community online. Per quanto è pubblicamente noto, non esistono studi indipendenti e rigorosi che dimostrino un vantaggio statistico dei loro setup, dopo costi e in campioni fuori dal periodo di sviluppo. Gli studi accademici sull'analisi tecnica in generale danno risultati contrastanti e spesso un vantaggio che si riduce o sparisce con i costi di transazione."] },
        { h: "Perché possono sembrare efficaci", ul: [
          "Sono concetti flessibili: quasi ogni grafico contiene un order block o un FVG che 'ha funzionato', se lo cerchi a posteriori",
          "Bias di sopravvivenza: chi ha successo lo mostra, chi perde tace",
          "Molti concetti sono versioni nuove di idee classiche (supporti e resistenze, offerta e domanda, stop hunting), che spesso funzionano come descrizione del passato",
          "Il prezzo reagisce ai livelli evidenti semplicemente perché molti trader guardano gli stessi livelli"] },
        { h: "Cosa resta di utile", ul: [
          "Un vocabolario preciso per descrivere struttura e contesto",
          "Una disciplina: bias, orari, regole di ingresso e stop definiti prima",
          "Un modo di pensare al rischio: stop in punti in cui l'idea è invalidata, target su liquidità",
          "Concetti che si possono formalizzare e testare, come vedremo nel modulo 5"] },
        { h: "Come usarli con onestà", ul: [
          "Considerali ipotesi da verificare, non verità",
          "Testa ogni regola sui tuoi dati, con costi realistici",
          "Diffida di chi promette percentuali di vincita elevate o rendimenti garantiti",
          "Parti da un conto demo o da una size piccola: il costo di imparare deve restare sostenibile"] },
        { h: "Nota", p: [
          "ICT è un termine riferito ai materiali di Michael Huddleston (Inner Circle Trader). Questo corso è una sintesi didattica indipendente, con parole e organizzazione proprie, e non è affiliato all'autore. Il trading è rischioso e nulla qui costituisce consulenza finanziaria."] },
      ],
    },
  ],
};
