# Gajanana Motiram Patil - Official Website

Official website for Gajanana Motiram Patil - Shiv Sena (Eknath Shinde)

## 🌐 Live Website
Visit: [https://pankajpat85.github.io/gajanan-patil](https://pankajpat85.github.io/gajanan-patil)

## 📁 Project Structure

- **Development Server**: Uses Node.js/Express with EJS templates
- **GitHub Pages**: Static HTML files in the `docs/` folder

## 🚀 Development

### Prerequisites
- Node.js installed
- npm installed

### Run Locally
```bash
npm install
npm start
```
Visit: `http://localhost:3000`

### Build Static Files
```bash
npm run build
```
This generates static HTML files in the `docs/` folder for GitHub Pages deployment.

## 🌍 Multilingual Support

The website supports:
- **Marathi** (मराठी) - Default (index.html)
- **English** - en.html

## 📧 Contact Forms

The static site uses `mailto:` links for form submissions. Update the email address in:
- `public/js/script.js` (line with `mailto:contact@example.com`)

Replace `contact@example.com` with the actual email address.

## 🔧 GitHub Pages Setup

### Enable GitHub Pages
1. Go to your repository on GitHub
2. Click **Settings** > **Pages**
3. Under "Build and deployment":
   - **Source**: Deploy from a branch
   - **Branch**: master
   - **Folder**: /docs
4. Click **Save**
5. Wait a few minutes for deployment
6. Your site will be live at: `https://pankajpat85.github.io/gajanan-patil`

### Custom Domain (Optional)
To use a custom domain:
1. Add a file named `CNAME` in the `docs/` folder with your domain name
2. Configure DNS settings with your domain provider
3. Update GitHub Pages settings with your custom domain

## 📝 Making Updates

1. Edit source files in `views/`, `public/`, or `locales/`
2. Run `npm run build` to regenerate static files
3. Commit and push changes:
   ```bash
   git add .
   git commit -m "Update content"
   git push origin master
   ```
4. GitHub Pages will automatically update (may take a few minutes)

## 🛠️ Technologies Used

- HTML5 / CSS3 / JavaScript
- EJS templating (for development)
- Node.js / Express (for development server)
- Font Awesome icons
- Google Fonts (Poppins, Noto Sans Devanagari)

## 📄 License

© 2025 Gajanana Motiram Patil | Shiv Sena (Eknath Shinde)
