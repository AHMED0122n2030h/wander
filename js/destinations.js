// WANDER: content data and destination / journey / journal / testimonial rendering.
// All prices, journeys and stories are fictional, illustrative demonstration content.
export const IMG = (n) => `assets/images/${n}.jpg`;

export const DESTS = [
  { id: 'maldives', no: '01', name: 'Maldives', country: 'Maldives', tag: 'Turquoise waters and private island escapes.',
    desc: 'A necklace of coral atolls in the Indian Ocean. Seaplane arrivals, reef-ringed islands with a single resort on them, and water that goes from milk to ink in a few metres.',
    season: 'November to April', from: 1900, nights: 6, lat: 4.1755, lon: 73.5093, coords: '4.1755° N, 73.5093° E',
    img: 'maldives', gallery: ['maldives', 'maldives2'], alt: 'Aerial view of a small Maldivian island ringed by turquoise reef',
    exps: ['Sunrise seaplane over the atolls', 'Night snorkel with bioluminescent plankton', 'Private sandbank dinner'],
    facts: [['Flight from hub', 'Seaplane, 35 min'], ['Water', '28 to 30 °C'], ['Rhythm', 'Slow, barefoot']] },
  { id: 'switzerland', no: '02', name: 'Switzerland', country: 'Switzerland', tag: 'Alpine landscapes and mountain retreats.',
    desc: 'Glacier-cut valleys, lakes like mirrors and trains that keep their promises. Stay in a chalet above the cloud line and let the mountains set the pace.',
    season: 'June to September, December to March', from: 1650, nights: 5, lat: 45.9763, lon: 7.6586, coords: '45.9763° N, 7.6586° E',
    img: 'swiss', gallery: ['swiss', 'swiss2'], alt: 'The Matterhorn reflected in a still alpine lake',
    exps: ['Private dawn hike to a lake summit', 'Panoramic rail through the high passes', 'Fondue in a mountain hut'],
    facts: [['Altitude stays', '1,200 to 2,600 m'], ['Best light', 'Early morning'], ['Rhythm', 'Crisp, unhurried']] },
  { id: 'japan', no: '03', name: 'Japan', country: 'Japan', tag: 'Ancient traditions and contemporary culture.',
    desc: 'Cedar temples and neon alleys, a tea ceremony in the morning and the world’s best counter dinner at night. Japan rewards the attentive traveller.',
    season: 'March to May, October to November', from: 2450, nights: 8, lat: 35.0116, lon: 135.7681, coords: '35.0116° N, 135.7681° E',
    img: 'japan', gallery: ['japan', 'japan2', 'japan3', 'japan4'], alt: 'Vermilion torii gates on a forest path in Kyoto',
    exps: ['Private tea ceremony with a tea master', 'Dawn at a Kyoto shrine before the crowds', 'Counter dinner in a lantern-lit lane'],
    facts: [['Style', 'Ryokan and design hotels'], ['Best light', 'Autumn, late afternoon'], ['Rhythm', 'Precise, layered']] },
  { id: 'santorini', no: '04', name: 'Santorini', country: 'Greece', tag: 'Mediterranean architecture and coastal beauty.',
    desc: 'White cubes, blue domes and a drowned volcano. Take a cave suite above the caldera, sail at golden hour and eat late, as the island does.',
    season: 'May to October', from: 1700, nights: 5, lat: 36.4618, lon: 25.3753, coords: '36.4618° N, 25.3753° E',
    img: 'santorini', gallery: ['santorini3', 'santorini', 'santorini2'], alt: 'Santorini at night, lights climbing the caldera cliffs',
    exps: ['Private caldera sail at sunset', 'Cellar tasting among volcanic vines', 'Cliffside dinner in Oia'],
    facts: [['Stays', 'Cave suites'], ['Best light', 'Sunset'], ['Rhythm', 'Golden, late']] },
  { id: 'bali', no: '05', name: 'Bali', country: 'Indonesia', tag: 'Tropical nature and wellness experiences.',
    desc: 'Terraced rice, jungle gorges and water temples. A place where rest is part of the itinerary, and every morning begins with incense and birdsong.',
    season: 'April to October', from: 1450, nights: 7, lat: -8.5069, lon: 115.2625, coords: '8.5069° S, 115.2625° E',
    img: 'bali', gallery: ['bali', 'bali2', 'bali3', 'bali4'], alt: 'Green rice terraces stepping down a hillside in Bali',
    exps: ['Sunrise yoga above the terraces', 'Water temple blessing with a local priest', 'Jungle spa with volcanic stone'],
    facts: [['Stays', 'Jungle villas'], ['Wellness', 'Daily, optional'], ['Rhythm', 'Soft, green']] },
  { id: 'iceland', no: '06', name: 'Iceland', country: 'Iceland', tag: 'Dramatic landscapes and extraordinary natural phenomena.',
    desc: 'Black sand beaches, glacier lagoons, basalt cathedrals and a sky that sometimes turns green. Raw, enormous and strangely tender.',
    season: 'June to August, September to March for aurora', from: 2100, nights: 6, lat: 64.0485, lon: -16.1794, coords: '64.0485° N, 16.1794° W',
    img: 'iceland', gallery: ['iceland', 'iceland2', 'iceland3', 'iceland4', 'iceland5'], alt: 'Icebergs drifting in a glacier lagoon in Iceland',
    exps: ['Zodiac among the glacier lagoon icebergs', 'Aurora chase with a private guide', 'Hot spring at the edge of a lava field'],
    facts: [['Stays', 'Remote lodges'], ['Best light', 'Blue hour, aurora'], ['Rhythm', 'Wild, elemental']] },
];
export const byId = Object.fromEntries(DESTS.map((d) => [d.id, d]));

