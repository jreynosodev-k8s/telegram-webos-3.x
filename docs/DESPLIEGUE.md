# Despliegue con Podman (Linux)

Requisitos: Podman 4.4+, systemd y make.

```bash
make install          # primera vez: crea el archivo de entorno
nano ~/.config/telegram-tv/telegram-tv.env   # TG_API_ID, TG_API_HASH, ALLOWED_IPS
systemctl --user restart telegram-tv
loginctl enable-linger   # arranca sin iniciar sesión
```

| Qué | Dónde |
|---|---|
| Configuración | `~/.config/telegram-tv/telegram-tv.env` |
| Sesión, caché, log | `~/.local/share/telegram-tv/` |
| Logs | `make logs` |
| Actualizar | `git pull && make install` |
| Desinstalar | `make uninstall` |

La sesión (`session.txt`) da acceso completo a tu cuenta: no la copies ni la subas.

## Red

- La TV debe alcanzar el puerto del servidor.
- Doble NAT (TV en la red del módem, servidor detrás de un segundo router): redirige el puerto en el segundo router y usa en la TV la IP WAN de ese router.
- Pon IP fija a la TV y al servidor.

## Problemas conocidos

- `403 forbidden`: la IP del cliente no está en `ALLOWED_IPS`.
- Un MKV o HEVC tarda: se descarga completo y se convierte.
