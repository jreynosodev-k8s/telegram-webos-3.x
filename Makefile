ENV_FILE := $(HOME)/.config/telegram-tv/telegram-tv.env
UNIT_DIR := $(HOME)/.config/containers/systemd

.PHONY: test build install logs uninstall
test:
	cd server && npm run check && npm test

build:
	podman build -t localhost/telegram-tv:latest -f Containerfile .

install: build
	mkdir -p $(UNIT_DIR) $(HOME)/.local/share/telegram-tv $(dir $(ENV_FILE))
	test -f $(ENV_FILE) || install -m 600 deploy/telegram-tv.env.example $(ENV_FILE)
	cp deploy/telegram-tv.container $(UNIT_DIR)/
	systemctl --user daemon-reload
	systemctl --user restart telegram-tv.service

logs:
	journalctl --user -u telegram-tv.service -f

uninstall:
	-systemctl --user stop telegram-tv.service
	rm -f $(UNIT_DIR)/telegram-tv.container
	systemctl --user daemon-reload
