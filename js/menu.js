/*
   Uchrashuv Restaurant - Dynamic Menu Engine
   Stores catalog items and coordinates category filters, searching, and detail popups.
*/

// 1. Menu Database with Portable Relative Product Images
const menuItems = [
    // Fast Food Category
    {
        id: 'ff_1',
        name: 'Uchrashuv Burger Premium',
        category: 'fastfood',
        price: 38000,
        emoji: '🍔',
        img: 'assets/burger.png',
        desc: 'Mavsumiy eng yangi mol go\'shti, maxsus shirin sous, yangi tayyorlangan bulochka, pomidor, tuzlangan bodring va Chedder pishlog\'i.'
    },
    {
        id: 'ff_2',
        name: 'Lavash Klassik (Tovuqli)',
        category: 'fastfood',
        price: 32000,
        emoji: '🌯',
        img: 'assets/burger.png', // Fallback to burger
        desc: 'Yupqa lavash xamiri ichida shirali gril tovuq go\'shti, chipslar, pomidor va bodring bo\'laklari, mayonezli maxsus sous.'
    },
    {
        id: 'ff_3',
        name: 'Pitsa Pepperoni',
        category: 'fastfood',
        price: 75000,
        emoji: '🍕',
        img: 'assets/pizza.png',
        desc: 'Italyancha yupqa xamir, boyitilgan pomidor sousi, ko\'p miqdorda Mozzarella pishlog\'i va dudlangan Pepperoni kolbasasi.'
    },
    {
        id: 'ff_4',
        name: 'Hot-Dog Korolevskiy',
        category: 'fastfood',
        price: 24000,
        emoji: '🌭',
        desc: 'Katta sosiska, yangi pishirilgan uzun bulochka, koreyscha sabzi, ketchup, mayonez va qarsilloq piyoz chiplari.'
    },
    {
        id: 'ff_5',
        name: 'Kartoshka Fri (Katta)',
        category: 'fastfood',
        price: 18000,
        emoji: '🍟',
        desc: 'Oltinrang tusda pishirilgan qarsilloq va yumshoq kartoshka bo\'laklari, maxsus ziravorlar va pomidorli ketchup bilan.'
    },
    {
        id: 'ff_6',
        name: 'Klab Sendvich',
        category: 'fastfood',
        price: 34000,
        emoji: '🥪',
        desc: 'Uch qavatli tost non, kurka go\'shti, pishloq, kurka go\'shtidan bekon, tuxum va salat barglari.'
    },

    // Mojito & Drinks
    {
        id: 'dr_1',
        name: 'Mohito Klassik (L)',
        category: 'mojito',
        price: 20000,
        emoji: '🍹',
        img: 'assets/mojito.png',
        desc: 'Tetiklashtiruvchi laym sharbati, yalpiz barglari, shakar siropi, ko\'p miqdorda muz va gazlangan laym suvi.'
    },
    {
        id: 'dr_2',
        name: 'Mohito Qulupnayli (L)',
        category: 'mojito',
        price: 22000,
        emoji: '🍓',
        img: 'assets/mojito.png',
        desc: 'Yangi yalpiz, laym, qulupnay sharbati, qulupnayli premium sirop va shirin muz bo\'laklari.'
    },
    {
        id: 'dr_3',
        name: 'Mohito Moviy Okean (Blue Curacao)',
        category: 'mojito',
        price: 22000,
        emoji: '🍹',
        img: 'assets/mojito.png',
        desc: 'Blue Curacao siropi, laym, yalpiz, shakar siropi va muzdek sprite bilan ajoyib kombinatsiya.'
    },
    {
        id: 'dr_4',
        name: 'Coca-Cola (0.5L)',
        category: 'mojito',
        price: 8000,
        emoji: '🥤',
        desc: 'Klassik muzdek gazlangan ichimlik original ta\'mda.'
    },
    {
        id: 'dr_5',
        name: 'Fanta Orange (0.5L)',
        category: 'mojito',
        price: 8000,
        emoji: '🥤',
        desc: 'Muzdek tetiklantiruvchi apelsin ta\'mli gazlangan ichimlik.'
    },

    // Desserts
    {
        id: 'ds_1',
        name: 'San Sebastian Cheesecake',
        category: 'dessert',
        price: 30000,
        emoji: '🍰',
        img: 'assets/cheesecake.png',
        desc: 'Ispancha uslubdagi mayin qaymoqli pishloqli desert, ustki qismi biroz kuydirilgan va ichi o\'ta yumshoq.'
    },
    {
        id: 'ds_2',
        name: 'Shokoladli Lava Cake (Fondant)',
        category: 'dessert',
        price: 28000,
        emoji: '🧁',
        desc: 'Issiq shokoladli keks, ichidan suyuq shokolad oqib chiqadi. Yonida bir koptok vanilli muzqaymoq bilan birga beriladi.'
    },
    {
        id: 'ds_3',
        name: 'Asalli Medovik Krujka',
        category: 'dessert',
        price: 24000,
        emoji: '🍰',
        desc: 'Tabiiy tog\' asalidan tayyorlangan mayin xamir qavatlari, smetanali va quyultirilgan sutli kremlar bilan uyg\'unlikda.'
    },
    {
        id: 'ds_4',
        name: 'Belgiya Vafli Shokoladli',
        category: 'dessert',
        price: 26000,
        emoji: '🧇',
        desc: 'Yumshoq Belgiya vaflisi, ustida Nutella shokoladi, banan bo\'laklari va qulupnay mevalari bilan bezatilgan.'
    },

    // Ice Creams
    {
        id: 'ic_1',
        name: 'Vanilli Muzqaymoq Klassik',
        category: 'icecream',
        price: 15000,
        emoji: '🍨',
        img: 'assets/icecream.png',
        desc: 'Tabiiy sut va qaymoqdan tayyorlangan klassik vanil ta\'mli muzqaymoq shariklari.'
    },
    {
        id: 'ic_2',
        name: 'Shokoladli Gelato Muzqaymoq',
        category: 'icecream',
        price: 16000,
        emoji: '🍫',
        img: 'assets/icecream.png',
        desc: 'Kakao kukunli shokolad bo\'lakchalari solingan o\'ta quyuq va mayin italyancha muzqaymoq.'
    },
    {
        id: 'ic_3',
        name: 'Mevali Assorti Muzqaymoq',
        category: 'icecream',
        price: 18000,
        emoji: '🍦',
        desc: 'Qulupnay, kivi va banan ta\'midagi muzqaymoq shariklari to\'plami, ustidan mevali sirop quyilgan.'
    },
    {
        id: 'ic_4',
        name: 'Uchrashuv Royal Shoxona Muzqaymoq',
        category: 'icecream',
        price: 25000,
        emoji: '🍧',
        img: 'assets/icecream.png',
        desc: 'Maxsus shisha idishda bir necha xil muzqaymoq, yong\'oqlar, shokolad qirindilari, va gofrli pechene bilan maxsus bezak.'
    }
];

