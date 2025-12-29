// --- DATA ---
interface Product {
    id: number;
    name: string;
    cat: string;
    price: number;
    oldPrice: number;
    sizes: string[];
    img: string;
    desc: string;
}

const PRODUCTS: Product[] = [
    { 
        id: 1, 
        name: "VYRO Tech Set 2025 – Black", 
        cat: "men sets", 
        price: 899, 
        oldPrice: 1199, 
        sizes: ["S","M","L","XL","XXL"], 
        img: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=1400", 
        desc: "Le best-seller 2025. Coupe athlétique, tissu respirant haute densité. Idéal pour un look urbain propre." 
    },
    { 
        id: 2, 
        name: "VYRO Tech Set 2025 – Grey", 
        cat: "men sets", 
        price: 899, 
        oldPrice: 1199, 
        sizes: ["S","M","L","XL","XXL"], 
        img: "https://images.unsplash.com/photo-1516259762381-22954d7d3ad2?auto=format&fit=crop&q=80&w=1400", 
        desc: "Couleur Gris Anthracite. Confort thermique optimisé pour toutes les saisons." 
    },
    { 
        id: 3, 
        name: "VYRO Tech Jacket – Black", 
        cat: "men", 
        price: 699, 
        oldPrice: 899, 
        sizes: ["S","M","L","XL","XXL"], 
        img: "https://images.unsplash.com/photo-1604644401890-0bd678c83788?auto=format&fit=crop&q=80&w=1400", 
        desc: "Veste légère tech-fleece style. Fermetures éclair scellées, déperlant." 
    },
    { 
        id: 4, 
        name: "VYRO TN-Style Runner – Triple Black", 
        cat: "men runners", 
        price: 999, 
        oldPrice: 1399, 
        sizes: ["40","41","42","43","44","45"], 
        img: "https://images.unsplash.com/photo-1605348532760-6753d2c43329?auto=format&fit=crop&q=80&w=1400", 
        desc: "Design iconique avec coussins d'air visibles. Confort exceptionnel et durabilité." 
    },
    { 
        id: 5, 
        name: "VYRO TN-Style Runner – Grey/Volt", 
        cat: "men runners", 
        price: 999, 
        oldPrice: 1399, 
        sizes: ["40","41","42","43","44","45"], 
        img: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&q=80&w=1400", 
        desc: "Colorway Grey avec accents Volt. Look futuriste." 
    },
    { 
        id: 6, 
        name: "VYRO Cap Premium – Black", 
        cat: "men acc", 
        price: 149, 
        oldPrice: 199, 
        sizes: ["One Size"], 
        img: "https://images.unsplash.com/photo-1576850629432-10a1c52869e9?auto=format&fit=crop&q=80&w=1400", 
        desc: "Casquette structurée, logo brodé ton sur ton." 
    },
    { 
        id: 7, 
        name: "VYRO Tech Set Women – Black", 
        cat: "women sets", 
        price: 849, 
        oldPrice: 1099, 
        sizes: ["XS","S","M","L","XL"], 
        img: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&q=80&w=1400", 
        desc: "Coupe cintrée cropped. Confortable et stylé." 
    },
    { 
        id: 8, 
        name: "VYRO Tech Set Women – Cream", 
        cat: "women sets", 
        price: 849, 
        oldPrice: 1099, 
        sizes: ["XS","S","M","L","XL"], 
        img: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=1400", 
        desc: "Couleur crème premium. Finition douce." 
    },
    { 
        id: 9, 
        name: "VYRO Tech Jacket Women – Black", 
        cat: "women", 
        price: 699, 
        oldPrice: 899, 
        sizes: ["XS","S","M","L","XL"], 
        img: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=1400", 
        desc: "Veste tech cintrée pour femme." 
    },
    { 
        id: 10, 
        name: "VYRO TN-Style Runner W – White/Beige", 
        cat: "women runners", 
        price: 999, 
        oldPrice: 1399, 
        sizes: ["36","37","38","39","40","41"], 
        img: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&q=80&w=1400", 
        desc: "Runner premium pour femme, élégant et robuste." 
    },
    { 
        id: 11, 
        name: "VYRO Sunglasses – Jet Black", 
        cat: "women acc", 
        price: 199, 
        oldPrice: 299, 
        sizes: ["One Size"], 
        img: "https://images.unsplash.com/photo-1511499767390-903390e6fbc4?auto=format&fit=crop&q=80&w=1400", 
        desc: "Protection UV400, monture premium noire." 
    },
    { 
        id: 12, 
        name: "VYRO Perfume – Noir Fresh 100ml", 
        cat: "women acc", 
        price: 249, 
        oldPrice: 349, 
        sizes: ["100ml"], 
        img: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=1400", 
        desc: "Notes de tête fraîches, fond boisé. Tenue longue durée." 
    }
];

