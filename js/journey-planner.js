// WANDER: journey planner. Everything is calculated client-side from illustrative data.
import { DESTS, byId, fmt } from './destinations.js';

const EXPS = [
  { id: 'island', label: 'Private island escapes', mult: 1.15, nights: 0, word: 'Island' },
  { id: 'mountain', label: 'Mountain adventures', mult: 1.0, nights: 0, word: 'Summit' },
  { id: 'culture', label: 'Cultural journeys', mult: 1.05, nights: 1, word: 'Heritage' },
  { id: 'wellness', label: 'Wellness retreats', mult: 1.0, nights: 1, word: 'Stillness' },
  { id: 'stays', label: 'Extraordinary stays', mult: 1.25, nights: -1, word: 'Hideaway' },
];
const BUDGETS = [
  { id: 'essential', label: 'Essential', mult: 0.8, note: 'Thoughtful and well placed' },
  { id: 'refined', label: 'Refined', mult: 1.0, note: 'The Wander standard' },
  { id: 'extraordinary', label: 'Extraordinary', mult: 1.6, note: 'Rare rooms, private access' },
];
// best months (0 = January) for the "in season" note
const SEASON = {
  maldives: [10, 11, 0, 1, 2, 3], switzerland: [5, 6, 7, 8, 11, 0, 1, 2], japan: [2, 3, 4, 9, 10],
  santorini: [4, 5, 6, 7, 8, 9], bali: [3, 4, 5, 6, 7, 8, 9], iceland: [5, 6, 7, 8, 9, 10, 11, 0, 1, 2],
};
const ACT = {
  maldives: { island: ['Seaplane to a private island', 'Sandbank picnic at low tide'], mountain: ['Volcano-free summit swim at dawn', 'Sunset dhoni with a naturalist'], culture: ['Visit a fishing island and a local home', 'Lacquer-craft workshop in Male'], wellness: ['Over-water yoga at sunrise', 'Coral-stone spa ritual'], stays: ['Overwater villa with its own plunge pool', 'Private chef on the deck'] },
  switzerland: { island: ['Lake Geneva private boat lunch', 'Lakeside chalet with a jetty'], mountain: ['Private dawn hike to a lake summit', 'Glacier walk with a certified guide'], culture: ['Cheese-maker visit in the Emmental', 'Old Bern with a local historian'], wellness: ['Thermal spa day in the Alps', 'Forest bathing above the clouds'], stays: ['Chalet with a wood-fired hot tub', 'Mountain hut dinner for two'] },
  japan: { island: ['Private ferry to Naoshima', 'Quiet beach day on Okinawa'], mountain: ['Pilgrim trail in the Kii mountains', 'Fuji lakes at first light'], culture: ['Private tea ceremony with a master', 'Dawn at Fushimi Inari before crowds'], wellness: ['Onsen ryokan with kaiseki dinner', 'Zen temple morning meditation'], stays: ['Century-old machiya townhouse', 'Hakone ryokan with a private bath'] },
  santorini: { island: ['Private caldera sail at sunset', 'Swim from a volcanic hot spring'], mountain: ['Fira to Oia clifftop walk', 'Volcano crater hike on Nea Kameni'], culture: ['Akrotiri ruins with an archaeologist', 'Cellar tasting among volcanic vines'], wellness: ['Sunrise yoga on the caldera rim', 'Olive-oil massage under the stars'], stays: ['Cave suite above the caldera', 'Private terrace dinner'] },
  bali: { island: ['Boat to Nusa Penida cliffs', 'Quiet cove swim at Uluwatu'], mountain: ['Sunrise at Mount Batur', 'Waterfall trek in the north'], culture: ['Water temple blessing with a priest', 'Batik workshop in Ubud'], wellness: ['Sunrise yoga above the terraces', 'Jungle spa with volcanic stone'], stays: ['Jungle villa with an infinity pool', 'Private cook and a rice-field breakfast'] },
  iceland: { island: ['Zodiac among glacier lagoon icebergs', 'Westman Islands puffin morning'], mountain: ['Highlands hike through rhyolite hills', 'Glacier traverse with a guide'], culture: ['Reykjavik with a poet and a baker', 'Turf-house farm and sagas by candlelight'], wellness: ['Hot spring at a lava field edge', 'Geothermal spa and quiet lodge'], stays: ['Glass-roof lodge for the aurora', 'Remote fjord cottage with a hot tub'] },
};
const WORDS = {
  maldives: 'Blue', switzerland: 'High', japan: 'Quiet', santorini: 'Golden', bali: 'Green', iceland: 'Northern',
};
const NUM = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'];
const PARTY = (n) => (n <= 2 ? 'for ' + NUM[n] : 'for a Party of ' + NUM[n]);

