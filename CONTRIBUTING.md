# Как помочь проекту (Contributing)

Спасибо за интерес к **Spaceray**! Этот репозиторий содержит сайт загрузки, документацию, шаблоны обращений и официальные релизы клиентов для Windows и Android.

## Сообщить об ошибке или предложить идею

1. Проверьте страницу [Помощь и FAQ](https://spaceray-vpn-client.github.io/spaceray-vpn-client/help.html) — возможно, решение уже описано.
2. Откройте [GitHub Issues](https://github.com/Spaceray-VPN-Client/spaceray-vpn-client/issues/new/choose) и выберите подходящий шаблон:
   - **Ошибка в Windows-клиенте**
   - **Ошибка в Android-клиенте**
   - **Идея или улучшение**
3. **Никогда не вставляйте приватные ссылки подписок, ключи и секреты серверов** в публичные тикеты.

## Внести правки в сайт или документацию

1. Сделайте форк репозитория и создайте ветку от `main`.
2. Внесите изменения в HTML-страницы (`index.html`, `help.html`, `privacy.html`) или документацию (`README.md`, `PRIVACY.md`, `SECURITY.md`).
3. Перед отправкой Pull Request запустите локальную проверку сайта (требуется Node.js 20+):
   ```bash
   node scripts/check-site.mjs
   ```
   Для быстрой проверки без сетевых запросов:
   ```bash
   node scripts/check-site.mjs --offline
   ```
4. Опишите в Pull Request, что изменено и почему.

## Обновление релизных данных

Файл `releases.json` обновляется автоматически через GitHub Actions (`.github/workflows/update-releases.yml`) при публикации или редактировании релиза. Его также можно пересобрать вручную:
```bash
node scripts/generate-releases.mjs
```
