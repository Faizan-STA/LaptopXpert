
        tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        brand: {
                            50: '#eff6ff',
                            100: '#dbeafe',
                            200: '#bfdbfe',
                            300: '#93c5fd',
                            400: '#60a5fa',
                            500: '#3b82f6',
                            600: '#2563eb',
                            700: '#1d4ed8',
                            800: '#1e40af',
                            900: '#1e3a8a',
                            950: '#0c1e4a'
                        },
                        dark: {
                            50: '#f8fafc',
                            100: '#f1f5f9',
                            200: '#e2e8f0',
                            300: '#cbd5e1',
                            400: '#94a3b8',
                            500: '#64748b',
                            600: '#475569',
                            700: '#334155',
                            800: '#1e293b',
                            900: '#0f172a',
                            950: '#020617'
                        }
                    },
                    fontFamily: {
                        sans: ['Inter', 'sans-serif'],
                        serif: ['Playfair Display', 'serif']
                    }
                }
            }
        }
    

        // ===== LOADER =====
        window.addEventListener('load', () => {
            const loader = document.getElementById('loader');
            setTimeout(() => {
                loader.classList.add('hidden');
                document.getElementById('hero').classList.add('hero-loaded');
            }, 600);
        });

        // ===== NAVBAR SCROLL =====
        const navbar = document.getElementById('navbar');
        let lastScroll = 0;
        window.addEventListener('scroll', () => {
            const currentScroll = window.scrollY;
            if (currentScroll > 50) {
                navbar.classList.add('nav-scrolled');
            } else {
                navbar.classList.remove('nav-scrolled');
            }
            lastScroll = currentScroll;
        });

        // ===== MOBILE MENU =====
        const menuBtn = document.getElementById('menuBtn');
        const mobileMenu = document.getElementById('mobileMenu');
        const menuIcon = document.getElementById('menuIcon');
        let menuOpen = false;

        menuBtn.addEventListener('click', () => {
            menuOpen = !menuOpen;
            mobileMenu.classList.toggle('hidden');
            menuIcon.setAttribute('data-icon', menuOpen ? 'mdi:close' : 'mdi:menu');
        });

        // Close menu on link click
        document.querySelectorAll('.mobile-link').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
                menuOpen = false;
                menuIcon.setAttribute('data-icon', 'mdi:menu');
            });
        });

        // ===== MOBILE CALL BAR =====
        const mobileCallBar = document.getElementById('mobileCallBar');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 600) {
                mobileCallBar.classList.add('show');
            } else {
                mobileCallBar.classList.remove('show');
            }
        });

        // ===== SCROLL ANIMATIONS =====
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const delay = entry.target.style.transitionDelay || '0s';
                    entry.target.style.transitionDelay = delay;
                    entry.target.classList.add('visible');
                    
                    // Trigger counter animation if in view
                    const counters = entry.target.querySelectorAll('.counter');
                    counters.forEach(counter => animateCounter(counter));
                }
            });
        }, observerOptions);

        document.querySelectorAll('.animate-on-scroll').forEach(el => {
            observer.observe(el);
        });

        // ===== COUNTER ANIMATION =====
        function animateCounter(el) {
            if (el.dataset.animated) return;
            el.dataset.animated = 'true';
            const target = parseInt(el.dataset.target);
            const duration = 2000;
            const step = target / (duration / 16);
            let current = 0;

            const timer = setInterval(() => {
                current += step;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                el.textContent = Math.floor(current) + '+';
            }, 16);
        }

        // Also observe counters that aren't inside animate-on-scroll
        document.querySelectorAll('.counter').forEach(el => {
            const counterObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        animateCounter(entry.target);
                    }
                });
            }, { threshold: 0.5 });
            counterObserver.observe(el);
        });

        // ===== PRODUCT FILTER =====
        const filterBtns = document.querySelectorAll('.filter-btn');
        const productCards = document.querySelectorAll('.product-card');

        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Update active state
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const filter = btn.dataset.filter;

                productCards.forEach(card => {
                    const categories = card.dataset.category;
                    if (filter === 'all' || categories.includes(filter)) {
                        card.style.display = '';
                        card.style.opacity = '0';
                        card.style.transform = 'translateY(20px)';
                        setTimeout(() => {
                            card.style.transition = 'all 0.4s ease';
                            card.style.opacity = '1';
                            card.style.transform = 'translateY(0)';
                        }, 50);
                    } else {
                        card.style.transition = 'all 0.3s ease';
                        card.style.opacity = '0';
                        card.style.transform = 'scale(0.95)';
                        setTimeout(() => {
                            card.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });

        // ===== CONTACT FORM → WHATSAPP =====
        document.getElementById('contactForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('formName').value.trim();
            const phone = document.getElementById('formPhone').value.trim();
            const issue = document.getElementById('formIssue').value;
            const message = document.getElementById('formMessage').value.trim();

            if (!name || !phone || !issue) {
                showToast('Please fill all required fields.');
                return;
            }

            let whatsappMsg = `Hi Laptop Xpert, I need help with my laptop.\n\n*Name:* ${name}\n*Phone:* ${phone}\n*Issue:* ${issue}`;
            if (message) {
                whatsappMsg += `\n*Details:* ${message}`;
            }

            const encodedMsg = encodeURIComponent(whatsappMsg);
            window.open(`https://wa.me/919XXXXXXXXX?text=${encodedMsg}`, '_blank');

            showToast('Opening WhatsApp... Thanks ' + name + '!');
            this.reset();
        });

        // ===== TOAST NOTIFICATION =====
        function showToast(msg) {
            const toast = document.getElementById('toast');
            const toastMsg = document.getElementById('toastMsg');
            toastMsg.textContent = msg;
            toast.classList.add('show');
            setTimeout(() => {
                toast.classList.remove('show');
            }, 3500);
        }

        // ===== SMOOTH SCROLL for anchor links =====
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                if (href === '#') return;
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    const navHeight = navbar.offsetHeight;
                    const targetPosition = target.getBoundingClientRect().top + window.scrollY - navHeight - 10;
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });

        // ===== ACTIVE NAV LINK HIGHLIGHT =====
        const sections = document.querySelectorAll('section[id]');
        window.addEventListener('scroll', () => {
            let current = '';
            sections.forEach(section => {
                const sectionTop = section.offsetTop - 120;
                if (window.scrollY >= sectionTop) {
                    current = section.getAttribute('id');
                }
            });
            document.querySelectorAll('nav a[href^="#"]').forEach(link => {
                link.classList.remove('text-white');
                if (link.getAttribute('href') === `#${current}`) {
                    link.classList.add('text-white');
                }
            });
        });
    