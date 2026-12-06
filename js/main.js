// fetch("components/header.html")
// .then(response => response.text())
// .then(data =>{
//     document.getElementById("header").innerHTML = data;
// })
// .catch(error => console.log("Header loading error:", error))


// fetch("components/footer.html")
// .then(response => response.text())
// .then(data =>{
//     document.getElementById("footer").innerHTML = data;
// })
// .catch(error => console.log("footer loading error:", error))


// // Menu Category Filter and Search

// const categoryButtons = document.querySelectorAll(".category-btn");
// const menuCards = document.querySelectorAll(".menu-card");
// const searchInput = document.getElementById("searchFood");
// const noResults = document.getElementById("noResults");

// let selectedCategory = "all";

// function filterMenu() {

//     const searchValue = searchInput.value.toLowerCase();
//     let visibleCount = 0;

//     menuCards.forEach(card => {

//         const category = card.dataset.category;
//         const foodName = card.querySelector("h3").textContent.toLowerCase();

//         const categoryMatch =
//             selectedCategory === "all" || category === selectedCategory;

//         const searchMatch = foodName.includes(searchValue);

//         if (categoryMatch && searchMatch) {
//             card.style.display = "block";
//             visibleCount++;
//         } else {
//             card.style.display = "none";
//         }
//     });

//     noResults.hidden = visibleCount !== 0;
// }

// // Category Buttons
// categoryButtons.forEach(button => {

//     button.addEventListener("click", () => {

//         categoryButtons.forEach(btn => btn.classList.remove("active"));

//         button.classList.add("active");

//         selectedCategory = button.dataset.category;

//         filterMenu();
//     });
// });

// // Search Food
// searchInput.addEventListener("input", filterMenu);
// if (document.querySelector(".add-btn")) {

//     document.querySelectorAll(".add-btn").forEach(button => {

//         button.addEventListener("click", () => {

//             const name = button.dataset.name;
//             const price = Number(button.dataset.price);

//             let cart = JSON.parse(localStorage.getItem("rasoiCart")) || [];

//             const existingItem = cart.find(item => item.name === name);

//             if (existingItem) {
//                 existingItem.quantity++;
//             } else {
//                 cart.push({
//                     name: name,
//                     price: price,
//                     quantity: 1
//                 });
//             }

//             localStorage.setItem("rasoiCart", JSON.stringify(cart));

//             alert(name + " added to cart!");
//         });
//     });
// }
// // Add to Cart
// document.querySelectorAll(".add-btn").forEach(button => {

//     button.addEventListener("click", () => {

//         const name = button.dataset.name;
//         const price = Number(button.dataset.price);

//         let cart = JSON.parse(localStorage.getItem("rasoiCart")) || [];

//         const existingItem = cart.find(item => item.name === name);

//         if (existingItem) {
//             existingItem.quantity++;
//         } else {
//             cart.push({
//                 name: name,
//                 price: price,
//                 quantity: 1
//             });
//         }

//         localStorage.setItem("rasoiCart", JSON.stringify(cart));

//         alert(name + " added to cart!");

//     });

// });



// // ================= CART PAGE =================

// const cartItemsContainer = document.getElementById("cartItems");

// const subtotalElement = document.getElementById("subtotal");
// const deliveryElement = document.getElementById("delivery");
// const totalElement = document.getElementById("total");

// let cart = JSON.parse(localStorage.getItem("rasoiCart")) || [];

// // Food images
// const foodImages = {
//     "Paneer Butter Masala": "images/paneer.jpg",
//     "Special Thali": "images/thali.jpg",
//     "Masala Dosa": "images/dosa.jpg",
//     "Veg Noodles": "images/noodles.jpg",
//     "Veg Samosa": "images/samosa.jpg",
//     "Veg Biryani": "images/biryani.jpg"
// };

// // Save cart
// function saveCart() {
//     localStorage.setItem("rasoiCart", JSON.stringify(cart));
// }

// // Display Cart
// function displayCart() {

//     cartItemsContainer.innerHTML = "";

//     if (cart.length === 0) {

//         cartItemsContainer.innerHTML = `
//             <div class="empty-cart">
//                 <h2>Your Cart is Empty!</h2>
//                 <p>Looks like you haven't added any food yet.</p>
//                 <a href="menu.html" class="checkout-btn">
//                     Explore Menu
//                 </a>
//             </div>
//         `;

//         updateSummary();
//         return;
//     }

//     cart.forEach((item, index) => {

//         const itemTotal = item.price * item.quantity;

//         const cartItem = document.createElement("div");
//         cartItem.className = "cart-item";

//         const image = foodImages[item.name] || "images/hero-food.jpg";

//         cartItem.innerHTML = `
//             <img src="${image}" alt="${item.name}">

//             <div class="cart-item-info">

//                 <h3>${item.name}</h3>

//                 <p>₹${item.price}</p>

//                 <div class="quantity-control">

