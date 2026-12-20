/* ==========================================================================
   Your All-in-One Buddy Planner — Interactive Application Logic
   Pure vanilla JS (zero dependencies, works offline & online).
   ========================================================================== */

(() => {
  'use strict';

  const DATA = window.BUDDY_DATA;
  const STORAGE_KEY = 'buddy_planner_saved_v1';

  /* ---------------- State ---------------- */
  const state = {
    currency: 'INR',
    a11ySenior: false,
    profile: 'family',
    destScope: 'all',
    destId: 'jaipur',
    budgetCap: 35000,
    days: 4,
    travelers: { adults: 2, kids: 1, seniors: 0, accessibleGuests: 0 },
    foodStyle: 'comfort',
    stayFilter: 'all',
    placeFilter: 'all',
    expFilter: 'all',
    activeTab: 'stays',
    selectedStayId: 'jai-s2',
    selectedTransportId: 'jai-t3',
    selectedPlaceIds: ['jai-p1', 'jai-p2', 'jai-p3'],
    selectedExpIds: ['jai-e1'],
    customRandomActivities: [], // { id, title, cost, bestFor, desc }
    currentRandomPick: null,
    careNeeds: [],
    selectedBuddyIds: [],
    medicalNotes: '',
    includeServices: { transport: true, stays: true, guides: true, kidsArena: true, specialDinner: true },
    includeInsurance: true,
    promoCode: '',
    promoApplied: false
  };

  /* ---------------- Helpers ---------------- */
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function getDest(id = state.destId) {
    return DATA.destinations.find((d) => d.id === id) || DATA.destinations[0];
  }

  function formatMoney(inrAmount) {
    const val = Math.round(state.currency === 'USD' ? inrAmount / DATA.usdRate : inrAmount);
    if (state.currency === 'USD') {
      return '$' + val.toLocaleString('en-US');
    }
    return '₹' + val.toLocaleString('en-IN');
  }

  function getTotalTravelers() {
    const { adults, kids, seniors } = state.travelers;
    return Math.max(1, adults + kids + seniors);
  }

  function getRoomsNeeded() {
    // Comfortable family sizing: up to 3 effective guests per room, minimum 1
    const eff = state.travelers.adults + state.travelers.seniors + state.travelers.kids * 0.5;
    return Math.max(1, Math.ceil(eff / 3));
  }

  function getVehiclesNeeded() {
    return Math.max(1, Math.ceil(getTotalTravelers() / 5));
  }

  function getSvgIcon(name) {
    const map = {
      users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
      smile: '<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/>',
      heart: '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>',
      sun: '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>',
      accessibility: '<circle cx="12" cy="4.5" r="2"/><path d="M12 7v5l3 3"/><path d="M7 10l5-1 5 1"/><path d="M9 14a4 4 0 1 0 6 3"/>',
      paw: '<circle cx="11" cy="4" r="1.8"/><circle cx="18" cy="8" r="1.8"/><circle cx="20" cy="14" r="1.7"/><circle cx="6" cy="8" r="1.8"/><path d="M9 14a5 5 0 0 1 6 0c1.7 1.4 2.4 3.4 1.3 4.8-1 1.2-2.6 1.1-4.3.7-1.7.4-3.3.5-4.3-.7C6.6 17.4 7.3 15.4 9 14z"/>',
      compass: '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>'
    };
    return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${map[name] || map.compass}</svg>`;
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2900);
  }

  /* ---------------- Cost Calculation Engine ---------------- */
  function getTransportCost(tr) {
    if (!tr) return 0;
    if (tr.perUnit === 'vehicle') return tr.price * getVehiclesNeeded();
    // Per person with senior/kid gentle concessions on trains/buses
    const fullAdults = state.travelers.adults;
    const seniorFactor = tr.mode === 'train' ? 0.75 : tr.mode === 'bus' ? 0.85 : 1;
    const kidFactor = tr.mode === 'flight' ? 0.9 : 0.6;
    return Math.round(
      tr.price * (fullAdults + state.travelers.seniors * seniorFactor + state.travelers.kids * kidFactor)
    );
  }

  function getExpCost(exp) {
    if (!exp) return 0;
    if (exp.perUnit === 'couple') {
      return exp.price * Math.max(1, Math.ceil((state.travelers.adults + state.travelers.seniors) / 2));
    }
    if (exp.perUnit === 'kid') {
      return exp.price * Math.max(1, state.travelers.kids || 1);
    }
    if (exp.perUnit === 'group') {
      return exp.price;
    }
    return exp.price * getTotalTravelers();
  }

  function calculateTripCost(destOverride = null) {
    const dest = destOverride || getDest();
    const nights = Math.max(1, state.days - 1);
    const rooms = getRoomsNeeded();
    const travelers = getTotalTravelers();

    let stayCost = 0;
    let transportCost = 0;
    let placesCost = 0;
    let expCost = 0;

    if (destOverride && destOverride.id !== state.destId) {
      // Quick estimation for destination cards
      const sortedStays = [...dest.stays].sort((a, b) => a.pricePerNight - b.pricePerNight);
      const estStay = state.budgetCap < 28000 ? sortedStays[0] : (sortedStays[1] || sortedStays[0]);
      stayCost = estStay.pricePerNight * nights * rooms;
      const cheapestTr = [...dest.transports].sort((a, b) => getTransportCost(a) - getTransportCost(b))[0];
      transportCost = getTransportCost(cheapestTr);
      placesCost = Math.round(dest.places.slice(0, 3).reduce((s, p) => s + p.fee, 0) * (state.travelers.adults + state.travelers.kids * 0.6 + state.travelers.seniors * 0.75));
      expCost = Math.round(dest.experiences[0].price * 0.6);
    } else {
      const stay = dest.stays.find((s) => s.id === state.selectedStayId) || dest.stays[0];
      const transport = dest.transports.find((t) => t.id === state.selectedTransportId) || dest.transports[0];
      stayCost = stay ? stay.pricePerNight * nights * rooms : 0;
      transportCost = getTransportCost(transport);

      const selectedPlaces = dest.places.filter((p) => state.selectedPlaceIds.includes(p.id));
      placesCost = Math.round(
        selectedPlaces.reduce((sum, p) => sum + p.fee, 0) *
          (state.travelers.adults + state.travelers.kids * 0.6 + state.travelers.seniors * 0.75)
      );

      const selectedExps = dest.experiences.filter((e) => state.selectedExpIds.includes(e.id));
      expCost = selectedExps.reduce((sum, e) => sum + getExpCost(e), 0);
      const randomSum = state.customRandomActivities.reduce((sum, a) => sum + a.cost * Math.max(1, travelers), 0);
      expCost += randomSum;
    }

    const foodDailyMap = { budget: 550, comfort: 950, premium: 1650 };
    const foodBase = foodDailyMap[state.foodStyle] || 950;
    const foodCost = Math.round(
      foodBase * state.days * (state.travelers.adults + state.travelers.seniors * 0.85 + state.travelers.kids * 0.6)
    );

    const buddyPool = (window.SAFARSAATHI_DATA && window.SAFARSAATHI_DATA.localBuddies) || [];
    const buddyCost = destOverride && destOverride.id !== state.destId
      ? 0
      : state.selectedBuddyIds.reduce((sum, bid) => {
          const b = buddyPool.find((x) => x.id === bid);
          return sum + (b ? b.pricePerDay * state.days : 0);
        }, 0);

    const subtotal = stayCost + transportCost + foodCost + placesCost + expCost + buddyCost;

    // Care/Comfort buffer (5% if seniors or accessible care selected)
    const needsCare = state.travelers.seniors > 0 || state.travelers.accessibleGuests > 0 || state.careNeeds.length > 0;
    const careBuffer = needsCare ? Math.round(subtotal * 0.04) : 0;
    const serviceFee = Math.round(subtotal * 0.035);
    const insurance = state.includeInsurance ? travelers * 299 : 0;

    // Calculate visible savings from kids/senior concessions
    const rawPlacesNoDisc = (destOverride && destOverride.id !== state.destId
      ? dest.places.slice(0, 3)
      : dest.places.filter((p) => state.selectedPlaceIds.includes(p.id))
    ).reduce((s, p) => s + p.fee, 0) * travelers;
    const concessionSaved = Math.max(0, Math.round(rawPlacesNoDisc - placesCost));

    const promoDiscount = state.promoApplied ? Math.round((subtotal + serviceFee) * 0.1) : 0;
    const total = Math.max(0, subtotal + careBuffer + serviceFee + insurance - promoDiscount);

    return {
      nights,
      rooms,
      travelers,
      stayCost,
      transportCost,
      foodCost,
      placesCost,
      expCost,
      buddyCost,
      careBuffer,
      serviceFee,
      insurance,
      concessionSaved,
      promoDiscount,
      total,
      perPerson: Math.round(total / travelers),
      perDay: Math.round(total / state.days)
    };
  }

  /* ---------------- Select Destination ---------------- */
  function selectDestination(destId, shouldScroll = false) {
    const dest = getDest(destId);
    state.destId = dest.id;

    // Smart defaults matching profile & care preferences
    const wantsAccessible = state.careNeeds.includes('wheelchair') || state.profile === 'accessible' || state.travelers.accessibleGuests > 0;
    const stayPick = wantsAccessible
      ? dest.stays.find((s) => s.wheelchair) || dest.stays[0]
      : state.profile === 'couple'
      ? dest.stays.find((s) => s.couplePick) || dest.stays[0]
      : state.profile === 'kids'
      ? dest.stays.find((s) => s.kidsFriendly && s.tier === 'resort') || dest.stays.find((s) => s.kidsFriendly) || dest.stays[0]
      : dest.stays[0];

    state.selectedStayId = stayPick.id;

    const trPick = wantsAccessible
      ? dest.transports.find((t) => t.mode === 'accessible_van') || dest.transports[0]
      : dest.transports.find((t) => t.mode === 'cab') || dest.transports[0];
    state.selectedTransportId = trPick.id;

    state.selectedPlaceIds = dest.places.slice(0, 3).map((p) => p.id);

    const expPick = state.profile === 'couple'
      ? dest.experiences.find((e) => e.category === 'dinner')
      : state.profile === 'kids'
      ? dest.experiences.find((e) => e.category === 'kids')
      : state.profile === 'seniors'
      ? dest.experiences.find((e) => e.category === 'senior')
      : state.profile === 'accessible'
      ? dest.experiences.find((e) => e.category === 'accessible')
      : dest.experiences[0];
    state.selectedExpIds = expPick ? [expPick.id] : [];
    state.customRandomActivities = [];
    state.currentRandomPick = null;

    renderAll();
    showToast(`Switched trip plan to ${dest.name}!`);
    if (shouldScroll) {
      $('#planner').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  /* ---------------- Renderers ---------------- */
  function renderProfiles() {
    $('#profileGrid').innerHTML = DATA.groupProfiles.map((p) => `
      <button type="button" class="profile-card ${state.profile === p.id ? 'active' : ''}" data-profile="${p.id}" aria-pressed="${state.profile === p.id}">
        <span class="profile-icon">${getSvgIcon(p.icon)}</span>
        <span class="profile-label">${p.label}</span>
        <span class="profile-desc">${p.desc}</span>
      </button>
    `).join('');

    $$('#profileGrid .profile-card').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pid = btn.dataset.profile;
        state.profile = pid;
        if ($('#heroGroupSelect')) $('#heroGroupSelect').value = pid;

        // Helpful realistic starter counts for the chosen group
        if (pid === 'couple') {
          state.travelers = { adults: 2, kids: 0, seniors: 0, accessibleGuests: 0 };
        } else if (pid === 'kids' && state.travelers.kids === 0) {
          state.travelers.kids = 1;
        } else if (pid === 'seniors' && state.travelers.seniors === 0) {
          state.travelers.seniors = 2;
          state.travelers.adults = Math.max(0, state.travelers.adults - 1);
        } else if (pid === 'accessible' && state.travelers.accessibleGuests === 0) {
          state.travelers.accessibleGuests = 1;
        }

        renderAll();
        showToast(`Sorted locations best suited for ${DATA.groupProfiles.find((x) => x.id === pid).label}`);
      });
    });
  }

  function renderDestinations() {
    const scored = DATA.destinations
      .map((d) => {
        const est = calculateTripCost(d);
        const fitRatio = est.total / state.budgetCap;
        const fitLabel = fitRatio <= 0.95 ? 'Great Budget Fit' : fitRatio <= 1.18 ? 'Comfort Fit' : 'Stretch Budget';
        const fitClass = fitRatio <= 0.95 ? 'fit-great' : fitRatio <= 1.18 ? 'fit-comfort' : 'fit-stretch';
        return { d, est, fitLabel, fitClass, score: d.scores[state.profile] || 85 };
      })
      .filter((item) => {
        if (state.destScope === 'domestic') return item.d.type === 'domestic';
        if (state.destScope === 'international') return item.d.type === 'international';
        if (state.destScope === 'within') return item.est.total <= state.budgetCap * 1.05;
        if (state.destScope === 'pets') return (item.d.scores.pets || 0) >= 90 || item.d.highlights.includes('Pet-Friendly');
        return true;
      })
      .sort((a, b) => b.score - a.score);

    const grid = $('#destGrid');
    if (!scored.length) {
      grid.innerHTML = `<div class="card" style="grid-column:1/-1;text-align:center;">
        <h3 style="margin-bottom:8px;">No locations fit under ${formatMoney(state.budgetCap)} for this group yet</h3>
        <p style="color:var(--muted);margin-bottom:14px;">Try raising your budget slider slightly, reducing trip days, or switching to "All Locations".</p>
        <button type="button" class="btn btn-primary btn-sm" id="resetScopeBtn">Show All Locations</button>
      </div>`;
      $('#resetScopeBtn').addEventListener('click', () => {
        state.destScope = 'all';
        $$('#destScopeFilters .chip').forEach((c) => c.classList.toggle('active', c.dataset.scope === 'all'));
        renderDestinations();
      });
      return;
    }

    grid.innerHTML = scored.map(({ d, est, fitLabel, fitClass, score }) => {
      const destLinks = window.SafarSaathiLinks ? window.SafarSaathiLinks.getDestinationLinks(d) : null;
      return `
      <article class="dest-card ${d.id === state.destId ? 'selected' : ''}">
        <div class="dest-media dest-media-clickable" style="background:${d.fallbackGradient};" data-open-dest-modal="${d.id}" role="button" tabindex="0" aria-label="Open ${d.name} Wikipedia and Google Maps options">
          <img src="${d.image}" alt="${d.name}, ${d.region}" loading="lazy" />
          <span class="dest-fit ${fitClass}">${fitLabel}</span>
          <span class="dest-score">${score}% Match</span>
          <span class="dest-media-hint">📖 Wiki · 📍 Map</span>
        </div>
        <div class="dest-body">
          <div class="dest-head">
            <h3 class="dest-name">${d.name}</h3>
            <span class="tag tag-teal">${d.bestSeason}</span>
          </div>
          <div class="dest-region">${d.region}</div>
          <p class="dest-tagline">${d.tagline}</p>
          <div class="tag-row">
            ${d.highlights.map((h) => `<span class="tag">${h}</span>`).join('')}
          </div>
          ${destLinks ? window.SafarSaathiLinks.renderLinksHtml(destLinks.links) : ''}
          <div class="dest-footer">
            <div class="dest-price">
              <strong>${formatMoney(est.total)}</strong>
              <span>est. for ${est.travelers} · ${state.days} days</span>
            </div>
            <button type="button" class="btn ${d.id === state.destId ? 'btn-primary' : 'btn-outline'} btn-sm" data-select-dest="${d.id}">
              ${d.id === state.destId ? '✓ Selected' : 'Plan This'}
            </button>
          </div>
        </div>
      </article>
    `;
    }).join('');

    $$('[data-open-dest-modal]').forEach((media) => {
      const open = () => {
        if (window.SafarSaathiPartners && typeof window.SafarSaathiPartners.openDestinationQuickModal === 'function') {
          window.SafarSaathiPartners.openDestinationQuickModal(media.dataset.openDestModal);
        }
      };
      media.addEventListener('click', open);
      media.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    });

    $$('[data-select-dest]').forEach((btn) => {
      btn.addEventListener('click', () => selectDestination(btn.dataset.selectDest, true));
    });
  }

  function renderBudgetSection() {
    // Sync counters & sliders
    ['adults', 'kids', 'seniors', 'accessibleGuests'].forEach((key) => {
      const out = $(`#count-${key}`);
      if (out) out.textContent = state.travelers[key];
    });
    $('#budgetCapSlider').value = state.budgetCap;
    $('#budgetCapLabel').textContent = formatMoney(state.budgetCap);
    if ($('#heroBudgetSlider')) $('#heroBudgetSlider').value = state.budgetCap;
    if ($('#heroBudgetDisplay')) $('#heroBudgetDisplay').textContent = formatMoney(state.budgetCap);
    $('#daysSlider').value = state.days;
    $('#daysLabel').textContent = `${state.days} Days / ${Math.max(1, state.days - 1)} Nights`;
    if ($('#heroDaysSelect')) $('#heroDaysSelect').value = String(Math.min(7, Math.max(2, state.days)));
    $('#foodStyleSelect').value = state.foodStyle;

    const cost = calculateTripCost();
    const diff = state.budgetCap - cost.total;
    const banner = $('#budgetStatusBanner');

    if (diff >= 0) {
      banner.className = 'status-banner status-ok';
      $('#budgetStatusTitle').textContent = `Comfortably within budget by ${formatMoney(diff)}!`;
      $('#budgetStatusSub').textContent = 'Plenty of room to add a dinner date, kids arena pass, or surprise activity.';
    } else {
      banner.className = 'status-banner status-over';
      $('#budgetStatusTitle').textContent = `Over budget by ${formatMoney(Math.abs(diff))}`;
      $('#budgetStatusSub').textContent = 'Tap "Auto-Fit to My Budget" above or switch to an Airbnb/train option below.';
    }

    $('#donutTotalText').textContent = formatMoney(cost.total);
    $('#ppCost').textContent = formatMoney(cost.perPerson);
    $('#pdCost').textContent = formatMoney(cost.perDay);
    $('#discountSaved').textContent = formatMoney(cost.concessionSaved + cost.promoDiscount);

    const segments = [
      { label: `Stays (${cost.rooms} room${cost.rooms > 1 ? 's' : ''})`, value: cost.stayCost, color: '#1B4332' },
      { label: 'Transport & Transfers', value: cost.transportCost, color: '#E07A5F' },
      { label: 'Food & Dining', value: cost.foodCost, color: '#C68A1E' },
      { label: 'Places & Tickets', value: cost.placesCost, color: '#2D6A4F' },
      { label: 'Experiences & Fun', value: cost.expCost, color: '#7D5A82' },
      { label: 'Local Buddy & Care', value: cost.buddyCost || 0, color: '#457B9D' },
      { label: 'Care Buffer, Fee & Ins.', value: cost.careBuffer + cost.serviceFee + cost.insurance, color: '#6E7F7B' }
    ].filter((s) => s.value > 0 || s.label.startsWith('Stays') || s.label.startsWith('Transport'));

    const sum = segments.reduce((s, x) => s + x.value, 0) || 1;
    const radius = 68;
    const circumference = 2 * Math.PI * radius;
    let offset = 0;

    const svgCircles = segments.map((seg) => {
      const frac = seg.value / sum;
      const dash = frac * circumference;
      const circle = `<circle cx="90" cy="90" r="${radius}" fill="none" stroke="${seg.color}" stroke-width="24" stroke-dasharray="${dash} ${circumference - dash}" stroke-dashoffset="${-offset}" transform="rotate(-90 90 90)" style="transition:all 0.35s ease;" />`;
      offset += dash;
      return circle;
    }).join('');

    $('#budgetDonutSvg').innerHTML = `<circle cx="90" cy="90" r="${radius}" fill="none" stroke="#EAE4D9" stroke-width="24" />` + svgCircles;

    $('#budgetLegend').innerHTML = segments.map((seg) => `
      <div class="legend-row">
        <span class="legend-left">
          <span class="legend-dot" style="background:${seg.color};"></span>
          <span>${seg.label}</span>
        </span>
        <span class="legend-val">${formatMoney(seg.value)}</span>
      </div>
    `).join('');
  }

  function renderPlannerBanner() {
    const dest = getDest();
    $('#activeDestHeading').textContent = `Planning: ${dest.name}, ${dest.region}`;
    $('#activeDestMeta').textContent = `Best season: ${dest.bestSeason} · ${dest.budgetTier} tier · ${dest.weatherNote}`;
  }

  function renderStays() {
    const dest = getDest();
    const nights = Math.max(1, state.days - 1);
    const rooms = getRoomsNeeded();

    const filtered = dest.stays.filter((s) => {
      const f = state.stayFilter;
      if (f === 'all') return true;
      if (f === 'wheelchair') return s.wheelchair;
      if (f === 'kidsFriendly') return s.kidsFriendly;
      return s.tier === f;
    });

    if (!filtered.length) {
      $('#staysGrid').innerHTML = `<div class="card" style="grid-column:1/-1;text-align:center;color:var(--muted);">No stays match that exact filter in ${dest.name}. Try "All Stays".</div>`;
      return;
    }

    const tierLabel = { airbnb: 'Airbnb / Homestay', hotel: 'Hotel', resort: 'Family Resort', heritage: 'Luxury / Heritage' };
    $('#staysGrid').innerHTML = filtered.map((s) => {
      const isSelected = s.id === state.selectedStayId;
      const stayTotal = s.pricePerNight * nights * rooms;
      return `
        <article class="select-card ${isSelected ? 'selected' : ''}">
          <div class="sc-top">
            <div>
              <span class="sc-tier">${tierLabel[s.tier] || s.tier} · ${s.area}</span>
              <h4 class="sc-title">${s.name}</h4>
            </div>
            <span class="sc-rating">★ ${s.rating}</span>
          </div>
          <div class="sc-meta">${s.capacity} · ${rooms} room${rooms > 1 ? 's' : ''} × ${nights} night${nights > 1 ? 's' : ''}</div>
          <p class="sc-note">${s.note}</p>
          <div class="tag-row" style="margin-bottom:0;">
            ${s.wheelchair ? '<span class="tag tag-green">♿ Wheelchair Ready</span>' : ''}
            ${s.elevator ? '<span class="tag tag-teal">Elevator</span>' : ''}
            ${s.groundFloor ? '<span class="tag tag-teal">Ground Floor</span>' : ''}
            ${s.kidsFriendly ? '<span class="tag tag-gold">Kids Friendly</span>' : ''}
            ${s.couplePick ? '<span class="tag tag-coral">Couple Pick</span>' : ''}
          </div>
          ${window.SafarSaathiLinks ? window.SafarSaathiLinks.renderLinksHtml(window.SafarSaathiLinks.getStayLinks(s, dest)) : ''}
          <div class="sc-bottom">
            <div class="sc-price">
              <strong>${formatMoney(s.pricePerNight)}<small style="font-family:var(--font-body);font-size:0.74rem;color:var(--muted);"> /night</small></strong>
              <span>Est. total: ${formatMoney(stayTotal)}</span>
            </div>
            <button type="button" class="btn ${isSelected ? 'btn-primary' : 'btn-outline'} btn-sm" data-select-stay="${s.id}">
              ${isSelected ? '✓ Added' : 'Select Stay'}
            </button>
          </div>
        </article>
      `;
    }).join('');

    $$('[data-select-stay]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.selectedStayId = btn.dataset.selectStay;
        renderAll();
        const st = dest.stays.find((x) => x.id === state.selectedStayId);
        showToast(`Selected stay: ${st.name}`);
      });
    });
  }

  function renderTransport() {
    const dest = getDest();
    const modeLabels = {
      train: 'Rail Transit',
      bus: 'Budget Coach',
      cab: 'Private Cab / SUV',
      accessible_van: '♿ Accessible Ramp Van',
      flight: 'Flight + Transfer'
    };

    $('#transportGrid').innerHTML = dest.transports.map((t) => {
      const isSelected = t.id === state.selectedTransportId;
      const total = getTransportCost(t);
      return `
        <article class="select-card ${isSelected ? 'selected' : ''}">
          <div class="sc-top">
            <div>
              <span class="sc-tier">${modeLabels[t.mode] || t.mode}</span>
              <h4 class="sc-title">${t.name}</h4>
            </div>
            <span class="sc-rating">${t.duration}</span>
          </div>
          <div class="sc-meta">Comfort Score: ${'★'.repeat(Math.round(t.comfort))}${'☆'.repeat(5 - Math.round(t.comfort))} (${t.comfort}/5)</div>
          <div class="sc-access-tip">♿ / 60+ Note: ${t.accessibleNote}</div>
          ${window.SafarSaathiLinks ? window.SafarSaathiLinks.renderLinksHtml(window.SafarSaathiLinks.getTransportLinks(t, dest)) : ''}
          <div class="sc-bottom">
            <div class="sc-price">
              <strong>${formatMoney(total)}</strong>
              <span>${t.perUnit === 'vehicle' ? `${getVehiclesNeeded()} vehicle(s) for group` : `For ${getTotalTravelers()} traveler(s)`}</span>
            </div>
            <button type="button" class="btn ${isSelected ? 'btn-primary' : 'btn-outline'} btn-sm" data-select-tr="${t.id}">
              ${isSelected ? '✓ Selected' : 'Choose Transport'}
            </button>
          </div>
        </article>
      `;
    }).join('');

    $$('[data-select-tr]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.selectedTransportId = btn.dataset.selectTr;
        renderAll();
        const tr = dest.transports.find((x) => x.id === state.selectedTransportId);
        showToast(`Transport updated to ${tr.name}`);
      });
    });
  }

  function renderPlaces() {
    const dest = getDest();
    const filtered = dest.places.filter((p) => {
      if (state.placeFilter === 'all') return true;
      return p.tags.includes(state.placeFilter);
    });

    if (!filtered.length) {
      $('#placesGrid').innerHTML = `<div class="card" style="grid-column:1/-1;text-align:center;color:var(--muted);">No places match "${state.placeFilter}". Try "All Places".</div>`;
      return;
    }

    $('#placesGrid').innerHTML = filtered.map((p) => {
      const added = state.selectedPlaceIds.includes(p.id);
      return `
        <article class="select-card ${added ? 'selected' : ''}">
          <div class="sc-top">
            <div>
              <span class="sc-tier">Day ${p.day} · ${p.category}</span>
              <h4 class="sc-title">${p.name}</h4>
            </div>
            <span class="tag tag-gold">${p.bestTime}</span>
          </div>
          <div class="sc-meta">Duration: ${p.duration} · ${p.feeNote}</div>
          <div class="sc-access-tip">♿ ${p.accessNote}</div>
          <div class="tag-row" style="margin-bottom:0;">
            ${p.tags.map((tag) => `<span class="tag ${tag.includes('Step') || tag.includes('60+') ? 'tag-green' : tag.includes('Kids') ? 'tag-gold' : tag.includes('Romantic') ? 'tag-coral' : 'tag-teal'}">${tag}</span>`).join('')}
          </div>
          ${window.SafarSaathiLinks ? window.SafarSaathiLinks.renderLinksHtml(window.SafarSaathiLinks.getPlaceLinks(p, dest)) : ''}
          <div class="sc-bottom">
            <div class="sc-price">
              <strong>${p.fee === 0 ? 'Free' : formatMoney(p.fee)}</strong>
              <span>${p.fee === 0 ? 'Open access' : 'per adult (kids/60+ off)'}</span>
            </div>
            <button type="button" class="btn ${added ? 'btn-primary' : 'btn-outline'} btn-sm" data-toggle-place="${p.id}">
              ${added ? '✓ In Itinerary' : '+ Add Place'}
            </button>
          </div>
        </article>
      `;
    }).join('');

    $$('[data-toggle-place]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.togglePlace;
        if (state.selectedPlaceIds.includes(id)) {
          state.selectedPlaceIds = state.selectedPlaceIds.filter((x) => x !== id);
        } else {
          state.selectedPlaceIds.push(id);
        }
        renderAll();
      });
    });
  }

  function renderExperiences() {
    const dest = getDest();
    const filtered = dest.experiences.filter((e) => state.expFilter === 'all' || e.category === state.expFilter);
    const catLabel = {
      dinner: '🕯️ Dinner Date',
      kids: '🎨 Kids Arena',
      senior: '☀️ 60+ Calm Experience',
      accessible: '♿ Accessible Tour',
      random: '🎲 Random Fun'
    };

    $('#expGrid').innerHTML = filtered.map((e) => {
      const added = state.selectedExpIds.includes(e.id);
      const total = getExpCost(e);
      return `
        <article class="select-card ${added ? 'selected' : ''}">
          <div class="sc-top">
            <div>
              <span class="sc-tier">${catLabel[e.category] || e.category}</span>
              <h4 class="sc-title">${e.name}</h4>
            </div>
            <span class="tag tag-teal">${e.duration}</span>
          </div>
          <p class="sc-note">${e.desc}</p>
          <div class="tag-row" style="margin-bottom:0;">
            ${e.tags.map((tag) => `<span class="tag">${tag}</span>`).join('')}
          </div>
          ${window.SafarSaathiLinks ? window.SafarSaathiLinks.renderLinksHtml(window.SafarSaathiLinks.getExperienceLinks(e, dest)) : ''}
          <div class="sc-bottom">
            <div class="sc-price">
              <strong>${formatMoney(total)}</strong>
              <span>${formatMoney(e.price)} / ${e.perUnit}</span>
            </div>
            <button type="button" class="btn ${added ? 'btn-accent' : 'btn-outline'} btn-sm" data-toggle-exp="${e.id}">
              ${added ? '✓ Added to Trip' : '+ Add Experience'}
            </button>
          </div>
        </article>
      `;
    }).join('');

    $$('[data-toggle-exp]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.toggleExp;
        if (state.selectedExpIds.includes(id)) {
          state.selectedExpIds = state.selectedExpIds.filter((x) => x !== id);
        } else {
          state.selectedExpIds.push(id);
          showToast('Special experience added to your plan!');
        }
        renderAll();
      });
    });
  }

  function renderCareHub() {
    const dest = getDest();
    $('#careDestTitle').textContent = `Accessibility Brief: ${dest.name}`;
    $('#careDestSummary').textContent = dest.accessibilitySummary;
    $('#careHospital').textContent = dest.nearestHospital;
    $('#carePace').textContent = dest.paceTip;

    $('#careChecksGrid').innerHTML = DATA.careNeedsList.map((item) => {
      const checked = state.careNeeds.includes(item.id);
      return `
        <label class="care-check ${checked ? 'checked' : ''}">
          <input type="checkbox" data-care-id="${item.id}" ${checked ? 'checked' : ''} />
          <span>
            <strong>${item.label}</strong>
            <span>${item.desc}</span>
          </span>
        </label>
      `;
    }).join('');

    $('#careSelectedCount').textContent = `${state.careNeeds.length} care preference${state.careNeeds.length === 1 ? '' : 's'} selected`;

    $$('[data-care-id]').forEach((cb) => {
      cb.addEventListener('change', () => {
        const id = cb.dataset.careId;
        if (cb.checked) {
          if (!state.careNeeds.includes(id)) state.careNeeds.push(id);
        } else {
          state.careNeeds = state.careNeeds.filter((x) => x !== id);
        }
        renderCareHub();
        renderBudgetSection();
        renderStickyAndDrawer();
      });
    });
  }

  function renderItinerary() {
    const dest = getDest();
    const places = dest.places.filter((p) => state.selectedPlaceIds.includes(p.id));
    const exps = dest.experiences.filter((e) => state.selectedExpIds.includes(e.id));
    const stay = dest.stays.find((s) => s.id === state.selectedStayId);

    const daysHtml = [];
    for (let d = 1; d <= Math.min(state.days, 7); d++) {
      const dayPlaces = places.filter((p) => ((p.day - 1) % state.days) + 1 === d);
      const dayExps = [];
      // Place experiences evenly across evenings
      exps.forEach((ex, idx) => {
        if ((idx % Math.min(state.days, 4)) + 1 === d) dayExps.push(ex);
      });
      const dayRandom = [];
      state.customRandomActivities.forEach((ra, idx) => {
        if (((idx + 1) % state.days) + 1 === d) dayRandom.push(ra);
      });

      const items = [
        ...dayPlaces.map((p) => `
          <div class="itin-item">
            <strong>${p.name}</strong>
            <small>${p.bestTime} · ${p.duration} · ${p.category}</small>
          </div>
        `),
        ...dayExps.map((e) => `
          <div class="itin-item exp-item">
            <strong>✨ ${e.name}</strong>
            <small>Special Experience · ${e.duration}</small>
          </div>
        `),
        ...dayRandom.map((r) => `
          <div class="itin-item exp-item">
            <strong>🎲 ${r.title}</strong>
            <small>Surprise Buddy Pick · ${r.cost === 0 ? 'Free' : formatMoney(r.cost) + '/person'}</small>
          </div>
        `)
      ];

      if (!items.length) {
        items.push(`<div class="itin-item" style="border-left-color:var(--border-strong);background:var(--bg);">
          <strong>Relaxed Leisure &amp; Local Exploring</strong>
          <small>${d === state.days ? 'Unhurried checkout & return journey' : `Enjoy calm rest at ${stay ? stay.name : 'your stay'} or add more spots above.`}</small>
        </div>`);
      }

      daysHtml.push(`
        <div class="day-card">
          <div class="day-header">
            <strong>Day ${d}</strong>
            <span>${d === 1 ? 'Arrival & Settle' : d === state.days ? 'Wrap-Up & Return' : state.careNeeds.includes('slowPace') ? 'Slow Comfort Pace' : 'Explore & Enjoy'}</span>
          </div>
          ${items.join('')}
        </div>
      `);
    }

    $('#itineraryGrid').innerHTML = daysHtml.join('');
    updateSavedCount();
  }

  function renderStickyAndDrawer() {
    const dest = getDest();
    const cost = calculateTripCost();
    const stay = dest.stays.find((s) => s.id === state.selectedStayId);
    const transport = dest.transports.find((t) => t.id === state.selectedTransportId);
    const places = dest.places.filter((p) => state.selectedPlaceIds.includes(p.id));
    const exps = dest.experiences.filter((e) => state.selectedExpIds.includes(e.id));

    const itemCount = (stay ? 1 : 0) + (transport ? 1 : 0) + places.length + exps.length + state.customRandomActivities.length + state.selectedBuddyIds.length;
    if ($('#navItemCount')) $('#navItemCount').textContent = itemCount;
    if ($('#sbDest')) $('#sbDest').textContent = `${dest.name} (${dest.region.split(',')[0]})`;
    if ($('#sbMeta')) $('#sbMeta').textContent = `${state.days} Days · ${cost.travelers} Traveler${cost.travelers > 1 ? 's' : ''} · ${cost.total <= state.budgetCap ? 'Within Budget ✓' : 'Over Budget'}`;
    if ($('#sbTotal')) $('#sbTotal').textContent = formatMoney(cost.total);
    $('#drawerGrandTotal').textContent = formatMoney(cost.total);
    $('#drawerSavingsNote').textContent = (cost.concessionSaved + cost.promoDiscount) > 0
      ? `Saving ${formatMoney(cost.concessionSaved + cost.promoDiscount)} with concessions/promo!`
      : 'All taxes & transparent fees shown';

    const careLabels = state.careNeeds
      .map((id) => DATA.careNeedsList.find((c) => c.id === id)?.label)
      .filter(Boolean);

    $('#drawerBody').innerHTML = `
      <div class="drawer-section">
        <h4>Trip Overview</h4>
        <div class="line-item">
          <span><strong>${dest.name}</strong> · ${state.days}D / ${cost.nights}N<br/><small style="color:var(--muted);">${state.travelers.adults} Adult · ${state.travelers.kids} Kid · ${state.travelers.seniors} Senior 60+ · ${state.travelers.accessibleGuests} Accessible</small></span>
          <strong>${formatMoney(cost.foodCost)} <small style="display:block;font-weight:500;color:var(--muted);font-size:0.7rem;">est. meals</small></strong>
        </div>
      </div>

      <div class="drawer-section">
        <h4>Stay &amp; Transport</h4>
        <div class="line-item">
          <span>${stay ? stay.name : 'No stay chosen'}<br/><small style="color:var(--muted);">${cost.rooms} room(s) × ${cost.nights} night(s)</small></span>
          <strong>${formatMoney(cost.stayCost)}</strong>
        </div>
        <div class="line-item">
          <span>${transport ? transport.name : 'No transport chosen'}</span>
          <strong>${formatMoney(cost.transportCost)}</strong>
        </div>
      </div>

      <div class="drawer-section">
        <h4>Places Guide (${places.length})</h4>
        ${places.length ? places.map((p) => `
          <div class="line-item">
            <span>${p.name} <button type="button" class="remove-link" data-rm-place="${p.id}">Remove</button></span>
            <strong>${p.fee === 0 ? 'Free' : formatMoney(p.fee)}</strong>
          </div>
        `).join('') : '<p style="margin:0;font-size:0.84rem;color:var(--muted);">No sightseeing stops selected yet.</p>'}
      </div>

      <div class="drawer-section">
        <h4>Special Experiences &amp; Random Fun (${exps.length + state.customRandomActivities.length})</h4>
        ${exps.map((e) => `
          <div class="line-item">
            <span>✨ ${e.name} <button type="button" class="remove-link" data-rm-exp="${e.id}">Remove</button></span>
            <strong>${formatMoney(getExpCost(e))}</strong>
          </div>
        `).join('')}
        ${state.customRandomActivities.map((r) => `
          <div class="line-item">
            <span>🎲 ${r.title} <button type="button" class="remove-link" data-rm-rand="${r.id}">Remove</button></span>
            <strong>${r.cost === 0 ? 'Free' : formatMoney(r.cost * cost.travelers)}</strong>
          </div>
        `).join('')}
        ${!exps.length && !state.customRandomActivities.length ? '<p style="margin:0;font-size:0.84rem;color:var(--muted);">Add a candlelight dinner date, kids arena pass, or shuffle a random activity!</p>' : ''}
      </div>

      ${state.selectedBuddyIds.length ? `
        <div class="drawer-section">
          <h4>Verified Local Buddies &amp; Care Companions (${state.selectedBuddyIds.length})</h4>
          ${state.selectedBuddyIds.map((bid) => {
            const b = ((window.SAFARSAATHI_DATA && window.SAFARSAATHI_DATA.localBuddies) || []).find((x) => x.id === bid);
            if (!b) return '';
            return `<div class="line-item">
              <span>${b.role} <button type="button" class="remove-link" data-rm-buddy="${b.id}">Remove</button><br/><small style="color:var(--muted);">${formatMoney(b.pricePerDay)}/day × ${state.days} day(s)</small></span>
              <strong>${formatMoney(b.pricePerDay * state.days)}</strong>
            </div>`;
          }).join('')}
        </div>
      ` : ''}

      ${careLabels.length ? `
        <div class="drawer-section" style="background:var(--primary-light);border-color:#b8d7d1;">
          <h4 style="color:var(--primary-dark);">60+ &amp; Accessible Care Included</h4>
          <ul style="margin:0;padding-left:18px;font-size:0.82rem;color:var(--primary-dark);">
            ${careLabels.map((l) => `<li>${l}</li>`).join('')}
          </ul>
        </div>
      ` : ''}

      <div class="drawer-section">
        <h4>Add-Ons &amp; Promo Code</h4>
        <label style="display:flex;align-items:center;justify-content:space-between;font-size:0.86rem;cursor:pointer;margin-bottom:8px;">
          <span><input type="checkbox" id="drawerInsToggle" ${state.includeInsurance ? 'checked' : ''} style="accent-color:var(--primary);margin-right:6px;"/> Travel &amp; Medical Comfort Insurance</span>
          <strong>${formatMoney(cost.travelers * 299)}</strong>
        </label>
        ${cost.careBuffer > 0 ? `<div class="line-item"><span>60+ / Accessibility Support Buffer (4%)</span><strong>${formatMoney(cost.careBuffer)}</strong></div>` : ''}
        <div class="line-item"><span>All-in-One Buddy Planning Fee (3.5%)</span><strong>${formatMoney(cost.serviceFee)}</strong></div>
        ${cost.promoDiscount > 0 ? `<div class="line-item" style="color:var(--success);"><span>Promo Code (BUDDY10)</span><strong>−${formatMoney(cost.promoDiscount)}</strong></div>` : ''}
        <div class="promo-row">
          <input type="text" id="promoInput" placeholder="Code: BUDDY10" value="${state.promoCode}" aria-label="Promo code" />
          <button type="button" class="btn btn-outline btn-sm" id="applyPromoBtn">Apply</button>
        </div>
      </div>
    `;

    // Wire drawer dynamic buttons
    $$('[data-rm-place]').forEach((b) => b.addEventListener('click', () => {
      state.selectedPlaceIds = state.selectedPlaceIds.filter((x) => x !== b.dataset.rmPlace);
      renderAll();
    }));
    $$('[data-rm-exp]').forEach((b) => b.addEventListener('click', () => {
      state.selectedExpIds = state.selectedExpIds.filter((x) => x !== b.dataset.rmExp);
      renderAll();
    }));
    $$('[data-rm-rand]').forEach((b) => b.addEventListener('click', () => {
      state.customRandomActivities = state.customRandomActivities.filter((x) => x.id !== b.dataset.rmRand);
      renderAll();
    }));
    $$('[data-rm-buddy]').forEach((b) => b.addEventListener('click', () => {
      state.selectedBuddyIds = state.selectedBuddyIds.filter((x) => x !== b.dataset.rmBuddy);
      renderAll();
    }));
    $('#drawerInsToggle')?.addEventListener('change', (e) => {
      state.includeInsurance = e.target.checked;
      renderAll();
    });
    $('#applyPromoBtn')?.addEventListener('click', () => {
      const code = ($('#promoInput').value || '').trim().toUpperCase();
      state.promoCode = code;
      if (code === 'BUDDY10') {
        state.promoApplied = true;
        showToast('Promo code BUDDY10 applied — 10% off!');
      } else {
        state.promoApplied = false;
        showToast('Try promo code BUDDY10 for 10% demo savings.');
      }
      renderStickyAndDrawer();
      renderBudgetSection();
    });
  }

  /* ---------------- Auto-Optimize to Budget ---------------- */
  function autoOptimizeBudget() {
    const dest = getDest();
    const needsWheelchair = state.careNeeds.includes('wheelchair') || state.travelers.accessibleGuests > 0;

    // Pick lowest-cost suitable stay
    const stayCandidates = needsWheelchair ? dest.stays.filter((s) => s.wheelchair) : dest.stays;
    const cheapestStay = [...(stayCandidates.length ? stayCandidates : dest.stays)].sort((a, b) => a.pricePerNight - b.pricePerNight)[0];
    state.selectedStayId = cheapestStay.id;

    // Pick lowest-cost suitable transport
    const trCandidates = needsWheelchair ? dest.transports.filter((t) => t.mode === 'accessible_van' || t.mode === 'train') : dest.transports;
    const cheapestTr = [...(trCandidates.length ? trCandidates : dest.transports)].sort((a, b) => getTransportCost(a) - getTransportCost(b))[0];
    state.selectedTransportId = cheapestTr.id;

    state.foodStyle = 'budget';
    state.promoApplied = true;
    state.promoCode = 'BUDDY10';

    renderAll();
    const cost = calculateTripCost();
    if (cost.total <= state.budgetCap) {
      showToast(`Optimized! New plan fits comfortably at ${formatMoney(cost.total)} 🎉`);
    } else {
      showToast(`Switched to best-value Airbnb, transport & BUDDY10! (${formatMoney(cost.total)})`);
    }
  }

  /* ---------------- Random Activity Spinner ---------------- */
  function spinRandomActivity() {
    const dest = getDest();
    const pool = [
      ...DATA.randomActivityPool,
      ...dest.experiences.filter((e) => e.category === 'random').map((e) => ({
        title: e.name,
        cost: e.price,
        bestFor: dest.name + ' Local Gem',
        desc: e.desc
      }))
    ];
    let pick = pool[Math.floor(Math.random() * pool.length)];
    if (state.currentRandomPick && pool.length > 1) {
      while (pick.title === state.currentRandomPick.title) {
        pick = pool[Math.floor(Math.random() * pool.length)];
      }
    }
    state.currentRandomPick = { ...pick, id: 'rand-' + Date.now() };
    const box = $('#randomResult');
    box.classList.remove('spin-pop');
    void box.offsetWidth;
    box.classList.add('spin-pop');
    $('#randomTitle').textContent = `${pick.title} (${pick.cost === 0 ? 'Free' : formatMoney(pick.cost) + '/person'})`;
    $('#randomDesc').textContent = `Best for: ${pick.bestFor} — ${pick.desc}`;
    $('#addRandomBtn').disabled = false;
  }

  /* ---------------- Drawer & Booking Flow ---------------- */
  function openDrawer() {
    $('#tripDrawer').classList.add('open');
    $('#drawerOverlay').classList.add('open');
    $('#tripDrawer').setAttribute('aria-hidden', 'false');
  }
  function closeDrawer() {
    $('#tripDrawer').classList.remove('open');
    $('#drawerOverlay').classList.remove('open');
    $('#tripDrawer').setAttribute('aria-hidden', 'true');
  }

  function openBookingModal() {
    closeDrawer();
    const dest = getDest();
    const cost = calculateTripCost();
    const stay = dest.stays.find((s) => s.id === state.selectedStayId);
    const transport = dest.transports.find((t) => t.id === state.selectedTransportId);

    $('#bookingModalContent').innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <h3 id="bookingModalTitle" style="margin:0;font-family:var(--font-display);">Lock Your All-in-One Trip Quote</h3>
        <button type="button" class="icon-close" id="closeBookingModalBtn" aria-label="Close modal">×</button>
      </div>
      <p style="margin:0 0 12px;font-size:0.86rem;color:var(--muted);">
        You selected <strong>${dest.name}</strong> (${state.days} days, ${cost.travelers} traveler${cost.travelers > 1 ? 's' : ''}) —
        ${stay ? stay.name : ''} + ${transport ? transport.name : ''}. Total: <strong>${formatMoney(cost.total)}</strong>.
      </p>
      <form id="bookingForm">
        <div class="form-grid">
          <div class="form-field">
            <label for="bkName">Lead Traveler Name</label>
            <input type="text" id="bkName" required placeholder="e.g. Ananya Sharma" />
          </div>
          <div class="form-field">
            <label for="bkPhone">Phone / WhatsApp</label>
            <input type="tel" id="bkPhone" required placeholder="+91 98765 43210" />
          </div>
          <div class="form-field">
            <label for="bkEmail">Email for Itinerary</label>
            <input type="email" id="bkEmail" required placeholder="you@example.com" />
          </div>
          <div class="form-field">
            <label for="bkDate">Preferred Start Date</label>
            <input type="date" id="bkDate" required value="2027-01-15" />
          </div>
        </div>
        <div class="form-field" style="margin-bottom:16px;">
          <label for="bkNotes">Special Requests (Diet, Dinner Date Surprise, Wheelchair, Kids Stroller)</label>
          <textarea id="bkNotes" rows="2" placeholder="e.g. Vegetarian candlelight dinner on Day 2, ground-floor room for 60+ parents..."></textarea>
        </div>
        <button type="submit" class="btn btn-accent btn-block">Generate Confirmed Trip Plan &amp; Receipt (${formatMoney(cost.total)})</button>
        <p class="demo-disclaimer">Demo confirmation only — no real booking or payment is processed.</p>
      </form>
    `;

    $('#bookingModal').classList.add('open');
    $('#closeBookingModalBtn').addEventListener('click', () => $('#bookingModal').classList.remove('open'));
    $('#bookingForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const lead = $('#bkName').value.trim();
      const date = $('#bkDate').value;
      const notes = $('#bkNotes').value.trim();
      const refId = `BP-2026-${Math.floor(1000 + Math.random() * 9000)}`;
      savePlanToStorage(`${dest.name} (${refId})`);

      $('#bookingModalContent').innerHTML = `
        <span class="receipt-badge">✓ Demo Plan Locked &amp; Saved</span>
        <h3 style="margin:0 0 6px;font-family:var(--font-display);font-size:1.5rem;">Your Buddy Trip Receipt</h3>
        <p style="margin:0 0 16px;font-size:0.86rem;color:var(--muted);">Ref: <strong>${refId}</strong> · Lead: <strong>${lead}</strong> · Start Date: <strong>${date}</strong></p>
        <div class="drawer-section">
          <h4>All-in-One Package Summary</h4>
          <div class="line-item"><span>Destination</span><strong>${dest.name}, ${dest.region}</strong></div>
          <div class="line-item"><span>Duration &amp; Group</span><strong>${state.days}D/${cost.nights}N · ${cost.travelers} Guest(s)</strong></div>
          <div class="line-item"><span>Stay</span><strong>${stay ? stay.name : 'TBD'}</strong></div>
          <div class="line-item"><span>Transport</span><strong>${transport ? transport.name : 'TBD'}</strong></div>
          <div class="line-item"><span>Places &amp; Experiences</span><strong>${state.selectedPlaceIds.length} Stops · ${state.selectedExpIds.length + state.customRandomActivities.length} Add-ons</strong></div>
          ${state.careNeeds.length ? `<div class="line-item"><span>Care Checklist</span><strong>${state.careNeeds.length} Selected</strong></div>` : ''}
          ${notes ? `<div class="line-item"><span>Special Request</span><strong style="font-weight:600;max-width:60%;text-align:right;">${notes}</strong></div>` : ''}
          <div class="line-item" style="font-size:1.05rem;padding-top:10px;">
            <strong>Locked Estimate</strong>
            <strong style="color:var(--primary-dark);">${formatMoney(cost.total)}</strong>
          </div>
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;" class="no-print">
          <button type="button" class="btn btn-primary" onclick="window.print()" style="flex:1;">🖨️ Print / Save PDF</button>
          <button type="button" class="btn btn-outline" id="doneReceiptBtn" style="flex:1;">Done</button>
        </div>
      `;
      $('#doneReceiptBtn').addEventListener('click', () => $('#bookingModal').classList.remove('open'));
    });
  }

  /* ---------------- Saved Plans (localStorage) ---------------- */
  function loadSavedPlans() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    } catch {
      return [];
    }
  }
  function savePlanToStorage(label) {
    const dest = getDest();
    const cost = calculateTripCost();
    const list = loadSavedPlans();
    list.unshift({
      id: Date.now(),
      label: label || `${dest.name} — ${state.days}D (${cost.travelers} guests)`,
      savedAt: new Date().toLocaleDateString(),
      totalInr: cost.total,
      snapshot: JSON.parse(JSON.stringify(state))
    });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list.slice(0, 10)));
    updateSavedCount();
  }
  function updateSavedCount() {
    $('#savedCount').textContent = loadSavedPlans().length;
  }
  function openSavedModal() {
    const list = loadSavedPlans();
    const body = $('#savedListBody');
    if (!list.length) {
      body.innerHTML = `<p style="color:var(--muted);text-align:center;padding:18px 0;">No saved trip plans yet. Click "Save This Plan" to keep a snapshot here!</p>`;
    } else {
      body.innerHTML = list.map((item) => `
        <div class="drawer-section" style="display:flex;justify-content:space-between;align-items:center;gap:12px;">
          <div>
            <strong style="display:block;">${item.label}</strong>
            <small style="color:var(--muted);">Saved ${item.savedAt} · ${formatMoney(item.totalInr)}</small>
          </div>
          <div style="display:flex;gap:8px;">
            <button type="button" class="btn btn-primary btn-sm" data-load-plan="${item.id}">Load</button>
            <button type="button" class="btn btn-ghost btn-sm" data-del-plan="${item.id}">Delete</button>
          </div>
        </div>
      `).join('');

      $$('[data-load-plan]').forEach((b) => b.addEventListener('click', () => {
        const found = loadSavedPlans().find((x) => String(x.id) === b.dataset.loadPlan);
        if (found) {
          Object.assign(state, found.snapshot);
          renderAll();
          $('#savedModal').classList.remove('open');
          showToast(`Loaded plan: ${found.label}`);
        }
      }));
      $$('[data-del-plan]').forEach((b) => b.addEventListener('click', () => {
        const next = loadSavedPlans().filter((x) => String(x.id) !== b.dataset.delPlan);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        updateSavedCount();
        openSavedModal();
      }));
    }
    $('#savedModal').classList.add('open');
  }

  /* ---------------- Master Render ---------------- */
  function renderAll() {
    renderProfiles();
    renderDestinations();
    renderBudgetSection();
    renderPlannerBanner();
    renderStays();
    renderTransport();
    renderPlaces();
    renderExperiences();
    renderCareHub();
    renderItinerary();
    renderStickyAndDrawer();
    if (window.SafarSaathiFeatures && typeof window.SafarSaathiFeatures.render === 'function') {
      window.SafarSaathiFeatures.render();
    }
    if (window.SafarSaathiPartners && typeof window.SafarSaathiPartners.render === 'function') {
      window.SafarSaathiPartners.render();
    }
  }

  /* ---------------- Static Event Listeners ---------------- */
  function bindEvents() {
    window.addEventListener('scroll', () => {
      $('#siteHeader').classList.toggle('scrolled', window.scrollY > 12);
    });

    $('#mobileMenuBtn').addEventListener('click', () => {
      const nav = $('#mainNav');
      const open = nav.classList.toggle('open');
      $('#mobileMenuBtn').setAttribute('aria-expanded', String(open));
    });
    $$('#mainNav .nav-link').forEach((a) => a.addEventListener('click', () => {
      $('#mainNav').classList.remove('open');
    }));

    // Currency toggle
    $('#currencyToggle').addEventListener('click', () => {
      state.currency = state.currency === 'INR' ? 'USD' : 'INR';
      $('#currencyLabel').textContent = state.currency === 'INR' ? '₹ INR' : '$ USD';
      renderAll();
      showToast(`Prices switched to ${state.currency}`);
    });

    // Senior 60+ High Contrast & Large Text mode
    $('#a11yToggle').addEventListener('click', (e) => {
      state.a11ySenior = !state.a11ySenior;
      document.body.classList.toggle('a11y-senior', state.a11ySenior);
      e.currentTarget.classList.toggle('active', state.a11ySenior);
      e.currentTarget.setAttribute('aria-pressed', String(state.a11ySenior));
      showToast(state.a11ySenior ? '60+ Large Text & High Contrast View enabled' : 'Standard view restored');
    });

    // Hero Quick Finder (optional safe guards for upgraded glass planner)
    $('#heroBudgetSlider')?.addEventListener('input', (e) => {
      state.budgetCap = Number(e.target.value);
      renderAll();
    });
    $('#heroGroupSelect')?.addEventListener('change', (e) => {
      state.profile = e.target.value;
      renderAll();
    });
    $('#heroDaysSelect')?.addEventListener('change', (e) => {
      state.days = Number(e.target.value);
      renderAll();
    });
    $('#heroMatchBtn')?.addEventListener('click', () => {
      $('#destinations').scrollIntoView({ behavior: 'smooth' });
    });

    // Scope filter chips
    $$('#destScopeFilters .chip').forEach((chip) => chip.addEventListener('click', () => {
      state.destScope = chip.dataset.scope;
      $$('#destScopeFilters .chip').forEach((c) => c.classList.toggle('active', c === chip));
      renderDestinations();
    }));

    // Budget controls
    $$('[data-counter]').forEach((btn) => btn.addEventListener('click', () => {
      const key = btn.dataset.counter;
      const delta = Number(btn.dataset.delta);
      const min = key === 'adults' ? 0 : 0;
      const next = Math.max(min, Math.min(12, state.travelers[key] + delta));
      state.travelers[key] = next;
      if (getTotalTravelers() === 1 && state.travelers.adults === 0 && state.travelers.seniors === 0) {
        state.travelers.adults = 1;
      }
      renderAll();
    }));
    $('#budgetCapSlider').addEventListener('input', (e) => {
      state.budgetCap = Number(e.target.value);
      renderAll();
    });
    $('#daysSlider').addEventListener('input', (e) => {
      state.days = Number(e.target.value);
      renderAll();
    });
    $('#foodStyleSelect').addEventListener('change', (e) => {
      state.foodStyle = e.target.value;
      renderAll();
    });
    $('#autoOptimizeBtn').addEventListener('click', autoOptimizeBudget);

    // Planner Tabs
    $$('.tab-btn').forEach((tab) => tab.addEventListener('click', () => {
      const target = tab.dataset.tab;
      state.activeTab = target;
      $$('.tab-btn').forEach((t) => {
        t.classList.toggle('active', t === tab);
        t.setAttribute('aria-selected', String(t === tab));
      });
      $$('.tab-panel').forEach((p) => p.classList.toggle('active', p.id === `panel-${target}`));
    }));

    // Stay filter chips
    $$('#stayFilters .chip').forEach((chip) => chip.addEventListener('click', () => {
      state.stayFilter = chip.dataset.stayFilter;
      $$('#stayFilters .chip').forEach((c) => c.classList.toggle('active', c === chip));
      renderStays();
    }));

    // Place filter chips
    $$('#placeFilters .chip').forEach((chip) => chip.addEventListener('click', () => {
      state.placeFilter = chip.dataset.placeFilter;
      $$('#placeFilters .chip').forEach((c) => c.classList.toggle('active', c === chip));
      renderPlaces();
    }));

    // Experience filter chips & spotlight shortcuts
    $$('#expFilters .chip').forEach((chip) => chip.addEventListener('click', () => {
      state.expFilter = chip.dataset.expFilter;
      $$('#expFilters .chip').forEach((c) => c.classList.toggle('active', c === chip));
      renderExperiences();
    }));
    $$('[data-quick-exp]').forEach((btn) => btn.addEventListener('click', () => {
      const f = btn.dataset.quickExp;
      state.expFilter = f;
      $$('#expFilters .chip').forEach((c) => c.classList.toggle('active', c.dataset.expFilter === f));
      renderExperiences();
      $('#expGrid').scrollIntoView({ behavior: 'smooth', block: 'center' });
    }));

    // Random Activity Spinner
    $('#spinRandomBtn').addEventListener('click', spinRandomActivity);
    $('#addRandomBtn').addEventListener('click', () => {
      if (!state.currentRandomPick) return;
      if (state.customRandomActivities.some((x) => x.title === state.currentRandomPick.title)) {
        showToast('That surprise activity is already in your plan!');
        return;
      }
      state.customRandomActivities.push(state.currentRandomPick);
      renderAll();
      showToast(`Added "${state.currentRandomPick.title}" to your trip!`);
    });

    // 60+ & Accessible Preset
    $('#applyAccessiblePresetBtn').addEventListener('click', () => {
      state.careNeeds = ['wheelchair', 'rollin', 'elevator', 'accessibleVan', 'slowPace', 'medicalNear'];
      if (state.travelers.accessibleGuests === 0 && state.travelers.seniors === 0) {
        state.travelers.accessibleGuests = 1;
      }
      const dest = getDest();
      const accStay = dest.stays.find((s) => s.wheelchair && s.elevator) || dest.stays.find((s) => s.wheelchair);
      const accVan = dest.transports.find((t) => t.mode === 'accessible_van');
      if (accStay) state.selectedStayId = accStay.id;
      if (accVan) state.selectedTransportId = accVan.id;
      renderAll();
      showToast('Applied Wheelchair & 60+ Comfort Combo to your stay & transport!');
    });

    // Save / Load Plans
    $('#savePlanBtn').addEventListener('click', () => {
      savePlanToStorage();
      showToast(`Saved "${getDest().name}" trip plan locally!`);
    });
    $('#savedTripsBtn').addEventListener('click', openSavedModal);
    $('#closeSavedModalBtn').addEventListener('click', () => $('#savedModal').classList.remove('open'));
    $('#savedModal').addEventListener('click', (e) => {
      if (e.target === $('#savedModal')) $('#savedModal').classList.remove('open');
    });

    // Drawer & Booking triggers
    $('#openDrawerBtn')?.addEventListener('click', openDrawer);
    $('#sbOpenDrawerBtn')?.addEventListener('click', openDrawer);
    $('#bannerOpenDrawerBtn')?.addEventListener('click', openDrawer);
    $('#closeDrawerBtn')?.addEventListener('click', closeDrawer);
    $('#drawerOverlay')?.addEventListener('click', closeDrawer);
    $('#proceedBookBtn')?.addEventListener('click', () => {
      if (window.SafarSaathiFeatures && typeof window.SafarSaathiFeatures.openTripPass === 'function') {
        closeDrawer();
        window.SafarSaathiFeatures.openTripPass();
      } else {
        openBookingModal();
      }
    });
    $('#bookingModal')?.addEventListener('click', (e) => {
      if (e.target === $('#bookingModal')) $('#bookingModal').classList.remove('open');
    });

    // Delegated toast feedback for external booking & Google Maps redirects
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[data-ext-toast]');
      if (link) {
        showToast(link.getAttribute('data-ext-toast'));
      }
    });

    // Escape key closes drawers/modals
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeDrawer();
        $('#bookingModal')?.classList.remove('open');
        $('#savedModal')?.classList.remove('open');
        window.SafarSaathiFeatures?.closeOverlays?.();
      }
    });
  }

  /* ---------------- Safe Shared Bridge for Modular SafarSaathi Features ---------------- */
  window.SafarSaathiApp = {
    state,
    getDest,
    formatMoney,
    calculateTripCost,
    selectDestination,
    autoOptimizeBudget,
    renderAll,
    showToast,
    savePlanToStorage,
    getTotalTravelers,
    openDrawer,
    closeDrawer,
    openBookingModal
  };

  /* ---------------- Boot ---------------- */
  bindEvents();
  renderAll();
  if (window.SafarSaathiFeatures && typeof window.SafarSaathiFeatures.init === 'function') {
    window.SafarSaathiFeatures.init();
  }
})();