export const PACKAGES = [
  { id: 'island', name: 'The Island Escape', dest: 'maldives', nights: 6, price: 2400, img: 'maldives2', alt: 'Overwater pavilions at the end of a long jetty in the Maldives',
    stay: 'Overwater villa, private pool', pace: 'Slow', season: 'Nov to Apr', group: '2 to 4',
    highlights: ['Seaplane arrival to a private island', 'Sandbank sunset dinner', 'Reef snorkel with a marine biologist', 'Spa day included'],
    days: ['Day 1: Seaplane transfer and arrival ritual', 'Day 2: Reef snorkel and slow lunch', 'Day 3: Dhoni sunrise cruise', 'Day 4: Spa and an open day', 'Day 5: Sandbank dinner', 'Day 6: Last swim, departure'] },
  { id: 'alpine', name: 'The Alpine Retreat', dest: 'switzerland', nights: 5, price: 1850, img: 'swiss2', alt: 'The Matterhorn at dawn above a quiet lake',
    stay: 'Mountain chalet, hot tub', pace: 'Moderate', season: 'Jun to Sep, Dec to Mar', group: '2 to 6',
    highlights: ['Scenic rail through the high passes', 'Private dawn hike to a lake', 'Fondue in a mountain hut', 'Thermal spa evening'],
    days: ['Day 1: Arrive and settle into the chalet', 'Day 2: Panoramic rail journey', 'Day 3: Dawn hike to the lake', 'Day 4: Village, cheese and spa', 'Day 5: Slow morning, departure'] },
  { id: 'cultural', name: 'The Cultural Journey', dest: 'japan', nights: 8, price: 2900, img: 'japan', alt: 'Vermilion torii gates leading into a forest in Kyoto',
    stay: 'Ryokan and design hotel', pace: 'Full', season: 'Mar to May, Oct to Nov', group: '2 to 4',
    highlights: ['Private tea ceremony', 'Dawn at Fushimi Inari', 'Counter dinner in Gion', 'Day trip to Mount Fuji'],
    days: ['Day 1 to 2: Tokyo, neon and quiet corners', 'Day 3: Fuji and Hakone onsen', 'Day 4: Bullet train to Kyoto', 'Day 5 to 6: Temples, tea, craft studios', 'Day 7: Nara and the deer park', 'Day 8: Last breakfast, departure'] },
];

