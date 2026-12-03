---
status: accepted
date: 2026-12-03
---

# ADR-001: Streaming directo por rangos desde Telegram

## Context and Problem Statement

El servidor descargaba el video completo antes de responder. Un episodio de ~680 MB tardó minutos y la TV abandonaba a los ~40 s.

## Considered Options

* Mantener la descarga completa y caché
* Proxy por rangos HTTP sobre `iterDownload` (MTProto)
* Transcodificar al vuelo a HLS

## Decision Outcome

Proxy por rangos para MP4 con H.264. El códec se detecta con `ffprobe` contra el propio endpoint (`raw=1`), que solo lee lo necesario.

### Consequences

* Bueno: arranque en ~2 s, se puede adelantar y no se guarda nada en disco.
* Malo: el servidor debe estar encendido mientras se mira; MKV y HEVC siguen por la ruta de descarga completa.
* Malo: la velocidad depende de Telegram; no hay búfer en disco.
