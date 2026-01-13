const fs = require('fs');
const path = require('path');
const ejs = require('ejs');

// Load translations
const translations = {
  mr: require('./locales/mr.json'),
  en: require('./locales/en.json')
};

// Create docs directory
const docsDir = path.join(__dirname, 'docs');
if (!fs.existsSync(docsDir)) {
  fs.mkdirSync(docsDir, { recursive: true });
}

// Read the main template
const templatePath = path.join(__dirname, 'views', 'index.ejs');
const templateContent = fs.readFileSync(templatePath, 'utf-8');

// Generate static HTML for each language
Object.keys(translations).forEach(lang => {
  console.log(`Generating ${lang}.html...`);
  
  const html = ejs.render(templateContent, {
    t: translations[lang],
    currentLang: lang,
    filename: templatePath
  });
  
  const outputFile = lang === 'mr' ? 'index.html' : `${lang}.html`;
  fs.writeFileSync(path.join(docsDir, outputFile), html);
  console.log(`✓ Created ${outputFile}`);
});

// Copy public directory to docs
const copyDir = (src, dest) => {
  if (!fs.existsSync(dest)) {
    fs.mkdirSync(dest, { recursive: true });
  }
  
  const entries = fs.readdirSync(src, { withFileTypes: true });
  
  for (let entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    
    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
};

console.log('Copying public assets...');
copyDir(path.join(__dirname, 'public'), docsDir);
console.log('✓ Assets copied');

console.log('\n✅ Build complete! Static files are in the docs/ folder');
console.log('You can now commit and push to enable GitHub Pages from the docs folder.');
