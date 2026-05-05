// =================================
// FUNCIONALIDADES INTERACTIVAS
// =================================

document.addEventListener('DOMContentLoaded', function() {
    // Toggle del menú hamburguesa
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('nav ul');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            const isExpanded = this.getAttribute('aria-expanded') === 'true';
            this.setAttribute('aria-expanded', !isExpanded);
            navMenu.classList.toggle('active');
        });
        
        // Cerrar menú al hacer clic en un enlace (o presionar Esc)
        document.querySelectorAll('nav a').forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', 'false');
            });
        });

        // Cerrar menú al presionar Escape
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', 'false');
                menuToggle.focus();
            }
        });
    }
    
    // Botón ir arriba
    const scrollToTopBtn = document.querySelector('.scroll-to-top');
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollToTopBtn?.classList.add('visible');
            scrollToTopBtn?.setAttribute('aria-hidden', 'false');
        } else {
            scrollToTopBtn?.classList.remove('visible');
            scrollToTopBtn?.setAttribute('aria-hidden', 'true');
        }
    });
    
    if (scrollToTopBtn) {
        scrollToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
            document.querySelector('main').focus();
        });
    }
    
    // Lightbox para galería
    setupLightbox();
    
    // Acordeones para catequesis
    setupAccordions();
    
    // Notificaciones de accesibilidad
    setupAccessibility();
    
    // Indicador de sección activa
    setupActiveSectionIndicator();
    
    // Animaciones en scroll
    setupScrollAnimations();
    
    // Filtro de programación
    setupProgrammingFilter();
    
    // Contador regresivo
    setupCountdown();
    
    // Carrusel de testimonios
    setupTestimonialCarousel();
    
    // Botones de compartir
    setupShareButtons();
    
    // Progress bar
    setupProgressBar();
});

