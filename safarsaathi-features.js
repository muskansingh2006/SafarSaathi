/* ==========================================================================
   SafarSaathi Modular Interactive Features
   Connects cleanly to window.SafarSaathiApp without breaking existing logic:
   1. Floating Glassmorphism Planner Bar + Airbnb Icon Filter Bar + Bento Grid
   2. Collapsible Bottom-Right Live Trip Dock (with Mini Care Checklist)
   3. Interactive Day-by-Day Visual Itinerary Drawer (Morning/Afternoon/Evening)
   4. Interactive "Surprise Me!" 3D Flip-Card Modal
   5. Verified Local Guide & Care Companion Selector
   6. Smart Budget Auto-Fit + SafarSaathi All-in-One Trip Pass Modal
   7. Start Planning / Sign In Quick Modal
   ========================================================================== */

(() => {
  'use strict';

  const SS = window.SAFARSAATHI_DATA;
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  let activeBentoFilter = 'all';
  let surpriseFilter = 'all';
  let currentSurpriseCard = null;
  let dockCollapsed = true; // Starts sleek & compact so Hero Planner is 100% unobstructed; expands on action or click!
  let sliderDebounce = null;
  let heroSlideIdx = 0;
  let heroSlideTimer = null;

  function triggerBump(el) {
    if (!el) return;
    el.classList.remove('bump-pop');
    void el.offsetWidth;
    el.classList.add('bump-pop');
  }

  function updateSliderVisuals(value, a) {
    const min = 15000;
    const max = 100000;
    const pct = Math.max(0, Math.min(100, ((value - min) / (max - min)) * 100));
    const shell = $('#ssSliderShell');
    const slider = $('#ssBudgetSlider');
    const valEl = $('#ssBudgetVal');
    const vibeEl = $('#ssBudgetVibe');

    if (shell) shell.style.setProperty('--slider-pct', `${pct}%`);
    if (slider) slider.style.setProperty('--slider-pct', `${pct}%`);
    if (valEl) {
      valEl.textContent = (a ? a.formatMoney(value) : `₹${value.toLocaleString('en-IN')}`) + (value >= 100000 ? '+' : '');
    }
    if (vibeEl) {
      vibeEl.classList.remove('vibe-comfort', 'vibe-luxury');
      if (value < 30000) {
        vibeEl.textContent = 'Budget Gem';
      } else if (value < 60000) {
        vibeEl.textContent = 'Comfort Fit';
        vibeEl.classList.add('vibe-comfort');
      } else {
        vibeEl.textContent = 'Luxury Suite';
        vibeEl.classList.add('vibe-luxury');
      }
    }

    // Also keep Budget Engine slider gradient synced
    const engSlider = $('#budgetCapSlider');
    if (engSlider) {
      const eMin = Number(engSlider.min || 15000);
      const eMax = Number(engSlider.max || 150000);
      const ePct = Math.max(0, Math.min(100, ((value - eMin) / (eMax - eMin)) * 100));
      engSlider.style.setProperty('--slider-pct', `${ePct}%`);
    }
  }

  /* ---------------- Hero Multi-Scene Animated Slideshow & Parallax ---------------- */
  function setHeroSlide(idx) {
    const slides = $$('.ss-hero-slide');
    const dots = $$('.ss-hero-dot');
    const label = $('#ssHeroSceneLabel');
    if (!slides.length) return;
    heroSlideIdx = (idx + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle('active', i === heroSlideIdx));
    dots.forEach((d, i) => {
      d.classList.remove('active');
      if (i === heroSlideIdx) {
        void d.offsetWidth; // restart progress bar animation cleanly
        d.classList.add('active');
      }
    });
    if (label) label.textContent = slides[heroSlideIdx].dataset.sceneLabel || '';
  }

  function startHeroSlideshow() {
    clearInterval(heroSlideTimer);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    heroSlideTimer = setInterval(() => setHeroSlide(heroSlideIdx + 1), 6500);
  }

  function initScrollReveal() {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const targets = $$('.bento-card, .buddy-card, .section-head, .care-layout, .budget-layout');
    targets.forEach((el) => el.classList.add('reveal-up'));
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    targets.forEach((el) => obs.observe(el));
  }

  function app() {
    return window.SafarSaathiApp;
  }

  function iconSvg(name) {
    const icons = {
      compass: '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
      shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/>',
      accessibility: '<circle cx="12" cy="4.5" r="2"/><path d="M12 7v5l3 3"/><path d="M7 10l5-1 5 1"/><path d="M9 14a4 4 0 1 0 6 3"/>',
      smile: '<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/>',
      heart: '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>',
      home: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
      truck: '<rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',
      dice: '<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.3"/><circle cx="15.5" cy="8.5" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="8.5" cy="15.5" r="1.3"/><circle cx="15.5" cy="15.5" r="1.3"/>'
    };
    return `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || icons.compass}</svg>`;
  }

  /* ---------------- 1. Airbnb Icon Filter Bar & Bento Grid ---------------- */
  function renderFilterBar() {
    const el = $('#ssIconFilterBar');
    if (!el) return;
    el.innerHTML = SS.filterPills.map((pill) => `
      <button type="button"
        class="ss-filter-pill ${pill.id === 'surprise' ? 'surprise-pill' : ''} ${activeBentoFilter === pill.id ? 'active' : ''}"
        data-ss-filter="${pill.id}"
        aria-pressed="${activeBentoFilter === pill.id}">
        ${pill.id === 'surprise' ? '' : iconSvg(pill.icon)}
        <span>${pill.label}</span>
      </button>
    `).join('');

    $$('[data-ss-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const fid = btn.dataset.ssFilter;
        if (fid === 'surprise') {
          openSurpriseModal();
          return;
        }
        activeBentoFilter = fid;
        renderFilterBar();
        renderBentoGrid();
      });
    });
  }

  function renderBentoGrid() {
    const grid = $('#ssBentoGrid');
    const a = app();
    if (!grid || !a) return;

    const cards = SS.bentoCards.filter((card) =>
      activeBentoFilter === 'all' || card.categories.includes(activeBentoFilter)
    );

    grid.innerHTML = cards.map((card) => {
      const isSelected = !card.isSurprise && a.state.destId === card.destId && !card.expId;
      const priceText = card.isSurprise
        ? 'Interactive Pick'
        : card.expId
        ? a.formatMoney(card.priceInr)
        : `${a.formatMoney(card.priceInr)} total`;
      return `
        <article class="bento-card ${card.layout} ${isSelected ? 'selected-bento' : ''}"
          data-bento-id="${card.id}"
          role="button"
          tabindex="0"
          aria-label="${card.title}">
          <img src="${card.image}" alt="${card.title}" class="bento-img" loading="lazy" />
          <div class="bento-scrim" aria-hidden="true"></div>
          <div class="bento-top-row">
            <span class="bento-kind">${card.isSurprise ? '🎲 Surprise Activity' : card.expId ? '✨ Special Add-On' : 'Curated Escape'}</span>
            <span class="bento-price">${priceText}</span>
          </div>
          <div class="bento-content">
            <div class="bento-badges">
              ${card.badges.map((b) => `<span class="bento-badge">${b}</span>`).join('')}
            </div>
            <h3 class="bento-title">${card.title}</h3>
            <p class="bento-sub">${card.subtitle}</p>
            <span class="bento-action">${card.actionLabel} →</span>
          </div>
        </article>
      `;
    }).join('');

    $$('[data-bento-id]').forEach((cardEl) => {
      const activate = () => {
        const card = SS.bentoCards.find((c) => c.id === cardEl.dataset.bentoId);
        if (!card) return;
        if (card.isSurprise) {
          openSurpriseModal();
          return;
        }
        if (card.presetProfile) {
          a.state.profile = card.presetProfile;
        }
        a.selectDestination(card.destId, false);
        if (card.expId) {
          if (!a.state.selectedExpIds.includes(card.expId)) {
            a.state.selectedExpIds.push(card.expId);
          }
          // Auto-add Kids Arena Chaperone companion for the signature date night card!
          if (!a.state.selectedBuddyIds.includes('buddy-kids')) {
            a.state.selectedBuddyIds.push('buddy-kids');
          }
          a.renderAll();
          a.showToast("Added Couple's Candlelight Date + 3h Chaperone Buddy!");
          openTripDock();
        } else {
          a.showToast(`Loaded ${card.title} into your SafarSaathi Dock!`);
          $('#planner')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      };
      cardEl.addEventListener('click', activate);
      cardEl.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          activate();
        }
      });
    });
  }

  /* ---------------- 2. Glassmorphism Planner Bar Sync ---------------- */
  function syncGlassPlanner() {
    const a = app();
    if (!a) return;
    const destSel = $('#ssWhereSelect');
    const whoSel = $('#ssWhoSelect');
    const slider = $('#ssBudgetSlider');
    if (destSel) destSel.value = a.state.destId;
    if (whoSel) whoSel.value = a.state.profile;
    if (slider) slider.value = Math.min(100000, Math.max(15000, a.state.budgetCap));
    updateSliderVisuals(a.state.budgetCap, a);

    $$('[data-gp-svc]').forEach((cb) => {
      const key = cb.dataset.gpSvc;
      const checked = !!a.state.includeServices[key];
      cb.checked = checked;
      cb.closest('.gp-check')?.classList.toggle('active', checked);
      cb.closest('.gp-inline-check')?.classList.toggle('active', checked);
    });
  }

  /* ---------------- 3. Verified Local Buddies / Care Companion Selector ---------------- */
  function renderLocalBuddies() {
    const grid = $('#ssBuddyGrid');
    const a = app();
    if (!grid || !a) return;

    grid.innerHTML = SS.localBuddies.map((b) => {
      const selected = a.state.selectedBuddyIds.includes(b.id);
      const totalForTrip = b.pricePerDay * a.state.days;
      return `
        <article class="buddy-card ${selected ? 'selected' : ''}">
          <div class="buddy-head">
            <div style="display:flex;gap:12px;align-items:flex-start;">
              <span class="buddy-icon">${iconSvg(b.icon)}</span>
              <div>
                <h4 class="buddy-title">${b.role}</h4>
                <div class="buddy-meta">${b.name}</div>
              </div>
            </div>
            <span class="buddy-rating">★ ${b.rating} (${b.reviews})</span>
          </div>
          <span class="buddy-badge-line">${b.badge}</span>
          <p class="buddy-desc">${b.desc}</p>
          <div class="buddy-langs">🗣 ${b.languages}</div>
          <div class="tag-row" style="margin-bottom:0;">
            ${b.perks.map((p) => `<span class="tag tag-teal">${p}</span>`).join('')}
          </div>
          <div class="buddy-foot">
            <div class="sc-price">
              <strong>${a.formatMoney(b.pricePerDay)}<small style="font-family:var(--font-body);font-size:0.74rem;color:var(--muted);"> /day</small></strong>
              <span>Trip est. (${a.state.days}d): ${a.formatMoney(totalForTrip)}</span>
            </div>
            <button type="button" class="btn ${selected ? 'btn-primary' : 'btn-outline'} btn-sm" data-toggle-buddy="${b.id}">
              ${selected ? '✓ Added' : '+ Add to Trip'}
            </button>
          </div>
        </article>
      `;
    }).join('');

    $$('[data-toggle-buddy]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const bid = btn.dataset.toggleBuddy;
        if (a.state.selectedBuddyIds.includes(bid)) {
          a.state.selectedBuddyIds = a.state.selectedBuddyIds.filter((x) => x !== bid);
          a.showToast('Removed companion from trip');
        } else {
          a.state.selectedBuddyIds.push(bid);
          if (bid === 'buddy-senior' && !a.state.careNeeds.includes('wheelchair')) {
            a.state.careNeeds.push('wheelchair');
          }
          const b = SS.localBuddies.find((x) => x.id === bid);
          a.showToast(`Added ${b.role} to your SafarSaathi plan!`);
        }
        a.renderAll();
      });
    });
  }

  /* ---------------- 4. Floating Live Trip Dock (Bottom-Right) ---------------- */
  function openTripDock() {
    dockCollapsed = false;
    $('#ssLiveDock')?.classList.remove('collapsed');
  }

  function renderLiveDock() {
    const dock = $('#ssLiveDock');
    const a = app();
    if (!dock || !a) return;

    const dest = a.getDest();
    const cost = a.calculateTripCost();
    const pct = Math.min(100, Math.round((cost.total / Math.max(1, a.state.budgetCap)) * 100));
    const over = cost.total > a.state.budgetCap;

    const svcParts = [];
    if (a.state.includeServices.stays) svcParts.push('Stays');
    if (a.state.includeServices.transport) svcParts.push(a.state.careNeeds.includes('accessibleVan') ? 'Accessible Van' : 'Transport');
    if (a.state.selectedBuddyIds.length || a.state.includeServices.guides) svcParts.push('Guides & Care');
    if (a.state.includeServices.kidsArena || a.state.travelers.kids > 0) svcParts.push('Kids Arena');

    const headTitle = $('#dockHeadTitleText');
    if (headTitle) {
      headTitle.textContent = dockCollapsed
        ? `SafarSaathi Live Dock • ${a.formatMoney(cost.total)}`
        : 'SafarSaathi Live Trip Dock';
    }
    const toggleIcon = $('#dockToggleIcon');
    if (toggleIcon) toggleIcon.textContent = dockCollapsed ? '+' : '−';

    $('#dockSummaryLine').textContent = `${dest.name} | ${cost.travelers} Traveler${cost.travelers > 1 ? 's' : ''} • ${a.formatMoney(cost.total)} Selected`;
    $('#dockServicesLine').textContent = svcParts.join(', ') || 'Select your preferred services';

    const bar = $('#dockProgressBar');
    bar.style.width = `${pct}%`;
    bar.classList.toggle('over', over);

    $('#dockBudgetStatus').textContent = over
      ? `Over cap by ${a.formatMoney(cost.total - a.state.budgetCap)}`
      : `${a.formatMoney(a.state.budgetCap - cost.total)} under ${a.formatMoney(a.state.budgetCap)} cap`;
    $('#dockPctLabel').textContent = `${pct}% of budget`;

    // Sync mini accessibility checklist inside dock
    $$('[data-dock-care]').forEach((cb) => {
      cb.checked = a.state.careNeeds.includes(cb.dataset.dockCare);
    });
    const badgeCount = $('#dockCareCount');
    if (badgeCount) badgeCount.textContent = `${a.state.careNeeds.length} active`;
  }

  /* ---------------- 5. Day-by-Day Visual Itinerary Drawer ---------------- */
  function openItinDrawer() {
    const a = app();
    if (!a) return;
    const dest = a.getDest();
    const places = dest.places.filter((p) => a.state.selectedPlaceIds.includes(p.id));
    const exps = dest.experiences.filter((e) => a.state.selectedExpIds.includes(e.id));
    const stay = dest.stays.find((s) => s.id === a.state.selectedStayId);
    const transport = dest.transports.find((t) => t.id === a.state.selectedTransportId);
    const easyPace = a.state.travelers.seniors > 0 || a.state.travelers.accessibleGuests > 0 || a.state.careNeeds.includes('slowPace') || a.state.careNeeds.includes('wheelchair');

    const daysHtml = [];
    for (let d = 1; d <= Math.min(a.state.days, 5); d++) {
      const morningSpot = places[(d - 1) % Math.max(1, places.length)] || dest.places[0];
      const eveningExp = exps[(d - 1) % Math.max(1, exps.length)] || dest.experiences[0];
      const randExtra = a.state.customRandomActivities[d - 1];

      daysHtml.push(`
        <div class="itin-drawer-day">
          <div class="itin-drawer-day-head">
            <strong>Day ${d} — ${d === 1 ? 'Warm Arrival & Explore' : d === a.state.days ? 'Relaxed Farewell' : 'Signature Experiences'}</strong>
            <span class="tag ${easyPace ? 'tag-green' : 'tag-teal'}">${easyPace ? '60+ Easy Pace' : 'Balanced Pace'}</span>
          </div>
          <div class="itin-slot">
            <span class="itin-slot-time">Morning</span>
            <div>
              <strong>${d === 1 ? `Check-in at ${stay ? stay.name : 'your stay'} via ${transport ? transport.name : 'pickup'}` : morningSpot ? morningSpot.name : 'Calm Local Walk'}</strong>
              <small style="display:block;color:var(--muted);">${d === 1 ? 'Door-to-door welcome by your SafarSaathi buddy.' : morningSpot ? `${morningSpot.bestTime} · ${morningSpot.accessNote}` : 'Unhurried morning view & fresh breakfast.'}</small>
            </div>
          </div>
          <div class="itin-slot">
            <span class="itin-slot-time rest">Afternoon</span>
            <div>
              <strong>${easyPace ? 'Shaded Rest, Lunch & Easy-Pace Window' : 'Local Cuisine & Optional Sightseeing'}</strong>
              <small style="display:block;color:var(--muted);">${easyPace ? `Automatic comfort break built for 60+ & wheelchair travelers at ${stay ? stay.name : 'stay'}. Hydrate & recharge before evening!` : 'Relaxed lunch break at a family-friendly café near your stay.'}</small>
            </div>
          </div>
          <div class="itin-slot">
            <span class="itin-slot-time evening">Evening</span>
            <div>
              <strong>${randExtra ? `🎲 ${randExtra.title}` : eveningExp ? `✨ ${eveningExp.name}` : 'Sunset Stroll & Dinner'}</strong>
              <small style="display:block;color:var(--muted);">${randExtra ? randExtra.desc : eveningExp ? eveningExp.desc : 'Enjoy calm golden hour views and comforting regional dinner.'}</small>
            </div>
          </div>
        </div>
      `);
    }

    $('#ssItinDrawerBody').innerHTML = `
      <div class="ss-trust-badge" style="width:100%;justify-content:center;margin-bottom:14px;">
        🛡 24/7 SafarSaathi On-Trip Support &amp; Emergency Buddy Included
      </div>
      <p style="margin:0 0 14px;font-size:0.86rem;color:var(--muted);">
        Tailored timeline for <strong>${dest.name}</strong> · ${a.state.days} Days · ${a.getTotalTravelers()} Travelers
        ${easyPace ? ' · <em>Automatic senior & wheelchair rest windows enabled.</em>' : ''}
      </p>
      ${daysHtml.join('')}
    `;

    $('#ssItinOverlay').classList.add('open');
    $('#ssItinDrawer').classList.add('open');
    $('#ssItinDrawer').setAttribute('aria-hidden', 'false');
  }

  function closeItinDrawer() {
    $('#ssItinOverlay')?.classList.remove('open');
    $('#ssItinDrawer')?.classList.remove('open');
    $('#ssItinDrawer')?.setAttribute('aria-hidden', 'true');
  }

  /* ---------------- 6. "Surprise Me!" 3D Flip-Card Modal ---------------- */
  function pickSurprise(animate = true) {
    const pool = SS.surprisePool.filter((item) =>
      surpriseFilter === 'all' || item.tags.includes(surpriseFilter)
    );
    const source = pool.length ? pool : SS.surprisePool;
    let pick = source[Math.floor(Math.random() * source.length)];
    if (currentSurpriseCard && source.length > 1) {
      while (pick.id === currentSurpriseCard.id) {
        pick = source[Math.floor(Math.random() * source.length)];
      }
    }
    currentSurpriseCard = pick;
    const card = $('#ssFlipCard');
    if (animate && card) {
      card.classList.remove('flipped');
      void card.offsetWidth;
      card.classList.add('flipped');
    }

    const a = app();
    $('#ssFlipPhoto').src = pick.image;
    $('#ssFlipPhoto').alt = pick.title;
    $('#ssFlipTitle').textContent = pick.title;
    $('#ssFlipDesc').textContent = pick.desc;
    $('#ssFlipPrice').textContent = a ? `${a.formatMoney(pick.cost)} / person · ${pick.duration}` : `₹${pick.cost} / person`;
    $('#ssFlipTags').innerHTML = `
      <span class="tag tag-green">${pick.badge}</span>
      ${pick.tags.map((t) => `<span class="tag tag-teal">${t}</span>`).join('')}
    `;
  }

  function openSurpriseModal() {
    if (!currentSurpriseCard) pickSurprise(false);
    $('#ssSurpriseModal').classList.add('open');
  }

  /* ---------------- 7. SafarSaathi All-in-One Trip Pass Modal ---------------- */
  function openTripPass() {
    const a = app();
    if (!a) return;
    const dest = a.getDest();
    const cost = a.calculateTripCost();
    const stay = dest.stays.find((s) => s.id === a.state.selectedStayId);
    const transport = dest.transports.find((t) => t.id === a.state.selectedTransportId);
    const buddies = SS.localBuddies.filter((b) => a.state.selectedBuddyIds.includes(b.id));
    const refId = `SS-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const careLabels = a.state.careNeeds.map((id) => window.BUDDY_DATA.careNeedsList.find((c) => c.id === id)?.label).filter(Boolean);

    a.savePlanToStorage(`SafarSaathi ${dest.name} (${refId})`);

    $('#ssTripPassContent').innerHTML = `
      <div class="trip-pass-head">
        <div>
          <span style="font-size:0.74rem;text-transform:uppercase;letter-spacing:0.08em;opacity:0.85;font-weight:700;">All-in-One Digital Trip Pass</span>
          <h3 id="ssTripPassTitle" style="margin:4px 0 4px;font-size:1.55rem;color:#fff;">SafarSaathi Pass — ${dest.name}</h3>
          <span style="font-size:0.84rem;opacity:0.9;">${a.state.days} Days / ${cost.nights} Nights · ${cost.travelers} Traveler${cost.travelers > 1 ? 's' : ''} · You Select, You Pay, We Provide.</span>
        </div>
        <div style="text-align:right;">
          <div class="trip-pass-ref">${refId}</div>
          <button type="button" class="icon-close no-print" id="closeTripPassBtn" aria-label="Close Trip Pass" style="margin-top:8px;background:rgba(255,255,255,0.2);border-color:transparent;color:#fff;">×</button>
        </div>
      </div>

      <div class="pass-breakdown">
        <h4 style="margin:0 0 10px;font-size:0.76rem;text-transform:uppercase;letter-spacing:0.06em;color:var(--muted);">Itemized Transparent Breakdown</h4>
        <div class="line-item"><span><strong>Transport</strong> · ${transport ? transport.name : 'Selected transfer'}</span><strong>${a.formatMoney(cost.transportCost)}</strong></div>
        <div class="line-item"><span><strong>Stay</strong> · ${stay ? stay.name : 'Selected stay'} (${cost.rooms} rm × ${cost.nights}n)</span><strong>${a.formatMoney(cost.stayCost)}</strong></div>
        <div class="line-item"><span><strong>Food &amp; Local Dining</strong></span><strong>${a.formatMoney(cost.foodCost)}</strong></div>
        <div class="line-item"><span><strong>Guides &amp; Care Companions</strong> ${buddies.length ? `(${buddies.map((b) => b.role.split(' ')[0]).join(', ')})` : '(Optional)'}</span><strong>${a.formatMoney(cost.buddyCost || 0)}</strong></div>
        <div class="line-item"><span><strong>Sightseeing &amp; Entry Tickets</strong> (${a.state.selectedPlaceIds.length} stops)</span><strong>${a.formatMoney(cost.placesCost)}</strong></div>
        <div class="line-item"><span><strong>Special Dinner, Kids Arena &amp; Fun</strong></span><strong>${a.formatMoney(cost.expCost)}</strong></div>
        ${cost.careBuffer > 0 ? `<div class="line-item"><span>60+ / Accessibility Support Buffer</span><strong>${a.formatMoney(cost.careBuffer)}</strong></div>` : ''}
        <div class="line-item"><span>SafarSaathi Fee &amp; ${a.state.includeInsurance ? 'Insurance' : 'Standard Cover'}</span><strong>${a.formatMoney(cost.serviceFee + cost.insurance)}</strong></div>
        ${cost.promoDiscount > 0 ? `<div class="line-item" style="color:var(--success);"><span>Promo Code Savings (BUDDY10)</span><strong>−${a.formatMoney(cost.promoDiscount)}</strong></div>` : ''}
        <div class="line-item" style="padding-top:10px;font-size:1.06rem;">
          <strong>Total All-in-One Estimate</strong>
          <strong style="color:var(--primary);font-family:var(--font-display);font-size:1.35rem;">${a.formatMoney(cost.total)}</strong>
        </div>
        <div style="font-size:0.8rem;color:var(--primary-mid);font-weight:700;text-align:right;margin-top:4px;">
          Approx. ${a.formatMoney(cost.perPerson)} per person · ${a.formatMoney(cost.perDay)} per day
        </div>
      </div>

      ${careLabels.length ? `
        <div class="drawer-section" style="background:var(--primary-light);border-color:#BCD5C8;">
          <h4 style="color:var(--primary-dark);">Confirmed Accessibility &amp; 60+ Care Badges</h4>
          <div class="tag-row" style="margin-bottom:0;">
            ${careLabels.map((l) => `<span class="tag tag-green">✓ ${l}</span>`).join('')}
          </div>
          ${a.state.medicalNotes ? `<p style="margin:8px 0 0;font-size:0.8rem;color:var(--primary-dark);"><strong>Medical / Dietary Note:</strong> ${a.state.medicalNotes}</p>` : ''}
        </div>
      ` : ''}

      <div class="ss-trust-badge" style="width:100%;justify-content:center;margin-bottom:16px;">
        🛡 24/7 SafarSaathi On-Trip Support &amp; Emergency Buddy · Ref ${refId}
      </div>

      <div style="display:flex;gap:10px;flex-wrap:wrap;" class="no-print">
        <button type="button" class="btn btn-primary" onclick="window.print()" style="flex:1;">🖨 Print / Save Trip Pass</button>
        <button type="button" class="btn btn-accent" id="confirmPassDoneBtn" style="flex:1;">Done &amp; Return</button>
      </div>
      <p class="demo-disclaimer">Interactive demo confirmation — no real card or payment is charged.</p>
    `;

    $('#ssTripPassModal').classList.add('open');
    $('#closeTripPassBtn')?.addEventListener('click', () => $('#ssTripPassModal').classList.remove('open'));
    $('#confirmPassDoneBtn')?.addEventListener('click', () => {
      $('#ssTripPassModal').classList.remove('open');
      a.showToast(`Trip Pass ${refId} saved to your plans!`);
    });
  }

  /* ---------------- Safe Close Helper ---------------- */
  function closeOverlays() {
    closeItinDrawer();
    $('#ssSurpriseModal')?.classList.remove('open');
    $('#ssTripPassModal')?.classList.remove('open');
    $('#ssSignInModal')?.classList.remove('open');
  }

  /* ---------------- Event Wiring ---------------- */
  function bindEvents() {
    const a = app();
    if (!a) return;

    // Glassmorphism Planner controls
    $('#ssWhereSelect')?.addEventListener('change', (e) => {
      a.selectDestination(e.target.value, false);
    });
    $('#ssWhoSelect')?.addEventListener('change', (e) => {
      const pid = e.target.value;
      a.state.profile = pid;
      if (pid === 'couple') a.state.travelers = { adults: 2, kids: 0, seniors: 0, accessibleGuests: 0 };
      if (pid === 'kids') a.state.travelers = { adults: 2, kids: 2, seniors: 0, accessibleGuests: 0 };
      if (pid === 'seniors') {
        a.state.travelers = { adults: 2, kids: 0, seniors: 2, accessibleGuests: 0 };
        if (!a.state.careNeeds.includes('slowPace')) a.state.careNeeds.push('slowPace');
      }
      if (pid === 'accessible') {
        a.state.travelers = { adults: 2, kids: 0, seniors: 1, accessibleGuests: 1 };
        if (!a.state.careNeeds.includes('wheelchair')) a.state.careNeeds.push('wheelchair');
        if (!a.state.careNeeds.includes('accessibleVan')) a.state.careNeeds.push('accessibleVan');
      }
      if (pid === 'pets') {
        a.state.includeServices.petFriendly = true;
        a.state.destScope = 'pets';
        $$('#destScopeFilters .chip').forEach((c) => c.classList.toggle('active', c.dataset.scope === 'pets'));
        a.showToast('Showing Pet-Friendly destinations & open-air stays! 🐾');
      }
      a.renderAll();
    });
    // 60fps silky-smooth Budget Slider (instant visual + dock sync, debounced full re-render)
    const ssSlider = $('#ssBudgetSlider');
    const ssShell = $('#ssSliderShell');
    ssSlider?.addEventListener('pointerdown', () => ssShell?.classList.add('dragging'));
    ['pointerup', 'pointercancel', 'blur', 'mouseleave'].forEach((ev) => {
      ssSlider?.addEventListener(ev, () => ssShell?.classList.remove('dragging'));
    });
    ssSlider?.addEventListener('input', (e) => {
      const val = Number(e.target.value);
      a.state.budgetCap = val;
      updateSliderVisuals(val, a);
      renderLiveDock();
      if ($('#budgetCapSlider')) $('#budgetCapSlider').value = val;
      if ($('#budgetCapLabel')) $('#budgetCapLabel').textContent = a.formatMoney(val);
      clearTimeout(sliderDebounce);
      sliderDebounce = setTimeout(() => {
        a.renderAll();
      }, 130);
    });
    ssSlider?.addEventListener('change', () => {
      ssShell?.classList.remove('dragging');
      clearTimeout(sliderDebounce);
      a.renderAll();
      triggerBump($('#dockHeadTitleText'));
    });

    // Keep Budget Engine slider gradient silky smooth too
    $('#budgetCapSlider')?.addEventListener('input', (e) => {
      updateSliderVisuals(Number(e.target.value), a);
    });

    // Quick budget preset tick buttons (₹15K / ₹35K / ₹65K / ₹1L+)
    $$('[data-budget-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = Number(btn.dataset.budgetPreset);
        a.state.budgetCap = val;
        if (ssSlider) ssSlider.value = val;
        updateSliderVisuals(val, a);
        triggerBump($('#ssBudgetVal'));
        triggerBump($('#dockHeadTitleText'));
        a.renderAll();
        a.showToast(`Budget cap set to ${a.formatMoney(val)}${val >= 100000 ? '+' : ''}`);
      });
    });

    // Hero scene dots click
    $$('.ss-hero-dot').forEach((dot) => {
      dot.addEventListener('click', () => {
        setHeroSlide(Number(dot.dataset.slide));
        startHeroSlideshow();
      });
    });

    // Subtle GPU parallax on hero backdrop when moving mouse (desktop only)
    const heroStage = $('#ssHeroStage');
    const heroGlow = heroStage?.querySelector('.ss-hero-glow');
    if (heroStage && heroGlow && window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches) {
      heroStage.addEventListener('mousemove', (e) => {
        const rect = heroStage.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        heroGlow.style.transform = `translate3d(${nx * -18}px, ${ny * -12}px, 0)`;
      });
    }
    $$('[data-gp-svc]').forEach((cb) => {
      cb.addEventListener('change', () => {
        const key = cb.dataset.gpSvc;
        a.state.includeServices[key] = cb.checked;
        if (key === 'guides' && cb.checked && !a.state.selectedBuddyIds.includes('buddy-guide')) {
          a.state.selectedBuddyIds.push('buddy-guide');
        }
        if (key === 'guides' && !cb.checked) {
          a.state.selectedBuddyIds = a.state.selectedBuddyIds.filter((x) => x !== 'buddy-guide');
        }
        if (key === 'petFriendly') {
          a.state.destScope = cb.checked ? 'pets' : 'all';
          if (cb.checked) a.state.profile = 'pets';
          $$('#destScopeFilters .chip').forEach((c) => c.classList.toggle('active', c.dataset.scope === a.state.destScope));
          a.showToast(cb.checked ? 'Filtered to Pet-Friendly escapes! 🐾' : 'Showing all locations');
        }
        a.renderAll();
      });
    });
    $('#ssBuildTripBtn')?.addEventListener('click', () => {
      a.showToast(`Your ${a.getDest().name} SafarSaathi plan is ready!`);
      openTripDock();
      $('#ssBentoSection')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    // Live Trip Dock buttons
    $('#dockToggleHead')?.addEventListener('click', () => {
      dockCollapsed = !dockCollapsed;
      $('#ssLiveDock')?.classList.toggle('collapsed', dockCollapsed);
      renderLiveDock();
    });
    $('#dockAutoFitBtn')?.addEventListener('click', () => {
      a.autoOptimizeBudget();
      renderLiveDock();
    });
    $('#dockViewItinBtn')?.addEventListener('click', openItinDrawer);
    $('#dockPayBtn')?.addEventListener('click', openTripPass);

    // Dock mini care checklist
    $$('[data-dock-care]').forEach((cb) => {
      cb.addEventListener('change', () => {
        const id = cb.dataset.dockCare;
        if (cb.checked) {
          if (!a.state.careNeeds.includes(id)) a.state.careNeeds.push(id);
        } else {
          a.state.careNeeds = a.state.careNeeds.filter((x) => x !== id);
        }
        a.renderAll();
      });
    });
    $('#dockMedNotes')?.addEventListener('input', (e) => {
      a.state.medicalNotes = e.target.value;
    });

    // Day-by-Day Visual Itinerary Drawer close
    $('#closeItinDrawerBtn')?.addEventListener('click', closeItinDrawer);
    $('#ssItinOverlay')?.addEventListener('click', closeItinDrawer);
    $('#itinToPassBtn')?.addEventListener('click', () => {
      closeItinDrawer();
      openTripPass();
    });

    // Surprise Me Modal
    $('#closeSurpriseBtn')?.addEventListener('click', () => $('#ssSurpriseModal').classList.remove('open'));
    $('#ssSurpriseModal')?.addEventListener('click', (e) => {
      if (e.target === $('#ssSurpriseModal')) $('#ssSurpriseModal').classList.remove('open');
    });
    $('#ssSpinFlipBtn')?.addEventListener('click', () => pickSurprise(true));
    $$('[data-surprise-filter]').forEach((chip) => {
      chip.addEventListener('click', () => {
        surpriseFilter = chip.dataset.surpriseFilter;
        $$('[data-surprise-filter]').forEach((c) => c.classList.toggle('active', c === chip));
        pickSurprise(true);
      });
    });
    $('#ssAddSurpriseBtn')?.addEventListener('click', () => {
      if (!currentSurpriseCard) return;
      if (a.state.customRandomActivities.some((x) => x.title === currentSurpriseCard.title)) {
        a.showToast('Already added to your trip!');
        return;
      }
      a.state.customRandomActivities.push({
        id: 'srp-' + Date.now(),
        title: currentSurpriseCard.title,
        cost: currentSurpriseCard.cost,
        bestFor: currentSurpriseCard.badge,
        desc: currentSurpriseCard.desc
      });
      a.renderAll();
      $('#ssSurpriseModal').classList.remove('open');
      openTripDock();
      a.showToast(`Added "${currentSurpriseCard.title}" to your trip!`);
    });

    // Sign In / Start Planning Modal
    $('#ssSignInBtn')?.addEventListener('click', () => $('#ssSignInModal').classList.add('open'));
    $('#closeSignInBtn')?.addEventListener('click', () => $('#ssSignInModal').classList.remove('open'));
    $('#ssSignInModal')?.addEventListener('click', (e) => {
      if (e.target === $('#ssSignInModal')) $('#ssSignInModal').classList.remove('open');
    });
    $('#ssSignInForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = ($('#ssUserName').value || 'Traveler').trim();
      $('#ssSignInModal').classList.remove('open');
      $('#ssSignInBtn').textContent = `Hi, ${name.split(' ')[0]}`;
      a.showToast(`Welcome to SafarSaathi, ${name}! Let's plan your trip.`);
      openTripDock();
    });

    // Trip Pass modal background close
    $('#ssTripPassModal')?.addEventListener('click', (e) => {
      if (e.target === $('#ssTripPassModal')) $('#ssTripPassModal').classList.remove('open');
    });
  }

  function render() {
    renderFilterBar();
    renderBentoGrid();
    syncGlassPlanner();
    renderLocalBuddies();
    renderLiveDock();
  }

  let initialized = false;
  function init() {
    if (initialized) return;
    initialized = true;
    $('#ssLiveDock')?.classList.toggle('collapsed', dockCollapsed);
    bindEvents();
    render();
    startHeroSlideshow();
    requestAnimationFrame(() => initScrollReveal());
  }

  window.SafarSaathiFeatures = {
    init,
    render,
    openTripPass,
    openItinDrawer,
    openSurpriseModal,
    closeOverlays
  };

  // Auto-init right after app.js has registered window.SafarSaathiApp!
  if (window.SafarSaathiApp) {
    init();
  } else {
    document.addEventListener('DOMContentLoaded', () => {
      if (window.SafarSaathiApp) init();
    });
  }
})();