const $ = (s, r = document) => r.querySelector(s);

export function initPlanner() {
  const form = $('#planner-form'), selDest = $('#pl-dest'), date = $('#pl-date'), trav = $('#pl-trav');
  const expBox = $('#pl-exp'), budBox = $('#pl-budget'), live = $('#pl-live'), out = $('#pl-summary'), err = $('#pl-date-err');
  const state = { dest: 'maldives', travelers: 2, exp: 'island', budget: 'refined' };

  selDest.innerHTML = DESTS.map((d) => `<option value="${d.id}">${d.name === d.country ? d.name : d.name + ", " + d.country}</option>`).join('');
  expBox.innerHTML = EXPS.map((e, i) => `<label class="chip"><input type="radio" name="exp" value="${e.id}" ${i === 0 ? 'checked' : ''}><span>${e.label}</span></label>`).join('');
  budBox.innerHTML = BUDGETS.map((b) => `<label class="chip chip--b"><input type="radio" name="budget" value="${b.id}" ${b.id === 'refined' ? 'checked' : ''}><span>${b.label}<small>${b.note}</small></span></label>`).join('');
  // default date: ~ 3 months out; min: today
  const iso = (d) => d.toISOString().slice(0, 10);
  const today = new Date(); date.min = iso(today);
  const dflt = new Date(today.getTime() + 90 * 864e5); date.value = iso(dflt);

  function calc() {
    const d = byId[state.dest], e = EXPS.find((x) => x.id === state.exp), b = BUDGETS.find((x) => x.id === state.budget);
    const nights = Math.max(3, d.nights + e.nights);
    const perNight = d.from / d.nights;
    const base = perNight * nights * e.mult * b.mult;
    const pp = base, total = base * state.travelers;
    return { d, e, b, nights, pp, total, low: total * 0.92, high: total * 1.1 };
  }
  function dateInfo() {
    const v = date.value; if (!v) return null;
    const start = new Date(v + 'T12:00:00'); if (isNaN(start)) return null;
    return start;
  }
  function updateLive() {
    const c = calc();
    live.innerHTML = `<b>${c.d.name}</b> · ${c.nights} nights · ${state.travelers} traveler${state.travelers > 1 ? 's' : ''} · about <b>${fmt(c.low)} to ${fmt(c.high)}</b> <small>illustrative</small>`;
  }
  function sync() {
    state.dest = selDest.value; state.exp = form.querySelector('[name=exp]:checked').value; state.budget = form.querySelector('[name=budget]:checked').value;
    trav.textContent = state.travelers; updateLive();
  }
  form.addEventListener('change', sync);
  $('#pl-plus').addEventListener('click', () => { state.travelers = Math.min(10, state.travelers + 1); sync(); });
  $('#pl-minus').addEventListener('click', () => { state.travelers = Math.max(1, state.travelers - 1); sync(); });

  form.addEventListener('submit', (ev) => {
    ev.preventDefault(); sync();
    const start = dateInfo(); err.textContent = ''; date.removeAttribute('aria-invalid');
    const t0 = new Date(); t0.setHours(0, 0, 0, 0);
    if (!start) { err.textContent = 'Please choose a travel date.'; date.setAttribute('aria-invalid', 'true'); date.focus(); return; }
    if (start < t0) { err.textContent = 'Please choose a date from today onwards.'; date.setAttribute('aria-invalid', 'true'); date.focus(); return; }
    renderSummary(calc(), start);
  });

  function renderSummary(c, start) {
    const end = new Date(start.getTime() + c.nights * 864e5);
    const f = (d) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
    const inSeason = SEASON[c.d.id].includes(start.getMonth());
    const base = ACT[c.d.id][c.e.id], key = (x) => x.split(' ').slice(0, 2).join(' ').toLowerCase();
    const extra = c.d.exps.filter((x) => !base.some((a) => key(a) === key(x)));
    const acts = [...base, extra[(c.nights + state.travelers) % extra.length]];
    const title = `The ${WORDS[c.d.id]} ${c.e.word} ${PARTY(state.travelers)}`;
    out.hidden = false;
    out.innerHTML = `
      <div class="summary__media"><img src="assets/images/${c.d.img}.jpg" alt="${c.d.alt}" loading="lazy" width="1280" height="850"></div>
      <div class="summary__main">
        <p class="eyebrow">Your illustrative journey</p>
        <h3 class="summary__title">${title}</h3>
        <p class="summary__sub">${c.d.name === c.d.country ? c.d.name : c.d.name + ', ' + c.d.country} &nbsp;·&nbsp; ${c.e.label} &nbsp;·&nbsp; ${c.b.label}</p>
        <dl class="summary__facts">
          <div><dt>Destination</dt><dd>${c.d.name}</dd></div>
          <div><dt>Duration</dt><dd>${c.nights} nights</dd></div>
          <div><dt>Dates</dt><dd>${f(start)} to ${f(end)}</dd></div>
          <div><dt>Travelers</dt><dd>${state.travelers}</dd></div>
          <div><dt>Season</dt><dd class="${inSeason ? 'ok' : 'warn'}">${inSeason ? 'In season' : 'Shoulder or off season'} <small>best: ${c.d.season}</small></dd></div>
        </dl>
        <h4>Suggested activities</h4>
        <ol class="summary__acts">${acts.map((a) => `<li>${a}</li>`).join('')}</ol>
        <div class="summary__budget"><p><span>Estimated illustrative budget</span><b>${fmt(c.low)} to ${fmt(c.high)}</b></p><p><span>Per person</span><b>about ${fmt(c.pp)}</b></p></div>
        <p class="note">Illustrative only. Not a quote, not live pricing, and nothing here is booked or confirmed. Flights are not included.</p>
        <div class="summary__actions"><button class="btn btn--gold btn--sm" type="button" id="sum-copy">Copy summary</button><button class="btn btn--ghost btn--sm" type="button" id="sum-edit">Adjust my answers</button><span id="sum-msg" role="status"></span></div>
      </div>`;
    $('#sum-edit').addEventListener('click', () => { form.scrollIntoView({ behavior: 'smooth', block: 'center' }); selDest.focus({ preventScroll: true }); });
    $('#sum-copy').addEventListener('click', async () => {
      const txt = `${title}\n${c.d.name}, ${c.d.country}\n${f(start)} to ${f(end)} (${c.nights} nights, ${state.travelers} traveler${state.travelers > 1 ? 's' : ''})\nActivities: ${acts.join('; ')}\nEstimated illustrative budget: ${fmt(c.low)} to ${fmt(c.high)}\nIllustrative only. Not a booking.`;
      let ok = false; try { await navigator.clipboard.writeText(txt); ok = true; } catch (e) { /* ignore */ }
      $('#sum-msg').textContent = ok ? 'Copied.' : 'Copy is not available in this browser.';
    });
    if (window.gsap) gsap.fromTo(out, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: .9, ease: 'power3.out' });
    requestAnimationFrame(() => { out.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); out.focus({ preventScroll: true }); });
    window.ScrollTrigger && ScrollTrigger.refresh();
  }

  sync();
  return {
    preselect(destId) { selDest.value = destId; sync(); },
  };
}
