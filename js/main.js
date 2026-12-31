/* ==========================================================================
   Syed Ibrahim Maaz — Portfolio & Blog Interactions (Vanilla JS, Zero Deps)
   ========================================================================== */

(function () {
    'use strict';

    /* ----------------------------------------------------------------------
       1. Article Preview Data (Real verified Medium, LinkedIn, YouTube, Work)
       ---------------------------------------------------------------------- */
    const ARTICLES = {
        'agentic-ai': {
            title: 'Agentic AI and the Magic of Prompts for Beginners',
            source: 'Medium · bhn-blogs',
            date: 'May 19, 2025',
            readTime: '10 min read',
            category: 'AI & Engineering',
            image: './assets/images/article-agentic-ai.jpg',
            url: 'https://medium.com/bhn-blogs/agentic-ai-and-the-magic-of-prompts-for-beginners-b1c010ca7795',
            ctaLabel: 'Read Full Article on Medium',
            summary:
                'A beginner-friendly guide to prompt engineering and agentic AI—treating prompting not as clever tricks, but as structured thinking that turns clear intent into reliable code and outputs.',
            highlights: [
                'Breaks down the four key components of an effective prompt: Goal, Return Format, Warnings/Constraints, and Context Dump.',
                'Shares practical examples of using Copilot and modern LLMs for Java refactoring, pagination boilerplate (cutting time by ~80%), and SQL generation.',
                'Explains hallucinations intuitively and offers four repeatable tips: be specific, add constraints, break problems down, and ask for alternatives.',
                'Connects prompting habits directly to how Blackhawk Network engineers accelerated everyday workflows.'
            ]
        },
        'sih-winner': {
            title: "Winning India's Biggest Hackathon: Our SIH 2022 Journey",
            source: 'LinkedIn Article',
            date: 'Smart India Hackathon 2022',
            readTime: 'Story & Reflection',
            category: 'Hackathons',
            image: './assets/images/article-sih-planetarium.jpg',
            url: 'https://www.linkedin.com/pulse/winning-indias-biggest-hackathon-syed-ibrahim-maaz/',
            ctaLabel: 'Read Full Story on LinkedIn',
            summary:
                'Behind the scenes of leading Team CrewX to victory at the Smart India Hackathon 2022 Grand Finale in Nagpur—building an interactive 3D planetarium software for the Ministry of Education under intense deadlines.',
            highlights: [
                'Turned an open-ended Ministry of Education problem statement into a working 3D planetary navigation experience.',
                'Awarded first place and ₹1,00,000 in prize money at the national Grand Finale under the mentorship of Dr. Anita J.',
                'Lessons on rapid technical decision-making, team coordination, demo storytelling, and delivering under tight hackathon timelines.'
            ]
        },
        'moe-interview': {
            title: 'Dealing with Smart India Hackathon Problem Statements',
            source: "YouTube · Ministry of Education's Innovation Cell",
            date: 'November 24, 2023',
            readTime: 'Video Interview',
            category: 'Speaking & Media',
            image: './assets/images/article-speaking-toefl.jpg',
            url: 'https://www.youtube.com/watch?v=Dd19IvNo1sc',
            ctaLabel: 'Watch Interview on YouTube',
            summary:
                "Featured in the Ministry of Education's Innovation Cell official video series for SIH 2023, sharing practical guidance for student teams tackling national hackathon problem statements.",
            highlights: [
                'How to dissect problem statements early and research documentation before writing code.',
                'Strategies for balancing feasibility, innovation, and clean presentation in a competitive setting.',
                'Why effective collaboration, communication, and adaptability matter most during the Grand Finale.'
            ]
        },
        'toefl-experience': {
            title: 'My Experience Attempting the TOEFL iBT Test',
            source: 'Medium',
            date: 'September 28, 2023',
            readTime: 'Guide & Tips',
            category: 'Personal Notes',
            image: './assets/images/article-speaking-toefl.jpg',
            url: 'https://medium.com/@syedibrahim.maaz/my-experience-attempting-the-toefl-ibt-test-ec78b3d9a1e3',
            ctaLabel: 'Read Full Guide on Medium',
            summary:
                'A candid walkthrough of preparing for and sitting the TOEFL iBT exam—covering the 4-section format, test-center logistics, noise management during speaking, and practical pacing tips.',
            highlights: [
                'Exam breakdown (120 marks total: Reading, Listening, Speaking, Writing — 30 marks each) and quick video-based prep strategy.',
                'Practical test-day reminders: passport ID rules, arriving an hour early, lockers, scratch paper, and half-sleeve dress recommendations.',
                'Smart timing tactics for using section transitions and staying focused when nearby test-takers answer speaking prompts aloud.'
            ]
        },
        'preface': {
            title: 'Preface: Starting My Author Phase',
            source: 'Medium',
            date: 'September 15, 2023',
            readTime: 'Short Read',
            category: 'Personal Notes',
            image: './assets/images/article-fintech-payments.jpg',
            url: 'https://medium.com/@syedibrahim.maaz/preface-3db5e469f40d',
            ctaLabel: 'Read Post on Medium',
            summary:
                'Inspired by a Lex Fridman podcast reflection on committing to something for 30 days, this short opener marks the start of documenting engineering learnings, exam experiences, and ideas publicly.',
            highlights: [
                'Sets the intention to write consistently and share honest, useful notes from everyday learning.',
                'Kicked off a writing streak leading into technical guides and hackathon stories.'
            ]
        }
    };

    /* ----------------------------------------------------------------------
       2. Sticky Header Scrolled State
       ---------------------------------------------------------------------- */
    const header = document.querySelector('.site-header');
    function updateHeaderScroll() {
        if (!header) return;
        if (window.scrollY > 16) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }
    updateHeaderScroll();
    window.addEventListener('scroll', updateHeaderScroll, { passive: true });

    /* ----------------------------------------------------------------------
       3. Mobile Navigation Drawer
       ---------------------------------------------------------------------- */
    const navToggle = document.querySelector('.nav-toggle');
    const mobileDrawer = document.querySelector('.mobile-drawer');
    const navBackdrop = document.querySelector('.nav-backdrop');

    function setMenuOpen(isOpen) {
        if (!navToggle || !mobileDrawer) return;
        navToggle.setAttribute('aria-expanded', String(isOpen));
        navToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
        const icon = navToggle.querySelector('i');
        if (icon) {
            icon.classList.toggle('fa-bars', !isOpen);
            icon.classList.toggle('fa-times', isOpen);
        }
        mobileDrawer.classList.toggle('open', isOpen);
        if (navBackdrop) navBackdrop.classList.toggle('open', isOpen);
        document.body.style.overflow = isOpen ? 'hidden' : '';
    }

    if (navToggle && mobileDrawer) {
        navToggle.addEventListener('click', function () {
            const expanded = navToggle.getAttribute('aria-expanded') === 'true';
            setMenuOpen(!expanded);
        });

        if (navBackdrop) {
            navBackdrop.addEventListener('click', function () {
                setMenuOpen(false);
            });
        }

        mobileDrawer.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () {
                setMenuOpen(false);
            });
        });

        document.addEventListener('keydown', function (event) {
            if (event.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
                setMenuOpen(false);
                navToggle.focus();
            }
        });

        window.addEventListener('resize', function () {
            if (window.innerWidth > 900 && navToggle.getAttribute('aria-expanded') === 'true') {
                setMenuOpen(false);
            }
        });
    }

    /* ----------------------------------------------------------------------
       4. Highlights Carousel Controls (Scroll-Snap, Touch Friendly)
       ---------------------------------------------------------------------- */
    const track = document.querySelector('.highlights-track');
    const prevBtn = document.querySelector('[data-carousel-prev]');
    const nextBtn = document.querySelector('[data-carousel-next]');

    if (track && prevBtn && nextBtn) {
        function getScrollStep() {
            const firstCard = track.querySelector('.highlight-card');
            if (!firstCard) return 340;
            const style = window.getComputedStyle(track);
            const gap = parseFloat(style.columnGap || style.gap || '24') || 24;
            return firstCard.getBoundingClientRect().width + gap;
        }

        prevBtn.addEventListener('click', function () {
            track.scrollBy({ left: -getScrollStep(), behavior: 'smooth' });
        });

        nextBtn.addEventListener('click', function () {
            const maxScroll = track.scrollWidth - track.clientWidth;
            if (track.scrollLeft >= maxScroll - 8) {
                track.scrollTo({ left: 0, behavior: 'smooth' });
            } else {
                track.scrollBy({ left: getScrollStep(), behavior: 'smooth' });
            }
        });
    }

    /* ----------------------------------------------------------------------
       5. Interactive Category Filtering (Home Articles & Projects/Papers)
       ---------------------------------------------------------------------- */
    function setupFilterGroup(groupName) {
        const buttons = document.querySelectorAll('[data-filter-group="' + groupName + '"]');
        const items = document.querySelectorAll('[data-filter-item="' + groupName + '"]');
        if (!buttons.length || !items.length) return;

        function applyFilter(value) {
            buttons.forEach(function (btn) {
                const match = btn.getAttribute('data-filter-value') === value;
                btn.classList.toggle('active', match);
                btn.setAttribute('aria-pressed', String(match));
            });

            items.forEach(function (item) {
                const cats = (item.getAttribute('data-category') || '').split(/\s+/);
                const visible = value === 'all' || cats.includes(value);
                item.classList.toggle('hidden', !visible);
            });
        }

        buttons.forEach(function (btn) {
            btn.addEventListener('click', function () {
                const value = btn.getAttribute('data-filter-value') || 'all';
                applyFilter(value);
                const targetId = btn.getAttribute('data-scroll-to');
                if (targetId) {
                    const target = document.getElementById(targetId);
                    if (target) {
                        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                }
            });
        });
    }

    setupFilterGroup('articles');
    setupFilterGroup('work-items');

    /* ----------------------------------------------------------------------
       6. Article Preview Modal (Real preview + external Read Full Article CTA)
       ---------------------------------------------------------------------- */
    const modal = document.getElementById('article-modal');
    if (modal) {
        const modalImg = modal.querySelector('[data-modal-img]');
        const modalCategory = modal.querySelector('[data-modal-category]');
        const modalTitle = modal.querySelector('[data-modal-title]');
        const modalSource = modal.querySelector('[data-modal-source]');
        const modalDate = modal.querySelector('[data-modal-date]');
        const modalReadTime = modal.querySelector('[data-modal-readtime]');
        const modalSummary = modal.querySelector('[data-modal-summary]');
        const modalList = modal.querySelector('[data-modal-highlights]');
        const modalCta = modal.querySelector('[data-modal-cta]');
        const closeButtons = modal.querySelectorAll('[data-modal-close]');
        let lastFocused = null;

        function openModal(articleId) {
            const data = ARTICLES[articleId];
            if (!data) return;

            lastFocused = document.activeElement;
            modalImg.src = data.image;
            modalImg.alt = data.title;
            modalCategory.textContent = data.category;
            modalTitle.textContent = data.title;
            modalSource.textContent = data.source;
            modalDate.textContent = data.date;
            modalReadTime.textContent = data.readTime;
            modalSummary.textContent = data.summary;
            modalCta.href = data.url;
            modalCta.innerHTML = data.ctaLabel + ' <i class="fas fa-external-link-alt" aria-hidden="true"></i>';

            modalList.innerHTML = '';
            data.highlights.forEach(function (point) {
                const li = document.createElement('li');
                li.textContent = point;
                modalList.appendChild(li);
            });

            modal.classList.add('open');
            modal.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';

            const firstClose = modal.querySelector('.modal-close');
            if (firstClose) firstClose.focus();
        }

        function closeModal() {
            modal.classList.remove('open');
            modal.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
            if (lastFocused && typeof lastFocused.focus === 'function') {
                lastFocused.focus();
            }
        }

        document.querySelectorAll('[data-article-preview]').forEach(function (trigger) {
            trigger.addEventListener('click', function (event) {
                event.preventDefault();
                openModal(trigger.getAttribute('data-article-preview'));
            });
        });

        closeButtons.forEach(function (btn) {
            btn.addEventListener('click', closeModal);
        });

        modal.addEventListener('click', function (event) {
            if (event.target === modal) {
                closeModal();
            }
        });

        document.addEventListener('keydown', function (event) {
            if (event.key === 'Escape' && modal.classList.contains('open')) {
                closeModal();
            }
        });
    }

    /* ----------------------------------------------------------------------
       7. Copy-to-Clipboard Buttons with Toast Feedback
       ---------------------------------------------------------------------- */
    const toast = document.getElementById('toast');
    let toastTimer = null;

    function showToast(message) {
        if (!toast) return;
        toast.textContent = message;
        toast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () {
            toast.classList.remove('show');
        }, 2400);
    }

    document.querySelectorAll('[data-copy]').forEach(function (btn) {
        btn.addEventListener('click', function () {
            const value = btn.getAttribute('data-copy');
            if (!value) return;
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(value).then(function () {
                    showToast('Copied: ' + value);
                }).catch(function () {
                    showToast('Copy failed — please copy manually');
                });
            } else {
                const temp = document.createElement('textarea');
                temp.value = value;
                temp.style.position = 'fixed';
                temp.style.opacity = '0';
                document.body.appendChild(temp);
                temp.select();
                try {
                    document.execCommand('copy');
                    showToast('Copied: ' + value);
                } catch (err) {
                    showToast('Copy failed — please copy manually');
                }
                document.body.removeChild(temp);
            }
        });
    });

    /* ----------------------------------------------------------------------
       8. Back-to-Top Floating Button
       ---------------------------------------------------------------------- */
    const backToTop = document.querySelector('.back-to-top');
    if (backToTop) {
        function updateBackToTop() {
            backToTop.classList.toggle('visible', window.scrollY > 360);
        }
        updateBackToTop();
        window.addEventListener('scroll', updateBackToTop, { passive: true });
        backToTop.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    /* ----------------------------------------------------------------------
       9. Scroll Reveal Animations (IntersectionObserver)
       ---------------------------------------------------------------------- */
    const reveals = document.querySelectorAll('.reveal');
    if (reveals.length) {
        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver(function (entries, obs) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('in-view');
                        obs.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.1, rootMargin: '0px 0px -24px 0px' });

            reveals.forEach(function (el) {
                observer.observe(el);
            });
        } else {
            reveals.forEach(function (el) {
                el.classList.add('in-view');
            });
        }
    }
})();
