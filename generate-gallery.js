const fs = require('fs');
const path = require('path');

const imagesDir = 'images';
const categories = [
    { folder: 'покрытие', category: 'coverage', label: 'Покрытие гель-лак' },
    { folder: 'наращивание', category: 'extension', label: 'Наращивание' },
    { folder: 'дизайн', category: 'design', label: 'Дизайн' }
];

let html = '<div class="gallery-grid">\n';

categories.forEach(cat => {
    const catPath = path.join(imagesDir, cat.folder);
    if (!fs.existsSync(catPath)) return;
    const files = fs.readdirSync(catPath)
        .filter(f => /\.(jpg|jpeg|png|webp)$/i.test(f))
        .sort();
    if (files.length === 0) return;

    html += `  <div class="gallery-item" data-category="${cat.category}">\n`;
    files.forEach((file, index) => {
        const src = `${imagesDir}/${cat.folder}/${file}`;
        html += `    <img src="${src}" alt="${cat.label}" loading="lazy" />\n`;
    });
    html += `    <div class="label">${cat.label}</div>\n`;
    html += `  </div>\n`;
});

html += '</div>';

fs.writeFileSync('gallery.html', html, 'utf8');
console.log('✅ gallery.html обновлён!');