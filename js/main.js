document.addEventListener('DOMContentLoaded', () => {

  // ── Hamburger ──
  const ham = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  if (ham && navLinks) {
    ham.addEventListener('click', () => navLinks.classList.toggle('open'));
    document.addEventListener('click', e => {
      if (!ham.contains(e.target) && !navLinks.contains(e.target)) navLinks.classList.remove('open');
    });
  }

  // ── Active nav link ──
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    if (a.getAttribute('href') === page) a.classList.add('active');
  });

  // ── Scroll reveal ──
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  // ── Page-specific init ──
  if (document.getElementById('featured-grid')) renderFeatured();
  if (document.getElementById('products-grid')) initShop();
  if (document.getElementById('cart-items'))    renderCart();
});

// ── SHARED: build product card HTML ──
function productCardHTML(p) {
  const cat = STORE.categories.find(c => c.id === p.cat);
  return `
  <div class="product-card reveal" data-id="${p.id}">
    <div class="product-thumb">
      <span>${p.emoji}</span>
      ${p.badge ? `<span class="p-badge ${p.badge}">${p.badge}</span>` : ''}
    </div>
    <div class="product-body">
      <div class="p-cat">${cat ? cat.name : p.cat}</div>
      <div class="p-name">${p.name}</div>
      <div class="p-desc">${p.desc}</div>
      <div class="product-footer">
        <div class="p-price"><sup>A$</sup>${p.price.toFixed(2)}</div>
        <button class="add-btn" onclick="addToCart(${p.id}, this)">+ Add</button>
      </div>
    </div>
  </div>`;
}

function addToCart(id, btn) {
  Cart.add(id);
  btn.classList.add('added');
  btn.textContent = '✓ Added';
  setTimeout(() => { btn.classList.remove('added'); btn.innerHTML = '+ Add'; }, 1600);
}

// ── HOMEPAGE: featured products ──
function renderFeatured() {
  const grid = document.getElementById('featured-grid');
  if (!grid) return;
  const featured = STORE.products.filter(p => p.featured);
  grid.innerHTML = featured.map(productCardHTML).join('');
  triggerReveal();
}