// Configurar Lightbox
function setupLightbox() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightbox-image');
    const lightboxClose = document.querySelector('.lightbox-close');
    const lightboxPrev = document.querySelector('.lightbox-prev');
    const lightboxNext = document.querySelector('.lightbox-next');
    const thumbnailsContainer = document.getElementById('gallery-thumbnails');
    
    if (!lightbox) return;
    
    let currentImageIndex = 0;
    const images = Array.from(galleryItems).map(item => {
        const img = item.querySelector('img');
        return img.dataset.src || img.src;
    });
    
    // Crear thumbnails
    function createThumbnails() {
        if (!thumbnailsContainer) return;
        thumbnailsContainer.innerHTML = '';
        
        images.forEach((src, index) => {
            const thumbnail = document.createElement('img');
            thumbnail.src = src;
            thumbnail.alt = `Thumbnail ${index + 1}`;
            thumbnail.className = `gallery-thumbnail ${index === 0 ? 'active' : ''}`;
            thumbnail.style.cursor = 'pointer';
            
            thumbnail.addEventListener('click', () => {
                currentImageIndex = index;
                showImage(currentImageIndex);
                updateThumbnails();
            });
            
            thumbnailsContainer.appendChild(thumbnail);
        });
    }
    
    function updateThumbnails() {
        const thumbnails = document.querySelectorAll('.gallery-thumbnail');
        thumbnails.forEach((thumb, index) => {
            thumb.classList.toggle('active', index === currentImageIndex);
        });
    }
    
    function showImage(index) {
        if (index < 0) currentImageIndex = images.length - 1;
        if (index >= images.length) currentImageIndex = 0;
        lightboxImage.src = images[currentImageIndex];
        lightboxImage.alt = `Foto ${currentImageIndex + 1} de ${images.length}`;
        updateThumbnails();
    }
    
    galleryItems.forEach((item, index) => {
        item.addEventListener('click', function() {
            currentImageIndex = index;
            showImage(currentImageIndex);
            createThumbnails();
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
            lightboxClose.focus();
        });
        
        // Hacer clickeable con teclado
        item.setAttribute('role', 'button');
        item.setAttribute('tabindex', '0');
        item.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                currentImageIndex = index;
                showImage(currentImageIndex);
                createThumbnails();
                lightbox.classList.add('active');
                document.body.style.overflow = 'hidden';
                lightboxClose.focus();
            }
        });
    });
    
    lightboxClose?.addEventListener('click', function() {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
    
    lightboxPrev?.addEventListener('click', function() {
        currentImageIndex--;
        showImage(currentImageIndex);
    });
    
    lightboxNext?.addEventListener('click', function() {
        currentImageIndex++;
        showImage(currentImageIndex);
    });
    
    lightbox?.addEventListener('click', function(e) {
        if (e.target === lightbox) {
            lightbox.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
    
    // Navegación con teclado
    document.addEventListener('keydown', function(e) {
        if (!lightbox.classList.contains('active')) return;
        if (e.key === 'ArrowLeft') {
            e.preventDefault();
            currentImageIndex--;
            showImage(currentImageIndex);
        }
        if (e.key === 'ArrowRight') {
            e.preventDefault();
            currentImageIndex++;
            showImage(currentImageIndex);
        }
        if (e.key === 'Escape') {
            e.preventDefault();
            lightbox.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
}

// Configurar Acordeones
function setupAccordions() {
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    
    accordionHeaders.forEach((header, index) => {
        header.setAttribute('tabindex', '0');
        header.setAttribute('role', 'button');
        header.setAttribute('aria-expanded', 'false');
        header.id = header.id || `accordion-header-${index}`;
        
        const content = header.nextElementSibling;
        if (content) {
            content.id = content.id || `accordion-content-${index}`;
            header.setAttribute('aria-controls', content.id);
        }
        
        function toggleAccordion() {
            const isActive = header.classList.contains('active');
            
            // Cerrar otros acordeones en el mismo grupo
            const parent = header.closest('.accordion-group');
            if (parent) {
                parent.querySelectorAll('.accordion-header').forEach(h => {
                    if (h !== header && h.classList.contains('active')) {
                        h.classList.remove('active');
                        h.setAttribute('aria-expanded', 'false');
                        const nextContent = h.nextElementSibling;
                        if (nextContent) nextContent.classList.remove('active');
                    }
                });
            }
            
            // Toggle del actual
            header.classList.toggle('active');
            header.setAttribute('aria-expanded', !isActive);
            content?.classList.toggle('active');
        }
        
        header.addEventListener('click', toggleAccordion);
        header.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleAccordion();
            }
        });
    });
}

// Mejoras de accesibilidad
function setupAccessibility() {
    // Focus visible en navegación por teclado
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-nav');
        }
    });
    
    document.addEventListener('mousedown', function() {
        document.body.classList.remove('keyboard-nav');
    });
    
    // Mejorar contraste en focus
    const allLinks = document.querySelectorAll('a, button');
    allLinks.forEach(el => {
        el.addEventListener('focus', function() {
            this.style.outline = '3px solid #D4AF37';
            this.style.outlineOffset = '2px';
        });
        
        el.addEventListener('blur', function() {
            this.style.outline = 'none';
        });
    });
}

// Animación suave para anclas
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            target.focus();
        }
    });
});

// Analytics tracking
function trackEvent(category, action, label) {
    if (window.gtag) {
        gtag('event', action, {
            'event_category': category,
            'event_label': label
        });
    }
}

// Track externos
document.querySelectorAll('a[target="_blank"]').forEach(link => {
    link.addEventListener('click', function() {
        trackEvent('outbound', 'click', this.href);
    });
});

// =================================
// INDICADOR DE SECCIÓN ACTIVA
// =================================

function setupActiveSectionIndicator() {
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    const sections = document.querySelectorAll('section[id]');
    
    function updateActiveLink() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (window.pageYOffset >= sectionTop - 200 && window.pageYOffset < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if (href === `#${current}`) {
                link.classList.add('active');
            }
        });
    }
    
    window.addEventListener('scroll', updateActiveLink);
    updateActiveLink();
}

// =================================
// ANIMACIONES EN SCROLL
// =================================

function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('section, .day-card, .gallery-item').forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
}

// =================================
// FILTRO DE PROGRAMACIÓN
// =================================

function setupProgrammingFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const dayCards = document.querySelectorAll('.day-card');
    
    if (!filterButtons.length) return;
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filterValue = this.getAttribute('data-filter');
            
            // Actualizar botones activos
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Filtrar tarjetas
            dayCards.forEach(card => {
                const hasFilter = card.textContent.toLowerCase().includes(filterValue.toLowerCase()) || filterValue === 'all';
                
                if (hasFilter) {
                    card.style.display = '';
                    setTimeout(() => card.classList.add('fade-in-visible'), 10);
                } else {
                    card.style.display = 'none';
                }
            });
            
            trackEvent('filter', 'programming', filterValue);
        });
    });
}

