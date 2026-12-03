---
status: accepted
date: 2026-12-03
---

# ADR-004: Lista de IPs permitidas

## Context and Problem Statement

La API no tiene autenticación: quien alcance el puerto puede leer los chats y cerrar la sesión.

## Considered Options

* Token compartido en cada petición (requiere cambiar la app de la TV)
* Lista de IPs permitidas (`ALLOWED_IPS`)
* Solo firewall del host

## Decision Outcome

`ALLOWED_IPS` como primera barrera: no exige cambios en la TV. Localhost siempre pasa.

### Consequences

* Bueno: bloquea al resto de la red.
* Malo: no protege contra suplantación de IP ni cifra el tráfico; la TV necesita IP fija. El token queda en el roadmap.
* Con la lista vacía no hay restricción (se avisa al arrancar).
