// Portfolio JavaScript - Animations et Interactions Avancées
document.addEventListener('DOMContentLoaded', function() {
    
    // Initialize Lucide icons
    lucide.createIcons();
    
    // ===== ADVANCED PARTICLE SYSTEM =====
    initializeAdvancedParticles();
    
    // ===== ENHANCED CURSOR =====
    initializeEnhancedCursor();
    
    // ===== TYPING EFFECTS =====
    initializeTypingEffects();
    
    // ===== MAGNETIC BUTTON EFFECTS =====
    initializeMagneticEffects();
    
    // ===== HOLOGRAPHIC CARDS =====
    initializeHolographicCards();
    
    // ===== MORPHING BACKGROUNDS =====
    initializeMorphingBackgrounds();
    
    // ===== LIQUID BUTTONS =====
    initializeLiquidButtons();
    
    // ===== ADVANCED REVEAL ANIMATIONS =====
    initializeAdvancedRevealAnimations();
    
    // ===== MATRIX EFFECT =====
    initializeMatrixEffect();
    
    // ===== INTERACTIVE PARTICLES =====
    initializeInteractiveParticles();
    
    // ===== CHARGING BUTTONS =====
    initializeChargingButtons();
    
    // ===== NEON PULSE TEXTS =====
    initializeNeonPulse();
    
    function initializeAdvancedParticles() {
        const particlesContainer = document.getElementById('particles');
        const particleTypes = ['type-1', 'type-2', 'type-3'];
        
        function createAdvancedParticle() {
            const particle = document.createElement('div');
            const type = particleTypes[Math.floor(Math.random() * particleTypes.length)];
            
            particle.className = `particle ${type}`;
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 8 + 's';
            particle.style.animationDuration = (Math.random() * 6 + 6) + 's';
            
            // Position aléatoire
            particle.style.transform = `translateX(${(Math.random() - 0.5) * 200}px)`;
            
            particlesContainer.appendChild(particle);
            
            setTimeout(() => {
                if (particlesContainer.contains(particle)) {
                    particlesContainer.removeChild(particle);
                }
            }, 14000);
        }
        
        // Créer des particules plus fréquemment
        setInterval(createAdvancedParticle, 800);
        
        // Créer quelques particules initiales
        for (let i = 0; i < 10; i++) {
            setTimeout(createAdvancedParticle, i * 200);
        }
    }
    
    function initializeEnhancedCursor() {
        const cursor = document.getElementById('cursor');
        const follower = document.getElementById('cursor-follower');
        let mouseX = 0, mouseY = 0;
        let cursorX = 0, cursorY = 0;
        let followerX = 0, followerY = 0;
        
        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });
        
        function animateCursor() {
            // Interpolation fluide pour le curseur principal
            cursorX += (mouseX - cursorX) * 0.3;
            cursorY += (mouseY - cursorY) * 0.3;
            
            // Interpolation plus lente pour le suiveur
            followerX += (mouseX - followerX) * 0.1;
            followerY += (mouseY - followerY) * 0.1;
            
            cursor.style.transform = `translate(${cursorX}px, ${cursorY}px)`;
            follower.style.transform = `translate(${followerX}px, ${followerY}px)`;
            
            requestAnimationFrame(animateCursor);
        }
        
        animateCursor();
        
        // Effets sur hover
        document.querySelectorAll('a, button, [role="button"], .neon-card').forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.style.transform += ' scale(1.5)';
                cursor.style.background = 'radial-gradient(circle, #ff0080, #ffff00, #00ff88)';
                follower.style.transform += ' scale(2)';
                follower.style.borderColor = 'rgba(255, 0, 128, 0.6)';
            });
            
            el.addEventListener('mouseleave', () => {
                cursor.style.transform = cursor.style.transform.replace(' scale(1.5)', '');
                cursor.style.background = '';
                follower.style.transform = follower.style.transform.replace(' scale(2)', '');
                follower.style.borderColor = '';
            });
        });
    }
    
    function initializeTypingEffects() {
        const typingElements = document.querySelectorAll('.typing-effect');
        
        typingElements.forEach((element, index) => {
            const text = element.textContent;
            element.textContent = '';
            
            setTimeout(() => {
                let i = 0;
                const typeWriter = () => {
                    if (i < text.length) {
                        element.textContent += text.charAt(i);
                        i++;
                        setTimeout(typeWriter, 100 + Math.random() * 100);
                    }
                };
                typeWriter();
            }, index * 500);
        });
    }
    
    // ===== MOBILE MENU =====
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');

    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
        });

        // Close mobile menu when clicking on a link
        const mobileLinks = mobileMenu.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', function() {
                mobileMenu.classList.add('hidden');
            });
        });
    }
    
    // ===== ENHANCED SCROLL EFFECTS =====
    function initializeScrollEffects() {
        let ticking = false;
        
        function updateParallax() {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            
            // Parallaxe pour le hero
            const hero = document.getElementById('accueil');
            if (hero) {
                hero.style.transform = `translate3d(0, ${rate}px, 0)`;
            }
            
            // Effet de parallaxe pour les éléments de background
            const bgElements = document.querySelectorAll('.animated-bg');
            bgElements.forEach(el => {
                el.style.transform = `translate3d(0, ${scrolled * 0.2}px, 0) scale(${1 + scrolled * 0.0002})`;
            });
            
            // Navbar avec effet de blur progressif
            const nav = document.querySelector('nav');
            const opacity = Math.min(scrolled / 100, 1);
            nav.style.background = `rgba(15, 15, 35, ${0.6 + opacity * 0.3})`;
            nav.style.backdropFilter = `blur(${10 + scrolled * 0.05}px)`;
            
            ticking = false;
        }
        
        function requestTick() {
            if (!ticking) {
                requestAnimationFrame(updateParallax);
                ticking = true;
            }
        }
        
        window.addEventListener('scroll', requestTick);
        
        // Smooth scrolling amélioré
        const navLinks = document.querySelectorAll('a[href^="#"]');
        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const targetSection = document.querySelector(targetId);

                if (targetSection) {
                    const offsetTop = targetSection.offsetTop - 64;
                    
                    // Animation personnalisée plus fluide
                    const startPosition = window.pageYOffset;
                    const distance = offsetTop - startPosition;
                    const duration = Math.min(Math.abs(distance) / 2, 1000);
                    let start = null;
                    
                    function smoothScroll(timestamp) {
                        if (!start) start = timestamp;
                        const progress = timestamp - start;
                        const percentage = Math.min(progress / duration, 1);
                        
                        // Easing cubic-bezier
                        const easing = 1 - Math.pow(1 - percentage, 3);
                        window.scrollTo(0, startPosition + distance * easing);
                        
                        if (progress < duration) {
                            requestAnimationFrame(smoothScroll);
                        }
                    }
                    
                    requestAnimationFrame(smoothScroll);
                }
            });
        });
        
        // Navigation active avec transition fluide
        window.addEventListener('scroll', function() {
            const sections = document.querySelectorAll('section[id]');
            const navLinks = document.querySelectorAll('nav a[href^="#"]');

            let current = '';
            sections.forEach(section => {
                const sectionTop = section.offsetTop - 200;
                const sectionHeight = section.clientHeight;

                if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                    current = section.getAttribute('id');
                }
            });

            navLinks.forEach(link => {
                link.classList.remove('text-neon');
                link.style.transform = '';
                if (link.getAttribute('href') === `#${current}`) {
                    link.classList.add('text-neon');
                    link.style.transform = 'scale(1.1)';
                }
            });
        });
    }

    // ===== SCROLL ANIMATIONS =====
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe all animate-in elements
    document.querySelectorAll('.animate-in').forEach(el => {
        observer.observe(el);
    });

    // ===== SKILL BARS ANIMATION =====
    const skillBars = document.querySelectorAll('.skill-progress');
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const width = bar.style.width;
                bar.style.width = '0%';
                
                setTimeout(() => {
                    bar.style.width = width;
                    bar.style.transition = 'width 1.5s ease-out';
                }, 200);
            }
        });
    }, { threshold: 0.5 });
    
    skillBars.forEach(bar => skillObserver.observe(bar));

    // ===== ENHANCED MAGNETIC BUTTONS =====
    const magneticElements = document.querySelectorAll('.btn-primary, .btn-secondary, .neon-card');
    magneticElements.forEach(el => {
        el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            const strength = el.classList.contains('neon-card') ? 0.05 : 0.1;
            
            el.style.transform = `translate(${x * strength}px, ${y * strength}px) rotateX(${y * 0.02}deg) rotateY(${x * 0.02}deg)`;
        });
        
        el.addEventListener('mouseleave', () => {
            el.style.transform = 'translate(0px, 0px) rotateX(0deg) rotateY(0deg)';
        });
        
        // Effet de pulsation au clic
        el.addEventListener('mousedown', () => {
            el.style.transform += ' scale(0.98)';
        });
        
        el.addEventListener('mouseup', () => {
            el.style.transform = el.style.transform.replace(' scale(0.98)', '');
        });
    });

    // ===== FORM HANDLING =====
    const form = document.getElementById('contact-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const formData = new FormData(form);
            const data = Object.fromEntries(formData);
            
            // Basic validation
            if (!data.name || !data.email || !data.message) {
                showNotification('Veuillez remplir tous les champs obligatoires.', 'error');
                return;
            }
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(data.email)) {
                showNotification('Veuillez entrer une adresse email valide.', 'error');
                return;
            }
            
            // Simulate form submission
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            
            submitBtn.innerHTML = '<span class="flex items-center justify-center gap-2"><i data-lucide="loader-2" class="w-5 h-5 animate-spin"></i>Envoi en cours...</span>';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                showNotification('Message envoyé avec succès ! Je vous répondrai sous peu.', 'success');
                form.reset();
                lucide.createIcons();
            }, 2000);
        });
    }
    
    // ===== NOTIFICATION SYSTEM =====
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg transform translate-x-full transition-transform duration-300 ${
            type === 'success' ? 'bg-green-500 text-white' :
            type === 'error' ? 'bg-red-500 text-white' :
            'bg-blue-500 text-white'
        }`;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (document.body.contains(notification)) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }
    
    // ===== CONSOLE EASTER EGG =====
    console.log('%c🚀 Portfolio by Aurélien', 'color: #00ff88; font-size: 20px; font-weight: bold;');
    console.log('%cSi vous voyez ceci, vous êtes probablement un développeur ! 👨‍💻', 'color: #00d4ff; font-size: 14px;');
    console.log('%cN\'hésitez pas à me contacter si vous souhaitez collaborer !', 'color: #ffffff; font-size: 12px;');
    
    function initializeMagneticEffects() {
        const magneticElements = document.querySelectorAll('.btn-primary, .neon-card, .project-card');
        
        magneticElements.forEach(element => {
            element.addEventListener('mousemove', (e) => {
                const rect = element.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const strength = 0.3;
                const transformX = x * strength;
                const transformY = y * strength;
                
                element.style.transform = `translate(${transformX}px, ${transformY}px) rotateX(${y * 0.05}deg) rotateY(${x * 0.05}deg)`;
                element.style.boxShadow = `${transformX}px ${transformY + 10}px 30px rgba(0, 255, 136, 0.3)`;
            });
            
            element.addEventListener('mouseleave', () => {
                element.style.transform = '';
                element.style.boxShadow = '';
            });
        });
    }
    
    function initializeHolographicCards() {
        const cards = document.querySelectorAll('.holographic-card, .glass-card');
        
        cards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = (y - centerY) / 5;
                const rotateY = (x - centerX) / 5;
                
                card.style.transform = `perspective(1000px) rotateX(${-rotateX}deg) rotateY(${rotateY}deg) translateZ(20px)`;
                
                // Effet de gradient qui suit la souris
                const gradientX = (x / rect.width) * 100;
                const gradientY = (y / rect.height) * 100;
                
                card.style.background = `
                    radial-gradient(circle at ${gradientX}% ${gradientY}%, 
                        rgba(0, 255, 136, 0.2) 0%, 
                        rgba(0, 212, 255, 0.1) 50%, 
                        rgba(255, 0, 128, 0.1) 100%
                    )
                `;
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = '';
                card.style.background = '';
            });
        });
    }
    
    function initializeMorphingBackgrounds() {
        const morphingElements = document.querySelectorAll('.morphing-bg');
        
        morphingElements.forEach(element => {
            let animationFrame;
            
            function animateMorphing() {
                const time = Date.now() * 0.001;
                
                const x1 = 50 + Math.sin(time * 0.5) * 30;
                const y1 = 50 + Math.cos(time * 0.3) * 30;
                
                const x2 = 50 + Math.sin(time * 0.7) * 30;
                const y2 = 50 + Math.cos(time * 0.5) * 30;
                
                const x3 = 50 + Math.sin(time * 0.3) * 30;
                const y3 = 50 + Math.cos(time * 0.7) * 30;
                
                element.style.background = `
                    radial-gradient(circle at ${x1}% ${y1}%, #00ff88 0%, transparent 50%),
                    radial-gradient(circle at ${x2}% ${y2}%, #00d4ff 0%, transparent 50%),
                    radial-gradient(circle at ${x3}% ${y3}%, #ff0080 0%, transparent 50%)
                `;
                
                animationFrame = requestAnimationFrame(animateMorphing);
            }
            
            // Observer pour démarrer/arrêter l'animation selon la visibilité
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        animateMorphing();
                    } else {
                        cancelAnimationFrame(animationFrame);
                    }
                });
            });
            
            observer.observe(element);
        });
    }
    
    function initializeLiquidButtons() {
        const liquidButtons = document.querySelectorAll('.liquid-btn, .btn-primary');
        
        liquidButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                const rect = button.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const ripple = document.createElement('div');
                ripple.className = 'ripple-effect';
                ripple.style.position = 'absolute';
                ripple.style.left = x + 'px';
                ripple.style.top = y + 'px';
                ripple.style.width = '0';
                ripple.style.height = '0';
                ripple.style.background = 'rgba(255, 255, 255, 0.5)';
                ripple.style.borderRadius = '50%';
                ripple.style.transform = 'translate(-50%, -50%)';
                ripple.style.animation = 'ripple 0.6s linear';
                ripple.style.pointerEvents = 'none';
                
                button.style.position = 'relative';
                button.appendChild(ripple);
                
                setTimeout(() => {
                    if (button.contains(ripple)) {
                        button.removeChild(ripple);
                    }
                }, 600);
            });
        });
        
        // Ajouter l'animation CSS pour les ripples
        if (!document.querySelector('#ripple-styles')) {
            const style = document.createElement('style');
            style.id = 'ripple-styles';
            style.textContent = `
                @keyframes ripple {
                    to {
                        width: 300px;
                        height: 300px;
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }
    
    function initializeAdvancedRevealAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const element = entry.target;
                    
                    // Ajout d'effets selon le type d'élément
                    if (element.classList.contains('skill-item')) {
                        element.style.animation = 'slideInLeft 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards';
                        
                        // Animer la barre de progression
                        const skillBar = element.querySelector('.skill-progress');
                        if (skillBar) {
                            const percentage = skillBar.dataset.percentage || '0';
                            setTimeout(() => {
                                skillBar.style.width = percentage + '%';
                            }, 300);
                        }
                    } else if (element.classList.contains('project-card')) {
                        element.style.animation = 'scaleInUp 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards';
                    } else {
                        element.style.animation = 'fadeInUp 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards';
                    }
                    
                    revealObserver.unobserve(element);
                }
            });
        }, observerOptions);
        
        // Observer tous les éléments révélables
        document.querySelectorAll('.reveal-animation, .skill-item, .project-card, .glass-card').forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            revealObserver.observe(el);
        });
        
        // Ajouter les animations CSS si elles n'existent pas
        if (!document.querySelector('#reveal-animations')) {
            const style = document.createElement('style');
            style.id = 'reveal-animations';
            style.textContent = `
                @keyframes fadeInUp {
                    from {
                        opacity: 0;
                        transform: translateY(30px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                
                @keyframes slideInLeft {
                    from {
                        opacity: 0;
                        transform: translateX(-30px);
                    }
                    to {
                        opacity: 1;
                        transform: translateX(0);
                    }
                }
                
                @keyframes scaleInUp {
                    from {
                        opacity: 0;
                        transform: translateY(30px) scale(0.9);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0) scale(1);
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }
    
    function initializeMatrixEffect() {
        const matrixContainer = document.createElement('div');
        matrixContainer.className = 'matrix-bg';
        document.body.appendChild(matrixContainer);
        
        const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
        const columns = Math.floor(window.innerWidth / 20);
        
        function createMatrixChar() {
            const char = document.createElement('div');
            char.className = 'matrix-char';
            char.textContent = chars[Math.floor(Math.random() * chars.length)];
            char.style.left = Math.random() * 100 + '%';
            char.style.animationDuration = (Math.random() * 3 + 2) + 's';
            char.style.animationDelay = Math.random() * 2 + 's';
            
            matrixContainer.appendChild(char);
            
            setTimeout(() => {
                if (matrixContainer.contains(char)) {
                    matrixContainer.removeChild(char);
                }
            }, 5000);
        }
        
        // Créer des caractères de la matrice périodiquement
        setInterval(createMatrixChar, 200);
    }
    
    function initializeInteractiveParticles() {
        let mouseX = 0, mouseY = 0;
        let particles = [];
        
        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            
            // Créer une particule au mouvement de la souris
            if (Math.random() < 0.3) {
                createInteractiveParticle(mouseX, mouseY);
            }
        });
        
        function createInteractiveParticle(x, y) {
            const particle = document.createElement('div');
            particle.className = 'interactive-particle';
            particle.style.left = x + 'px';
            particle.style.top = y + 'px';
            
            document.body.appendChild(particle);
            particles.push(particle);
            
            setTimeout(() => {
                if (document.body.contains(particle)) {
                    document.body.removeChild(particle);
                    particles = particles.filter(p => p !== particle);
                }
            }, 3000);
        }
        
        // Animation continue des particules
        function animateParticles() {
            particles.forEach(particle => {
                const rect = particle.getBoundingClientRect();
                const dx = mouseX - rect.left;
                const dy = mouseY - rect.top;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 100) {
                    const force = (100 - distance) / 100;
                    const moveX = (dx / distance) * force * 2;
                    const moveY = (dy / distance) * force * 2;
                    
                    particle.style.transform = `translate(${moveX}px, ${moveY}px) scale(${1 + force})`;
                }
            });
            
            requestAnimationFrame(animateParticles);
        }
        
        animateParticles();
    }
    
    function initializeChargingButtons() {
        const buttons = document.querySelectorAll('.btn-primary, .btn-secondary');
        
        buttons.forEach(button => {
            button.classList.add('charging-btn');
            
            button.addEventListener('mouseenter', () => {
                // Effet de charge au survol
                const chargingEffect = document.createElement('div');
                chargingEffect.style.position = 'absolute';
                chargingEffect.style.top = '0';
                chargingEffect.style.left = '0';
                chargingEffect.style.width = '0%';
                chargingEffect.style.height = '100%';
                chargingEffect.style.background = 'rgba(255, 255, 255, 0.1)';
                chargingEffect.style.transition = 'width 1s ease';
                chargingEffect.style.zIndex = '-1';
                
                button.style.position = 'relative';
                button.appendChild(chargingEffect);
                
                setTimeout(() => {
                    chargingEffect.style.width = '100%';
                }, 50);
            });
            
            button.addEventListener('mouseleave', () => {
                const chargingEffect = button.querySelector('div:last-child');
                if (chargingEffect && chargingEffect.style.background === 'rgba(255, 255, 255, 0.1)') {
                    chargingEffect.style.width = '0%';
                    setTimeout(() => {
                        if (button.contains(chargingEffect)) {
                            button.removeChild(chargingEffect);
                        }
                    }, 1000);
                }
            });
        });
    }
    
    function initializeNeonPulse() {
        const neonTexts = document.querySelectorAll('.gradient-text, .neon-pulse-text');
        
        neonTexts.forEach(text => {
            text.addEventListener('mouseenter', () => {
                text.style.animation = 'neon-pulse 0.5s ease-in-out infinite alternate';
            });
            
            text.addEventListener('mouseleave', () => {
                text.style.animation = '';
            });
        });
        
        // Effet de scan périodique sur les titres
        const titles = document.querySelectorAll('h1, h2, h3');
        titles.forEach(title => {
            title.classList.add('scan-line');
        });
    }
    
    // ===== PARALLAX ENHANCED =====
    function initializeEnhancedParallax() {
        let ticking = false;
        
        function updateParallax() {
            const scrollY = window.pageYOffset;
            
            document.querySelectorAll('.parallax-element').forEach((element, index) => {
                const speed = (index + 1) * 0.5;
                element.style.transform = `translateY(${scrollY * speed}px)`;
            });
            
            // Effet de parallax sur l'arrière-plan morphing
            const morphingBgs = document.querySelectorAll('.morphing-bg');
            morphingBgs.forEach(bg => {
                bg.style.transform = `translateY(${scrollY * 0.3}px)`;
            });
            
            ticking = false;
        }
        
        function requestTick() {
            if (!ticking) {
                requestAnimationFrame(updateParallax);
                ticking = true;
            }
        }
        
        window.addEventListener('scroll', requestTick);
    }
    
    initializeEnhancedParallax();
});