export const JOURNAL = [
  { id: 'a1', cat: 'Destination story', title: 'The Hour the Caldera Turns Gold', img: 'santorini3', alt: 'Sunset over the Santorini caldera', read: '6 min', style: 'cover--full',
    lead: 'On Santorini the evening is not a moment. It is an appointment.',
    body: ['Every afternoon the island pauses. Terraces fill, glasses are poured, and the white walls take on the colour of the sky behind them. We asked a local host where she watches it from. She said: from the kitchen, with the door open.', 'Skip the crowded viewpoints in Oia. A quieter ledge in Imerovigli, a table booked a day ahead, and a jumper for when the sun drops will give you the same light with room to breathe.', 'Stay for the blue hour. The domes go violet, the sea turns to ink, and the village switches its lamps on one by one.'] },
  { id: 'a2', cat: 'Cultural discovery', title: 'Lanterns, Tea and the Quiet Streets of Gion', img: 'japan3', alt: 'A Kyoto street lit with paper lanterns at dusk', read: '8 min', style: 'cover--split',
    lead: 'Kyoto is best met slowly, and mostly after the tour buses leave.',
    body: ['Gion at dusk is a lesson in restraint. Wooden façades, low light, a single lantern over a doorway. You learn to walk quietly and to look up.', 'Book a morning tea ceremony before you wander. Understanding how much attention goes into a single bowl changes how you see the rest of the city.', 'Eat at the counter. Ask for the chef’s season. Say thank you in Japanese, and mean it.'] },
  { id: 'a3', cat: 'Travel inspiration', title: 'Why We Keep Going Back to Iceland', img: 'iceland4', alt: 'Colourful rhyolite hills in the Icelandic highlands', read: '5 min', style: 'cover--arch',
    lead: 'It is the only place we send first-time travellers to be humbled.',
    body: ['The highlands look painted. Rhyolite hills in rust and green, steam rising from the ground, and nobody for miles.', 'Pack layers. Plan fewer things. Leave an afternoon open for the weather, because the weather will have opinions.', 'The reward is the feeling you carry home: small, calm, and very awake.'] },
  { id: 'a4', cat: 'Photography essay', title: 'A Reef, a Drone and the Colour Blue', img: 'maldives', alt: 'An aerial view of a Maldivian island and reef', read: '4 min', style: 'cover--tall',
    lead: 'From above, the atolls look like a code written in light.',
    body: ['Aerial photography of the Maldives works because the water does the composition for you: a pale ring, a darker channel, a green dot of palms.', 'We shoot at mid-morning, when the sun is high enough to light the reef floor. Polarising filter, low wind, patience.', 'Back on the ground, put the camera down. Some blues are not for sharing.'] },
];

export const VOICES = [
  { name: 'Marguerite L.', dest: 'Santorini', cat: 'Extraordinary Stays', quote: 'We came for the view and stayed for the way it made us slow down. The cave suite felt like a secret someone trusted us with.' },
  { name: 'Daniel & Aiko W.', dest: 'Japan', cat: 'Cultural Journeys', quote: 'Every day had a door we would never have found alone. A tea master, a back-street counter, a temple at dawn. We cried at the airport.' },
  { name: 'Sofia R.', dest: 'Iceland', cat: 'Mountain Adventures', quote: 'I expected landscapes. I did not expect to feel so small and so held at the same time. Our guide made it feel like a conversation with the land.' },
];

