/**
 * app.js
 * Handles rendering logic, simulated loading states, and Corporate Tech modals
 */

document.addEventListener('DOMContentLoaded', () => {
    const profileGrid = document.getElementById('profileGrid');
    const modalOverlay = document.getElementById('profileModal');
    const modalCloseBtn = document.getElementById('modalClose');
    const modalBody = document.getElementById('modalBody');

    // SVGs for Reuse
    const verifiedIconSVG = `<svg class="verified-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>`;
    const starIconSVG = `<svg class="star-icon" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>`;

    // 1. Initial State: Render Skeleton Screens
    function renderSkeletons() {
        profileGrid.innerHTML = '';
        for (let i = 0; i < 8; i++) { // Render 8 skeletons to fill viewport
            profileGrid.innerHTML += `
                <div class="skeleton">
                    <div class="skel-img"></div>
                    <div class="skel-content">
                        <div class="skel-line title"></div>
                        <div class="skel-line"></div>
                        <div class="skel-line short"></div>
                    </div>
                </div>
            `;
        }
    }

    // 2. Render Actual Data
    function renderProfiles() {
        if (!professionalData || professionalData.length === 0) return;

        profileGrid.innerHTML = ''; // Clear Skeletons

        professionalData.forEach((profile, index) => {
            const card = document.createElement('div');
            card.className = 'profile-card';

            // Stagger reveal animation slightly
            card.style.animationDelay = `${(index % 4) * 0.1}s`;

            const aiStampHtml = profile.isVerified ?
                `<div class="ai-trust-stamp">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg> AI Verified
                </div>` : '';

            const verifiedNameHtml = profile.isVerified ? ` ${verifiedIconSVG}` : '';

            card.innerHTML = `
                <div class="card-image-wrap">
                    ${aiStampHtml}
                    <img src="${profile.headshot}" alt="${profile.name}" class="card-image" loading="lazy">
                </div>
                <div class="card-content">
                    <div class="card-header">
                        <div class="card-title-group">
                            <h3 class="card-title">${profile.name}${verifiedNameHtml}</h3>
                            <span class="card-niche">${profile.category}</span>
                        </div>
                        <div class="card-rating">
                            ${profile.rating} ${starIconSVG}
                        </div>
                    </div>
                    
                    <span class="power-skill">${profile.powerSkill}</span>
                    
                    <div class="card-footer">
                        <span class="location-tag">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                            ${profile.location}
                        </span>
                        <span>Exp: ${profile.experienceYears}y</span>
                    </div>
                </div>
            `;

            card.addEventListener('click', () => openModal(profile));
            profileGrid.appendChild(card);
        });

        initObserver();
    }

    // Intersection Observer for Reveal
    function initObserver() {
        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    obs.unobserve(entry.target);
                }
            });
        }, { rootMargin: '0px 0px -50px 0px' });

        document.querySelectorAll('.profile-card').forEach(card => observer.observe(card));
    }

    // Modal Logic
    function openModal(profile) {
        const verifiedBadgeHtml = profile.isVerified ?
            `<span class="modal-badge-verified">${verifiedIconSVG} Verified Expertise</span>` : '';

        // Generate mock portfolio images
        const mockPortfolios = [
            `Project Alpha`, `Global Setup`, `Beta Migration`,
            `Systems UI`, `Scale Protocol`, `Phase 2`
        ].map(t => `<div class="gallery-item">${t}</div>`).join('');

        modalBody.innerHTML = `
            <div class="modal-profile-header">
                <div class="modal-title-area">
                    <h2>${profile.name}</h2>
                    <p style="color: var(--clr-accent); font-weight: 600; font-size: 1.1rem; margin-bottom: 0.25rem;">${profile.category}</p>
                    <p style="opacity: 0.9; font-size: 0.9rem;">📍 ${profile.location} | ID: ${profile.id}</p>
                    ${verifiedBadgeHtml}
                </div>
            </div>
            
            <div class="modal-content-grid">
                <img src="${profile.headshot}" alt="${profile.name}" class="modal-image">
                
                <div class="modal-bio-section">
                    <h3>Professional Biography</h3>
                    <p>${profile.fullBio}</p>
                </div>
                
                <div class="portfolio-gallery">
                    <h3 style="font-size: 1.1rem; margin-bottom: 0.5rem; color: var(--clr-text-main);">Certified Portfolio</h3>
                    <div class="gallery-grid">
                        ${mockPortfolios}
                    </div>
                </div>
                
                <div class="modal-actions">
                    <button class="btn btn-primary btn-large" style="flex: 2;">Schedule Consultation</button>
                    <button class="btn btn-outline" style="flex: 1; border: 2px solid var(--clr-border); background: transparent;">Save Profile</button>
                </div>
            </div>
        `;

        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = '';
        setTimeout(() => {
            if (!modalOverlay.classList.contains('active')) modalBody.innerHTML = '';
        }, 300);
    }

    modalCloseBtn.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', (e) => { if (e.target === modalOverlay) closeModal(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

    // Boot Up Sequence
    renderSkeletons();

    // Simulate AI Search / Network Delay
    setTimeout(() => {
        renderProfiles();
    }, 1200);
});
