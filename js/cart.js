const Cart = {
  _key: 'hkds-cart',

  get items() {
    return JSON.parse(localStorage.getItem(this._key) || '[]');
  },

  set items(val) {
    localStorage.setItem(this._key, JSON.stringify(val));
  },

  add(productId) {
    const product = STORE.products.find(p => p.id === productId);
    if (!product) return;
    const items = this.items;
    const existing = items.find(i => i.id === productId);
    if (existing) {
      existing.qty++;
    } else {
      items.push({ id: productId, qty: 1 });
    }
    this.items = items;
    this._updateBadge();
    Toast.show(`${product.name} added to cart! 🛒`);
  },

  remove(productId) {
    this.items = this.items.filter(i => i.id !== productId);
    this._updateBadge();
    if (typeof renderCart === 'function') renderCart();
  },

  setQty(productId, qty) {
    if (qty < 1) { this.remove(productId); return; }
    const items = this.items;
    const item = items.find(i => i.id === productId);
    if (item) item.qty = qty;
    this.items = items;
    this._updateBadge();
    if (typeof renderCart === 'function') renderCart();
  },

  subtotal() {
    return this.items.reduce((sum, i) => {
      const p = STORE.products.find(x => x.id === i.id);
      return sum + (p ? p.price * i.qty : 0);
    }, 0);
  },

  count() {
    return this.items.reduce((sum, i) => sum + i.qty, 0);
  },

  _updateBadge() {
    const count = this.count();
    document.querySelectorAll('.cart-badge').forEach(b => {
      b.textContent = count;
      b.classList.toggle('show', count > 0);
    });
  },

  init() {
    this._updateBadge();
  }
};

const Toast = {
  show(msg) {
    document.querySelectorAll('.toast').forEach(t => t.remove());
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = `<span>✓</span><span>${msg}</span>`;
    document.body.appendChild(el);
    setTimeout(() => el.classList.add('show'), 10);
    setTimeout(() => {
      el.classList.remove('show');
      setTimeout(() => el.remove(), 400);
    }, 3000);
  }
};

document.addEventListener('DOMContentLoaded', () => Cart.init());