export const STORY = [
  { coords: '64.0485° N, 16.1794° W', title: 'Arrival at the ice', text: 'A glacier lagoon at the edge of the world. Icebergs drift, turn and sing. You will not speak for a while.', img: 'iceland', tint: 'rgba(40,110,150,.45)' },
  { coords: '63.4044° N, 19.0715° W', title: 'Black sand, grey sea', text: 'The Atlantic arrives here with its full weight. Basalt stacks stand in the surf. The air smells of salt and iron.', img: 'iceland5', tint: 'rgba(20,35,50,.5)' },
  { coords: '63.4000° N, 19.0600° W', title: 'The basalt cathedral', text: 'Columns of cooled lava, cut so cleanly they look made. Step inside and the sea goes soft.', img: 'iceland3', tint: 'rgba(60,70,60,.45)' },
  { coords: '63.9850° N, 19.0600° W', title: 'The painted highlands', text: 'Rust, moss and sulphur gold. A day of walking, a hot spring at the end of it, and not one other soul.', img: 'iceland4', tint: 'rgba(160,110,50,.4)' },
  { coords: '64.2559° N, 21.1299° W', title: 'The sky turns green', text: 'Late, cold and perfectly quiet. Then the first ribbon of light opens above you. This is the part you will tell people about.', img: 'iceland2', tint: 'rgba(10,80,60,.45)' },
];

export const fmt = (n) => '$' + Math.round(n).toLocaleString('en-US');

/* ---------- Rendering ---------- */
const $ = (s, r = document) => r.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export function renderDestinations(openDest) {
  const grid = $('#dest-grid');
  const layout = ['d-a', 'd-b', 'd-c', 'd-d', 'd-e', 'd-f'];
  grid.innerHTML = DESTS.map((d, i) => `
    <article class="dest ${layout[i]}" data-dest="${d.id}">
      <button class="dest__btn" type="button" aria-label="Explore ${esc(d.name)}, ${esc(d.country)}">
        <span class="dest__no">${d.no}</span>
        <span class="dest__frame"><img class="dest__img" src="${IMG(d.img)}" alt="${esc(d.alt)}" loading="lazy" decoding="async" width="1280" height="850"></span>
        <span class="dest__loc"><i></i>${esc(d.coords)}</span>
        <span class="dest__info">
          <span class="dest__country">${esc(d.country)}</span>
          <span class="dest__name">${esc(d.name)}</span>
          <span class="dest__tag">${esc(d.tag)}</span>
          <span class="dest__meta"><span>Best: ${esc(d.season)}</span><span>From ${fmt(d.from)} <small>illustrative</small></span></span>
          <span class="dest__cta">Explore destination <b>→</b></span>
        </span>
      </button>
    </article>`).join('');
  grid.querySelectorAll('.dest').forEach((el) => {
    const id = el.dataset.dest;
    el.querySelector('.dest__btn').addEventListener('click', () => openDest(id));
    // depth movement on hover
    const img = el.querySelector('.dest__img'), info = el.querySelector('.dest__info'), loc = el.querySelector('.dest__loc');
    el.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse' || !window.gsap) return;
      const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      gsap.to(img, { x: x * -22, y: y * -22, duration: .8, ease: 'power3.out', overwrite: 'auto' });
      gsap.to(info, { x: x * 12, y: y * 8, duration: .8, ease: 'power3.out', overwrite: 'auto' });
      gsap.to(loc, { x: x * 18, y: y * 14, duration: .8, ease: 'power3.out', overwrite: 'auto' });
    });
    el.addEventListener('pointerleave', () => window.gsap && gsap.to([img, info, loc], { x: 0, y: 0, duration: .9, ease: 'power3.out' }));
  });
}

