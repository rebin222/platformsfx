document.addEventListener('DOMContentLoaded', () => {
    // ==========================================
    // SPA ROUTER
    // ==========================================
    const app = document.getElementById('app');

    const routes = {
        '/': homePage,
        '/crm': crmPage,
        '/trading': tradingPage,
        '/betting': bettingPage,
        '/websites': websitesPage,
        '/voip': voipPage,
        '/about': aboutPage,
        '/contact': contactPage,
    };

    function getRoute() {
        const hash = window.location.hash.slice(1) || '/';
        return hash;
    }

    function navigate() {
        const route = getRoute();
        const pageBuilder = routes[route] || notFoundPage;

        // Fade out
        app.classList.add('page-exit');

        setTimeout(() => {
            app.innerHTML = pageBuilder();
            app.classList.remove('page-exit');
            app.classList.add('page-enter');
            window.scrollTo({ top: 0, behavior: 'instant' });

            // Accessibility: move focus into new page content for screen readers
            app.focus();

            // Toggle header style for dark hero only on home page
            document.body.classList.toggle('hero-is-dark', route === '/');

            setTimeout(() => {
                app.classList.remove('page-enter');
            }, 500);

            initPageFeatures();
            updateActiveNav();
        }, 250);
    }

    window.addEventListener('hashchange', navigate);
    navigate();

    // ==========================================
    // HEADER
    // ==========================================
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        header.classList.toggle('scrolled', window.scrollY > 50);
    });

    // Mobile menu
    const mobileToggle = document.getElementById('mobileToggle');
    const mobileOverlay = document.getElementById('mobileNavOverlay');

    mobileToggle.addEventListener('click', () => {
        const isActive = mobileToggle.classList.toggle('active');
        mobileToggle.setAttribute('aria-expanded', String(isActive));
        mobileOverlay.classList.toggle('open');
        mobileOverlay.setAttribute('aria-hidden', String(!isActive));
        document.body.classList.toggle('no-scroll');
    });

    mobileOverlay.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mobileToggle.classList.remove('active');
            mobileToggle.setAttribute('aria-expanded', 'false');
            mobileOverlay.classList.remove('open');
            mobileOverlay.setAttribute('aria-hidden', 'true');
            document.body.classList.remove('no-scroll');
        });
    });

    // Touch-friendly dropdown: allow click to toggle on touch devices
    document.querySelectorAll('.dropdown-trigger').forEach(trigger => {
        trigger.addEventListener('click', () => {
            const menu = trigger.closest('.dropdown').querySelector('.dropdown-menu');
            const isOpen = menu.classList.toggle('open');
            trigger.setAttribute('aria-expanded', String(isOpen));
            // Close other open dropdowns
            document.querySelectorAll('.dropdown-menu.open').forEach(m => {
                if (m !== menu) {
                    m.classList.remove('open');
                    m.closest('.dropdown').querySelector('.dropdown-trigger').setAttribute('aria-expanded', 'false');
                }
            });
        });
    });

    // Close dropdowns on outside click
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.dropdown')) {
            document.querySelectorAll('.dropdown-menu.open').forEach(m => m.classList.remove('open'));
            document.querySelectorAll('.dropdown-trigger[aria-expanded="true"]').forEach(t => t.setAttribute('aria-expanded', 'false'));
        }
    });

    function updateActiveNav() {
        const route = getRoute();
        document.querySelectorAll('.nav-link').forEach(link => {
            const linkRoute = link.getAttribute('data-route');
            link.classList.toggle('active', linkRoute === route);
        });
    }

    // ==========================================
    // PAGE FEATURES (re-init after route change)
    // ==========================================
    function initPageFeatures() {
        // FAQ accordion
        document.querySelectorAll('.faq-item').forEach(item => {
            const btn = item.querySelector('.faq-header');
            if (btn) {
                btn.addEventListener('click', () => {
                    const wasActive = item.classList.contains('active');
                    document.querySelectorAll('.faq-item').forEach(f => f.classList.remove('active'));
                    if (!wasActive) item.classList.add('active');
                });
            }
        });

        // Scroll-triggered animations
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

        document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

        // Animated counters
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounters(entry.target);
                    counterObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });

        document.querySelectorAll('.stats-row').forEach(el => counterObserver.observe(el));

        // Contact form
        const form = document.querySelector('.contact-form');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                const btn = form.querySelector('button[type="submit"]');
                if (btn.disabled) return; // prevent duplicate submissions
                btn.disabled = true;
                btn.textContent = 'Sending...';
                setTimeout(() => {
                    btn.textContent = 'Message Sent!';
                    btn.classList.add('sent');
                    setTimeout(() => {
                        btn.textContent = 'Send Message';
                        btn.classList.remove('sent');
                        btn.disabled = false;
                        form.reset();
                    }, 3000);
                }, 600);
            });
        }
    }

    function animateCounters(container) {
        container.querySelectorAll('.stat-number').forEach(el => {
            const target = parseInt(el.getAttribute('data-count'));
            if (isNaN(target)) return;
            let current = 0;
            const step = Math.max(1, Math.floor(target / 60));
            const timer = setInterval(() => {
                current += step;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                el.textContent = current.toLocaleString() + (el.dataset.suffix || '');
            }, 25);
        });
    }

    // ==========================================
    // PAGE TEMPLATES
    // ==========================================

    function homePage() {
        return `
        <section class="hero-home">
            <div class="container hero-home-inner">
                <div class="hero-badge reveal">
                    <span class="badge-pulse"></span>
                    Trusted by 5,000+ businesses
                </div>
                <h1 class="hero-headline reveal">
                    We build the tech.<br>
                    <em>You run the business.</em>
                </h1>
                <p class="hero-sub reveal">CRM, trading platforms, betting systems, websites, and VoIP — designed, built, and maintained so you can focus on what matters.</p>

                <div class="hero-personas reveal">
                    <a href="#/contact" class="persona-card persona-john">
                        <img src="images/persona_launch.png" alt="" class="persona-img">
                        <div class="persona-text">
                            <h3>Starting something new?</h3>
                            <p>We'll handle the technology — platform, CRM, website, the full stack.</p>
                            <span class="persona-cta">Talk to us <i class="fa-solid fa-arrow-right"></i></span>
                        </div>
                    </a>
                    <a href="#/contact" class="persona-card persona-brian">
                        <img src="images/persona_upgrade.png" alt="" class="persona-img">
                        <div class="persona-text">
                            <h3>Already running? Let's upgrade.</h3>
                            <p>Better systems, smoother operations, more capacity. We'll get you there.</p>
                            <span class="persona-cta">Let's talk <i class="fa-solid fa-arrow-right"></i></span>
                        </div>
                    </a>
                </div>
            </div>
            <div class="hero-bottom-wave">
                <svg viewBox="0 0 1440 100" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M0,0 C360,100 1080,0 1440,80 L1440,100 L0,100 Z"></path>
                </svg>
            </div>
        </section>

        <section class="services-home has-geo-shapes">
            <div class="container">
                <div class="section-intro reveal">
                    <span class="overline">What We Build</span>
                    <h2>Five core systems, <em>one team</em></h2>
                </div>
                <div class="services-grid">
                    ${serviceCard('crm', 'fa-users-gear', 'CRM Systems', 'Organize your teams, track your leads, and manage operations from a single dashboard.', '#0EA5E9', '#0284C7', 'images/card_crm.png')}
                    ${serviceCard('trading', 'fa-chart-line', 'Trading Platforms', 'Full brokerage setup — real-time trading, multi-asset support, and client management.', '#8B5CF6', '#7C3AED', 'images/card_trading.png')}
                    ${serviceCard('betting', 'fa-dice', 'Betting Platforms', 'Complete betting systems with odds management, PTC integration, and back-office tools.', '#F59E0B', '#D97706', 'images/card_betting.png')}
                    ${serviceCard('websites', 'fa-globe', 'Website Creation', 'Clean, fast websites built around your brand and designed to convert visitors.', '#10B981', '#059669', 'images/card_websites.png')}
                    ${serviceCard('voip', 'fa-phone-volume', 'VoIP Solutions', 'Business phone systems with smart routing, analytics, and CRM integration.', '#EF4444', '#DC2626', 'images/card_voip.png')}
                </div>
            </div>
        </section>

        <div class="wave-divider wave-divider-light-to-white">
            <svg viewBox="0 0 1440 120" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M0,60 C240,120 480,0 720,60 C960,120 1200,20 1440,80 L1440,120 L0,120 Z"></path>
            </svg>
        </div>

        <section class="home-about-image has-circuit-overlay">
            <div class="container">
                <div class="about-image-split reveal">
                    <div class="about-image-photo">
                        <img src="images/team_photo.png" alt="Our team at work" loading="lazy">
                    </div>
                    <div class="about-image-text">
                        <span class="overline">Who We Are</span>
                        <h2>A team that ships</h2>
                        <p>We've been building business technology for over a decade. No agency fluff — just engineers, designers, and project managers who understand what it takes to get systems live and keep them running.</p>
                        <a href="#/about" class="btn btn-primary">About Us <i class="fa-solid fa-arrow-right"></i></a>
                    </div>
                </div>
            </div>
        </section>

        <div class="wave-divider wave-divider-white-to-dark">
            <svg viewBox="0 0 1440 80" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M0,20 C320,80 720,0 1440,50 L1440,80 L0,80 Z" fill="#0B1221"></path>
            </svg>
        </div>

        <section class="trust-section">
            <div class="container">
                <div class="trust-inner reveal">
                    <div class="trust-overline">By the numbers</div>
                    <div class="stats-row">
                        <div class="stat-block">
                            <div class="stat-icon"><i class="fa-solid fa-users"></i></div>
                            <div class="stat-number" data-count="5364" data-suffix="+">0</div>
                            <div class="stat-label">Clients Worldwide</div>
                        </div>
                        <div class="stat-divider"></div>
                        <div class="stat-block">
                            <div class="stat-icon"><i class="fa-solid fa-rocket"></i></div>
                            <div class="stat-number" data-count="2387" data-suffix="+">0</div>
                            <div class="stat-label">Projects Delivered</div>
                        </div>
                        <div class="stat-divider"></div>
                        <div class="stat-block">
                            <div class="stat-icon"><i class="fa-solid fa-calendar-check"></i></div>
                            <div class="stat-number" data-count="10" data-suffix="+">0</div>
                            <div class="stat-label">Years Running</div>
                        </div>
                        <div class="stat-divider"></div>
                        <div class="stat-block">
                            <div class="stat-icon"><i class="fa-solid fa-headset"></i></div>
                            <div class="stat-number" data-count="24" data-suffix="/7">0</div>
                            <div class="stat-label">Expert Support</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <div class="wave-divider wave-divider-dark-to-white">
            <svg viewBox="0 0 1440 80" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M0,40 C480,0 960,80 1440,20 L1440,80 L0,80 Z" fill="var(--white)"></path>
            </svg>
        </div>

        <section class="why-section has-circuit-overlay">
            <div class="container">
                <div class="section-intro reveal">
                    <span class="overline">Why ValutFX</span>
                    <h2>What makes us <em>different</em></h2>
                </div>
                <div class="why-grid">
                    <div class="why-card reveal">
                        <img src="images/why_connects.png" alt="" class="why-img" loading="lazy">
                        <h3>Everything Connects</h3>
                        <p>Your CRM talks to your platform, your website feeds your pipeline. One ecosystem, no duct tape.</p>
                    </div>
                    <div class="why-card reveal">
                        <img src="images/why_custom.png" alt="" class="why-img" loading="lazy">
                        <h3>Built for You, Not from a Template</h3>
                        <p>Every system is designed around your business model, your workflows, your brand.</p>
                    </div>
                    <div class="why-card reveal">
                        <img src="images/why_security.png" alt="" class="why-img" loading="lazy">
                        <h3>Serious About Security</h3>
                        <p>Encrypted, compliance-ready, 99.9% uptime. The infrastructure side is handled.</p>
                    </div>
                    <div class="why-card reveal">
                        <img src="images/why_support.png" alt="" class="why-img" loading="lazy">
                        <h3>Real Support, Any Time</h3>
                        <p>Actual humans who know your system, available 24/7. Not a chatbot, not a ticket queue.</p>
                    </div>
                </div>
            </div>
        </section>

        <section class="cta-banner">
            <div class="container">
                <div class="cta-inner cta-has-bg reveal">
                    <h2>Not sure where to start?</h2>
                    <p>Tell us what you're building and we'll figure out the right setup together.</p>
                    <a href="#/contact" class="btn btn-light">Let's Talk <i class="fa-solid fa-arrow-right"></i></a>
                </div>
            </div>
        </section>
        `;
    }

    function serviceCard(route, icon, title, desc, color1, color2, image) {
        return `
        <a href="#/${route}" class="service-card reveal" style="--accent: ${color1}; --accent-deep: ${color2};">
            <div class="service-card-illustration">
                <img src="${image}" alt="${title}" loading="lazy">
            </div>
            <h3>${title}</h3>
            <p>${desc}</p>
            <span class="service-arrow"><i class="fa-solid fa-arrow-right"></i></span>
        </a>`;
    }

    // Service page template
    function servicePage({ slug, name, tagline, color1, color2, icon, image, features, process, faq }) {
        return `
        <div class="service-page" style="--accent: ${color1}; --accent-deep: ${color2};">
            ${breadcrumb(name)}
            <section class="service-hero">
                <div class="service-hero-bg"></div>
                <div class="container service-hero-split">
                    <div class="service-hero-content reveal">
                        <div class="service-hero-icon"><i class="fa-solid ${icon}"></i></div>
                        <h1>${name}</h1>
                        <p>${tagline}</p>
                        <a href="#/contact" class="btn btn-accent">Get Started <i class="fa-solid fa-arrow-right"></i></a>
                    </div>
                    <div class="service-hero-image reveal">
                        <img src="${image}" alt="${name}">
                    </div>
                </div>
            </section>

            <section class="service-features">
                <div class="container">
                    <div class="section-intro reveal">
                        <span class="overline">Capabilities</span>
                        <h2>What's <em>included</em></h2>
                    </div>
                    <div class="features-grid">
                        ${features.map((f, i) => `
                        <div class="feature-card reveal" style="animation-delay: ${i * 0.1}s">
                            <div class="feature-num">${String(i + 1).padStart(2, '0')}</div>
                            <h3>${f.title}</h3>
                            <p>${f.desc}</p>
                        </div>`).join('')}
                    </div>
                </div>
            </section>

            <section class="service-process">
                <div class="container">
                    <div class="section-intro reveal">
                        <span class="overline">How It Works</span>
                        <h2>From brief <em>to launch</em></h2>
                    </div>
                    <div class="process-timeline">
                        ${process.map((p, i) => `
                        <div class="process-step reveal" style="animation-delay: ${i * 0.15}s">
                            <div class="process-marker">${i + 1}</div>
                            <div class="process-content">
                                <h3>${p.title}</h3>
                                <p>${p.desc}</p>
                            </div>
                        </div>`).join('')}
                    </div>
                </div>
            </section>

            <section class="cta-banner">
                <div class="container">
                    <div class="cta-inner reveal">
                        <h2>Interested in ${name.toLowerCase()}?</h2>
                        <p>Tell us what you need and we'll scope it out.</p>
                        <a href="#/contact" class="btn btn-light">Get in Touch <i class="fa-solid fa-arrow-right"></i></a>
                    </div>
                </div>
            </section>
        </div>`;
    }

    function breadcrumb(current, isService = true) {
        const mid = isService
            ? `<i class="fa-solid fa-chevron-right"></i><span>Services</span>`
            : '';
        return `<div class="breadcrumb"><div class="container"><a href="#/">Home</a>${mid}<i class="fa-solid fa-chevron-right"></i><span class="current">${current}</span></div></div>`;
    }

    // ==========================================
    // SERVICE PAGES
    // ==========================================

    function crmPage() {
        return servicePage({
            slug: 'crm', name: 'CRM Systems', icon: 'fa-users-gear',
            tagline: 'One dashboard for your teams, leads, affiliates, and campaigns. Custom-built to fit how you actually work.',
            color1: '#0EA5E9', color2: '#0284C7',
            image: 'images/service_crm.png',
            features: [
                { title: 'Your Branding', desc: 'White-label the entire platform — your logo, your colors, your domain. Clients see your brand.' },
                { title: 'Team Chat', desc: 'Built-in messaging with channels, file sharing, and real-time collaboration. No need for Slack on top.' },
                { title: 'Push Notifications', desc: 'Reach clients and staff instantly with targeted notifications across web and mobile.' },
                { title: 'Activity Tracking', desc: 'Every interaction, task, and milestone logged. Full audit trails and performance reporting.' },
            ],
            process: [
                { title: 'Discovery', desc: 'We learn your team structure, workflows, and goals to design the right CRM architecture.' },
                { title: 'Configuration', desc: 'Custom modules, permissions, and integrations built to match your operations.' },
                { title: 'Migration', desc: 'We move your data from existing systems. No downtime, no data loss.' },
                { title: 'Launch & Training', desc: 'Go live with team onboarding, documentation, and ongoing support.' },
            ],
        });
    }

    function tradingPage() {
        return servicePage({
            slug: 'trading', name: 'Trading Platforms', icon: 'fa-chart-line',
            tagline: 'Everything you need to run a brokerage — real-time trading, multi-asset support, and the tools to acquire and manage traders.',
            color1: '#8B5CF6', color2: '#7C3AED',
            image: 'images/service_trading_photo.jpeg',
            features: [
                { title: 'Real-Time Market Data', desc: 'Fast price feeds across forex, crypto, stocks, and commodities with institutional-grade accuracy.' },
                { title: 'Custom Trading Platform', desc: 'Branded web and mobile apps with modern charting, one-click execution, and your UI.' },
                { title: 'Lead Generation', desc: 'Built-in funnels, landing pages, and CRM integration to capture and convert traders.' },
                { title: 'Multi-Asset Support', desc: 'Forex, CFDs, crypto, stocks, commodities — all from one platform.' },
            ],
            process: [
                { title: 'Consultation', desc: 'Define your target market, asset classes, and regulatory needs.' },
                { title: 'Platform Build', desc: 'Custom trading interface, back-office, and risk management tools for your model.' },
                { title: 'Liquidity & Integration', desc: 'Connect to tier-1 liquidity providers and payment gateways.' },
                { title: 'Go Live', desc: 'Launch with marketing assets, trader onboarding, and technical support.' },
            ],
        });
    }

    function bettingPage() {
        return servicePage({
            slug: 'betting', name: 'Betting Platforms', icon: 'fa-dice',
            tagline: 'A complete betting operation — platform, odds engine, PTC integration, and full back-office control from day one.',
            color1: '#F59E0B', color2: '#D97706',
            image: 'images/service_betting_photo.jpeg',
            features: [
                { title: 'Betting Platform', desc: 'Sports and event betting with live markets, cash-out, and multi-language support.' },
                { title: 'PTC Integration', desc: 'Paid-To-Click systems built into your platform for additional revenue and engagement.' },
                { title: 'Odds Management', desc: 'Automated feeds, margin control, and real-time risk monitoring.' },
                { title: 'Player Management', desc: 'Back-office for accounts, KYC, bonuses, and responsible gaming controls.' },
            ],
            process: [
                { title: 'Market Analysis', desc: 'Identify your target demographics, markets, and positioning.' },
                { title: 'Platform Development', desc: 'Build your branded platform with custom features and payment methods.' },
                { title: 'Content & Odds Setup', desc: 'Configure sports feeds, odds providers, and betting rules for your markets.' },
                { title: 'Launch & Scale', desc: 'Go live with marketing tools, affiliate systems, and analytics.' },
            ],
        });
    }

    function websitesPage() {
        return servicePage({
            slug: 'websites', name: 'Website Creation', icon: 'fa-globe',
            tagline: 'Websites that look right, load fast, and actually bring in business. Designed around your brand, not a template.',
            color1: '#10B981', color2: '#059669',
            image: 'images/service_websites_photo.jpeg',
            features: [
                { title: 'Goal-Driven Design', desc: 'We start with what you want the site to do, then design every element to support that.' },
                { title: 'Fast & Responsive', desc: 'Pixel-perfect on every device, optimized for Core Web Vitals and real-world performance.' },
                { title: 'SEO Built In', desc: 'Structured data, semantic HTML, clean URLs — the technical foundation for search visibility.' },
                { title: 'Easy Content Management', desc: 'Your team can update pages, posts, and media without touching code.' },
            ],
            process: [
                { title: 'Brief & Strategy', desc: 'We dig into your brand, audience, and goals to define the right approach.' },
                { title: 'Design & Prototype', desc: 'High-fidelity mockups and interactive prototypes before any code is written.' },
                { title: 'Development', desc: 'Clean code, fast performance, accessible, and easy to maintain.' },
                { title: 'Launch & Optimize', desc: 'Testing, analytics setup, and post-launch refinement.' },
            ],
        });
    }

    function voipPage() {
        return servicePage({
            slug: 'voip', name: 'VoIP Solutions', icon: 'fa-phone-volume',
            tagline: 'Business phone systems that route calls intelligently, integrate with your CRM, and give you real-time visibility into what\'s happening.',
            color1: '#EF4444', color2: '#DC2626',
            image: 'images/service_voip_photo.jpeg',
            features: [
                { title: 'Business Phone Systems', desc: 'HD voice, virtual numbers in 100+ countries, enterprise PBX features at a reasonable cost.' },
                { title: 'Smart Call Routing', desc: 'Route calls by skill, availability, time zone, or custom rules you define.' },
                { title: 'Real-Time Analytics', desc: 'Live dashboards for call volume, wait times, agent performance, and satisfaction.' },
                { title: 'CRM & Tool Integration', desc: 'Every call logged, every interaction tracked, connected to the tools you already use.' },
            ],
            process: [
                { title: 'Audit', desc: 'We assess your current setup and find opportunities to improve and save.' },
                { title: 'System Design', desc: 'Call flows, IVR menus, and routing rules designed for your teams.' },
                { title: 'Deployment', desc: 'Migration from your current system with zero disruption.' },
                { title: 'Optimization', desc: 'Ongoing monitoring, quality tuning, and feature updates as you grow.' },
            ],
        });
    }

    function aboutPage() {
        return `
        <div class="about-page">
            ${breadcrumb('About Us', false)}
            <section class="about-hero">
                <div class="container">
                    <div class="section-intro reveal">
                        <span class="overline">About ValutFX</span>
                        <h2>The team <em>behind the systems</em></h2>
                    </div>
                    <div class="about-grid reveal">
                        <div class="about-text">
                            <p>We're a technology company that builds and maintains the digital infrastructure businesses run on. Our team combines deep technical skill with practical business understanding — we've been doing this for over a decade.</p>
                            <p>CRM systems, trading platforms, betting solutions, websites, VoIP — we build them all, and we build them to work together. That's the advantage of having one team handle your entire stack.</p>
                            <p>Based in Bulgaria and the UAE, working with clients worldwide. Over 5,000 businesses trust us with their technology. We take that seriously.</p>
                        </div>
                        <div class="about-values">
                            <div class="value-item">
                                <img src="images/value_precision.png" alt="" class="value-img" loading="lazy">
                                <div>
                                    <h4>Precision</h4>
                                    <p>Every system is tailored, tested, and built for your specific needs. No shortcuts.</p>
                                </div>
                            </div>
                            <div class="value-item">
                                <img src="images/value_partnership.png" alt="" class="value-img" loading="lazy">
                                <div>
                                    <h4>Partnership</h4>
                                    <p>We stick around after launch. Your success is how we measure ours.</p>
                                </div>
                            </div>
                            <div class="value-item">
                                <img src="images/value_current.png" alt="" class="value-img" loading="lazy">
                                <div>
                                    <h4>Staying Current</h4>
                                    <p>We keep up with the technology so your systems don't fall behind.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section class="about-team-image">
                <div class="container">
                    <div class="team-photo reveal">
                        <img src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1200&q=80" alt="Our team" loading="lazy">
                    </div>
                </div>
            </section>

            <section class="trust-section">
                <div class="container">
                    <div class="trust-inner reveal">
                        <div class="trust-overline">By the numbers</div>
                        <div class="stats-row">
                            <div class="stat-block">
                                <div class="stat-icon"><i class="fa-solid fa-users"></i></div>
                                <div class="stat-number" data-count="5364" data-suffix="+">0</div>
                                <div class="stat-label">Clients Worldwide</div>
                            </div>
                            <div class="stat-divider"></div>
                            <div class="stat-block">
                                <div class="stat-icon"><i class="fa-solid fa-rocket"></i></div>
                                <div class="stat-number" data-count="2387" data-suffix="+">0</div>
                                <div class="stat-label">Projects Delivered</div>
                            </div>
                            <div class="stat-divider"></div>
                            <div class="stat-block">
                                <div class="stat-icon"><i class="fa-solid fa-calendar-check"></i></div>
                                <div class="stat-number" data-count="10" data-suffix="+">0</div>
                                <div class="stat-label">Years Running</div>
                            </div>
                            <div class="stat-divider"></div>
                            <div class="stat-block">
                                <div class="stat-icon"><i class="fa-solid fa-headset"></i></div>
                                <div class="stat-number" data-count="24" data-suffix="/7">0</div>
                                <div class="stat-label">Expert Support</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section class="cta-banner">
                <div class="container">
                    <div class="cta-inner reveal">
                        <h2>Want to work together?</h2>
                        <p>Tell us about your business and we'll show you what we can build.</p>
                        <a href="#/contact" class="btn btn-light">Get in Touch <i class="fa-solid fa-arrow-right"></i></a>
                    </div>
                </div>
            </section>
        </div>`;
    }

    function contactPage() {
        return `
        <div class="contact-page">
            ${breadcrumb('Contact', false)}
            <section class="contact-section">
                <div class="container">
                    <div class="section-intro reveal">
                        <span class="overline">Contact Us</span>
                        <h2>Let's figure out <em>what you need</em></h2>
                    </div>
                    <div class="contact-grid reveal">
                        <form class="contact-form">
                            <div class="form-row">
                                <div class="form-group">
                                    <label>Your Name</label>
                                    <input type="text" placeholder="John Smith" required>
                                </div>
                                <div class="form-group">
                                    <label>Email Address</label>
                                    <input type="email" placeholder="john@company.com" required>
                                </div>
                            </div>
                            <div class="form-group">
                                <label>What are you interested in?</label>
                                <select required>
                                    <option value="">Select a service...</option>
                                    <option>CRM Systems</option>
                                    <option>Trading Platforms</option>
                                    <option>Betting Platforms</option>
                                    <option>Website Creation</option>
                                    <option>VoIP Solutions</option>
                                    <option>Multiple Services</option>
                                    <option>Not sure yet</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label>Tell us about your project</label>
                                <textarea rows="5" placeholder="What are you building? What problem are you solving?"></textarea>
                            </div>
                            <button type="submit" class="btn btn-primary btn-full">Send Message <i class="fa-solid fa-arrow-right"></i></button>
                        </form>
                        <div class="contact-info">
                            <div class="contact-info-card">
                                <img src="images/contact_location.png" alt="" class="contact-card-img" loading="lazy">
                                <h4>Offices</h4>
                                <p>Bulgaria & United Arab Emirates</p>
                            </div>
                            <div class="contact-info-card">
                                <img src="images/contact_email.png" alt="" class="contact-card-img" loading="lazy">
                                <h4>Email</h4>
                                <p>info@valutfx.com</p>
                            </div>
                            <div class="contact-info-card">
                                <img src="images/contact_phone.png" alt="" class="contact-card-img" loading="lazy">
                                <h4>Phone</h4>
                                <p>+971 50 123 4567</p>
                            </div>
                            <div class="contact-info-card">
                                <img src="images/contact_support.png" alt="" class="contact-card-img" loading="lazy">
                                <h4>Support</h4>
                                <p>24/7, 365 days a year</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>`;
    }

    function notFoundPage() {
        return `
        <section class="not-found">
            <div class="container" style="text-align:center; padding: 200px 20px 100px;">
                <h1 style="font-size: 120px; font-family: 'Instrument Serif', serif; color: var(--navy);">404</h1>
                <p style="font-size: 20px; margin: 20px 0 40px; color: #64748B;">This page doesn't exist.</p>
                <a href="#/" class="btn btn-primary">Back to Home <i class="fa-solid fa-arrow-right"></i></a>
            </div>
        </section>`;
    }
});