// ── SHOP PAGE ──
function initShop() {
  // populate category filters
  const filterWrap = document.getElementById('cat-filters');
  if (filterWrap) {
    filterWrap.innerHTML = STORE.categories.map(c => `
      <label class="filter-row">
        <input type="checkbox" class="cat-cb" value="${c.id}">
        ${c.icon} ${c.name} <small style="color:var(--text-light);margin-left:auto">${c.count}</small>
      </label>`).join('');
  }

  let search = '', sort = 'default', activeCats = [];

  function applyFilters() {
    let list = STORE.products.filter(p => {
      const matchCat  = activeCats.length === 0 || activeCats.includes(p.cat);
      const matchQ    = search === '' || p.name.toLowerCase().includes(search) || p.desc.toLowerCase().includes(search);
      return matchCat && matchQ;
    });
    if (sort === 'price-asc')  list.sort((a,b) => a.price - b.price);
    if (sort === 'price-desc') list.sort((a,b) => b.price - a.price);
    if (sort === 'name')       list.sort((a,b) => a.name.localeCompare(b.name));
    if (sort === 'popular')    list.sort((a,b) => (b.badge === 'popular' ? 1 : 0) - (a.badge === 'popular' ? 1 : 0));

    const grid = document.getElementById('products-grid');
    const count = document.getElementById('result-count');
    if (grid) {
      if (list.length === 0) {
        grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:3rem;color:var(--text-light)">
          <div style="font-size:3rem">🔍</div><p style="font-size:1.1rem;margin-top:.5rem">No products found.</p>
          <p>Try different keywords or clear the filters.</p></div>`;
      } else {
        grid.innerHTML = list.map(productCardHTML).join('');
        triggerReveal();
      }
    }
    if (count) count.textContent = `${list.length} product${list.length !== 1 ? 's' : ''}`;
  }

  const searchInput = document.getElementById('search-input');
  const sortSel     = document.getElementById('sort-sel');
  const clearBtn    = document.getElementById('clear-filters');

  if (searchInput) searchInput.addEventListener('input', e => { search = e.target.value.toLowerCase(); applyFilters(); });
  if (sortSel)     sortSel.addEventListener('change',   e => { sort = e.target.value; applyFilters(); });
  if (clearBtn)    clearBtn.addEventListener('click',   () => {
    document.querySelectorAll('.cat-cb').forEach(cb => cb.checked = false);
    activeCats = [];
    if (searchInput) { searchInput.value = ''; search = ''; }
    if (sortSel)     { sortSel.value = 'default'; sort = 'default'; }
    applyFilters();
  });

  document.addEventListener('change', e => {
    if (e.target.classList.contains('cat-cb')) {
      activeCats = [...document.querySelectorAll('.cat-cb:checked')].map(c => c.value);
      applyFilters();
    }
  });

  // URL param: ?cat=books
  const params = new URLSearchParams(location.search);
  const catParam = params.get('cat');
  if (catParam && filterWrap) {
    const cb = filterWrap.querySelector(`input[value="${catParam}"]`);
    if (cb) { cb.checked = true; activeCats = [catParam]; }
  }

  applyFilters();
}

// ── CART PAGE ──
let selectedDonation = 0;

function renderCart() {
  const items    = Cart.items;
  const emptyEl  = document.getElementById('cart-empty');
  const layoutEl = document.getElementById('cart-layout');
  const itemsEl  = document.getElementById('cart-items');

  if (!itemsEl) return;

  if (items.length === 0) {
    if (emptyEl)  emptyEl.style.display  = 'block';
    if (layoutEl) layoutEl.style.display = 'none';
    return;
  }
  if (emptyEl)  emptyEl.style.display  = 'none';
  if (layoutEl) layoutEl.style.display = 'grid';

  itemsEl.innerHTML = items.map(item => {
    const p = STORE.products.find(x => x.id === item.id);
    if (!p) return '';
    const cat = STORE.categories.find(c => c.id === p.cat);
    return `
    <div class="cart-item">
      <div class="ci-thumb">${p.emoji}</div>
      <div>
        <div class="ci-cat">${cat ? cat.name : p.cat}</div>
        <div class="ci-name">${p.name}</div>
        <div class="ci-unit">A$${p.price.toFixed(2)} each</div>
        <div class="qty-ctrl">
          <button class="qty-btn" onclick="Cart.setQty(${p.id}, ${item.qty - 1})">−</button>
          <span class="qty-val">${item.qty}</span>
          <button class="qty-btn" onclick="Cart.setQty(${p.id}, ${item.qty + 1})">+</button>
          <button class="rm-btn" onclick="Cart.remove(${p.id})">✕ Remove</button>
        </div>
      </div>
      <div class="ci-price">A$${(p.price * item.qty).toFixed(2)}</div>
    </div>`;
  }).join('');

  const sub      = Cart.subtotal();
  const shipping = sub >= STORE.freeShippingThreshold ? 0 : STORE.flatShipping;
  const total    = sub + shipping + selectedDonation;

  const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  set('sum-subtotal', `A$${sub.toFixed(2)}`);
  set('sum-shipping', shipping === 0 ? 'FREE 🎉' : `A$${shipping.toFixed(2)}`);
  set('sum-donation', selectedDonation > 0 ? `A$${selectedDonation.toFixed(2)}` : '—');
  set('sum-total',    `A$${total.toFixed(2)}`);

  const shippingRow = document.getElementById('shipping-row');
  if (shippingRow) shippingRow.className = `sum-row${shipping === 0 ? ' free' : ''}`;

  const freeNote = document.getElementById('free-shipping-note');
  if (freeNote) {
    if (sub >= STORE.freeShippingThreshold) {
      freeNote.textContent = '✓ You qualify for free shipping!';
      freeNote.style.color = 'var(--green)';
    } else {
      const diff = (STORE.freeShippingThreshold - sub).toFixed(2);
      freeNote.textContent = `Spend A$${diff} more for FREE shipping!`;
      freeNote.style.color = 'var(--text-light)';
    }
  }
}

function setDonation(amount) {
  selectedDonation = amount;
  document.querySelectorAll('.don-pill').forEach(b => {
    b.classList.toggle('active', parseFloat(b.dataset.amt) === amount);
  });
  renderCart();
}

function triggerReveal() {
  setTimeout(() => {
    document.querySelectorAll('.reveal:not(.visible)').forEach(el => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight) el.classList.add('visible');
    });
  }, 60);
}

window.addEventListener('scroll', triggerReveal, { passive: true });

// ── Contact form ──
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    Toast.show('Message sent! We\'ll reply within 24 hours. 🙏');
    contactForm.reset();
  });
}

// ── Newsletter ──
const nlForm = document.getElementById('nl-form');
if (nlForm) {
  nlForm.addEventListener('submit', e => {
    e.preventDefault();
    Toast.show('Thank you for subscribing! Hare Krishna 🙏');
    nlForm.reset();
  });
}