export function destDetailHTML(d) {
  const n = DESTS.findIndex((x) => x.id === d.id);
  const next = DESTS[(n + 1) % DESTS.length], prev = DESTS[(n + DESTS.length - 1) % DESTS.length];
  return `
  <div class="ov-dest">
    <div class="ov-dest__hero"><img src="${IMG(d.gallery[0])}" alt="${esc(d.alt)}" width="1920" height="1080"></div>
    <div class="ov-dest__head">
      <p class="eyebrow">${d.no} &nbsp;·&nbsp; ${esc(d.country)} &nbsp;·&nbsp; ${esc(d.coords)}</p>
      <h2 id="ov-title" class="display">${esc(d.name)}</h2>
      <p class="ov-dest__lead">${esc(d.tag)}</p>
    </div>
    <div class="ov-dest__grid">
      <div class="ov-dest__main">
        <p>${esc(d.desc)}</p>
        <h3>Suggested experiences</h3>
        <ul class="ov-list">${d.exps.map((e) => `<li>${esc(e)}</li>`).join('')}</ul>
        <div class="ov-gallery">${d.gallery.slice(1).map((g, i) => `<img src="${IMG(g)}" alt="${esc(d.name)} view ${i + 2}" loading="lazy" width="1280" height="850">`).join('')}</div>
      </div>
      <aside class="ov-dest__side">
        <dl>
          <div><dt>Best season</dt><dd>${esc(d.season)}</dd></div>
          <div><dt>Suggested stay</dt><dd>${d.nights} nights</dd></div>
          ${d.facts.map((f) => `<div><dt>${esc(f[0])}</dt><dd>${esc(f[1])}</dd></div>`).join('')}
          <div><dt>Starting price</dt><dd>${fmt(d.from)} <small>per person, illustrative</small></dd></div>
        </dl>
        <button class="btn btn--gold" type="button" data-plan="${d.id}">Plan this journey</button>
        <button class="btn btn--ghost" type="button" data-atlas="${d.id}">Show on the globe</button>
      </aside>
    </div>
    <div class="ov-nav"><button type="button" data-goto-dest="${prev.id}">← ${esc(prev.name)}</button><button type="button" data-goto-dest="${next.id}">${esc(next.name)} →</button></div>
  </div>`;
}

export function renderPackages(onView, onCompare) {
  const grid = $('#pk-grid');
  grid.innerHTML = PACKAGES.map((p, i) => `
    <article class="pk pk--${i + 1}" data-pk="${p.id}">
      <div class="pk__media"><img src="${IMG(p.img)}" alt="${esc(p.alt)}" loading="lazy" decoding="async" width="1280" height="850"><span class="pk__badge">${p.nights} nights</span></div>
      <div class="pk__body">
        <p class="pk__dest">${esc(byId[p.dest].name)}</p>
        <h3>${esc(p.name)}</h3>
        <ul class="pk__hl">${p.highlights.slice(0, 3).map((h) => `<li>${esc(h)}</li>`).join('')}</ul>
        <dl class="pk__facts"><div><dt>Duration</dt><dd>${p.nights} nights</dd></div><div><dt>Stay</dt><dd>${esc(p.stay)}</dd></div></dl>
        <p class="pk__price"><span>Illustrative price</span><b>${fmt(p.price)}</b></p>
        <div class="pk__actions">
          <button class="btn btn--gold btn--sm" type="button" data-view="${p.id}">View journey</button>
          <label class="check"><input type="checkbox" data-compare="${p.id}"><span>Compare</span></label>
        </div>
      </div>
    </article>`).join('');
  grid.querySelectorAll('[data-view]').forEach((b) => b.addEventListener('click', () => onView(b.dataset.view)));
  grid.querySelectorAll('[data-compare]').forEach((c) => c.addEventListener('change', () => onCompare(c)));
}