//                     <button data-action="decrease" data-index="${index}">−</button>

//                     <span>${item.quantity}</span>

//                     <button data-action="increase" data-index="${index}">+</button>

//                 </div>

//                 <button class="remove-btn"
//                     data-action="remove"
//                     data-index="${index}">
//                     Remove Item
//                 </button>

//             </div>

//             <strong>₹${itemTotal}</strong>
//         `;

//         cartItemsContainer.appendChild(cartItem);
//     });

//     updateSummary();
// }

// // Update Total
// function updateSummary() {

//     const subtotal = cart.reduce(
//         (sum, item) => sum + item.price * item.quantity, 0
//     );

//     const delivery = subtotal > 0 ? 0 : 0;

//     const total = subtotal + delivery;

//     subtotalElement.textContent = "₹" + subtotal;
//     deliveryElement.textContent = delivery === 0 ? "Free" : "₹" + delivery;
//     totalElement.textContent = "₹" + total;
// }

// // Quantity and Remove Actions
// cartItemsContainer.addEventListener("click", function(event) {

//     const button = event.target.closest("button[data-action]");

//     if (!button) return;

//     const index = Number(button.dataset.index);
//     const action = button.dataset.action;

//     if (action === "increase") {
//         cart[index].quantity++;
//     }

//     if (action === "decrease") {
//         cart[index].quantity--;

//         if (cart[index].quantity <= 0) {
//             cart.splice(index, 1);
//         }
//     }

//     if (action === "remove") {
//         cart.splice(index, 1);
//     }

//     saveCart();
//     displayCart();
// });

// // Place Order
// document.getElementById("placeOrder").addEventListener("click", function() {

//     if (cart.length === 0) {
//         alert("Your cart is empty! Please add some food first.");
//         return;
//     }

//     const total = cart.reduce(
//         (sum, item) => sum + item.price * item.quantity, 0
//     );

//     alert(
//         "Your order is ready for confirmation!\n\n" +
//         "Total Amount: ₹" + total +
//         "\n\nThis is a frontend demo. Backend order submission will be added later."
//     );

// });

// // Initial Display
// displayCart();


// // ================= CONTACT FORM =================

// const contactForm = document.getElementById("contactForm");

// const formMessage = document.getElementById("formMessage");

// contactForm.addEventListener("submit", function(event) {

//     event.preventDefault();

//     const name = document.getElementById("name").value.trim();
//     const email = document.getElementById("email").value.trim();
//     const phone = document.getElementById("phone").value.trim();
//     const subject = document.getElementById("subject").value.trim();
//     const message = document.getElementById("message").value.trim();

//     if (!name || !email || !phone || !subject || !message) {

//         formMessage.textContent = "Please fill all fields.";
//         return;

//     }

//     formMessage.textContent =
//         "Thank you, " + name +
//         "! Your message has been submitted successfully.";

//     contactForm.reset();

// });


// ================= HEADER =================

fetch("components/header.html")
.then(response => response.text())
.then(data => {
    const header = document.getElementById("header");
    if (header) {
        header.innerHTML = data;
    }
})
.catch(error => console.log("Header loading error:", error));


// ================= FOOTER =================

fetch("components/footer.html")
.then(response => response.text())
.then(data => {
    const footer = document.getElementById("footer");
    if (footer) {
        footer.innerHTML = data;
    }
})
.catch(error => console.log("Footer loading error:", error));


// ================= MENU CATEGORY FILTER =================

const categoryButtons = document.querySelectorAll(".category-btn");
const menuCards = document.querySelectorAll(".menu-card");
const searchInput = document.getElementById("searchFood");
const noResults = document.getElementById("noResults");

if (categoryButtons.length > 0 && searchInput && noResults) {

    let selectedCategory = "all";

    function filterMenu() {

        const searchValue = searchInput.value.toLowerCase();
        let visibleCount = 0;

        menuCards.forEach(card => {

            const category = card.dataset.category;
            const foodName = card.querySelector("h3").textContent.toLowerCase();

            const categoryMatch =
                selectedCategory === "all" || category === selectedCategory;

            const searchMatch = foodName.includes(searchValue);

            if (categoryMatch && searchMatch) {
                card.style.display = "block";
                visibleCount++;
            } else {
                card.style.display = "none";
            }

        });

        noResults.hidden = visibleCount !== 0;
    }

    categoryButtons.forEach(button => {

        button.addEventListener("click", () => {

            categoryButtons.forEach(btn => btn.classList.remove("active"));

            button.classList.add("active");

            selectedCategory = button.dataset.category;

            filterMenu();

        });

    });

    searchInput.addEventListener("input", filterMenu);

}


// ================= ADD TO CART =================

const addButtons = document.querySelectorAll(".add-btn");

