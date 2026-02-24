// Restaurant Data Schema injected directly into the frontend tool logic
const restaurantData = {
    name: "Aura",
    description: "Modern mutfağı yeniden tanımlıyoruz.",
    menu_categories: [
        {
            category_name: "Başlangıçlar",
            items: [
                { name: "Deniztarağı Crudo", description: "Kan portakalı, rezene, acı biber yağı", price: "420₺" },
                { name: "Trüflü Arancini", description: "Yabani mantar, parmesan köpüğü", price: "350₺" },
                { name: "Dana Tartar", description: "Bıldırcın yumurtası, kapari, kızarmış brioche", price: "480₺" }
            ]
        },
        {
            category_name: "Ana Yemekler",
            items: [
                { name: "Wagyu Antrikot", description: "Patates püresi, közlenmiş kuşkonmaz, ilik sosu", price: "1850₺" },
                { name: "Tavada Pisi Balığı", description: "Safranlı beurre blanc, pırasa fondü", price: "850₺" },
                { name: "Ördek Göğsü", description: "Kiraz gastrique, yabani havuç, hindiba", price: "920₺" }
            ]
        },
        {
            category_name: "Tatlılar",
            items: [
                { name: "Bitter Çikolatalı Tart", description: "Deniz tuzu, espresso gelato", price: "280₺" },
                { name: "Vanilyalı Panna Cotta", description: "Ravent kompostosu, antep fıstığı", price: "240₺" }
            ]
        }
    ]
};

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Render logic
document.addEventListener('DOMContentLoaded', () => {
    const menuContainer = document.getElementById('menu-container');

    // Build Menu DOM Elements deterministically
    restaurantData.menu_categories.forEach(category => {
        const catDiv = document.createElement('div');
        catDiv.className = 'menu-category';

        const catTitle = document.createElement('h3');
        catTitle.innerText = category.category_name;
        catDiv.appendChild(catTitle);

        const gridDiv = document.createElement('div');
        gridDiv.className = 'menu-grid';

        category.items.forEach(item => {
            const itemDiv = document.createElement('div');
            itemDiv.className = 'menu-item';

            itemDiv.innerHTML = `
                <div class="menu-item-header">
                    <span class="menu-item-name">${item.name}</span>
                    <span class="menu-item-price">${item.price}</span>
                </div>
                <p class="menu-item-desc">${item.description}</p>
            `;

            gridDiv.appendChild(itemDiv);
        });

        catDiv.appendChild(gridDiv);
        menuContainer.appendChild(catDiv);
    });
});
