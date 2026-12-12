#!/usr/bin/env bash
# Envoltorio de `claude` (FABRICA_CLAUDE_BIN): deja a la IA con UNA sola cuenta, la que eligio Studio (canal/ia.py).
#  API  -> solo la clave API (se quita el token del plan).   Plan -> solo el token del plan (se quita la clave API).
if [ "$FABRICA_MOTOR" = "api" ] && [ -n "$KRESKO_API_KEY" ]; then
  unset CLAUDE_CODE_OAUTH_TOKEN
  export ANTHROPIC_API_KEY="$KRESKO_API_KEY"
else
  unset ANTHROPIC_API_KEY
fi
[ -n "$FABRICA_MODELO_RUTINA" ] && export CLAUDE_CODE_SUBAGENT_MODEL="$FABRICA_MODELO_RUTINA"
exec claude "$@"
