<p align="center">
  <img src="./assets/icon.png" width="84" alt="Spaceray" />
</p>

<h1 align="center">Spaceray</h1>

<p align="center">
  Кроссплатформенный прокси-клиент на базе <a href="https://github.com/XTLS/Xray-core">Xray-core</a>
</p>

<p align="center">
  <a href="https://spaceray-vpn-client.github.io/spaceray-vpn-client/"><img src="https://img.shields.io/badge/Website-Spaceray-f97316?style=flat-square" alt="Website" /></a>
  <a href="https://spaceray-vpn-client.github.io/spaceray-vpn-client/help.html"><img src="https://img.shields.io/badge/Help_%26_FAQ-Docs-0ea5e9?style=flat-square" alt="Help and FAQ" /></a>
  <a href="https://spaceray-vpn-client.github.io/spaceray-vpn-client/privacy.html"><img src="https://img.shields.io/badge/Privacy-Policy-10b981?style=flat-square" alt="Privacy Policy" /></a>
  <a href="https://github.com/Spaceray-VPN-Client/spaceray-vpn-client/releases/tag/win-v1.0.1"><img src="https://img.shields.io/badge/Windows-v1.0.1-0078D6?style=flat-square&logo=windows" alt="Windows" /></a>
  <a href="https://github.com/Spaceray-VPN-Client/spaceray-vpn-client/releases/tag/android-v1.0.5"><img src="https://img.shields.io/badge/Android-v1.0.5-3DDC84?style=flat-square&logo=android&logoColor=white" alt="Android" /></a>
  <a href="https://t.me/SpaceraySupport"><img src="https://img.shields.io/badge/Telegram-Поддержка-26A5E4?style=flat-square&logo=telegram&logoColor=white" alt="Telegram" /></a>
  <a href="https://github.com/Spaceray-VPN-Client/spaceray-vpn-client/releases"><img src="https://img.shields.io/github/downloads/Spaceray-VPN-Client/spaceray-vpn-client/total?style=flat-square&label=Downloads&color=f97316" alt="Downloads" /></a>
</p>

## Загрузки (Downloads)

> [!WARNING]
> Приложение находится в **бета-версии** и активно дорабатывается — в первую очередь учитываются ваши пожелания. Отправить предложения можно анонимно прямо в приложении (**Настройки → Пожелания по приложению**) или через [GitHub Issues](https://github.com/Spaceray-VPN-Client/spaceray-vpn-client/issues/new/choose).

Актуальные ссылки, размеры и контрольные суммы автоматически синхронизируются в [`releases.json`](./releases.json) при публикации релиза.

### Mobile

| Платформа | Ссылка | Контрольная сумма | Версия |
| :--- | :--- | :--- | :--- |
| Android (APK) | [Скачать APK](https://github.com/Spaceray-VPN-Client/spaceray-vpn-client/releases/download/android-v1.0.5/Spaceray-1.0.5.apk) | [SHA-256](https://github.com/Spaceray-VPN-Client/spaceray-vpn-client/releases/download/android-v1.0.5/SHA256SUMS.txt) | `v1.0.5` |
| iOS | Скоро | — | — |

### Desktop

| Платформа | Установщик | Portable | Контрольная сумма | Версия |
| :--- | :--- | :--- | :--- | :--- |
| Windows (x64) | [Setup (.exe)](https://github.com/Spaceray-VPN-Client/spaceray-vpn-client/releases/download/win-v1.0.1/Spaceray-1.0.1-setup.exe) | [Portable (.zip)](https://github.com/Spaceray-VPN-Client/spaceray-vpn-client/releases/download/win-v1.0.1/Spaceray-1.0.1-win-x64.zip) | [SHA-256](https://github.com/Spaceray-VPN-Client/spaceray-vpn-client/releases/download/win-v1.0.1/SHA256SUMS.txt) | `v1.0.1` |
| macOS (Apple Silicon / Intel) | Скоро | — | — | — |

---

## Проверка подлинности (`SHA-256`)

Для каждого файла публикуется контрольная сумма `SHA-256` (в [`releases.json`](./releases.json), на сайте и в `SHA256SUMS.txt` релиза).

**Windows (PowerShell):**
```powershell
Get-FileHash .\Spaceray-1.0.1-setup.exe -Algorithm SHA256
```

Поскольку установщик Windows на этапе беты ещё не подписан платным EV-сертификатом, Windows Defender SmartScreen может показывать предупреждение при первом запуске. Подробнее — в [SECURITY.md](./SECURITY.md) и на странице [Помощь и FAQ](https://spaceray-vpn-client.github.io/spaceray-vpn-client/help.html).

---

## Полезные разделы и документация

- [Сайт загрузки Spaceray](https://spaceray-vpn-client.github.io/spaceray-vpn-client/)
- [Помощь и подробный FAQ](https://spaceray-vpn-client.github.io/spaceray-vpn-client/help.html) — установка, права TUN, выборочный режим для игр, восстановление сети, Android
- [Политика конфиденциальности](./PRIVACY.md) ([веб-версия](https://spaceray-vpn-client.github.io/spaceray-vpn-client/privacy.html))
- [Политика безопасности (SECURITY.md)](./SECURITY.md)
- [Как помочь проекту (CONTRIBUTING.md)](./CONTRIBUTING.md)
- [Лицензия (MIT)](./LICENSE)

---

## Правовая информация

Клиент **Spaceray** создан исключительно для работы с пользовательскими подписками в образовательных и научных целях. Пользователи полностью несут ответственность за свои действия и обязаны соблюдать местное законодательство.
