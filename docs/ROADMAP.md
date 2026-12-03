# Mejoras futuras

## Seguridad
- [ ] Token de acceso compartido entre la app y el servidor (reemplaza o complementa `ALLOWED_IPS`).
- [ ] Restringir CORS y proteger `/api/logs` y `/api/logout`.

## Reproducción
- [ ] Streaming directo de HEVC cuando la TV lo soporte (que la app envíe `native=1`).
- [ ] MKV: remux al vuelo en lugar de descargar todo.
- [ ] Búfer en memoria de los bloques recientes y descarga adelantada.
- [ ] Verificar el comportamiento con MP4 que tienen `moov` al final.
- [ ] Subir el tiempo de espera/reintentos del reproductor para la ruta con conversión.

## Mantenimiento
- [ ] Separar `server.js` en módulos (login, media, rutas).
- [ ] Tests del streaming con un cliente de Telegram simulado.
- [ ] Publicar la imagen en ghcr.io y el `.ipk` en Releases desde CI.
- [ ] Proponer los cambios al repositorio original.
