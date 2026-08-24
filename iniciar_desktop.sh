#!/bin/bash
DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" >/dev/null 2>&1 && pwd )"
cd "$DIR"

# Assegurar que o servidor backend está ativo
if ! pgrep -f "node server/index.js" > /dev/null; then
  PORT=3001 node server/index.js > /dev/null 2>&1 &
  sleep 1
fi

# Iniciar o aplicativo desktop nativo via Electron
npm run desktop
