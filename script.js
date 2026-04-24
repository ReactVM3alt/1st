document.addEventListener('DOMContentLoaded', () => {
    // Menu Data
    const menuItems = [
        {
            id: 1,
            title: "Classic Espresso",
            category: "coffee",
            price: 3.50,
            img: "https://images.unsplash.com/photo-1510707577719-fb7c182024bf?auto=format&fit=crop&w=600&q=80",
            desc: "A concentrated coffee brewed by forcing a small amount of nearly boiling water under pressure through finely-ground coffee beans."
        },
        {
            id: 2,
            title: "Caramel Macchiato",
            category: "coffee",
            price: 4.75,
            img: "https://images.unsplash.com/photo-1485808191679-5f86510681a2?auto=format&fit=crop&w=600&q=80",
            desc: "Freshly steamed milk with vanilla-flavored syrup marked with espresso and topped with a caramel drizzle."
        },
        {
            id: 3,
            title: "Matcha Latte",
            category: "tea",
            price: 5.25,
            img: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=600&q=80",
            desc: "Pure stone-ground green tea leaves steamed with milk for a smooth, creamy finish."
        },
        {
            id: 4,
            title: "Blueberry Muffin",
            category: "pastry",
            price: 3.25,
            img: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?auto=format&fit=crop&w=600&q=80",
            desc: "A burst of fresh blueberries in a moist, golden-brown muffin."
        },
        {
            id: 5,
            title: "Iced Cold Brew",
            category: "coffee",
            price: 4.50,
            img: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=600&q=80",
            desc: "Slow-steeped in cool water for 20 hours, creating a super-smooth, full-bodied coffee."
        },
        {
            id: 6,
            title: "Earl Grey Tea",
            category: "tea",
            price: 3.00,
            img: "https://images.unsplash.com/photo-1594631252845-29fc458695d7?auto=format&fit=crop&w=600&q=80",
            desc: "Traditional black tea scented with oil from the rind of bergamot orange."
        },
        {
            id: 7,
            title: "Butter Croissant",
            category: "pastry",
            price: 3.75,
            img: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80",
            desc: "Classic flaky, buttery pastry made with high-quality French butter."
        },
        {
            id: 8,
            title: "Vanilla Latte",
            category: "coffee",
            price: 4.25,
            img: "https://images.unsplash.com/photo-1570968015861-d55a4345e730?auto=format&fit=crop&w=600&q=80",
            desc: "Espresso combined with steamed milk and a touch of sweet vanilla syrup."
        }
    ];

    // Select Elements
    const menuGrid = document.getElementById('menu-grid');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    const contactForm = document.getElementById('contact-form');
    const formMessage = document.getElementById('form-message');

    // Display Menu Items
    function displayMenuItems(items) {
        let displayMenu = items.map((item) => {
            return `<article class="menu-item" data-category="${item.category}">
                <div class="menu-item-img">
                    <img src="${item.img}" alt="${item.title}">
                </div>
                <div class="menu-item-info">
                    <div class="menu-item-header">
                        <h3>${item.title}</h3>
                        <p class="menu-item-price">$${item.price.toFixed(2)}</p>
                    </div>
                    <p class="menu-item-text">${item.desc}</p>
                </div>
            </article>`;
        });
        displayMenu = displayMenu.join("");
        menuGrid.innerHTML = displayMenu;
    }

    // Filter Menu
    filterBtns.forEach((btn) => {
        btn.addEventListener('click', (e) => {
            const category = e.currentTarget.dataset.filter;

            // Toggle active class
            filterBtns.forEach((b) => b.classList.remove('active'));
            e.currentTarget.classList.add('active');

            const menuCategory = category === 'all'
                ? menuItems
                : menuItems.filter((item) => item.category === category);

            displayMenuItems(menuCategory);
        });
    });

    // Mobile Menu Toggle
    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        mobileMenuBtn.classList.toggle('toggle');
    });

    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(n => n.addEventListener('click', () => {
        navLinks.classList.remove('active');
        mobileMenuBtn.classList.remove('toggle');
    }));

    // Form Submission Handling
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Simple visual feedback
            formMessage.textContent = "Thank you! Your message has been sent successfully.";
            formMessage.className = "success";
            formMessage.classList.remove('hidden');

            contactForm.reset();

            // Hide message after 5 seconds
            setTimeout(() => {
                formMessage.classList.add('hidden');
            }, 5000);
        });
    }

    // Initialize
    displayMenuItems(menuItems);
});