addButtons.forEach(button => {

    button.addEventListener("click", () => {

        const name = button.dataset.name;
        const price = Number(button.dataset.price);

        if (!name || !Number.isFinite(price) || price <= 0) {
            alert("Food item details are missing!");
            return;
        }

        let cart = JSON.parse(localStorage.getItem("rasoiCart")) || [];

        const existingItem = cart.find(item => item.name === name);

        if (existingItem) {

            existingItem.quantity++;

        } else {

            cart.push({
                name: name,
                price: price,
                quantity: 1
            });

        }

        localStorage.setItem("rasoiCart", JSON.stringify(cart));

        alert(name + " added to cart!");

    });

});


// ================= CART PAGE =================

const cartItemsContainer = document.getElementById("cartItems");

if (cartItemsContainer) {

    const subtotalElement = document.getElementById("subtotal");
    const deliveryElement = document.getElementById("delivery");
    const totalElement = document.getElementById("total");

    let cart = JSON.parse(localStorage.getItem("rasoiCart")) || [];

    // Food Images

    const foodImages = {
        "Paneer Butter Masala": "images/paneer.jpg",
        "Special Thali": "images/thali.jpg",
        "Masala Dosa": "images/dosa.jpg",
        "Veg Noodles": "images/noodles.jpg",
        "Veg Samosa": "images/samosa.jpg",
        "Veg Biryani": "images/biryani.jpg"
    };


    // Save Cart

    function saveCart() {
        localStorage.setItem("rasoiCart", JSON.stringify(cart));
    }


    // Display Cart

    function displayCart() {

        cartItemsContainer.innerHTML = "";

        if (cart.length === 0) {

            cartItemsContainer.innerHTML = `
                <div class="empty-cart">
                    <h2>Your Cart is Empty!</h2>
                    <p>Looks like you haven't added any food yet.</p>
                    <a href="menu.html" class="checkout-btn">
                        Explore Menu
                    </a>
                </div>
            `;

            updateSummary();
            return;
        }

        cart.forEach((item, index) => {

            const itemTotal = item.price * item.quantity;

            const cartItem = document.createElement("div");
            cartItem.className = "cart-item";

            const image = foodImages[item.name] || "images/hero-food.jpg";

            cartItem.innerHTML = `
                <img src="${image}" alt="${item.name}">

                <div class="cart-item-info">

                    <h3>${item.name}</h3>

                    <p>₹${item.price}</p>

                    <div class="quantity-control">

                        <button data-action="decrease" data-index="${index}">−</button>

                        <span>${item.quantity}</span>

                        <button data-action="increase" data-index="${index}">+</button>

                    </div>

                    <button class="remove-btn"
                        data-action="remove"
                        data-index="${index}">
                        Remove Item
                    </button>

                </div>

                <strong>₹${itemTotal}</strong>
            `;

            cartItemsContainer.appendChild(cartItem);

        });

        updateSummary();

    }


    // Update Total

    function updateSummary() {

        const subtotal = cart.reduce(
            (sum, item) => sum + item.price * item.quantity, 0
        );

        const delivery = 0;

        const total = subtotal + delivery;

        if (subtotalElement) {
            subtotalElement.textContent = "₹" + subtotal;
        }

        if (deliveryElement) {
            deliveryElement.textContent = "Free";
        }

        if (totalElement) {
            totalElement.textContent = "₹" + total;
        }

    }


    // Quantity and Remove Actions

    cartItemsContainer.addEventListener("click", function(event) {

        const button = event.target.closest("button[data-action]");

        if (!button) return;

        const index = Number(button.dataset.index);
        const action = button.dataset.action;

        if (index < 0 || index >= cart.length) return;

        if (action === "increase") {
            cart[index].quantity++;
        }

        if (action === "decrease") {

            cart[index].quantity--;

            if (cart[index].quantity <= 0) {
                cart.splice(index, 1);
            }

        }

        if (action === "remove") {
            cart.splice(index, 1);
        }

        saveCart();
        displayCart();

    });


    // Place Order

    const placeOrderButton = document.getElementById("placeOrder");

    if (placeOrderButton) {

        placeOrderButton.addEventListener("click", function() {

            if (cart.length === 0) {
                alert("Your cart is empty! Please add some food first.");
                return;
            }

            const total = cart.reduce(
                (sum, item) => sum + item.price * item.quantity, 0
            );

            alert(
                "Your order is ready for confirmation!\n\n" +
                "Total Amount: ₹" + total +
                "\n\nThis is a frontend demo. Backend order submission will be added later."
            );

        });

    }

    // Initial Display

    displayCart();

}


// ================= CONTACT FORM =================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    const formMessage = document.getElementById("formMessage");

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        if (!name || !email || !phone || !subject || !message) {

            if (formMessage) {
                formMessage.textContent = "Please fill all fields.";
            }

            return;

        }

        if (formMessage) {

            formMessage.textContent =
                "Thank you, " + name +
                "! Your message has been submitted successfully.";

        }

        contactForm.reset();

    });

}
