// Smooth scroll to section
function scrollToSection(id) {
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
}

// Mobile menu toggle
document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.getElementById('hamburger');
  const nav = document.getElementById('nav');
  
  if (hamburger && nav) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      nav.classList.toggle('active');
    });
    
    // Close menu when clicking on a link
    const navLinks = nav.querySelectorAll('a');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        nav.classList.remove('active');
      });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!hamburger.contains(e.target) && !nav.contains(e.target)) {
        hamburger.classList.remove('active');
        nav.classList.remove('active');
      }
    });
  }
});

// Language switcher
function switchLanguage(lang) {
  // For GitHub Pages static hosting
  if (lang === 'mr') {
    window.location.href = './index.html';
  } else {
    window.location.href = `./${lang}.html`;
  }
}

// Scroll reveal animation
function reveal() {
  const reveals = document.querySelectorAll('.reveal');
  
  reveals.forEach(element => {
    const windowHeight = window.innerHeight;
    const elementTop = element.getBoundingClientRect().top;
    const elementVisible = 150;
    
    if (elementTop < windowHeight - elementVisible) {
      element.classList.add('active');
    }
  });
}

window.addEventListener('scroll', reveal);
reveal(); // Check on page load

// Modal functions
function openJoinModal() {
  const modal = document.getElementById('joinModal');
  modal.style.display = 'flex';
  document.body.style.overflow = 'hidden';
}

function closeJoinModal() {
  const modal = document.getElementById('joinModal');
  modal.style.display = 'none';
  document.body.style.overflow = 'auto';
}

// Contact form submission
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contactForm');
  const formMessage = document.getElementById('formMessage');
  
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const formData = new FormData(form);
      const name = formData.get('name');
      const email = formData.get('email');
      const message = formData.get('message');
      
      // Create mailto link for static hosting
      const subject = encodeURIComponent(`Website Contact from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
      const mailtoLink = `mailto:contact@example.com?subject=${subject}&body=${body}`;
      
      // Open email client
      window.location.href = mailtoLink;
      
      // Show success message
      formMessage.textContent = 'Your email client will open. Please send the email. / तुमचा ईमेल क्लायंट उघडेल. कृपया ईमेल पाठवा.';
      formMessage.className = 'form-message success';
      form.reset();
      
      setTimeout(() => {
        formMessage.textContent = '';
        formMessage.className = 'form-message';
      }, 5000);
    });
  }

  // Join movement form submission
  const joinForm = document.getElementById('joinForm');
  const joinMessage = document.getElementById('joinMessage');
  
  if (joinForm) {
    joinForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const formData = new FormData(joinForm);
      const fullname = formData.get('fullname');
      const location = formData.get('location');
      const email = formData.get('email');
      const mobile = formData.get('mobile');
      
      // Create mailto link for static hosting
      const subject = encodeURIComponent(`Join Movement - ${fullname}`);
      const body = encodeURIComponent(`New Movement Registration:\n\nFull Name: ${fullname}\nLocation: ${location}\nEmail: ${email}\nMobile: ${mobile}`);
      const mailtoLink = `mailto:contact@example.com?subject=${subject}&body=${body}`;
      
      // Open email client
      window.location.href = mailtoLink;
      
      // Show success message
      joinMessage.textContent = 'Your email client will open. Please send the email. / तुमचा ईमेल क्लायंट उघडेल. कृपया ईमेल पाठवा.';
      joinMessage.className = 'form-message success';
      joinForm.reset();
      
      setTimeout(() => {
        closeJoinModal();
        joinMessage.textContent = '';
        joinMessage.className = 'form-message';
      }, 3000);
    });
  }

  // Modal close handlers
  const modal = document.getElementById('joinModal');
  const closeBtn = document.querySelector('.modal-close');
  
  if (closeBtn) {
    closeBtn.addEventListener('click', closeJoinModal);
  }
  
  if (modal) {
    window.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeJoinModal();
      }
    });
  }
});

// Add mobile menu toggle
document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('.header');
  let lastScroll = 0;
  
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > lastScroll && currentScroll > 100) {
      header.style.transform = 'translateY(-100%)';
    } else {
      header.style.transform = 'translateY(0)';
    }
    
    lastScroll = currentScroll;
  });
});