export function renderCompare(ids) {
  const empty = $('#compare-empty'), wrap = $('#compare-wrap');
  const sel = PACKAGES.filter((p) => ids.includes(p.id));
  if (sel.length < 2) {
    empty.hidden = false; wrap.hidden = true; wrap.innerHTML = '';
    empty.textContent = sel.length ? 'Pick at least one more journey to compare.' : 'Tick "Compare" on two or more journeys to see them side by side.';
    return;
  }
  empty.hidden = true; wrap.hidden = false;
  const best = Math.min(...sel.map((p) => p.price / p.nights));
  const rows = [
    ['Destination', (p) => byId[p.dest].name], ['Duration', (p) => p.nights + ' nights'],
    ['Illustrative price', (p) => fmt(p.price)],
    ['Per night', (p) => fmt(p.price / p.nights) + (p.price / p.nights === best ? ' <em class="tag">best value</em>' : '')],
    ['Accommodation', (p) => esc(p.stay)], ['Pace', (p) => p.pace], ['Best season', (p) => p.season], ['Group', (p) => p.group],
    ['Highlights', (p) => '<ul>' + p.highlights.map((h) => `<li>${esc(h)}</li>`).join('') + '</ul>'],
  ];
  wrap.innerHTML = `<table class="compare__table"><thead><tr><th><span class="sr">Feature</span></th>${sel.map((p) => `<th scope="col">${esc(p.name)}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr><th scope="row">${r[0]}</th>${sel.map((p) => `<td>${r[1](p)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
}

export function packageDetailHTML(p) {
  const d = byId[p.dest];
  return `<div class="ov-dest ov-pk">
    <div class="ov-dest__hero"><img src="${IMG(p.img)}" alt="${esc(p.alt)}" width="1280" height="850"></div>
    <div class="ov-dest__head"><p class="eyebrow">${esc(d.name)} &nbsp;·&nbsp; ${p.nights} nights &nbsp;·&nbsp; Illustrative</p><h2 id="ov-title" class="display">${esc(p.name)}</h2><p class="ov-dest__lead">${esc(p.stay)}</p></div>
    <div class="ov-dest__grid"><div class="ov-dest__main"><h3>Itinerary</h3><ol class="ov-days">${p.days.map((x) => `<li>${esc(x)}</li>`).join('')}</ol><h3>Highlights</h3><ul class="ov-list">${p.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}</ul></div>
    <aside class="ov-dest__side"><dl><div><dt>Duration</dt><dd>${p.nights} nights</dd></div><div><dt>Accommodation</dt><dd>${esc(p.stay)}</dd></div><div><dt>Pace</dt><dd>${p.pace}</dd></div><div><dt>Best season</dt><dd>${p.season}</dd></div><div><dt>Illustrative price</dt><dd>${fmt(p.price)} <small>per person</small></dd></div></dl>
    <button class="btn btn--gold" type="button" data-plan="${d.id}">Plan this journey</button><p class="note">Demonstration only. Not a bookable offer.</p></aside></div></div>`;
}

export function renderJournal(onOpen) {
  const g = $('#jr-grid');
  g.innerHTML = JOURNAL.map((a, i) => `
    <article class="jr jr--${i + 1} ${a.style}">
      <button type="button" class="jr__btn" data-article="${a.id}" aria-label="Read preview: ${esc(a.title)}">
        <span class="jr__media"><img src="${IMG(a.img)}" alt="${esc(a.alt)}" loading="lazy" decoding="async" width="1280" height="850"></span>
        <span class="jr__text"><span class="jr__cat">${esc(a.cat)}</span><span class="jr__title">${esc(a.title)}</span><span class="jr__read">${esc(a.read)} read &nbsp;→</span></span>
      </button>
    </article>`).join('');
  g.querySelectorAll('[data-article]').forEach((b) => b.addEventListener('click', () => onOpen(b.dataset.article)));
}

export function articleHTML(a) {
  return `<div class="ov-art"><div class="ov-art__cover"><img src="${IMG(a.img)}" alt="${esc(a.alt)}" width="1280" height="850"></div>
  <div class="ov-art__body"><p class="eyebrow">${esc(a.cat)} &nbsp;·&nbsp; ${esc(a.read)} read</p><h2 id="ov-title" class="display">${esc(a.title)}</h2>
  <p class="ov-art__lead">${esc(a.lead)}</p>${a.body.map((p) => `<p>${esc(p)}</p>`).join('')}
  <p class="note">Preview of a fictional editorial. The full journal is a demonstration.</p></div></div>`;
}

export function renderVoices() {
  $('#voices-track').innerHTML = VOICES.map((v, i) => `
    <figure class="voice" data-i="${i}" aria-roledescription="slide" aria-label="${i + 1} of ${VOICES.length}">
      <blockquote><p>“${esc(v.quote)}”</p></blockquote>
      <figcaption><b>${esc(v.name)}</b><span>${esc(v.dest)} &nbsp;·&nbsp; ${esc(v.cat)}</span></figcaption>
    </figure>`).join('');
  $('#v-dots').innerHTML = VOICES.map((_, i) => `<button type="button" data-dot="${i}" aria-label="Go to story ${i + 1}"></button>`).join('');
}
