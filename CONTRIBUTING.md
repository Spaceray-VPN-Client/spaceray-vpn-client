# Участие в проекте

В этом репозитории находятся сайт загрузки, документация и релизы Spaceray VPN для Windows и Android.

## Сообщить об ошибке или предложить идею

1. Проверьте [Помощь и FAQ](https://spaceray-vpn-client.github.io/spaceray-vpn-client/help.html).
2. Откройте [GitHub Issues](https://github.com/Spaceray-VPN-Client/spaceray-vpn-client/issues/new/choose) и выберите шаблон:
   - ошибка в Windows-клиенте;
   - ошибка в Android-клиенте;
   - предложение или улучшение.
3. Не добавляйте в тикеты приватные ссылки подписок и ключи.

## Правки сайта и документации

1. Сделайте форк и создайте ветку от `main`.
2. Внесите правки в HTML-страницы или Markdown-документацию.
3. Проверьте сайт локально (Node.js 20+):
   ```bash
   node scripts/check-site.mjs --offline
   ```
4. Откройте Pull Request с кратким описанием изменений.

## Метаданные релизов

Файл `releases.json` обновляется через GitHub Actions при публикации или правке релиза. Для ручного обновления:
```bash
node scripts/generate-releases.mjs
```
