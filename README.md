# Gajanana Motiram Patil - Official Website

A modern, bilingual (Marathi/English) website for Gajanana Motiram Patil - Shiv Sena (Eknath Shinde).

## Features

- 🌐 Bilingual support (Marathi as default, English as alternate)
- 📧 Email contact form with Node.js backend
- 🎨 Modern UI with animations and transitions
- 📱 Fully responsive design
- 🔧 Modular component structure
- ⚡ Built with Express.js and EJS

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Email

Create a `.env` file in the root directory:

```env
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-specific-password
RECIPIENT_EMAIL=pankajpatil822@gmail.com
PORT=3000
```

**Important:** For Gmail, you need to:
1. Enable 2-factor authentication
2. Generate an app-specific password at https://myaccount.google.com/apppasswords
3. Use that app password in the `.env` file

### 3. Run the Application

Development mode (with auto-restart):
```bash
npm run dev
```

Production mode:
```bash
npm start
```

### 4. Access the Website

Open your browser and navigate to:
```
http://localhost:3000
```

- Default language: Marathi
- Switch to English using the language toggle in the header

## Project Structure

```
gajanan-patil/
├── locales/              # Language files
│   ├── mr.json          # Marathi translations
│   └── en.json          # English translations
├── public/              # Static files
│   ├── css/
│   │   └── style.css    # Modern styles with animations
│   └── js/
│       └── script.js    # Client-side JavaScript
├── views/               # EJS templates
│   ├── partials/        # Modular sections
│   │   ├── header.ejs
│   │   ├── hero.ejs
│   │   ├── about.ejs
│   │   ├── journey.ejs
│   │   ├── vision.ejs
│   │   ├── focus.ejs
│   │   ├── contact.ejs
│   │   └── footer.ejs
│   └── index.ejs        # Main template
├── server.js            # Express server with email functionality
├── package.json
└── .env                 # Environment variables (create this)
```

## Technologies Used

- **Backend:** Node.js, Express.js
- **Template Engine:** EJS
- **Email Service:** Nodemailer
- **Styling:** Modern CSS with animations
- **Fonts:** Google Fonts (Poppins, Noto Sans Devanagari)
- **Icons:** Font Awesome

## Features Breakdown

### Modular Components
Each section (header, hero, about, journey, vision, focus, contact, footer) is in a separate file for easy maintenance.

### Language Support
- Switch between Marathi and English seamlessly
- All content stored in JSON files
- Easy to add more languages

### Email Functionality
- Contact form sends emails to pankajpatil822@gmail.com
- Uses Gmail SMTP with app-specific password
- Form validation and user feedback

### Modern Design
- Gradient backgrounds
- Smooth animations
- Scroll reveal effects
- Responsive grid layout
- Interactive hover effects
- Sticky header with auto-hide on scroll

## License

Private project for Gajanana Motiram Patil
