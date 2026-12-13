(() => {
  const LINENS = {
    bordeaux: {
      img: 'assets/photos/atoalhado-bordeaux.webp?v=2',
      altPt: 'Mesa vestida em atoalhado Bordeaux com castiçal de prata e copos de cristal no Restaurante A Lareira',
      altEn: 'Banquet table dressed in deep Bordeaux satin linen with silver candelabra and crystal stemware at Restaurante A Lareira',
      pt: 'Bordeaux Clássico — toalha acetinada em tom vinho profundo, castiçais de prata, velas e marcadores de mesa para jantares de gala e casamentos de outono ou inverno.',
      en: 'Classic Bordeaux — deep wine satin tablecloth with silver candelabra, tealights, and crisp white napkins for gala dinners and autumn or winter weddings.'
    },
    dourado: {
      img: 'assets/photos/atoalhado-dourado.webp?v=2',
      altPt: 'Mesa de cerimónia em atoalhado Dourado com campânulas de prata e lírios brancos no Restaurante A Lareira',
      altEn: 'Ceremony table in golden linen with gleaming silver cloches and white lilies at Restaurante A Lareira',
      pt: 'Dourado Solene — toalha dourada drapeada com campânulas de serviço em prata e arranjo alto de lírios brancos, ideal para casamentos e bodas.',
      en: 'Ceremonial Gold — warm draped gold linen with silver service cloches and tall white lily arrangements, tailored for weddings and anniversaries.'
    },
    preto: {
      img: 'assets/photos/atoalhado-preto.webp?v=2',
      altPt: 'Mesa de noite em atoalhado Preto Gala com brocado subtil e lírios brancos no Restaurante A Lareira',
      altEn: 'Evening table in Black Gala damask linen with white lilies at Restaurante A Lareira',
      pt: 'Preto Gala — brocado escuro de alto contraste com guardanapos brancos em dobra vertical e cristal, pensado para jantares noturnos e Réveillon.',
      en: 'Black Gala — subtle dark damask paired with tall folded white napkins and crystal stemware, suited to evening banquets and New Year’s Eve.'
    },
    bege: {
      img: 'assets/photos/atoalhado-bege.webp?v=2',
      altPt: 'Mesa luminosa em atoalhado Bege Champanhe com candelabro alto e orquídeas no Restaurante A Lareira',
      altEn: 'Sunlit table in Champagne Beige linen with tall candelabra and orchids at Restaurante A Lareira',
      pt: 'Bege Champanhe — tom marfim acolhedor com candelabro central, orquídeas delicadas e campânulas em prata para baptizados e casamentos diurnos.',
      en: 'Champagne Beige — luminous ivory damask with tall centerpiece candelabra, delicate orchids, and silver cloches for daytime weddings and baptisms.'
    }
  };

  const I18N = {
    en: {
      'skip': 'Skip to main content',
      'mobile.call': 'Call',
      'nav.home': 'Home',
      'nav.menu': 'Menus',
      'nav.halls': 'Halls',
      'nav.garden': 'Garden',
      'nav.events': 'Events',
      'nav.contact': 'Contact',
      'hero.headline': 'PORTUGUESE TABLE & GRAND CELEBRATIONS',
      'hero.ctaPrimary': 'Book a Table',
      'hero.ctaSecondary': 'Request Quote',
      'ledger.dailyTitle': 'Daily Menu · 17.90 €',
      'ledger.dailyDishes': 'Fisherman’s Soup · Roast Kid Goat ·<br>Poached Grouper · Cinnamon Rice Pudding',
      'ledger.dailyLink': 'View Full Daily Menu →',
      'ledger.quintaTitle': 'The Estate & 4 Halls',
      'ledger.quintaSub': 'Generous spaces for weddings and gatherings',
      'ledger.festiveTag': 'FESTIVE SEASON · DECEMBER 2026',
      'ledger.festiveTitle': 'Christmas Lunch 45 €<br>& New Year’s Eve 95 €',
      'ledger.festiveStatus': 'Bookings Open',
      'ledger.festiveLink': 'View Festive Menus →',
      'menus.title': 'The Table & Our Menus',
      'menus.lead': 'Traditional Portuguese and international cuisine prepared with care for over twenty years. Explore today’s Daily Menu, our Christmas and New Year’s Eve programs, or bespoke event menus.',
      'menus.callCta': 'Book · +351 262 823 432',
      'menus.tabDia': 'Daily Menu',
      'menus.tabNatal': 'Christmas Lunch',
      'menus.tabReveillon': 'New Year’s Eve 2027',
      'menus.tabEventos': 'Weddings, Baptisms & Groups',
      'menus.tabCustom': 'Tailored',
      'dia.title': 'Daily Menu',
      'dia.date': 'Sunday, 13 December 2026 · Couvert, Starter, Main Course & Dessert',
      'dia.vat': 'per person · 13% VAT included',
      'dia.couvertHead': 'Couvert',
      'dia.couvertItem': 'Bread & Butter',
      'dia.startersHead': 'Starter <span class="course-note">(choice of one)</span>',
      'dia.starter1': 'Prawn Salad with Pineapple, Nuts & Caesar Dressing',
      'dia.starter2': 'Fisherman’s Fish Soup with Fresh Coriander',
      'dia.dessertsHead': 'Dessert <span class="course-note">(choice of one)</span>',
      'dia.dessert1': 'Two-Chocolate Crêpe with Ice Cream',
      'dia.dessert2': 'Traditional Cinnamon Rice Pudding (Arroz Doce)',
      'dia.dessert3': 'Fresh Fruit Salad',
      'dia.dessert4': 'Baked Apple with Dried Fruits & Nuts',
      'dia.mainsHead': 'Main Course <span class="course-note">(Fish or Meat)</span>',
      'dia.main1Title': 'Poached Grouper Loin',
      'dia.main1Desc': 'With apple, leek, and sparkling wine reduction on basmati rice',
      'dia.main2Title': 'Grilled Salmon with Garlic Mayonnaise',
      'dia.main2Desc': 'Served with boiled potatoes, green beans, and carrots',
      'dia.main3Title': 'Oven-Roasted Sea Bream in Sailor’s Onion Sauce <em class="dish-tag">(for 2 guests)</em>',
      'dia.main3Desc': 'Served with roasted potatoes, green beans, and carrots',
      'dia.main4Title': 'Traditional Oven-Roasted Kid Goat (Cabrito à Antiga)',
      'dia.main4Desc': 'Served with baby roast potatoes, sautéed turnip greens, and carrots',
      'dia.main5Title': 'Crisp Duck Leg with Caramelised Chestnuts',
      'dia.main5Desc': 'With sweet potato purée, green beans, carrots, crispy onion, and peach',
      'dia.main6Title': 'Grilled Sirloin Steak with Garlic (à Brasileira)',
      'dia.main6Desc': 'Served with fries, white rice, black beans, and carrots',
      'dia.footnote': 'Updated daily on our official Facebook page as well. Advance telephone booking is recommended for Sunday lunches and groups.',
      'dia.bookBtn': 'Call to Book · +351 262 823 432',
      'natal.title': 'Special Christmas Day Lunch',
      'natal.date': '25 December 2026 · Drinks included · Christmas Take Away also available',
      'natal.vat': 'per person · drinks & VAT included',
      'natal.couvertHead': 'Couvert & Starter',
      'natal.item1': 'House Selection of A Lareira Starters',
      'natal.item2': 'Gratinated Seafood Vol-au-Vent',
      'natal.fishHead': 'Fish Course',
      'natal.item3': 'Monkfish Rice with Clams & Fresh Coriander',
      'natal.meatHead': 'Meat Course <span class="course-note">(choice of one)</span>',
      'natal.item4': 'Traditional Oven-Roasted Kid Goat',
      'natal.item5': 'Beef Entrecôte with Café de Paris Butter',
      'natal.dessertHead': 'Dessert',
      'natal.item6': 'Warm Chocolate Petit-Gâteau',
      'natal.cellarHead': 'Cellar & Drinks Included',
      'natal.item7': 'White Wine — Douro — Flor do Côa',
      'natal.item8': 'Red Wine — Douro — Flor do Côa',
      'natal.item9': 'Beer, Mineral Waters & Soft Drinks',
      'natal.footnote': 'Direct reservations by phone on +351 262 823 432. Contact us as well for Christmas Take Away orders.',
      'natal.cta': 'Book Christmas Lunch',
      'rev.title': 'New Year’s Eve Gala 2027',
      'rev.date': 'Seated Gala Dinner, Full Buffet, Late Supper, Wine Cellar & Live Music',
      'rev.vat': 'per person · VAT included',
      'rev.dinnerHead': 'Seated Gala Dinner',
      'rev.d1': '<strong>Couvert:</strong> Bread & butter, Roman-style breaded prawns, cornbread with rice blood sausage, canapés, shrimp rissoles, codfish fritters, grilled chorizo, Martini, Setúbal Moscatel & Gin tonic',
      'rev.d2': '<strong>Starter:</strong> House Gratinated Seafood Vol-au-Vent on wild rocket',
      'rev.d3': '<strong>Soup:</strong> Broccoli Cream with cream cheese and toasted almonds',
      'rev.d4': '<strong>Fish:</strong> Grouper Medallion with prawn sauce, wild rice, and vegetable julienne',
      'rev.d5': '<strong>Meat:</strong> Veal Escalopes in Bordeaux sauce with potato gratin, green beans, and mushrooms',
      'rev.d6': '<strong>Dessert & Midnight:</strong> Chocolate brigadeiro with cream ice cream, coffee, digestifs, sparkling wine & raisins',
      'rev.buffetHead': 'Grand Buffet & Late Supper',
      'rev.b1': '<strong>Seafood & Roasts:</strong> Chilled prawns, Bairrada roast suckling pig, oven pork knuckle, roast beef, Serrano ham, traditional fried chicken',
      'rev.b2': '<strong>Portuguese Cheeses:</strong> Saloio, Niza, Requeijão, Brie, Azeitão & Serpa with cornbread, quince paste & raspberry jam',
      'rev.b3': '<strong>Sweets & Fruit:</strong> Bolo Rei, egg custard pudding, lime cheesecake, chocolate mousse, rice pudding & fresh fruit centerpiece',
      'rev.b4': '<strong>Late Supper:</strong> Caldo Verde soup, warm traditional filhós & hot cocoa',
      'rev.cellarHead': 'Cellar & Live Music',
      'rev.c1': '<strong>Wines:</strong> Conde de Arraiolos (White & Red), Adega de Monção Escolha (Vinho Verde), Parra Fresca (Sparkling)',
      'rev.c2': '<strong>Spirits & Bar:</strong> Aged & young whisky, aged aguardente, brandy, liqueurs, vodka, juices & soft drinks',
      'rev.c3': '<strong>Live Music:</strong> Sérgio Romão / Paulo Valente / José Vala',
      'rev.footnote': 'Limited seating. Reserve directly by calling +351 262 823 432 or +351 916 034 750.',
      'rev.cta': 'Book New Year’s Eve 2027',
      'evmenu.title': 'Bespoke Celebration Menus',
      'evmenu.date': 'Weddings · Baptisms · Groups & Corporate · External Catering',
      'evmenu.price': 'Custom Quote',
      'evmenu.vat': 'every menu is tailored to your guests',
      'evmenu.wedHead': 'Weddings',
      'evmenu.wedCopy': 'Curated wedding menus customizable dish by dish, paired with your choice of banquet linens, floral styling, and full hospitality across our halls or external estates.',
      'evmenu.bapHead': 'Baptisms & Family',
      'evmenu.bapCopy': 'Dedicated celebration menus for christenings, birthdays, and family reunions with private garden reception options and custom children’s menus.',
      'evmenu.grpHead': 'Groups & Catering',
      'evmenu.grpCopy': 'Flexible menus for corporate lunches, tour groups near Óbidos, and full off-site catering bringing A Lareira’s service quality directly to your venue.',
      'evmenu.footnote': 'Every sample menu can be adjusted to your preferences with a clear written proposal.',
      'evmenu.cta': 'Request an Event Quote',
      'salas.title': 'Four Halls & Banquet Linen Atelier',
      'salas.lead': 'Our four climate-controlled dining halls host everything from romantic dinners to large-scale celebrations. Each year we introduce fresh table linens and floral palettes tailored to every occasion.',
      'salas.linenHeading': 'Preview Our Table Linens',
      'salas.linenNote': 'Many additional linen shades are available (blue, green, red, silver, black floral) alongside full off-site catering.',
      'linen.bordeaux': 'Bordeaux',
      'linen.dourado': 'Gold',
      'linen.preto': 'Black Gala',
      'linen.bege': 'Champagne Beige',
      'salas.h1Title': 'Main Banquet Hall',
      'salas.h1Desc': 'Classic chandeliers, round banquet tables, and generous floor space for weddings and gala dinners.',
      'salas.h2Title': 'Ceremony & Baptism Halls',
      'salas.h2Desc': 'Daylit rooms styled in the family’s chosen palette for baptisms, anniversaries, and private gatherings.',
      'salas.h3Title': 'Group & Corporate Dining',
      'salas.h3Desc': 'Adaptable layouts for business lunches, tour groups visiting Óbidos, and commemorative meals.',
      'garden.title': 'Waterfall Garden, Terrace & Over 20 Years of Hospitality',
      'garden.p1': 'Located in Alto do Nobre, Nadadouro, “A Lareira” bridges the best of Portugal’s Silver Coast: just 5 km from Caldas da Rainha, 10 km from the medieval walled town of Óbidos, and minutes from Foz do Arelho beach and lagoon.',
      'garden.p2': 'Surrounded by trees, flowers, and natural stone, the house features a private garden for discreet ceremonies and welcome drinks, plus a classic Portuguese cobblestone terrace (esplanada) for relaxed open-air dining.',
      'garden.f1Label': 'Heritage',
      'garden.f1Val': 'Over 20 years in the Oeste Region',
      'garden.f2Label': 'Location',
      'garden.f2Val': '5 km Caldas · 10 km Óbidos',
      'garden.f3Label': 'Spaces',
      'garden.f3Val': '4 Halls, Private Garden & Terrace',
      'garden.f4Label': 'Off-Site',
      'garden.f4Val': 'Catering across the Oeste Region',
      'garden.cap1': 'Private natural-stone waterfall garden for ceremonies and welcome receptions.',
      'garden.cap2': 'Open-air esplanada framed by clipped greenery for unhurried lunches.',
      'garden.cap3': 'Welcome reception beside our handmade Alto do Nobre ceramic mosaic wall.',
      'inquiry.title': 'Reserve a Table or Request a Quote',
      'inquiry.lead': 'For daily lunches, Christmas or New Year’s Eve tables, or bespoke wedding, baptism, and group menus, call us directly or prepare your inquiry below.',
      'inquiry.telLabel': 'Landline',
      'inquiry.mobLabel': 'Mobile',
      'inquiry.note': 'We recommend confirming same-day table reservations by phone. Typically closed Tuesdays (please confirm by phone during holiday periods).',
      'form.occasion': 'Inquiry Type',
      'form.optMesa': 'Table Reservation (Daily Menu / Dinner)',
      'form.optFestivo': 'Christmas Lunch (45 €) / New Year’s Eve 2027 (95 €)',
      'form.optCasamento': 'Wedding Quote',
      'form.optBaptizado': 'Baptism Quote',
      'form.optGrupo': 'Group / Corporate Meal',
      'form.optCatering': 'External Catering Service',
      'form.date': 'Preferred Date',
      'form.guests': 'Estimated Guests',
      'form.name': 'Your Name',
      'form.contact': 'Phone or E-mail',
      'form.notes': 'Notes, Menu or Hall Preferences',
      'form.submit': 'Prepare E-mail Inquiry',
      'form.helper': 'Opens a pre-filled e-mail to 23432lareira@mail.telepac.pt',
      'footer.tagline': 'Traditional Portuguese cuisine, four event halls, private garden, and catering in Portugal’s Oeste region for over twenty years.',
      'footer.addrTitle': 'Address',
      'footer.mapLink': 'Open in Google Maps →',
      'footer.contactTitle': 'Direct Contact',
      'footer.fb': 'Daily updates on Facebook →',
      'footer.privacy': 'Privacy Policy',
      'footer.terms': 'Terms & Conditions'
    }
  };

  let currentLang = 'pt';
  let currentLinen = 'dourado';
  const ptCache = new Map();

  // Cache original PT-PT HTML for every i18n node so switching back is exact
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    ptCache.set(el.dataset.i18n, el.innerHTML);
  });

  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang === 'pt' ? 'pt-PT' : 'en';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (lang === 'pt') {
        if (ptCache.has(key)) el.innerHTML = ptCache.get(key);
      } else if (I18N.en[key]) {
        el.innerHTML = I18N.en[key];
      }
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    updateLinenView(currentLinen);
  }

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
  });

  // Mobile drawer toggle
  const menuToggle = document.querySelector('.mobile-menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const open = mobileDrawer.hasAttribute('hidden');
      if (open) {
        mobileDrawer.removeAttribute('hidden');
      } else {
        mobileDrawer.setAttribute('hidden', '');
      }
      menuToggle.setAttribute('aria-expanded', String(open));
    });
    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.setAttribute('hidden', '');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Interactive Menu Tabs
  function activateMenuTab(tabId) {
    document.querySelectorAll('.menu-tab').forEach((tab) => {
      const active = tab.dataset.menuTab === tabId;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });
    document.querySelectorAll('.menu-ledger-sheet').forEach((panel) => {
      const active = panel.id === `panel-${tabId}`;
      panel.classList.toggle('is-active', active);
      if (active) {
        panel.removeAttribute('hidden');
      } else {
        panel.setAttribute('hidden', '');
      }
    });
  }

  document.querySelectorAll('.menu-tab').forEach((tab) => {
    tab.addEventListener('click', () => activateMenuTab(tab.dataset.menuTab));
  });

  document.querySelectorAll('[data-open-menu]').forEach((link) => {
    link.addEventListener('click', () => activateMenuTab(link.dataset.openMenu));
  });

  // Interactive Atoalhados Linen Switcher
  const linenPhoto = document.getElementById('linen-photo');
  const linenCaption = document.getElementById('linen-caption');

  function updateLinenView(key) {
    const data = LINENS[key];
    if (!data || !linenPhoto || !linenCaption) return;
    currentLinen = key;
    if (linenPhoto.getAttribute('src') !== data.img) {
      linenPhoto.style.opacity = '0.35';
      linenPhoto.setAttribute('src', data.img);
      requestAnimationFrame(() => {
        linenPhoto.style.opacity = '1';
      });
    }
    linenPhoto.alt = currentLang === 'pt' ? data.altPt : data.altEn;
    linenCaption.textContent = currentLang === 'pt' ? data.pt : data.en;

    document.querySelectorAll('.swatch-btn').forEach((btn) => {
      const active = btn.dataset.linen === key;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
  }

  document.querySelectorAll('.swatch-btn').forEach((btn) => {
    btn.addEventListener('click', () => updateLinenView(btn.dataset.linen));
  });

  // Prefill inquiry occasion from hero/section buttons
  const occasionSelect = document.getElementById('f-occasion');
  document.querySelectorAll('[data-prefill]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      if (!occasionSelect) return;
      const mode = trigger.dataset.prefill;
      if (mode === 'mesa') occasionSelect.selectedIndex = 0;
      if (mode === 'festivo') occasionSelect.selectedIndex = 1;
      if (mode === 'evento') occasionSelect.selectedIndex = 2;
    });
  });

  // Reservation / Quote Form handling (honest mailto handoff, zero fake confirmation)
  const form = document.getElementById('inquiry-form');
  const feedback = document.getElementById('form-feedback');
  if (form && feedback) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('f-name').value.trim();
      const contact = document.getElementById('f-contact').value.trim();
      const date = document.getElementById('f-date').value;
      const guests = document.getElementById('f-guests').value;
      const occasion = occasionSelect ? occasionSelect.options[occasionSelect.selectedIndex].text : '';
      const notes = document.getElementById('f-notes').value.trim();

      if (!name || !contact || !date) {
        feedback.className = 'form-feedback is-error';
        feedback.removeAttribute('hidden');
        feedback.textContent = currentLang === 'pt'
          ? 'Por favor preencha o seu nome, contacto (telefone ou e-mail) e data pretendida.'
          : 'Please fill in your name, contact phone or e-mail, and preferred date.';
        return;
      }

      const subject = encodeURIComponent(`[A Lareira] ${occasion} — ${date} (${guests} pax)`);
      const body = encodeURIComponent(
        `Pedido via Website — Restaurante "A Lareira"\n\n` +
        `Assunto: ${occasion}\n` +
        `Data pretendida: ${date}\n` +
        `Nº de pessoas: ${guests}\n` +
        `Nome: ${name}\n` +
        `Contacto: ${contact}\n` +
        `Notas: ${notes || '—'}\n`
      );
      const mailtoHref = `mailto:23432lareira@mail.telepac.pt?subject=${subject}&body=${body}`;

      feedback.className = 'form-feedback';
      feedback.removeAttribute('hidden');
      feedback.innerHTML = currentLang === 'pt'
        ? `Pedido preparado para <strong>${occasion}</strong> (${date}, ${guests} pessoas). <a href="${mailtoHref}" class="ledger-link">Abrir no seu cliente de e-mail</a> ou confirme diretamente por telefone através do <strong>262 823 432</strong>.`
        : `Inquiry ready for <strong>${occasion}</strong> (${date}, ${guests} guests). <a href="${mailtoHref}" class="ledger-link">Open in your e-mail app</a> or confirm directly by calling <strong>+351 262 823 432</strong>.`;

      window.location.href = mailtoHref;
    });
  }

  // Rail scroll-spy
  const sections = ['inicio', 'ementa', 'salas', 'jardim', 'eventos', 'contactos']
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  const railLinks = new Map();
  document.querySelectorAll('.rail-link[data-section]').forEach((link) => {
    railLinks.set(link.dataset.section, link);
  });

  if ('IntersectionObserver' in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            railLinks.forEach((l) => l.classList.remove('is-active'));
            const active = railLinks.get(entry.target.id);
            if (active) active.classList.add('is-active');
          }
        });
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: 0.01 }
    );
    sections.forEach((sec) => observer.observe(sec));
  }
})();
