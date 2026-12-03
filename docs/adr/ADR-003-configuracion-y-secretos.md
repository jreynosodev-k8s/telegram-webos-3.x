---
status: accepted
date: 2026-12-03
---

# ADR-003: Secretos por variables de entorno y fuera de git

## Context and Problem Statement

`server/config.json` estaba versionado: es fácil publicar el `api_hash` por accidente.

## Considered Options

* Mantener `config.json` versionado con valores de ejemplo
* Variables de entorno, con `config.json` opcional e ignorado
* `podman secret`

## Decision Outcome

Variables de entorno desde un archivo con permisos 600. `config.json` sigue funcionando (Termux), pero queda ignorado y hay un `config.example.json`.

### Consequences

* Bueno: no hay secretos en el repo ni en la imagen.
* Malo: quien actualice desde el repo original debe conservar su `config.json` aparte.
