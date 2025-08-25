const products = [
        { name: "Floral Summer Shirt", price: 220, category: "summer", color: "red", arrival: "new", img: "https://errormakesclever.github.io/Nostra-Ecommerce-Js/img/products/f1.jpg" },
        { name: "Summer Green", price: 260, category: "summer", color: "green", arrival: "new", img: "https://errormakesclever.github.io/Nostra-Ecommerce-Js/img/products/f2.jpg" },
        { name: "Party Floral Shirt", price: 399, category: "party", color: "white", arrival: "old", img: "https://errormakesclever.github.io/Nostra-Ecommerce-Js/img/products/f3.jpg" },
        { name: "Beach Blue Shirt", price: 300, category: "beach", color: "blue", arrival: "new", img: "https://errormakesclever.github.io/Nostra-Ecommerce-Js/img/products/f4.jpg" },
        { name: "Summer Green", price: 180, category: "party", color: "red", arrival: "old", img: "https://errormakesclever.github.io/Nostra-Ecommerce-Js/img/products/f5.jpg" },
        { name: "Beach Blue Shirt ", price: 300, category: "beach", color: "red", arrival: "new", img: "https://errormakesclever.github.io/Nostra-Ecommerce-Js/img/products/f6.jpg" },
        { name: "Party Floral Shirt", price: 399, category: "party", color: "red", arrival: "old", img: "https://errormakesclever.github.io/Nostra-Ecommerce-Js/img/products/f3.jpg" },
        { name: "Old Red Party Shirt", price: 180, category: "party", color: "red", arrival: "old", img: "https://errormakesclever.github.io/Nostra-Ecommerce-Js/img/products/f6.jpg" },
        { name: "Floral Summer Shirt", price: 220, category: "summer", color: "red", arrival: "old", img: "https://errormakesclever.github.io/Nostra-Ecommerce-Js/img/products/f1.jpg" },
    ];

    const container = document.getElementById('productContainer');
    const filters = document.querySelectorAll('.filter');

    function displayProducts(list) {
        container.innerHTML = "";
        if (list.length === 0) {
            container.innerHTML = "<p>No products found</p>";
            return;
        }
        list.forEach(p => {
            container.innerHTML += `
                <div class="product-card">
                    <img src="${p.img}" alt="${p.name}">
                    <h4>${p.name}</h4>
                    <p class="price">₹${p.price}</p>
                </div>
            `;
        });
    }

    function filterProducts() {
        const activeFilters = { category: [], color: [], arrival: [] };

        filters.forEach(f => {
            if (f.checked) {
                activeFilters[f.dataset.type].push(f.value);
            }
        });

        let filtered = products.filter(p => {
            return (
                (activeFilters.category.length === 0 || activeFilters.category.includes(p.category)) &&
                (activeFilters.color.length === 0 || activeFilters.color.includes(p.color)) &&
                (activeFilters.arrival.length === 0 || activeFilters.arrival.includes(p.arrival))
            );
        });

        displayProducts(filtered);
    }

    filters.forEach(f => f.addEventListener('change', filterProducts));

    // Show all products on load
    displayProducts(products);


      function toggleMenu() {
    const menu = document.getElementById('mobileMenu');
    menu.classList.toggle('open');
  }