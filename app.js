// Memorial data
const memorials = [
  {
    id: "1",
    name: "Maria da Silva",
    birth: "15/03/1945",
    death: "02/01/2026",
    photo: "https://images.unsplash.com/photo-1770409102621-cfa7af748dd9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    tribute: "Maria foi uma pessoa de coração imenso, dedicada à família e aos amigos. Sua gentileza e sabedoria permanecerão conosco para sempre. Deixou um legado de amor e compaixão que inspira a todos que tiveram o privilégio de conhecê-la."
  },
  {
    id: "2",
    name: "João Santos",
    birth: "22/08/1938",
    death: "28/12/2025",
    photo: "https://images.unsplash.com/photo-1720746942697-d9752763c0b8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    tribute: "João viveu com dignidade e honra. Um homem de princípios, cuja presença iluminava os ambientes. Sua força e determinação são exemplos que carregamos em nossos corações."
  },
  {
    id: "3",
    name: "Ana Costa",
    birth: "10/11/1952",
    death: "15/11/2025",
    photo: "https://images.unsplash.com/photo-1749189516333-168cfd97de0b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    tribute: "Ana espalhou alegria por onde passou. Sua risada contagiante e espírito acolhedor tornavam cada momento especial. Descanse em paz, querida Ana."
  },
  {
    id: "4",
    name: "Carlos Oliveira",
    birth: "05/06/1940",
    death: "03/10/2025",
    photo: "https://images.unsplash.com/photo-1771923892386-81bfe26c3f6f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    tribute: "Carlos dedicou sua vida ao trabalho e à família com amor incondicional. Sua memória permanece viva em cada pessoa que teve a honra de conhecê-lo."
  },
  {
    id: "5",
    name: "Helena Rodrigues",
    birth: "18/02/1948",
    death: "22/09/2025",
    photo: "https://images.unsplash.com/photo-1764332688848-fe7b2f6e43af?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    tribute: "Helena era a personificação da bondade. Seu cuidado pelos outros e sua generosidade não tinham limites. Saudades eternas."
  },
  {
    id: "6",
    name: "Rosa Ferreira",
    birth: "30/07/1950",
    death: "12/08/2025",
    photo: "https://images.unsplash.com/photo-1761580525127-392880387ca4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    tribute: "Rosa viveu uma vida plena, cercada de amor. Sua sabedoria e paz interior inspiraram todos ao seu redor. Que encontre descanso eterno."
  }
];

// Navigation
function setupNavigation() {
  const navLinks = document.querySelectorAll('.nav-link');
  const pages = document.querySelectorAll('.page');

  // Handle navigation clicks
  document.addEventListener('click', (e) => {
    const link = e.target.closest('[data-page]');
    if (!link) return;

    e.preventDefault();
    const targetPage = link.dataset.page;
    showPage(targetPage);
  });

  // Handle hash changes
  window.addEventListener('hashchange', () => {
    const hash = window.location.hash.slice(1);
    if (hash) {
      const parts = hash.split('/');
      const page = parts[0];
      const id = parts[1];

      if (page === 'homenagem' && id) {
        showTribute(id);
      } else {
        showPage(page);
      }
    }
  });

  // Initial page load
  const initialHash = window.location.hash.slice(1);
  if (initialHash) {
    const parts = initialHash.split('/');
    const page = parts[0];
    const id = parts[1];

    if (page === 'homenagem' && id) {
      showTribute(id);
    } else {
      showPage(page);
    }
  }
}

function showPage(pageName) {
  const pages = document.querySelectorAll('.page');
  const navLinks = document.querySelectorAll('.nav-link');

  pages.forEach(page => {
    page.classList.remove('active');
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.dataset.page === pageName) {
      link.classList.add('active');
    }
  });

  const targetPage = document.getElementById(`${pageName}-page`);
  if (targetPage) {
    targetPage.classList.add('active');
    window.scrollTo(0, 0);
  }

  window.location.hash = pageName;
}

// Memorial Grid
function renderMemorialGrid() {
  const grid = document.getElementById('memorial-grid');
  if (!grid) return;

  grid.innerHTML = memorials.map(memorial => `
    <a href="#homenagem/${memorial.id}" class="memorial-card" data-page="tribute" onclick="showTribute('${memorial.id}'); return false;">
      <div class="memorial-card-image">
        <img src="${memorial.photo}" alt="${memorial.name}">
      </div>
      <div class="memorial-card-content">
        <h3>${memorial.name}</h3>
        <p>${memorial.birth} - ${memorial.death}</p>
      </div>
    </a>
  `).join('');
}

// Tribute Page
function showTribute(id) {
  const memorial = memorials.find(m => m.id === id);
  if (!memorial) return;

  const content = document.getElementById('tribute-content');
  if (!content) return;

  content.innerHTML = `
    <div class="tribute-photo">
      <img src="${memorial.photo}" alt="${memorial.name}">
    </div>
    <h1>${memorial.name}</h1>
    <p class="tribute-dates">${memorial.birth} - ${memorial.death}</p>
    <div class="tribute-icon">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
      </svg>
    </div>
    <div class="tribute-text">
      <p>${memorial.tribute}</p>
    </div>
    <div class="tribute-quote">
      <p>"Aqueles que amamos nunca morrem, apenas partem antes de nós"</p>
    </div>
  `;

  showPage('tribute');
  window.location.hash = `homenagem/${id}`;
}

// Contact Form
function setupContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
    form.reset();
  });
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  setupNavigation();
  renderMemorialGrid();
  setupContactForm();
});