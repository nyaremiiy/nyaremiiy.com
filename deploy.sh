#!/usr/bin/env bash
# nyaremiiy.com: оновлення сервера.
# Використання: ./deploy.sh
# Змінні (необов'язково): APP_DIR, SERVICE, HEALTH_URL
set -euo pipefail

APP_DIR="${APP_DIR:-/var/www/nyaremiiy.com}"
SERVICE="${SERVICE:-nyaremiiy}"
HEALTH_URL="${HEALTH_URL:-http://127.0.0.1:3001/}"

log(){ printf '\n==> %s\n' "$*"; }

cd "$APP_DIR"

log "git pull"
git pull --ff-only

log "npm ci"
npm ci

log "npm run build"
npm run build

log "Перезапуск $SERVICE"
sudo systemctl restart "$SERVICE"

log "Перевірка $HEALTH_URL"
for i in {1..15}; do
  if curl -fsS "$HEALTH_URL" >/dev/null 2>&1; then echo "OK"; exit 0; fi
  sleep 2
done
echo "Healthcheck не пройшов. Журнал: sudo journalctl -u $SERVICE -n 100" >&2
exit 1
