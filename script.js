const pages = {
    home: `
        <section class="hero">
            <h1>Elegancia Atemporal</h1>
            <p>Nueva Colección Primavera/Verano</p>
        </section>
    `,
    collection: `
        <section class="grid-layout">
            <div class="card"><h3>Alta Costura</h3><p>Vestidos de gala</p></div>
            <div class="card"><h3>Prêt-à-porter</h3><p>Urbano y chic</p></div>
            <div class="card"><h3>Accesorios</h3><p>Piel y oro</p></div>
        </section>
    `,
    runway: `
        <section style="padding: 5%">
            <h2>Pasarela Milán 2026</h2>
            <div class="runway-container" style="overflow:hidden; margin-top:20px;">
                <img src="https://images.unsplash.com/photo-1539109132304-39155021899a?auto=format&fit=crop&w=800&q=80" class="runway-img" alt="Modelo pasarela">
            </div>
            <p>Interacción: Pasa el cursor sobre la imagen para la animación.</p>
        </section>
    `,
    catalog:`
    <section class="max-w-7xl mx-auto px-8 py-12 animate-fade-up">
        <h2 class="text-4xl font-serif text-center mb-10">Explorar Vestidos</h2>
        
        <div class="flex justify-center space-x-4 mb-12">
            <button onclick="filterDress('Todas')" class="filter-btn active-filter border-b-2 border-black px-4 py-2">Todas</button>
            <button onclick="filterDress('Vogue')" class="filter-btn text-gray-400 hover:text-black transition px-4 py-2">Vogue</button>
            <button onclick="filterDress('Élan')" class="filter-btn text-gray-400 hover:text-black transition px-4 py-2">Élan</button>
            <button onclick="filterDress('Zara')" class="filter-btn text-gray-400 hover:text-black transition px-4 py-2">Zara</button>
        </div>

        <div id="dress-grid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            ${renderDressCards(vestidos)}
        </div>
    </section>
`
};

const vestidos = [
    { nombre: "Vestido de Seda Minimal", marca: "Vogue", precio: "250€", img: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=400" },
    { nombre: "Gala Nocturna", marca: "Élan", precio: "480€", img: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=400" },
    { nombre: "Boho Chic", marca: "Zara", precio: "89€", img: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=400" },
    { nombre: "Estructura Moderna", marca: "Vogue", precio: "320€", img: "https://images.unsplash.com/photo-1539008835270-38148e235069?auto=format&fit=crop&w=400" },
    { nombre: "Lino Veraniego", marca: "Zara", precio: "65€", img: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=400" },
    { nombre: "Corte Imperial", marca: "Élan", precio: "550€", img: "https://images.unsplash.com/photo-1518732714860-b62714ce0c59?auto=format&fit=crop&w=400" },
    { marca: 'Chanel', nombre: 'Vestido Tweed Clásico', precio: '2.500€', img: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=400' },
    { marca: 'Dior', nombre: 'Tulle Evening Gown', precio: '3.800€', img: 'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=400' },
    { marca: 'Prada', nombre: 'Minimalist Black', precio: '1.900€', img: 'https://images.unsplash.com/photo-1539008835279-434698305001?auto=format&fit=crop&w=400' },
    { marca: 'Chanel', nombre: 'Silk Summer Bloom', precio: '2.100€', img: 'https://images.unsplash.com/photo-1572804013307-a9a111984275?auto=format&fit=crop&w=400' },
    { marca: 'Dior', nombre: 'Bar Suit Vision', precio: '4.200€', img: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=400' },
];


function changePage(pageKey) {
    const main = document.getElementById('main-content');

    // Efecto de transición simple
    main.style.opacity = 0;

    setTimeout(() => {
        main.innerHTML = pages[pageKey];
        main.style.opacity = 1;
    }, 300);
}