---
status: accepted
date: 2026-12-03
---

# ADR-002: Contenedor Podman rootless gestionado con Quadlet

## Context and Problem Statement

El servidor debe arrancar solo y no depender de una terminal abierta.

## Considered Options

* `node server.js` con unidad systemd
* Contenedor Podman rootless con Quadlet
* Docker Compose

## Decision Outcome

Podman con Quadlet: sin demonio ni root, ffmpeg y poppler incluidos en la imagen. `podman generate systemd` está obsoleto.

### Consequences

* Bueno: sistema de archivos de solo lectura, sin capacidades; datos en un volumen.
* Malo: usa `Network=host` para conservar la IP de origen (ver ADR-004).
* Hace falta `loginctl enable-linger` para arrancar sin sesión iniciada.