const REVIEWS = [
    { name: "Youssef", city: "Casablanca", text: "Top qualité, le tech set est incroyable. Livraison en 24h.", rating: 5 },
    { name: "Salma", city: "Rabat", text: "Meilleur achat streetwear de l'année. Les TN sont super confortables.", rating: 5 },
    { name: "Omar", city: "Marrakech", text: "Service client au top via WhatsApp. Je recommande VYRO.", rating: 4 },
    { name: "Khadija", city: "Tanger", text: "Joli design, la taille M me va parfaitement.", rating: 5 },
    { name: "Amine", city: "Agadir", text: "Bonne qualité du tissu. C'est du solide.", rating: 5 }
];

const CITIES = ["Casablanca", "Rabat", "Marrakech", "Tanger", "Agadir", "Fès", "Meknès", "Oujda", "Kénitra", "Tétouan"];
const NAMES = ["Ahmed", "Mehdi", "Ismail", "Sara", "Nabil", "Hassan", "Zineb", "Hicham", "Fatima", "Rachid"];

// --- STATE ---
interface CartItem {
    cartId: number;
    id: number;
    name: string;
    price: number;
    img: string;
    size: string;
    qty: number;
}

let cart: CartItem[] = JSON.parse(localStorage.getItem('vyro_cart') || '[]');
let selectedProduct: Product | null = null;
let selectedSize: string | null = null;
let currentQty: number = 1;

// --- DOM ELEMENTS ---
document.addEventListener('DOMContentLoaded', () => {
    init();
    
    // Global Event Listeners
    document.getElementById('cart-trigger-btn')?.addEventListener('click', () => toggleCart());
    document.getElementById('cart-close-btn')?.addEventListener('click', () => toggleCart());
    document.getElementById('modal-close-btn')?.addEventListener('click', () => closeModal());
    document.getElementById('qty-minus')?.addEventListener('click', () => changeQty(-1));
    document.getElementById('qty-plus')?.addEventListener('click', () => changeQty(1));
    document.getElementById('add-to-cart-btn')?.addEventListener('click', () => addToCart());
    document.getElementById('btn-checkout-start')?.addEventListener('click', () => startCheckout());
    document.getElementById('btn-place-order')?.addEventListener('click', () => placeOrder());
    
    // Category Filters
    document.getElementById('filter-chips')?.addEventListener('click', (e) => {
        const target = e.target as HTMLElement;
        if (target.classList.contains('filter-chip')) {
            const filter = target.getAttribute('data-filter') || 'all';
            filterProducts(filter, target);
        }
    });
});

function init() {
    renderProducts('all');
    renderReviews();
    updateCartUI();
    startNotificationCycle();
}

function renderProducts(filter: string) {
    const grid = document.getElementById('product-list');
    if (!grid) return;
    grid.innerHTML = '';
    
    const filtered = filter === 'all' 
        ? PRODUCTS 
        : PRODUCTS.filter(p => p.cat.includes(filter));

    filtered.forEach(p => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.onclick = () => openModal(p);
        card.innerHTML = `
            <div class="card-badges">
                <span class="badge badge-discount">-${Math.round((1 - p.price/p.oldPrice)*100)}%</span>
                ${p.id < 5 ? '<span class="badge badge-new">BEST SELLER</span>' : ''}
            </div>
            <img src="${p.img}" alt="${p.name}" class="product-img" loading="lazy">
            <div class="product-info">
                <h3 class="product-title">${p.name}</h3>
                <div class="price-row">
                    <span class="current-price">${p.price} DH</span>
                    <span class="old-price">${p.oldPrice} DH</span>
                </div>
                <button class="btn btn-outline btn-full" style="padding: 10px; font-size: 13px;">VOIR DÉTAILS</button>
            </div>
        `;
        grid.appendChild(card);
    });
}

function filterProducts(cat: string, el: HTMLElement) {
    document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
    el.classList.add('active');
    renderProducts(cat);
}

