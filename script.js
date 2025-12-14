// Attendre que le DOM soit chargé
document.addEventListener('DOMContentLoaded', () => {
  // Sélection des éléments
  const btnForms = document.querySelector('.divFormation');
  const modalBox = document.querySelector('.topbar2');
  const main = document.querySelector('main');
  const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
  const navbar = document.querySelector('.navbar');
  const newsletterForm = document.querySelector('.newsletter-form');
  const newsletterMessage = document.querySelector('.newsletter-message');
  const joinButtons = document.querySelectorAll('.btn-join');
  const scrollButtons = document.querySelectorAll('a[href^="#"]');

  // Gestion du menu des formations
  if (btnForms && modalBox) {
    const toggleFormationMenu = (e) => {
      e.preventDefault();
      e.stopPropagation();
      const isOpen = modalBox.style.display === 'flex';
      modalBox.style.display = isOpen ? 'none' : 'flex';
      btnForms.setAttribute('aria-expanded', !isOpen);
      
      // Animation
      if (!isOpen) {
        modalBox.style.opacity = '0';
        modalBox.style.transform = 'translateY(-10px)';
        setTimeout(() => {
          modalBox.style.opacity = '1';
          modalBox.style.transform = 'translateY(0)';
        }, 10);
      }
    };

    btnForms.addEventListener('click', toggleFormationMenu);
    btnForms.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleFormationMenu(e);
      }
    });

    // Fermer le menu en cliquant ailleurs
    document.addEventListener('click', (e) => {
      if (!btnForms.contains(e.target) && !modalBox.contains(e.target)) {
        modalBox.style.display = 'none';
        btnForms.setAttribute('aria-expanded', 'false');
      }
    });

    // Fermer avec Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modalBox.style.display === 'flex') {
        modalBox.style.display = 'none';
        btnForms.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Menu mobile
  if (mobileMenuToggle && navbar) {
    mobileMenuToggle.addEventListener('click', () => {
      const isExpanded = mobileMenuToggle.getAttribute('aria-expanded') === 'true';
      mobileMenuToggle.setAttribute('aria-expanded', !isExpanded);
      navbar.classList.toggle('mobile-open');
      document.body.style.overflow = !isExpanded ? 'hidden' : '';
    });

    // Fermer le menu mobile en cliquant sur un lien
    const navLinks = navbar.querySelectorAll('a');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navbar.classList.remove('mobile-open');
        mobileMenuToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  // Smooth scroll pour les liens d'ancrage
  scrollButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      const href = button.getAttribute('href');
      if (href && href.startsWith('#')) {
        const targetId = href.substring(1);
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
          e.preventDefault();
          const headerOffset = 100;
          const elementPosition = targetElement.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        }
      }
    });
  });

  // Validation et soumission du formulaire newsletter
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const emailInput = newsletterForm.querySelector('input[type="email"]');
      const email = emailInput.value.trim();

      // Validation de l'email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        showNewsletterMessage('Veuillez entrer une adresse email valide.', 'error');
        return;
      }

      // Simulation d'envoi (remplacer par votre API)
      try {
        showNewsletterMessage('Inscription en cours...', 'loading');
        
        // Simuler un délai d'API
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        showNewsletterMessage('Merci ! Vous êtes maintenant inscrit à notre newsletter.', 'success');
        emailInput.value = '';
        
        // Réinitialiser le message après 5 secondes
        setTimeout(() => {
          newsletterMessage.textContent = '';
          newsletterMessage.className = 'newsletter-message';
        }, 5000);
      } catch (error) {
        showNewsletterMessage('Une erreur est survenue. Veuillez réessayer plus tard.', 'error');
      }
    });
  }

  // Fonction pour afficher les messages de la newsletter
  function showNewsletterMessage(message, type) {
    if (!newsletterMessage) return;
    newsletterMessage.textContent = message;
    newsletterMessage.className = `newsletter-message ${type}`;
  }

  // Animation au scroll (Intersection Observer)
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-in');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observer les sections pour l'animation
  const sectionsToAnimate = document.querySelectorAll('section, .itemsFormations .items, .sectionEvents .item, .sectionTemoignages .item');
  sectionsToAnimate.forEach(section => {
    observer.observe(section);
  });

  // Animation des statistiques (compteur)
  const animateCounter = (element, target, duration = 2000) => {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;

    const updateCounter = () => {
      current += increment;
      if (current < target) {
        element.textContent = Math.floor(current) + (target >= 1000 ? '+' : '');
        requestAnimationFrame(updateCounter);
      } else {
        element.textContent = target + (target >= 1000 ? '+' : '');
      }
    };

    updateCounter();
  };

  // Observer pour déclencher l'animation des compteurs
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const statElement = entry.target.querySelector('h1');
        if (statElement && !statElement.dataset.animated) {
          const text = statElement.textContent;
          const number = parseInt(text.replace(/\D/g, ''));
          if (!isNaN(number)) {
            statElement.dataset.animated = 'true';
            animateCounter(statElement, number, 2000);
          }
        }
        statsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  const statItems = document.querySelectorAll('.containerStats .items, .sectionChiffres .items');
  statItems.forEach(item => {
    statsObserver.observe(item);
  });

  // Gestion du bouton "Nous rejoindre"
  joinButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Scroll vers la section d'inscription
      const inscrireSection = document.querySelector('.sectionInscrire');
      if (inscrireSection) {
        inscrireSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Amélioration de l'accessibilité : gestion du focus
  const focusableElements = document.querySelectorAll('a, button, input, textarea, select, [tabindex]:not([tabindex="-1"])');
  focusableElements.forEach(element => {
    element.addEventListener('focus', () => {
      element.style.outline = '2px solid #ff9800';
      element.style.outlineOffset = '2px';
    });
    element.addEventListener('blur', () => {
      element.style.outline = '';
      element.style.outlineOffset = '';
    });
  });

  // Lazy loading des images
  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          if (img.dataset.src) {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
            imageObserver.unobserve(img);
          }
        }
      });
    });

    const lazyImages = document.querySelectorAll('img[data-src]');
    lazyImages.forEach(img => imageObserver.observe(img));
  }

  // Gestion du scroll pour le header (sticky avec ombre)
  let lastScroll = 0;
  const header = document.querySelector('.topbar');
  
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 50) {
      header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    } else {
      header.style.boxShadow = '0 0 5px rgb(232, 232, 232)';
    }
    
    lastScroll = currentScroll;
  });

  // Animation du bouton WhatsApp
  const whatsappBtn = document.getElementById('iconWhats');
  if (whatsappBtn) {
    whatsappBtn.addEventListener('mouseenter', () => {
      whatsappBtn.style.transform = 'scale(1.1)';
    });
    whatsappBtn.addEventListener('mouseleave', () => {
      whatsappBtn.style.transform = 'scale(1)';
    });
  }
});