// 2. Active States
let currentFilter = 'all';
let searchQuery = '';
let activeModalItem = null;

// 3. Elements Selection
const productsGrid = document.getElementById('menu-products-grid');
const noResultsMsg = document.getElementById('no-results-msg');
const searchInput = document.getElementById('menu-search-input');
const categoryButtons = document.querySelectorAll('.cat-btn');

// Detail Modal Elements
const detailModal = document.getElementById('product-detail-modal');
const modalCloseBtn = document.getElementById('modal-close-btn');
const modalCloseActionBtn = document.getElementById('modal-close-action-btn');
const modalImg = document.getElementById('modal-product-img');
const modalTitle = document.getElementById('modal-product-title');
const modalPrice = document.getElementById('modal-product-price');
const modalDesc = document.getElementById('modal-product-description');
const modalAddBtn = document.getElementById('modal-add-to-cart-btn');

// 4. Initial Render
document.addEventListener('DOMContentLoaded', () => {
    renderMenu();
    setupEventListeners();
});

// 5. Render Menu function
function renderMenu() {
    if (!productsGrid) return;
    
    // Filter logic
    const filtered = menuItems.filter(item => {
        const matchesCategory = currentFilter === 'all' || item.category === currentFilter;
        const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                              item.desc.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });
    
    // Show/Hide no results msg
    if (filtered.length === 0) {
        productsGrid.innerHTML = '';
        noResultsMsg.style.display = 'block';
        return;
    } else {
        noResultsMsg.style.display = 'none';
    }
    
    // Build grids HTML supporting real images
    productsGrid.innerHTML = filtered.map(item => {
        let visualContent = '';
        if (item.img) {
            visualContent = `<img src="${item.img}" class="menu-card-img-src" alt="${item.name}">`;
        } else {
            visualContent = `<span style="font-size: 4.5rem; user-select: none;">${item.emoji}</span>`;
        }
        
        return `
            <div class="glass-card menu-card animate-fade" style="cursor: pointer;" onclick="openProductDetail('${item.id}')">
                <div class="menu-card-img" style="background: linear-gradient(135deg, rgba(255,255,255,0.02), rgba(0,0,0,0.3)); display: flex; align-items: center; justify-content: center; overflow: hidden; position: relative;">
                    ${visualContent}
                </div>
                <div class="menu-card-body">
                    <div class="menu-card-meta">
                        <h3 class="menu-card-title">${item.name}</h3>
                        <p class="menu-card-desc">${item.desc}</p>
                    </div>
                    <div class="menu-card-footer" onclick="event.stopPropagation()">
                        <span class="cart-item-price">${formatPrice(item.price)} UZS</span>
                        <button class="btn btn-primary btn-sm" onclick="addToCart('${item.id}', '${item.name}', ${item.price}, '${item.emoji}', '${item.category}')">
                            <span>+</span>
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// 6. Helpers
function formatPrice(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

// 7. Event Listeners
function setupEventListeners() {
    // Search input
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            searchQuery = e.target.value;
            renderMenu();
        });
    }
    
    // Category tabs
    categoryButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            categoryButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.getAttribute('data-category');
            renderMenu();
        });
    });
    
    // Modal controls
    if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
    if (modalCloseActionBtn) modalCloseActionBtn.addEventListener('click', closeModal);
    
    // Close modal when clicking outer backdrop
    if (detailModal) {
        detailModal.addEventListener('click', (e) => {
            if (e.target === detailModal) {
                closeModal();
            }
        });
    }
    
    // Modal Add button
    if (modalAddBtn) {
        modalAddBtn.addEventListener('click', () => {
            if (activeModalItem) {
                addToCart(
                    activeModalItem.id, 
                    activeModalItem.name, 
                    activeModalItem.price, 
                    activeModalItem.emoji, 
                    activeModalItem.category
                );
                closeModal();
            }
        });
    }
}

// 8. Modal Actions
window.openProductDetail = function(id) {
    const item = menuItems.find(i => i.id === id);
    if (!item) return;
    
    activeModalItem = item;
    
    if (item.img) {
        modalImg.innerHTML = `<img src="${item.img}" style="width: 100%; height: 100%; object-fit: cover; border-radius: 12px;">`;
    } else {
        modalImg.innerHTML = `<span style="font-size: 5rem;">${item.emoji}</span>`;
    }
    
    modalTitle.textContent = item.name;
    modalPrice.textContent = `${formatPrice(item.price)} UZS`;
    modalDesc.textContent = item.desc;
    
    detailModal.classList.add('open');
};

function closeModal() {
    if (detailModal) {
        detailModal.classList.remove('open');
        activeModalItem = null;
    }
}