function renderReviews() {
    const list = document.getElementById('reviews-list');
    if (!list) return;
    list.innerHTML = REVIEWS.map(r => `
        <div class="review-card">
            <div class="review-header">
                <strong>${r.name} (${r.city})</strong>
                <div class="stars">${'★'.repeat(r.rating)}</div>
            </div>
            <p style="font-size:14px; color:var(--muted)">"${r.text}"</p>
        </div>
    `).join('');
}

// --- MODAL LOGIC ---
function openModal(p: Product) {
    selectedProduct = p;
    selectedSize = p.sizes[0];
    currentQty = 1;
    
    const img = document.getElementById('modal-img') as HTMLImageElement;
    const title = document.getElementById('modal-title');
    const price = document.getElementById('modal-price');
    const oldPrice = document.getElementById('modal-old-price');
    const desc = document.getElementById('modal-desc');
    const qty = document.getElementById('modal-qty');
    const sizes = document.getElementById('modal-sizes');

    if (img) img.src = p.img;
    if (title) title.innerText = p.name;
    if (price) price.innerText = p.price + ' DH';
    if (oldPrice) oldPrice.innerText = p.oldPrice + ' DH';
    if (desc) desc.innerText = p.desc;
    if (qty) qty.innerText = currentQty.toString();

    if (sizes) {
        sizes.innerHTML = p.sizes.map(s => `
            <div class="option ${s === selectedSize ? 'active' : ''}">${s}</div>
        `).join('');
        
        sizes.querySelectorAll('.option').forEach(opt => {
            opt.addEventListener('click', (e) => {
                const target = e.target as HTMLElement;
                selectedSize = target.innerText;
                sizes.querySelectorAll('.option').forEach(o => o.classList.remove('active'));
                target.classList.add('active');
            });
        });
    }

    const modal = document.getElementById('product-modal');
    if (modal) modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('product-modal');
    if (modal) modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

function changeQty(diff: number) {
    currentQty = Math.max(1, currentQty + diff);
    const qty = document.getElementById('modal-qty');
    if (qty) qty.innerText = currentQty.toString();
}

// --- CART LOGIC ---
function addToCart() {
    if (!selectedProduct || !selectedSize) return;

    const item: CartItem = {
        cartId: Date.now(),
        id: selectedProduct.id,
        name: selectedProduct.name,
        price: selectedProduct.price,
        img: selectedProduct.img,
        size: selectedSize,
        qty: currentQty
    };

    cart.push(item);
    saveCart();
    updateCartUI();
    closeModal();
    toggleCart(true);
}

function saveCart() {
    localStorage.setItem('vyro_cart', JSON.stringify(cart));
}

function updateCartUI() {
    const container = document.getElementById('cart-items-container');
    const countEl = document.getElementById('cart-count');
    const countTitle = document.getElementById('cart-count-title');
    
    if (countEl) countEl.innerText = cart.length.toString();
    if (countTitle) countTitle.innerText = cart.length.toString();

    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = '<p style="text-align:center; padding:40px 0; color:var(--muted)">Votre panier est vide.</p>';
    } else {
        container.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.img}" class="cart-item-img">
                <div class="cart-item-info">
                    <div class="cart-item-title">${item.name}</div>
                    <div class="cart-item-meta">Taille: ${item.size} | Qte: ${item.qty}</div>
                    <div class="cart-item-price">${item.price * item.qty} DH</div>
                </div>
                <div style="cursor:pointer; color:#ff4d4d" class="remove-item" data-id="${item.cartId}">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                </div>
            </div>
        `).join('');

        container.querySelectorAll('.remove-item').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(btn.getAttribute('data-id') || '0');
                removeFromCart(id);
            });
        });
    }

    calculateTotal();
}

function calculateTotal() {
    let subtotal = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
    let discount = 0;

    if (cart.length >= 2) discount = subtotal * 0.10; 
    
    const hasSet = cart.some(i => i.name.toLowerCase().includes('set'));
    const hasRunner = cart.some(i => i.name.toLowerCase().includes('runner'));
    if (hasSet && hasRunner) {
        discount = Math.max(discount, subtotal * 0.15);
    }

    const total = subtotal - discount;
    
    const subtotalEl = document.getElementById('cart-subtotal');
    const totalEl = document.getElementById('cart-total');
    if (subtotalEl) subtotalEl.innerText = subtotal + ' DH';
    if (totalEl) totalEl.innerText = Math.round(total) + ' DH';
}

function removeFromCart(cartId: number) {
    cart = cart.filter(i => i.cartId !== cartId);
    saveCart();
    updateCartUI();
}

function toggleCart(forceOpen: boolean = false) {
    const drawer = document.getElementById('cart-drawer');
    if (!drawer) return;

    if (forceOpen) drawer.classList.add('open');
    else drawer.classList.toggle('open');
    
    if (!drawer.classList.contains('open')) {
        resetCartDrawer();
    }
}

function resetCartDrawer() {
    const sections = ['checkout-section', 'success-screen'];
    sections.forEach(s => {
        const el = document.getElementById(s);
        if (el) el.style.display = 'none';
    });
    
    const items = document.getElementById('cart-items-container');
    const footer = document.getElementById('cart-footer');
    const checkoutBtn = document.getElementById('btn-checkout-start');
    const orderBtn = document.getElementById('btn-place-order');

    if (items) items.style.display = 'block';
    if (footer) footer.style.display = 'block';
    if (checkoutBtn) checkoutBtn.style.display = 'block';
    if (orderBtn) orderBtn.style.display = 'none';
}

// --- CHECKOUT LOGIC ---
function startCheckout() {
    if (cart.length === 0) return alert("Votre panier est vide.");
    
    const items = document.getElementById('cart-items-container');
    const checkout = document.getElementById('checkout-section');
    const startBtn = document.getElementById('btn-checkout-start');
    const placeBtn = document.getElementById('btn-place-order');

    if (items) items.style.display = 'none';
    if (checkout) checkout.style.display = 'block';
    if (startBtn) startBtn.style.display = 'none';
    if (placeBtn) placeBtn.style.display = 'block';
}

function placeOrder() {
    const nameInput = document.getElementById('checkout-name') as HTMLInputElement;
    const phoneInput = document.getElementById('checkout-phone') as HTMLInputElement;
    const citySelect = document.getElementById('checkout-city') as HTMLSelectElement;
    const addressArea = document.getElementById('checkout-address') as HTMLTextAreaElement;

    const name = nameInput.value.trim();
    const phone = phoneInput.value.trim();
    const city = citySelect.value;
    const address = addressArea.value.trim();

    if (!name || !phone || !address) {
        return alert("Veuillez remplir tous les champs.");
    }

    const phoneRegex = /^(?:(?:\+212)|0)[5-7]\d{8}$/;
    const cleanPhone = phone.replace(/\s/g, '');
    if (!phoneRegex.test(cleanPhone)) {
        return alert("Numéro de téléphone invalide (Ex: 0612345678)");
    }

    const orderId = Math.floor(10000 + Math.random() * 90000);
    const total = document.getElementById('cart-total')?.innerText || '0 DH';

    const orderPayload = {
        orderId,
        customer: { name, phone: cleanPhone, city, address },
        items: cart,
        total: total,
        timestamp: new Date().toISOString()
    };

    console.log("ORDER PLACED:", JSON.stringify(orderPayload, null, 2));

    const checkout = document.getElementById('checkout-section');
    const footer = document.getElementById('cart-footer');
    const success = document.getElementById('success-screen');
    const orderIdEl = document.getElementById('order-id');
    const waBtn = document.getElementById('wa-confirm-btn') as HTMLAnchorElement;

    if (checkout) checkout.style.display = 'none';
    if (footer) footer.style.display = 'none';
    if (success) success.style.display = 'block';
    if (orderIdEl) orderIdEl.innerText = orderId.toString();

    let waMsg = `Salam VYRO! Je confirme ma commande #${orderId}.\n\nNom: ${name}\nTotal: ${total}\nArticle(s): ${cart.map(i => i.name + ' (' + i.size + ')').join(', ')}`;
    if (waBtn) waBtn.href = `https://wa.me/212600000000?text=${encodeURIComponent(waMsg)}`;

    cart = [];
    saveCart();
    updateCartUI();
}

// --- UI EXTRAS ---
function startNotificationCycle() {
    const notif = document.getElementById('notif');
    const notifName = document.getElementById('notif-name');
    const notifCity = document.getElementById('notif-city');
    const notifItem = document.getElementById('notif-item');

    setInterval(() => {
        const name = NAMES[Math.floor(Math.random() * NAMES.length)];
        const city = CITIES[Math.floor(Math.random() * CITIES.length)];
        const item = PRODUCTS[Math.floor(Math.random() * 5)].name;
        
        if (notifName) notifName.innerText = name;
        if (notifCity) notifCity.innerText = city;
        if (notifItem) notifItem.innerText = item;
        
        if (notif) {
            notif.classList.add('show');
            setTimeout(() => notif.classList.remove('show'), 4000);
        }
    }, 12000);
}