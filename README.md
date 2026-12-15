<p align="center">
  <img src="./assets/icon.png" width="84" alt="Spaceray VPN" />
</p>

<h1 align="center">Spaceray VPN</h1>

<p align="center">
  Клиент для <strong>Windows</strong> и <strong>Android</strong> на базе <a href="https://github.com/XTLS/Xray-core">Xray-core</a>
</p>

<p align="center">
  <a href="https://spaceray-vpn-client.github.io/spaceray-vpn-client/"><img src="https://img.shields.io/badge/Сайт-Скачать-f97316?style=flat-square" alt="Website" /></a>
  <a href="https://spaceray-vpn-client.github.io/spaceray-vpn-client/help.html"><img src="https://img.shields.io/badge/Помощь-FAQ-0ea5e9?style=flat-square" alt="Help" /></a>
  <a href="https://spaceray-vpn-client.github.io/spaceray-vpn-client/privacy.html"><img src="https://img.shields.io/badge/Приватность-Policy-10b981?style=flat-square" alt="Privacy" /></a>
  <a href="https://github.com/Spaceray-VPN-Client/spaceray-vpn-client/releases/tag/win-v1.0.5"><img src="https://img.shields.io/badge/Windows-v1.0.5-0078D6?style=flat-square&logo=windows" alt="Windows" /></a>
  <a href="https://github.com/Spaceray-VPN-Client/spaceray-vpn-client/releases/tag/android-v1.0.13"><img src="https://img.shields.io/badge/Android-v1.0.13-3DDC84?style=flat-square&logo=android&logoColor=white" alt="Android" /></a>
  <a href="https://t.me/SpaceraySupport"><img src="https://img.shields.io/badge/Telegram-Поддержка-26A5E4?style=flat-square&logo=telegram&logoColor=white" alt="Telegram" /></a>
  <a href="https://github.com/Spaceray-VPN-Client/spaceray-vpn-client/releases"><img src="https://img.shields.io/github/downloads/Spaceray-VPN-Client/spaceray-vpn-client/total?style=flat-square&label=Downloads&color=f97316" alt="Downloads" /></a>
</p>

## Скачать

Приложение находится в бета-тестировании. Идеи и замечания можно отправить прямо из приложения (**Настройки → Пожелания**) или через [GitHub Issues](https://github.com/Spaceray-VPN-Client/spaceray-vpn-client/issues/new/choose).

### Mobile

| Платформа | Файл | Контрольная сумма | Версия |
| :--- | :--- | :--- | :--- |
| Android (APK) | [Скачать APK](https://github.com/Spaceray-VPN-Client/spaceray-vpn-client/releases/download/android-v1.0.13/Spaceray-1.0.13.apk) | [SHA-256](https://github.com/Spaceray-VPN-Client/spaceray-vpn-client/releases/download/android-v1.0.13/SHA256SUMS.txt) | `v1.0.13` |
| iOS | Скоро | - | - |

### Desktop

| Платформа | Установщик | Portable | Контрольная сумма | Версия |
| :--- | :--- | :--- | :--- | :--- |
| Windows (x64) | [Setup (.exe)](https://github.com/Spaceray-VPN-Client/spaceray-vpn-client/releases/download/win-v1.0.5/SpacerayVPN-Setup-1.0.5.exe) | [Portable (.zip)](https://github.com/Spaceray-VPN-Client/spaceray-vpn-client/releases/download/win-v1.0.5/SpacerayVPN-1.0.5-win-x64.zip) | [SHA-256](https://github.com/Spaceray-VPN-Client/spaceray-vpn-client/releases/download/win-v1.0.5/SHA256SUMS.txt) | `v1.0.5` |
| macOS | Скоро | - | - | - |

---

## Spaceray VPN для Windows

Клиент для Windows 10 / 11 (x64).

- **Режимы TUN и Proxy:** можно пустить через VPN весь компьютер или только выбранные программы и игры.
- **Панель в трее:** быстрое включение, таймер и смена локации без открытия главного окна.
- **Восстановление сети:** сброс прокси, маршрутов и кэша DNS в один клик.

<p align="center">
  <img src="./assets/screenshots/windows-home.jpg" alt="Spaceray VPN для Windows" width="840" />
</p>

---

## Spaceray VPN для Android

Клиент для Android 8.0 и выше.

- **Два вида главного экрана:**
  - **Классический:** список всех локаций с пингом, избранным и профилями LTE / Wi-Fi сразу на экране.
  - **Лёгкий:** крупная кнопка подключения, таймер и быстрый выбор локации.
- **Автоматизация:** авто-VPN при открытии выбранных приложений и автосон при выключенном экране.
- **Проверка сервисов:** тест доступности YouTube, соцсетей и AI-сервисов прямо через VPN.
- **Оформление и шторка:** темы, акцентные цвета, зимний режим и управление LTE / Wi-Fi из уведомления.

<table>
  <tr>
    <td align="center" width="33%">
      <img src="./assets/screenshots/android-home-light.jpg" alt="Лёгкий режим" width="240" /><br />
      <sub><strong>Лёгкий режим</strong><br />Кнопка подключения и быстрый выбор локации</sub>
    </td>
    <td align="center" width="33%">
      <img src="./assets/screenshots/android-home-classic.jpg" alt="Классический режим" width="240" /><br />
      <sub><strong>Классический режим</strong><br />Локации, пинг и LTE / Wi-Fi на одном экране</sub>
    </td>
    <td align="center" width="33%">
      <img src="./assets/screenshots/android-service-check.jpg" alt="Доступность сервисов" width="240" /><br />
      <sub><strong>Доступность сервисов</strong><br />Проверка сайтов и сервисов через VPN</sub>
    </td>
  </tr>
</table>

---

## Проверка файлов (SHA-256)

Контрольные суммы каждого релиза указаны на сайте и в файле `SHA256SUMS.txt`.

Windows (PowerShell):
```powershell
Get-FileHash .\SpacerayVPN-Setup-1.0.5.exe -Algorithm SHA256
```

На этапе беты установщик Windows не подписан платным сертификатом, поэтому SmartScreen может показать предупреждение при первом запуске. Подробнее: [SECURITY.md](./SECURITY.md) и [Помощь и FAQ](https://spaceray-vpn-client.github.io/spaceray-vpn-client/help.html).

---

## Документация

- [Сайт загрузки](https://spaceray-vpn-client.github.io/spaceray-vpn-client/)
- [Помощь и FAQ](https://spaceray-vpn-client.github.io/spaceray-vpn-client/help.html)
- [Политика конфиденциальности](./PRIVACY.md) ([веб-версия](https://spaceray-vpn-client.github.io/spaceray-vpn-client/privacy.html))
- [Безопасность (SECURITY.md)](./SECURITY.md)
- [Участие в проекте (CONTRIBUTING.md)](./CONTRIBUTING.md)
- [Лицензия MIT](./LICENSE)

---

## Правовая информация

Spaceray VPN предназначен для работы с пользовательскими подписками. Пользователь самостоятельно несёт ответственность за соблюдение законодательства своей страны.