// =================================
// CONTADOR REGRESIVO
// =================================

function setupCountdown() {
    const countdownElement = document.getElementById('countdown');
    if (!countdownElement) return;
    
    const eventDate = new Date('2025-09-11T00:00:00').getTime();
    
    function updateCountdown() {
        const now = new Date().getTime();
        const difference = eventDate - now;
        
        if (difference > 0) {
            const days = Math.floor(difference / (1000 * 60 * 60 * 24));
            const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((difference % (1000 * 60)) / 1000);
            
            document.getElementById('countdown-days').textContent = String(days).padStart(2, '0');
            document.getElementById('countdown-hours').textContent = String(hours).padStart(2, '0');
            document.getElementById('countdown-minutes').textContent = String(minutes).padStart(2, '0');
            document.getElementById('countdown-seconds').textContent = String(seconds).padStart(2, '0');
        } else {
            countdownElement.innerHTML = '<p style="text-align: center; font-size: 1.2rem;">¡Las Fiestas han comenzado!</p>';
            clearInterval(countdownInterval);
        }
    }
    
    updateCountdown();
    const countdownInterval = setInterval(updateCountdown, 1000);
}

// =================================
// CARRUSEL DE TESTIMONIOS
// =================================

function setupTestimonialCarousel() {
    const carousel = document.querySelector('.testimonial-carousel');
    const testimonials = document.querySelectorAll('.testimonial-card');
    const prevBtn = document.querySelector('.testimonial-prev');
    const nextBtn = document.querySelector('.testimonial-next');
    
    if (!carousel || !testimonials.length) return;
    
    let currentIndex = 0;
    
    function showTestimonial(index) {
        testimonials.forEach((card, i) => {
            card.classList.toggle('active', i === index);
        });
    }
    
    function nextTestimonial() {
        currentIndex = (currentIndex + 1) % testimonials.length;
        showTestimonial(currentIndex);
        trackEvent('testimonial', 'view', `testimonial_${currentIndex + 1}`);
    }
    
    function prevTestimonial() {
        currentIndex = (currentIndex - 1 + testimonials.length) % testimonials.length;
        showTestimonial(currentIndex);
    }
    
    if (nextBtn) nextBtn.addEventListener('click', nextTestimonial);
    if (prevBtn) prevBtn.addEventListener('click', prevTestimonial);
    
    // Auto-advance cada 5 segundos
    setInterval(nextTestimonial, 5000);
    
    showTestimonial(0);
}

// =================================
// BOTONES DE COMPARTIR
// =================================

function setupShareButtons() {
    const shareButtons = document.querySelectorAll('.share-event');
    
    shareButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const platform = this.getAttribute('data-platform');
            const eventText = this.closest('.day-card').querySelector('h3').textContent;
            const location = this.closest('.day-card').querySelector('.location').textContent;
            const isMobileDevice = /Android|iPhone|iPad|iPod|Windows Phone|Mobile/i.test(navigator.userAgent);
            
            let shareUrl = '';
            const pageUrl = window.location.href;
            const message = `Únete a mí en ${eventText}. ${location} 🙏 ${pageUrl}`;
            const encodedWhatsappMessage = encodeURIComponent(message + ' - Fiestas de la Chinca');
            
            if (platform === 'whatsapp') {
                shareUrl = isMobileDevice
                    ? `whatsapp://send?text=${encodedWhatsappMessage}`
                    : `https://web.whatsapp.com/send?text=${encodedWhatsappMessage}`;
            } else if (platform === 'twitter') {
                shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(message)}`;
            } else if (platform === 'telegram') {
                shareUrl = `https://t.me/share/url?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent(message)}`;
            }
            
            if (shareUrl) {
                const shareWindow = window.open(shareUrl, '_blank', 'noopener,noreferrer');

                if (!shareWindow) {
                    window.location.href = shareUrl;
                }

                trackEvent('share', platform, eventText);
            }
        });
    });
}

// =================================
// PROGRESS BAR
// =================================

function setupProgressBar() {
    const progressBar = document.querySelector('.progress-bar-fill');
    if (!progressBar) return;
    
    function updateProgress() {
        const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrolled = (window.pageYOffset / windowHeight) * 100;
        progressBar.style.width = scrolled + '%';
    }
    
    window.addEventListener('scroll', updateProgress);
    updateProgress();
}
