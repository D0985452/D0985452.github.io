// Mock Data for restaurants
const restaurantData = [
    {
        id: 1,
        name: "阿姨手工蛋餅",
        category: "早餐/小吃",
        budgetType: "cheap",
        priceRange: "$30 - $80",
        rating: 4.8,
        reviews: 420,
        distance: "步行 3 分鐘",
        image: "https://images.unsplash.com/photo-1509358271050-afa874f66a7b?q=80&w=600&auto=format&fit=crop",
        tags: ["平價", "學生最愛", "碳水炸彈"]
    },
    {
        id: 2,
        name: "巷口麵店",
        category: "台式小吃",
        budgetType: "cheap",
        priceRange: "$50 - $120",
        rating: 4.5,
        reviews: 315,
        distance: "步行 5 分鐘",
        image: "https://images.unsplash.com/photo-1552611052-33e04de081de?q=80&w=600&auto=format&fit=crop",
        tags: ["平價", "麻醬麵", "高CP值"]
    },
    {
        id: 3,
        name: "金園排骨飯",
        category: "便當",
        budgetType: "cheap",
        priceRange: "$95 - $130",
        rating: 4.3,
        reviews: 840,
        distance: "步行 8 分鐘",
        image: "https://images.unsplash.com/photo-1564834724105-918b73d1b9e0?q=80&w=600&auto=format&fit=crop",
        tags: ["平價", "份量大", "排隊名店"]
    },
    {
        id: 4,
        name: "L'atelier 義式餐酒館",
        category: "義式料理",
        budgetType: "expensive",
        priceRange: "$450 - $1200",
        rating: 4.9,
        reviews: 156,
        distance: "車程 10 分鐘",
        image: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?q=80&w=600&auto=format&fit=crop",
        tags: ["精緻", "氣氛佳", "適合約會"]
    },
    {
        id: 5,
        name: "極上黑毛和牛燒肉",
        category: "日式燒肉",
        budgetType: "expensive",
        priceRange: "$800 - $2500",
        rating: 4.7,
        reviews: 288,
        distance: "車程 15 分鐘",
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=600&auto=format&fit=crop",
        tags: ["精緻", "聚餐", "觀光客必試"]
    },
    {
        id: 6,
        name: "學府鹹酥雞",
        category: "宵夜/炸物",
        budgetType: "cheap",
        priceRange: "$50 - $150",
        rating: 4.6,
        reviews: 620,
        distance: "步行 2 分鐘",
        image: "https://images.unsplash.com/photo-1562967914-608f82629710?q=80&w=600&auto=format&fit=crop",
        tags: ["平價", "宵夜首選", "邪惡美食"]
    }
];

// Elements
const gridContainer = document.getElementById('restaurantGrid');
const resultsCount = document.getElementById('resultsCount');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const filterBtns = document.querySelectorAll('.filter-btn');
const emptyState = document.getElementById('emptyState');

// Current State
let currentBudget = 'all';
let currentSearch = '';

// Init
document.addEventListener('DOMContentLoaded', () => {
    renderRestaurants();

    // Event Listeners for Filters
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Update active styling
            filterBtns.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');

            // Update state and re-render
            currentBudget = e.target.getAttribute('data-budget');
            renderRestaurants();
        });
    });

    // Event Listeners for Search
    searchInput.addEventListener('input', (e) => {
        currentSearch = e.target.value.trim().toLowerCase();
        renderRestaurants();
    });

    searchBtn.addEventListener('click', () => {
        currentSearch = searchInput.value.trim().toLowerCase();
        renderRestaurants();
    });
});

// Render Function
function renderRestaurants() {
    // Filter logic
    const filteredData = restaurantData.filter(restaurant => {
        // Budget Filter
        const matchesBudget = currentBudget === 'all' || restaurant.budgetType === currentBudget;
        
        // Search Filter
        const matchesSearch = currentSearch === '' || 
                              restaurant.name.toLowerCase().includes(currentSearch) || 
                              restaurant.category.toLowerCase().includes(currentSearch) ||
                              restaurant.tags.some(tag => tag.toLowerCase().includes(currentSearch));
                              
        return matchesBudget && matchesSearch;
    });

    // Update count
    resultsCount.textContent = `共找到 ${filteredData.length} 間餐廳`;

    // Handle Empty State
    if (filteredData.length === 0) {
        gridContainer.style.display = 'none';
        emptyState.style.display = 'block';
        return;
    }

    // Render Cards
    gridContainer.style.display = 'grid';
    emptyState.style.display = 'none';
    gridContainer.innerHTML = '';

    filteredData.forEach(restaurant => {
        const budgetLabel = restaurant.budgetType === 'cheap' ? '百元小吃' : '精緻餐廳';
        const budgetClass = restaurant.budgetType === 'cheap' ? 'cheap' : 'expensive';
        const priceClass = restaurant.budgetType === 'cheap' ? 'cheap' : '';

        const tagsHtml = restaurant.tags.map(tag => `<span class="tag">${tag}</span>`).join('');

        const cardHTML = `
            <a href="#" class="restaurant-card" onclick="event.preventDefault(); alert('點擊了 [${restaurant.name}] - 原型展示中');">
                <img src="${restaurant.image}" alt="${restaurant.name}" class="card-image" loading="lazy">
                <div class="card-content">
                    <div class="card-header">
                        <h4 class="card-title">${restaurant.name}</h4>
                        <span class="card-rating">${restaurant.rating}</span>
                    </div>
                    
                    <div class="card-tags">
                        <span class="tag ${budgetClass}">${budgetLabel}</span>
                        <span class="tag">${restaurant.category}</span>
                    </div>
                    
                    <div class="card-tags" style="margin-bottom: 0; opacity: 0.8;">
                        ${tagsHtml}
                    </div>

                    <div class="card-footer">
                        <span class="distance">🚶‍♂️ ${restaurant.distance}</span>
                        <span class="price-range ${priceClass}">${restaurant.priceRange}</span>
                    </div>
                </div>
            </a>
        `;
        
        gridContainer.insertAdjacentHTML('beforeend', cardHTML);
    });
}
