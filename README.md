<p align="center">
  <img src="./assets/icon.png" width="84" alt="Spaceray" />
</p>

<h1 align="center">Spaceray</h1>

<p align="center">
  Кроссплатформенный прокси-клиент на базе <a href="https://github.com/XTLS/Xray-core">Xray-core</a>
</p>

<p align="center">
  <a href="https://spaceray-vpn-client.github.io/spaceray-vpn-client/"><img src="https://img.shields.io/badge/Website-Spaceray-f97316?style=flat-square" alt="Website" /></a>
  <a href="https://github.com/Spaceray-VPN-Client/spaceray-vpn-client/releases/tag/win-v1.0.0"><img src="https://img.shields.io/badge/Windows-v1.0.0-0078D6?style=flat-square&logo=windows" alt="Windows" /></a>
  <a href="https://github.com/Spaceray-VPN-Client/spaceray-vpn-client/releases/tag/android-v1.0.0"><img src="https://img.shields.io/badge/Android-v1.0.0-3DDC84?style=flat-square&logo=android&logoColor=white" alt="Android" /></a>
  <img src="https://img.shields.io/badge/iOS-Скоро-475569?style=flat-square&logo=apple" alt="iOS Soon" />
  <img src="https://img.shields.io/badge/macOS-Скоро-475569?style=flat-square&logo=apple" alt="macOS Soon" />
  <a href="https://t.me/SpaceraySupport"><img src="https://img.shields.io/badge/Telegram-Поддержка-26A5E4?style=flat-square&logo=telegram&logoColor=white" alt="Telegram" /></a>
  <a href="https://github.com/Spaceray-VPN-Client/spaceray-vpn-client/releases"><img src="https://img.shields.io/github/downloads/Spaceray-VPN-Client/spaceray-vpn-client/total?style=flat-square&label=Downloads&color=f97316" alt="Downloads" /></a>
</p>

## Downloads

> [!WARNING]
> Приложение находится в **бета-версии** и будет активно дорабатываться — в первую очередь учитываются ваши пожелания. Отправить пожелания и предложения можно анонимно прямо внутри приложений (**Настройки → Пожелания по приложению**). В дальнейшем выйдут версии для **iOS** и **macOS**.

### Mobile

| Platform | Link | Checksum | Version |
| :--- | :--- | :--- | :--- |
| Android (APK) | [Download APK](https://github.com/Spaceray-VPN-Client/spaceray-vpn-client/releases/download/android-v1.0.0/Spaceray-1.0.0.apk) | [SHA-256](https://github.com/Spaceray-VPN-Client/spaceray-vpn-client/releases/download/android-v1.0.0/SHA256SUMS.txt) | `v1.0.0` |
| iOS | Скоро | — | — |

### Desktop

| Platform | Installer | Portable | Checksum | Version |
| :--- | :--- | :--- | :--- | :--- |
| Windows (x64) | [Setup](https://github.com/Spaceray-VPN-Client/spaceray-vpn-client/releases/download/win-v1.0.0/Spaceray-1.0.0-setup.exe) | [ZIP](https://github.com/Spaceray-VPN-Client/spaceray-vpn-client/releases/download/win-v1.0.0/Spaceray-1.0.0-win-x64.zip) | [SHA-256](https://github.com/Spaceray-VPN-Client/spaceray-vpn-client/releases/download/win-v1.0.0/SHA256SUMS.txt) | `v1.0.0` |
| macOS (Apple Silicon / Intel) | Скоро | — | — | — |

<details>
<summary>Если Windows SmartScreen показывает предупреждение при запуске</summary>

Поскольку установщик пока не подписан платным EV-сертификатом, Windows Defender SmartScreen при первом запуске может показать окно защиты. Нажмите **«Подробнее» → «Выполнить в любом случае»**. Проверить целостность файла всегда можно по `SHA256SUMS.txt` из релиза.

</details>

---

## Preview

<table>
  <tr>
    <td><img src="./assets/preview-windows.jpg" alt="Spaceray Windows" /></td>
    <td width="220"><img src="./assets/preview-android.jpg" alt="Spaceray Android" /></td>
  </tr>
</table>

## Как подключиться

1. Скачайте и установите клиент для **Windows** или **Android**.
2. Вставьте ссылку вашей подписки при первом запуске или в настройках (получить подписку можно через [Telegram Support](https://t.me/SpaceraySupport)).
3. Выберите «Автовыбор локации» или нужную страну и нажмите подключение.

## Системные требования и протоколы

- **Windows:** Windows 10 / 11 (x64), права администратора для режима TUN
- **Android:** Android 8.0+
- **Форматы и протоколы:** ссылки подписок, JSON-подписки с балансировщиками, VLESS (Reality, XHTTP, WS, gRPC), VMess, Trojan, Clash

<details>
<summary>FAQ: Proxy vs TUN и восстановление сети</summary>

- **В чём разница между Proxy и TUN?** `Proxy` работает для браузеров и выбранных программ, `TUN (Wintun)` — для всего трафика ПК и игр.
- **Пропал интернет после сбоя?** Откройте **Настройки → Восстановить настройки Windows** для сброса прокси, маршрутов и DNS.

</details>

---

## Правовая информация

Клиент **Spaceray** создан исключительно для работы с пользовательскими подписками в образовательных и научных целях. Пользователи полностью несут ответственность за свои действия и обязаны соблюдать местное законодательство.
