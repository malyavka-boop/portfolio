@echo off
echo Запуск генерации галереи...
node generate-gallery.js
echo.
echo Добавление изменений в Git...
git add .
git commit -m "Обновление галереи и контента"
echo.
echo Отправка на GitHub...
git push
echo.
echo Готово! Сайт обновится через пару минут.
pause