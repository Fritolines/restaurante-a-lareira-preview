const translations = {
  pt: {
    'nav.menu': 'Ementa', 'nav.rooms': 'Salas', 'nav.garden': 'Jardim', 'nav.events': 'Eventos',
    'phone.call': 'Ligar', 'hero.eyebrow': 'Alto do Nobre · Nadadouro', 'hero.title': 'Uma casa para estar à mesa.',
    'hero.body': 'Cozinha portuguesa, quatro salas e um jardim para almoços tranquilos e grandes celebrações.',
    'hero.menuCta': 'Ver a ementa de hoje', 'hero.eventCta': 'Preparar um evento', 'daily.label': 'Hoje no restaurante',
    'daily.date': 'Domingo, 13 de dezembro de 2026', 'daily.title': 'Ementa do Dia', 'daily.starters': 'Entradas',
    'daily.mains': 'Pratos principais', 'daily.desserts': 'Sobremesas', 'daily.callCta': 'Ligar para reservar',
    'daily.note': 'IVA de 13% incluído · confirme a ementa do dia por telefone', 'proof.years': 'anos à mesa',
    'proof.rooms': 'salas para celebrar', 'proof.location': 'de Caldas da Rainha', 'proof.contact': 'Rua da Lareira, nº 35 · Ver contactos',
    'intro.eyebrow': 'Uma casa com tempo', 'intro.title': 'Acolher faz parte da receita.',
    'intro.body': 'No Alto do Nobre, entre Caldas da Rainha e a Foz do Arelho, A Lareira junta cozinha portuguesa, espaço e atenção ao detalhe. Venha para uma refeição ou traga a sua próxima celebração.',
    'intro.caption': 'A mesma mesa pode ser simples, festiva ou feita à medida.', 'rooms.eyebrow': 'Para cada encontro',
    'rooms.title': 'Quatro salas, um jardim, muitas formas de celebrar.', 'rooms.body': 'Casamentos, baptizados, grupos e catering com menus pensados para cada ocasião.',
    'linen.eyebrow': 'A mesa começa no detalhe', 'linen.title': 'Escolha o ambiente.',
    'linen.body': 'Bordeaux, dourado, preto ou bege. Veja como a sala muda com o atoalhado.', 'garden.eyebrow': 'Entre a sala e o ar livre',
    'garden.title': 'Um jardim que também recebe.', 'garden.body': 'A cascata de pedra, o jardim e a esplanada dão espaço ao aperitivo, às fotografias e às conversas que ficam depois da sobremesa.',
    'garden.cta': 'Conhecer o espaço', 'seasonal.eyebrow': 'Menus para marcar a data', 'seasonal.title': 'Quando a ocasião pede mais.',
    'seasonal.body': 'Consulte os menus festivos e fale diretamente connosco para adaptar a celebração.', 'seasonal.cta': 'Pedir informações',
    'contact.eyebrow': 'Vamos conversar', 'contact.title': 'Uma mesa para hoje ou uma festa para recordar.',
    'contact.body': 'Ligue para reservar. Para grupos e celebrações, envie-nos a data e o número aproximado de pessoas.',
    'form.title': 'Pedir orçamento', 'form.name': 'Nome', 'form.date': 'Data pretendida', 'form.guests': 'Pessoas aproximadas',
    'form.message': 'Mensagem', 'form.cta': 'Abrir email para A Lareira', 'form.note': 'O pedido abre o seu programa de email. Não é uma confirmação automática.'
  },
  en: {
    'nav.menu': 'Menu', 'nav.rooms': 'Rooms', 'nav.garden': 'Garden', 'nav.events': 'Events',
    'phone.call': 'Call', 'hero.eyebrow': 'Alto do Nobre · Nadadouro', 'hero.title': 'A house made for the table.',
    'hero.body': 'Portuguese cooking, four rooms and a garden for quiet lunches and memorable celebrations.',
    'hero.menuCta': 'See today’s menu', 'hero.eventCta': 'Plan an event', 'daily.label': 'Today at the restaurant',
    'daily.date': 'Sunday, 13 December 2026', 'daily.title': 'Daily Menu', 'daily.starters': 'Starters',
    'daily.mains': 'Main courses', 'daily.desserts': 'Desserts', 'daily.callCta': 'Call to reserve',
    'daily.note': '13% VAT included · please confirm today’s menu by phone', 'proof.years': 'years at the table',
    'proof.rooms': 'rooms for celebrations', 'proof.location': 'from Caldas da Rainha', 'proof.contact': 'Rua da Lareira, nº 35 · Contact details',
    'intro.eyebrow': 'A house with history', 'intro.title': 'Hospitality is part of the recipe.',
    'intro.body': 'In Alto do Nobre, between Caldas da Rainha and Foz do Arelho, A Lareira brings together Portuguese cooking, generous spaces and attention to detail. Come for a meal or bring your next celebration.',
    'intro.caption': 'The same table can be simple, festive or made to measure.', 'rooms.eyebrow': 'For every gathering',
    'rooms.title': 'Four rooms, a garden, many ways to celebrate.', 'rooms.body': 'Weddings, christenings, groups and catering with menus shaped around each occasion.',
    'linen.eyebrow': 'The table starts with detail', 'linen.title': 'Choose the mood.',
    'linen.body': 'Bordeaux, gold, black or beige. See how the room changes with the linen.', 'garden.eyebrow': 'Between the room and the outdoors',
    'garden.title': 'A garden made for gathering.', 'garden.body': 'The stone waterfall, garden and terrace make space for an aperitif, photographs and the conversations that follow dessert.',
    'garden.cta': 'Explore the space', 'seasonal.eyebrow': 'Menus for the occasion', 'seasonal.title': 'When the date calls for more.',
    'seasonal.body': 'Explore the festive menus and speak with us about adapting the celebration.', 'seasonal.cta': 'Ask for details',
    'contact.eyebrow': 'Let’s talk', 'contact.title': 'A table for today or a celebration to remember.',
    'contact.body': 'Call to reserve. For groups and celebrations, send us the date and approximate number of guests.',
    'form.title': 'Request an event quote', 'form.name': 'Name', 'form.date': 'Preferred date', 'form.guests': 'Approximate guests',
    'form.message': 'Message', 'form.cta': 'Open email to A Lareira', 'form.note': 'This opens your email program. It is not an automatic confirmation.'
  }
};

