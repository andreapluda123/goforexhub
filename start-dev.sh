#!/bin/bash
# Avvia il sito in locale per test e sviluppo.
# Uso: ./start-dev.sh
export PATH="$HOME/.local/tools/node/bin:$PATH"
cd "$(dirname "$0")"
npm run dev
