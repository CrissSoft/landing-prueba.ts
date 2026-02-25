"use strict";
// landing.ts - Código TypeScript para la landing de venta de zapatos
const products = [
    { id: 1, name: 'Zapatillas Urbanas', price: 50000, img: 'https://via.placeholder.com/300x200?text=Zapatillas+Urbanas', description: 'Cómodas y ligeras para uso diario.' },
    { id: 2, name: 'Botines Clásicos', price: 60000, img: 'https://via.placeholder.com/300x200?text=Botines+Cl%C3%A1sicos', description: 'Elegantes, perfectos para oficina.' },
    { id: 3, name: 'Deportivas RunPro', price: 74000, img: 'https://via.placeholder.com/300x200?text=Deportivas+RunPro', description: 'Soporte y amortiguación para correr.' }
];
function formatPrice(n) {
    return n.toLocaleString('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 });

}
function createHero() {
    const hero = document.createElement('header');
    hero.className = 'hero';
    hero.innerHTML = `
		<div class="hero-inner">
			<h1>Gran Venta en Zapatos.com</h1>
			<p>Los mejores estilos, descuentos por tiempo limitado.</p>
			<div class="cta-row">
				<a class="btn primary" href="https://zapatos.com" target="_blank">Visitar Zapatos.com</a>
				<button id="open-offer" class="btn outline">Ver Ofertas</button>
			</div>
		</div>
	`;
    return hero;
}
function createProductCard(p) {
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `
		<img src="${p.img}" alt="${p.name}"/>
		<div class="card-body">
			<h3>${p.name}</h3>
			<p class="desc">${p.description}</p>
			<div class="card-footer">
				<strong>${formatPrice(p.price)}</strong>
				<button class="btn buy" data-id="${p.id}">Comprar</button>
			</div>
		</div>
	`;
    return card;
}
function renderProducts(container) {
    const grid = document.createElement('section');
    grid.className = 'products-grid';
    products.forEach(p => grid.appendChild(createProductCard(p)));
    container.appendChild(grid);
}
function showToast(message) {
    const t = document.createElement('div');
    t.className = 'toast';
    t.textContent = message;
    document.body.appendChild(t);
    setTimeout(() => t.classList.add('visible'), 10);
    setTimeout(() => t.classList.remove('visible'), 2500);
    setTimeout(() => t.remove(), 3000);
}
function wireEvents() {
    document.addEventListener('click', (e) => {
        const target = e.target;
        if (target && target.matches('.btn.buy')) {
            const id = Number(target.getAttribute('data-id'));
            const p = products.find(x => x.id === id);
            if (p)
                showToast(`Añadido al carrito: ${p.name}`);
        }
    });
    const offerBtn = document.getElementById('open-offer');
    if (offerBtn) {
        offerBtn.addEventListener('click', () => {
            const el = document.querySelector('.products-grid');
            if (el)
                el.scrollIntoView({ behavior: 'smooth' });
        });
    }
}
function mount() {
    const root = document.getElementById('app');
    if (!root)
        return;
    root.appendChild(createHero());
    renderProducts(root);
    wireEvents();
}
document.addEventListener('DOMContentLoaded', mount);
