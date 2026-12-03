# telegram-webos

## Reglas
- `app/` es ES5 puro (Chromium 38). Nada de sintaxis moderna.
- Nunca versionar `config.json`, `session.txt`, `*.env` ni logs.
- Sin IPs ni datos personales en el repo (es público).

## Mapa
| Qué | Dónde |
|---|---|
| Backend | `server/server.js`, `server/lib/` |
| App de TV | `app/` |
| Despliegue | `Containerfile`, `deploy/`, `Makefile`, `docs/DESPLIEGUE.md` |
| Decisiones y pendientes | `docs/adr/`, `docs/ROADMAP.md` |

## Comandos
`make test` · `make build` · `make install` · `make logs`

## Trampas
- Tras reiniciar, gramjs no conoce los chats hasta listar diálogos (`getEntityById` lo resuelve).
- El streaming directo solo aplica a MP4 H.264.

# Compact instructions
Conservar decisiones, estado del despliegue y pendientes.
