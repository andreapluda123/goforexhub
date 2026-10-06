# Backtest SMC

Collauda il modello a sequenza H4/H1/5M (`src/lib/smc/sequence.ts`) e il motore attuale (`engine.ts`, H4, TP 1:2)
sulle stesse candele storiche dell'oro.

```
python3 scripts/smc-backtest/fetch5m.py        # scarica ~300 giorni di candele 5M da Binance Futures (XAUUSDT)
npx tsx scripts/smc-backtest/backtest.mts      # stampa le statistiche
```

Limiti: dati del future perpetuo (24/7, prezzo leggermente diverso dallo spot), spread fisso 0,30 $, stop prudente
quando stop e target cadono nella stessa candela, campione di ~300 giorni.
