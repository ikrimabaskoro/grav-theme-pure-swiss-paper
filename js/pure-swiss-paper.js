document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.querySelector('.paper-canvas');
    if (!canvas) return;

    const worksPerPage = Math.max(1, parseInt(canvas.getAttribute('data-works-per-page') || '2', 10));
    const historyPerPage = Math.max(1, parseInt(canvas.getAttribute('data-history-per-page') || '3', 10));
    const articlesPerPage = Math.max(1, parseInt(canvas.getAttribute('data-articles-per-page') || '3', 10));
    const defaultContactEmail = (canvas.getAttribute('data-contact-email') || '').trim();
    const modalHeadingText = (canvas.getAttribute('data-modal-title') || 'Start a conversation').trim();
    const modalIntroText = (canvas.getAttribute('data-modal-intro') || '').trim();
    const modalBriefPlaceholder = (canvas.getAttribute('data-modal-placeholder') || 'Tell me a bit about your project, goals, and timeline...').trim();

    const toastPill = document.getElementById('toastPill');
    let toastTimer;
    function showToast(msg) {
        if (!toastPill) return;
        toastPill.textContent = msg;
        toastPill.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toastPill.classList.remove('show'), 2400);
    }

    // 1. Selected Works Inline Pagination
    const workCards = Array.from(document.querySelectorAll('.js-work-card'));
    const worksPageIndicator = document.getElementById('worksPageIndicator');
    const worksPrevBtn = document.getElementById('worksPrevBtn');
    const worksNextBtn = document.getElementById('worksNextBtn');
    let worksPage = 1;
    const worksTotalPages = Math.max(1, Math.ceil(workCards.length / worksPerPage));

    function updateWorksPagination() {
        const start = (worksPage - 1) * worksPerPage;
        const end = start + worksPerPage;
        workCards.forEach((card, idx) => {
            card.style.display = (idx >= start && idx < end) ? '' : 'none';
        });
        if (worksPageIndicator) worksPageIndicator.textContent = `${worksPage} / ${worksTotalPages}`;
        if (worksPrevBtn) worksPrevBtn.disabled = worksPage <= 1;
        if (worksNextBtn) worksNextBtn.disabled = worksPage >= worksTotalPages;
    }

    if (worksPrevBtn) {
        worksPrevBtn.addEventListener('click', () => {
            if (worksPage > 1) {
                worksPage--;
                updateWorksPagination();
            }
        });
    }
    if (worksNextBtn) {
        worksNextBtn.addEventListener('click', () => {
            if (worksPage < worksTotalPages) {
                worksPage++;
                updateWorksPagination();
            }
        });
    }

    // 2. Work History Pagination (Desktop) & View More Toggle (Mobile)
    const historyCards = Array.from(document.querySelectorAll('.js-history-card'));
    const historyPageIndicator = document.getElementById('historyPageIndicator');
    const historyPrevBtn = document.getElementById('historyPrevBtn');
    const historyNextBtn = document.getElementById('historyNextBtn');
    const historyViewMoreBtn = document.getElementById('historyViewMoreBtn');
    let historyPage = 1;
    let historyMobileExpanded = false;
    const historyTotalPages = Math.max(1, Math.ceil(historyCards.length / historyPerPage));

    function isDesktopViewport() {
        return window.innerWidth >= 960;
    }

    function updateHistoryView() {
        if (isDesktopViewport()) {
            const start = (historyPage - 1) * historyPerPage;
            const end = start + historyPerPage;
            historyCards.forEach((card, idx) => {
                card.style.display = (idx >= start && idx < end) ? '' : 'none';
            });
            if (historyPageIndicator) historyPageIndicator.textContent = `${historyPage} / ${historyTotalPages}`;
            if (historyPrevBtn) historyPrevBtn.disabled = historyPage <= 1;
            if (historyNextBtn) historyNextBtn.disabled = historyPage >= historyTotalPages;
        } else {
            historyCards.forEach((card, idx) => {
                card.style.display = (historyMobileExpanded || idx < historyPerPage) ? '' : 'none';
            });
            if (historyViewMoreBtn) {
                historyViewMoreBtn.textContent = historyMobileExpanded ? 'Show Less' : 'View More';
            }
        }
    }

    if (historyPrevBtn) {
        historyPrevBtn.addEventListener('click', () => {
            if (historyPage > 1) {
                historyPage--;
                updateHistoryView();
            }
        });
    }
    if (historyNextBtn) {
        historyNextBtn.addEventListener('click', () => {
            if (historyPage < historyTotalPages) {
                historyPage++;
                updateHistoryView();
            }
        });
    }
    if (historyViewMoreBtn) {
        historyViewMoreBtn.addEventListener('click', () => {
            historyMobileExpanded = !historyMobileExpanded;
            updateHistoryView();
        });
    }
    window.addEventListener('resize', updateHistoryView);

    // 3. Latest Articles Bottom Pagination
    const articleCards = Array.from(document.querySelectorAll('.js-article-card'));
    const blogPrevBtn = document.getElementById('blogPrevBtn');
    const blogNextBtn = document.getElementById('blogNextBtn');
    const blogNumBtns = Array.from(document.querySelectorAll('.js-blog-num'));
    let articlesPage = 1;
    const articlesTotalPages = Math.max(1, Math.ceil(articleCards.length / articlesPerPage));

    function updateArticlesPagination() {
        const start = (articlesPage - 1) * articlesPerPage;
        const end = start + articlesPerPage;
        articleCards.forEach((card, idx) => {
            card.style.display = (idx >= start && idx < end) ? '' : 'none';
        });
        if (blogPrevBtn) blogPrevBtn.disabled = articlesPage <= 1;
        if (blogNextBtn) blogNextBtn.disabled = articlesPage >= articlesTotalPages;
        blogNumBtns.forEach(btn => {
            const p = parseInt(btn.getAttribute('data-page') || '1', 10);
            btn.classList.toggle('active', p === articlesPage);
        });
    }

    if (blogPrevBtn) {
        blogPrevBtn.addEventListener('click', () => {
            if (articlesPage > 1) {
                articlesPage--;
                updateArticlesPagination();
            }
        });
    }
    if (blogNextBtn) {
        blogNextBtn.addEventListener('click', () => {
            if (articlesPage < articlesTotalPages) {
                articlesPage++;
                updateArticlesPagination();
            }
        });
    }
    blogNumBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            articlesPage = parseInt(btn.getAttribute('data-page') || '1', 10);
            updateArticlesPagination();
        });
    });

    // 4. Clean Modal System
    const modalBackdrop = document.getElementById('modalBackdrop');
    const modalKicker = document.getElementById('modalKicker');
    const modalContent = document.getElementById('modalContent');
    const modalCloseBtn = document.getElementById('modalCloseBtn');

    function openModal(kicker, fragment) {
        if (!modalBackdrop || !modalContent) return;
        if (modalKicker) modalKicker.textContent = kicker;
        modalContent.replaceChildren(fragment);
        modalBackdrop.classList.add('open');
        modalBackdrop.setAttribute('aria-hidden', 'false');
    }

    function closeModal() {
        if (!modalBackdrop) return;
        modalBackdrop.classList.remove('open');
        modalBackdrop.setAttribute('aria-hidden', 'true');
    }

    function sanitizeRenderedFragment(rawFragment) {
        const blockedTags = new Set(['SCRIPT', 'STYLE', 'IFRAME', 'OBJECT', 'EMBED', 'FORM', 'INPUT', 'TEXTAREA', 'BUTTON']);
        const walker = document.createTreeWalker(rawFragment, NodeFilter.SHOW_ELEMENT);
        const toRemove = [];
        while (walker.nextNode()) {
            const el = walker.currentNode;
            if (blockedTags.has(el.tagName)) {
                toRemove.push(el);
                continue;
            }
            Array.from(el.attributes).forEach(attr => {
                const name = attr.name.toLowerCase();
                const val = attr.value.trim().toLowerCase();
                if (name.startsWith('on') || ((name === 'href' || name === 'src') && val.startsWith('javascript:'))) {
                    el.removeAttribute(attr.name);
                }
            });
            if (el.tagName === 'A' && el.getAttribute('href')) {
                const href = el.getAttribute('href').trim();
                if (/^https?:\/\//i.test(href)) {
                    el.setAttribute('target', '_blank');
                    el.setAttribute('rel', 'noopener noreferrer');
                }
            }
        }
        toRemove.forEach(el => el.remove());
        return rawFragment;
    }

    if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
    if (modalBackdrop) {
        modalBackdrop.addEventListener('click', (e) => {
            if (e.target === modalBackdrop) closeModal();
        });
    }
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });

    workCards.forEach(card => {
        const trigger = () => {
            const title = card.getAttribute('data-title') || '';
            const category = card.getAttribute('data-category') || 'Project';
            const year = card.getAttribute('data-year') || '';
            const summary = card.getAttribute('data-summary') || '';
            const stackRaw = card.getAttribute('data-stack') || '';
            const liveUrl = card.getAttribute('data-url') || '';

            const frag = document.createDocumentFragment();
            const h3 = document.createElement('h3');
            h3.className = 'modal-title';
            h3.textContent = title;
            frag.appendChild(h3);

            if (summary) {
                const p = document.createElement('p');
                p.className = 'modal-text';
                p.textContent = summary;
                frag.appendChild(p);
            }

            if (stackRaw) {
                const tagsWrap = document.createElement('div');
                tagsWrap.className = 'modal-tags';
                stackRaw.split(',').map(s => s.trim()).filter(Boolean).forEach(tagText => {
                    const span = document.createElement('span');
                    span.className = 'modal-tag';
                    span.textContent = tagText;
                    tagsWrap.appendChild(span);
                });
                frag.appendChild(tagsWrap);
            }

            if (liveUrl) {
                const link = document.createElement('a');
                link.className = 'modal-live-link';
                link.href = liveUrl;
                link.target = '_blank';
                link.rel = 'noopener noreferrer';
                link.textContent = 'Visit Project →';
                frag.appendChild(link);
            }

            openModal(`${category}${year ? ' · ' + year : ''}`, frag);
        };

        card.addEventListener('click', trigger);
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                trigger();
            }
        });
    });

    articleCards.forEach(card => {
        const trigger = () => {
            const title = card.getAttribute('data-title') || '';
            const date = card.getAttribute('data-date') || '';
            const readTime = card.getAttribute('data-read-time') || '';
            const category = card.getAttribute('data-category') || 'Editorial';
            const pageUrl = card.getAttribute('data-page-url') || '';
            const bodyTpl = card.querySelector('.js-article-body-tpl');

            const frag = document.createDocumentFragment();
            const h3 = document.createElement('h3');
            h3.className = 'modal-title';
            h3.textContent = title;
            frag.appendChild(h3);

            const bodyWrap = document.createElement('div');
            bodyWrap.className = 'modal-article-body';
            if (bodyTpl && bodyTpl.content) {
                const cloned = sanitizeRenderedFragment(bodyTpl.content.cloneNode(true));
                bodyWrap.appendChild(cloned);
            }
            frag.appendChild(bodyWrap);

            if (pageUrl) {
                const link = document.createElement('a');
                link.className = 'modal-live-link';
                link.href = pageUrl;
                link.textContent = 'Open Full Article Page →';
                frag.appendChild(link);
            }

            const metaParts = [category, date, readTime].filter(Boolean);
            openModal(metaParts.join(' · '), frag);
        };

        card.addEventListener('click', trigger);
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                trigger();
            }
        });
    });

    document.querySelectorAll('.js-open-connect').forEach(btn => {
        btn.addEventListener('click', () => {
            if (!defaultContactEmail) return;

            const frag = document.createDocumentFragment();

            const h3 = document.createElement('h3');
            h3.className = 'modal-title';
            h3.textContent = modalHeadingText;
            frag.appendChild(h3);

            if (modalIntroText) {
                const desc = document.createElement('p');
                desc.className = 'modal-text';
                desc.textContent = modalIntroText;
                frag.appendChild(desc);
            }

            const form = document.createElement('form');

            const grp1 = document.createElement('div');
            grp1.className = 'form-group';
            const lbl1 = document.createElement('label');
            lbl1.className = 'form-label';
            lbl1.textContent = 'Your Name';
            const inp1 = document.createElement('input');
            inp1.type = 'text';
            inp1.className = 'form-control';
            inp1.placeholder = 'Jane Smith';
            inp1.required = true;
            grp1.append(lbl1, inp1);

            const grp2 = document.createElement('div');
            grp2.className = 'form-group';
            const lbl2 = document.createElement('label');
            lbl2.className = 'form-label';
            lbl2.textContent = 'Email Address';
            const inp2 = document.createElement('input');
            inp2.type = 'email';
            inp2.className = 'form-control';
            inp2.placeholder = 'you@domain.com';
            inp2.required = true;
            grp2.append(lbl2, inp2);

            const grp3 = document.createElement('div');
            grp3.className = 'form-group';
            const lbl3 = document.createElement('label');
            lbl3.className = 'form-label';
            lbl3.textContent = 'Message';
            const txt3 = document.createElement('textarea');
            txt3.className = 'form-control';
            txt3.rows = 3;
            txt3.placeholder = modalBriefPlaceholder;
            txt3.required = true;
            grp3.append(lbl3, txt3);

            const submitBtn = document.createElement('button');
            submitBtn.type = 'submit';
            submitBtn.className = 'btn-submit-dark';
            submitBtn.textContent = 'Send Message';

            form.append(grp1, grp2, grp3, submitBtn);
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                const subject = encodeURIComponent(`Inquiry from ${inp1.value.trim()}`);
                const body = encodeURIComponent(`Name: ${inp1.value.trim()}
Email: ${inp2.value.trim()}

${txt3.value.trim()}`);
                window.location.href = `mailto:${defaultContactEmail}?subject=${subject}&body=${body}`;
                closeModal();
                showToast('Opening email client with your message...');
            });

            frag.appendChild(form);
            openModal('Direct Inquiry', frag);
        });
    });

    document.querySelectorAll('.js-copy-email').forEach(btn => {
        btn.addEventListener('click', () => {
            const email = (btn.getAttribute('data-email') || defaultContactEmail).trim();
            if (!email) return;
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(email).then(() => {
                    showToast(`Copied ${email}`);
                }).catch(() => {
                    showToast(email);
                });
            } else {
                showToast(email);
            }
        });
    });
});
