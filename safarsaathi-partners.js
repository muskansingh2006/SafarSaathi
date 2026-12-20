/* ==========================================================================
   SafarSaathi Modular Feature:
   1. Find Travel Partner (Split-Budget Bachelor & Solo Companion Finder)
   2. Clickable Destination Image -> Quick Wikipedia & Google Maps Modal
   Persists user-posted trips & sent connection requests in localStorage.
   ========================================================================== */

(() => {
  'use strict';

  const PARTNERS_KEY = 'safarsaathi_custom_partners_v1';
  const REQUESTS_KEY = 'safarsaathi_partner_requests_v1';
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  let partnerFilter = 'all';

  function app() {
    return window.SafarSaathiApp;
  }

  function loadCustomPartners() {
    try {
      return JSON.parse(localStorage.getItem(PARTNERS_KEY) || '[]');
    } catch {
      return [];
    }
  }

  function saveCustomPartners(list) {
    localStorage.setItem(PARTNERS_KEY, JSON.stringify(list));
  }

  function loadSentRequests() {
    try {
      return JSON.parse(localStorage.getItem(REQUESTS_KEY) || '[]');
    } catch {
      return [];
    }
  }

  function saveSentRequests(list) {
    localStorage.setItem(REQUESTS_KEY, JSON.stringify(list));
  }

  function initialsOf(name) {
    return String(name || 'TR')
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((s) => s[0]?.toUpperCase() || '')
      .join('');
  }

  function money(inr) {
    const a = app();
    return a ? a.formatMoney(inr) : `₹${Math.round(inr).toLocaleString('en-IN')}`;
  }

  /* ---------------- 1. Destination Quick Modal (Wiki + Google Maps) ---------------- */
  function openDestinationQuickModal(destId) {
    const a = app();
    if (!a) return;
    const dest = a.getDest(destId);
    const est = a.calculateTripCost(dest);
    const links = window.SafarSaathiLinks
      ? window.SafarSaathiLinks.getDestinationLinks(dest)
      : { wikiUrl: `https://en.wikipedia.org/wiki/${encodeURIComponent(dest.name)}`, mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(dest.name)}` };

    const body = $('#ssDestQuickContent');
    if (!body) return;

    body.innerHTML = `
      <div class="dest-quick-media" style="background:${dest.fallbackGradient};">
        <img src="${dest.image}" alt="${dest.name}, ${dest.region}" />
        <button type="button" class="icon-close dest-quick-close" id="closeDestQuickBtn" aria-label="Close destination quick view">×</button>
        <div class="dest-quick-title">
          <span class="tag tag-teal">${dest.bestSeason} · ${dest.budgetTier}</span>
          <h3 id="ssDestQuickTitle">${dest.name}</h3>
          <small>${dest.region}</small>
        </div>
      </div>
      <div class="dest-quick-body">
        <p style="margin:0 0 12px;font-size:0.92rem;color:var(--ink-soft);">${dest.tagline}</p>
        <div class="dest-quick-stats">
          <div><span>Est. Trip Cost</span><strong>${money(est.total)}</strong></div>
          <div><span>Solo / Day Avg</span><strong>${money(dest.avgDailyPerPerson)}</strong></div>
          <div><span>Accessibility</span><strong>${dest.scores.accessible}% Ready</strong></div>
        </div>
        <div class="sc-access-tip" style="margin:12px 0;">
          <strong>Quick Access:</strong> Open ${dest.name} on Wikipedia for history &amp; travel guide, or explore live landmarks on Google Maps.
        </div>
        <div class="dest-quick-actions">
          <a href="${links.wikiUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline" data-ext-toast="Opening ${dest.name} Wikipedia...">
            📖 Open Wikipedia ↗
          </a>
          <a href="${links.mapsUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" data-ext-toast="Opening ${dest.name} on Google Maps...">
            📍 Google Maps ↗
          </a>
          <button type="button" class="btn btn-accent" id="dqPlanBtn">Plan This Trip</button>
        </div>
      </div>
    `;

    $('#ssDestQuickModal').classList.add('open');
    $('#closeDestQuickBtn')?.addEventListener('click', () => $('#ssDestQuickModal').classList.remove('open'));
    $('#dqPlanBtn')?.addEventListener('click', () => {
      $('#ssDestQuickModal').classList.remove('open');
      a.selectDestination(dest.id, true);
    });
  }

  /* ---------------- 2. Find Travel Partner (Split Budget) ---------------- */
  function renderPartners() {
    const grid = $('#ssPartnerGrid');
    if (!grid) return;

    const base = (window.SAFARSAATHI_DATA && window.SAFARSAATHI_DATA.travelPartners) || [];
    const custom = loadCustomPartners();
    const sent = loadSentRequests();
    const all = [...custom, ...base];

    const filtered = all.filter((p) => {
      if (partnerFilter === 'all') return true;
      if (partnerFilter === 'under10k') return p.splitCost <= 10000;
      if (partnerFilter === 'female') return p.femaleFriendly;
      return p.destId === partnerFilter;
    });

    if (!filtered.length) {
      grid.innerHTML = `<div class="card" style="grid-column:1/-1;text-align:center;">
        <h3 style="margin-bottom:6px;">No travel buddies posted for this filter yet</h3>
        <p style="color:var(--muted);margin-bottom:14px;">Be the first! Post your trip dates &amp; budget to split cab, Airbnb &amp; food costs.</p>
        <button type="button" class="btn btn-accent btn-sm" id="emptyPostPartnerBtn">+ Post My Trip</button>
      </div>`;
      $('#emptyPostPartnerBtn')?.addEventListener('click', openPostPartnerModal);
      return;
    }

    grid.innerHTML = filtered.map((p) => {
      const savedPct = Math.max(20, Math.round(((p.soloCost - p.splitCost) / Math.max(1, p.soloCost)) * 100));
      const isSent = sent.includes(p.id);
      return `
        <article class="partner-card ${isSent ? 'connected' : ''}">
          <div class="partner-top">
            <div class="partner-avatar" aria-hidden="true">${initialsOf(p.name)}</div>
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                <h4 class="partner-name">${p.name}, ${p.age}</h4>
                ${p.verified ? '<span class="tag tag-green" style="font-size:0.66rem;">✓ ID Verified</span>' : ''}
              </div>
              <div class="partner-meta">From ${p.from} · Going to <strong>${p.destName}</strong></div>
            </div>
            <span class="partner-save-pill">Save ${savedPct}%</span>
          </div>

          <div class="partner-date-row">
            <span>🗓 ${p.dates}</span>
            <span>👥 ${p.spotsLeft} spot${p.spotsLeft > 1 ? 's' : ''} left</span>
          </div>

          <p class="partner-bio">${p.bio}</p>

          <div class="tag-row" style="margin-bottom:0;">
            ${p.vibe.map((v) => `<span class="tag ${v.includes('Female') ? 'tag-coral' : 'tag-teal'}">${v}</span>`).join('')}
          </div>

          <div class="partner-foot">
            <div class="sc-price">
              <strong style="color:var(--primary);">${money(p.splitCost)}<small style="font-family:var(--font-body);font-size:0.72rem;color:var(--muted);"> /person</small></strong>
              <span style="text-decoration:line-through;opacity:0.72;">Solo est. ${money(p.soloCost)}</span>
            </div>
            <button type="button" class="btn ${isSent ? 'btn-primary' : 'btn-accent'} btn-sm" data-connect-partner="${p.id}">
              ${isSent ? '✓ Request Sent' : 'Connect & Split'}
            </button>
          </div>
        </article>
      `;
    }).join('');

    $$('[data-connect-partner]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.connectPartner;
        const p = all.find((x) => x.id === id);
        let next = loadSentRequests();
        if (next.includes(id)) {
          next = next.filter((x) => x !== id);
          app()?.showToast(`Cancelled request to ${p?.name || 'traveler'}`);
        } else {
          next.push(id);
          app()?.showToast(`Buddy request sent to ${p?.name || 'traveler'} for ${p?.destName || 'trip'}! 🎒`);
        }
        saveSentRequests(next);
        renderPartners();
      });
    });
  }

  function openPostPartnerModal() {
    $('#ssPostPartnerModal')?.classList.add('open');
  }

  function bindEvents() {
    $$('#ssPartnerFilters .chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        partnerFilter = chip.dataset.partnerFilter;
        $$('#ssPartnerFilters .chip').forEach((c) => c.classList.toggle('active', c === chip));
        renderPartners();
      });
    });

    $('#openPostPartnerBtn')?.addEventListener('click', openPostPartnerModal);
    $('#closePostPartnerBtn')?.addEventListener('click', () => $('#ssPostPartnerModal')?.classList.remove('open'));
    $('#ssPostPartnerModal')?.addEventListener('click', (e) => {
      if (e.target === $('#ssPostPartnerModal')) $('#ssPostPartnerModal').classList.remove('open');
    });

    $('#ssPostPartnerForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const destSel = $('#tpDest');
      const destId = destSel.value;
      const destName = destSel.options[destSel.selectedIndex].text;
      const soloCost = Math.max(4000, Number($('#tpSoloBudget').value || 18000));
      const splitCost = Math.round(soloCost * 0.54);
      const newEntry = {
        id: 'tp-user-' + Date.now(),
        name: $('#tpName').value.trim(),
        age: Number($('#tpAge').value || 24),
        from: $('#tpFrom').value.trim(),
        destId,
        destName,
        dates: $('#tpDates').value.trim(),
        soloCost,
        splitCost,
        spotsLeft: Number($('#tpSpots').value || 2),
        verified: true,
        femaleFriendly: $('#tpFemaleOnly').checked,
        vibe: [$('#tpVibe').value.trim() || 'Budget Split', $('#tpFemaleOnly').checked ? 'Solo Female' : 'Bachelor Friendly', 'Split Stay & Cab'],
        bio: $('#tpBio').value.trim()
      };
      const custom = loadCustomPartners();
      custom.unshift(newEntry);
      saveCustomPartners(custom);

      partnerFilter = 'all';
      $$('#ssPartnerFilters .chip').forEach((c) => c.classList.toggle('active', c.dataset.partnerFilter === 'all'));
      renderPartners();
      $('#ssPostPartnerForm').reset();
      $('#ssPostPartnerModal').classList.remove('open');
      app()?.showToast(`Your ${destName} split-budget trip is now live! 🎉`);
    });

    // Quick modal close
    $('#ssDestQuickModal')?.addEventListener('click', (e) => {
      if (e.target === $('#ssDestQuickModal')) $('#ssDestQuickModal').classList.remove('open');
    });

    // Escape key support
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        $('#ssDestQuickModal')?.classList.remove('open');
        $('#ssPostPartnerModal')?.classList.remove('open');
      }
    });
  }

  function init() {
    bindEvents();
    renderPartners();
  }

  window.SafarSaathiPartners = {
    init,
    render: renderPartners,
    openDestinationQuickModal
  };

  if (window.SafarSaathiApp) {
    init();
  } else {
    document.addEventListener('DOMContentLoaded', () => {
      if (window.SafarSaathiApp) init();
    });
  }
})();