const linenImages = {
  bordeaux: ['../assets/site_ref/atoalhado_bordeaux.webp', 'Atoalhado bordeaux'],
  dourado: ['../assets/site_ref/atoalhado_dourado.webp', 'Atoalhado dourado'],
  preto: ['../assets/site_ref/atoalhado_preto_01.webp', 'Atoalhado preto'],
  bege: ['../assets/site_ref/atoalhado_bege_01.webp', 'Atoalhado bege']
};

const seasons = {
  natal: ['25 de dezembro de 2026', 'Almoço de Natal', 'Seleção de Entradinhas à Lareira · Vol-au-Vent de Marisco · Arroz de Tamboril · Cabrito assado ou Entrecôte de Novilho · Petit-Gateaux de Chocolate'],
  reveillon: ['31 de dezembro de 2026', 'Réveillon 2027', 'Vol-au-Vent de Marisco · Creme de Brócolos · Miminho de Garoupa · Escalopes de Vitela molho Bordeaux · Bufete de Marisco, Carnes, Queijos, Doces e Frutas · Ceia']
};

document.querySelectorAll('[data-language]').forEach((button) => {
  button.addEventListener('click', () => {
    const language = button.dataset.language;
    document.documentElement.lang = language === 'en' ? 'en' : 'pt-PT';
    document.querySelectorAll('[data-language]').forEach((item) => {
      const active = item === button;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    document.querySelectorAll('[data-i18n]').forEach((item) => {
      const value = translations[language][item.dataset.i18n];
      if (value) item.textContent = value;
    });
  });
});

document.querySelector('.menu-toggle').addEventListener('click', (event) => {
  const nav = document.querySelector('.main-nav');
  const open = nav.classList.toggle('is-open');
  event.currentTarget.setAttribute('aria-expanded', String(open));
});

document.querySelectorAll('.main-nav a').forEach((link) => link.addEventListener('click', () => {
  document.querySelector('.main-nav').classList.remove('is-open');
  document.querySelector('.menu-toggle').setAttribute('aria-expanded', 'false');
}));

document.querySelectorAll('[data-linen]').forEach((button) => {
  button.addEventListener('click', () => {
    const [src, label] = linenImages[button.dataset.linen];
    document.querySelector('#linen-image').src = src;
    document.querySelector('#linen-image').alt = label;
    document.querySelector('#linen-caption').textContent = label;
    document.querySelectorAll('[data-linen]').forEach((item) => item.classList.toggle('is-selected', item === button));
  });
});

document.querySelectorAll('[data-season]').forEach((button) => {
  button.addEventListener('click', () => {
    const [date, title, description] = seasons[button.dataset.season];
    document.querySelector('#season-date').textContent = date;
    document.querySelector('#season-title').textContent = title;
    document.querySelector('#season-description').textContent = description;
    document.querySelectorAll('[data-season]').forEach((item) => {
      const active = item === button;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-selected', String(active));
    });
  });
});

document.querySelector('#quote-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const subject = encodeURIComponent(`Pedido de orçamento · ${data.get('name') || 'novo contacto'}`);
  const body = encodeURIComponent(`Nome: ${data.get('name') || ''}\nData: ${data.get('date') || ''}\nPessoas: ${data.get('guests') || ''}\n\n${data.get('message') || ''}`);
  window.location.href = `mailto:23432lareira@mail.telepac.pt?subject=${subject}&body=${body}`;
});
