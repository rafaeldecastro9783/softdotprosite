#!/usr/bin/env bash
# Publica o build (dist/) em /var/www/softdotpro, guardando o site anterior. Rodar com sudo no JTR.
set -euo pipefail
ORIGEM="$(cd "$(dirname "$0")" && pwd)/dist"
DESTINO=/var/www/softdotpro
[ -f "$ORIGEM/index.html" ] || { echo "Falta o build: rode npm run build"; exit 1; }
BACKUP="$DESTINO.antes-$(date -u +%Y%m%dT%H%M%SZ)"
cp -a "$DESTINO" "$BACKUP"
rsync -a --delete "$ORIGEM/" "$DESTINO/"
chown -R root:root "$DESTINO"
echo "Publicado. Site anterior guardado em $BACKUP"
echo "Para voltar: sudo rsync -a --delete $BACKUP/ $DESTINO/"
