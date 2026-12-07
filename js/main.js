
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

// ================= MENU DATA =================

const menuItems = [

    // PASTA
    { name: "White Sauce Pasta", category: "pasta", price: 150, description: "Creamy white sauce pasta." },
    { name: "Red Sauce Pasta", category: "pasta", price: 140, description: "Italian style tomato pasta." },
    { name: "Pink Sauce Pasta", category: "pasta", price: 160, description: "Creamy pink sauce pasta." },
    { name: "Masala Pasta", category: "pasta", price: 120, description: "Indian style spicy pasta." },
    { name: "Tandoori Pasta", category: "pasta", price: 170, description: "Tandoori flavour pasta." },
    { name: "Peri Peri Pasta", category: "pasta", price: 160, description: "Spicy peri peri pasta." },
    { name: "Schezwan Pasta", category: "pasta", price: 150, description: "Spicy Schezwan pasta." },
    { name: "Cheese Pasta", category: "pasta", price: 180, description: "Delicious cheesy pasta." },
    { name: "Paneer Pasta", category: "pasta", price: 180, description: "Pasta with paneer cubes." },
    { name: "Corn Cheese Pasta", category: "pasta", price: 170, description: "Corn and cheese pasta." },
    { name: "Mexican Pasta", category: "pasta", price: 180, description: "Mexican style pasta." },
    { name: "Veg Loaded Pasta", category: "pasta", price: 190, description: "Pasta loaded with vegetables." },

    // PIZZA
    { name: "Margherita Pizza", category: "pizza", price: 120, description: "Classic cheese pizza." },
    { name: "Cheese Pizza", category: "pizza", price: 150, description: "Loaded with melted cheese." },
    { name: "Farmhouse Pizza", category: "pizza", price: 200, description: "Fresh vegetable toppings." },
    { name: "Veggie Delight Pizza", category: "pizza", price: 180, description: "Delicious vegetable pizza." },
    { name: "Paneer Tikka Pizza", category: "pizza", price: 220, description: "Spicy paneer tikka topping." },
    { name: "Capsicum Pizza", category: "pizza", price: 150, description: "Fresh capsicum and cheese." },
    { name: "Corn Cheese Pizza", category: "pizza", price: 180, description: "Sweet corn with cheese." },
    { name: "Mexican Pizza", category: "pizza", price: 200, description: "Mexican spicy topping." },
    { name: "Tandoori Paneer Pizza", category: "pizza", price: 220, description: "Tandoori paneer topping." },
    { name: "Peri Peri Pizza", category: "pizza", price: 190, description: "Spicy peri peri pizza." },
    { name: "Double Cheese Pizza", category: "pizza", price: 210, description: "Extra cheese pizza." },
    { name: "Loaded Veg Pizza", category: "pizza", price: 200, description: "Loaded vegetable pizza." },

    // CHINESE
    { name: "Veg Hakka Noodles", category: "chinese", price: 120, description: "Classic vegetable noodles." },
    { name: "Veg Chowmein", category: "chinese", price: 110, description: "Chinese style chowmein." },
    { name: "Schezwan Noodles", category: "chinese", price: 140, description: "Spicy Schezwan noodles." },
    { name: "Singapore Noodles", category: "chinese", price: 150, description: "Singapore style noodles." },
    { name: "Veg Fried Rice", category: "chinese", price: 120, description: "Rice with fresh vegetables." },
    { name: "Schezwan Fried Rice", category: "chinese", price: 140, description: "Spicy Schezwan rice." },
    { name: "Veg Manchurian Dry", category: "chinese", price: 130, description: "Crispy vegetable Manchurian." },
    { name: "Veg Manchurian Gravy", category: "chinese", price: 150, description: "Manchurian in spicy gravy." },
    { name: "Chilli Paneer Dry", category: "chinese", price: 170, description: "Spicy paneer starter." },
    { name: "Chilli Paneer Gravy", category: "chinese", price: 180, description: "Paneer in Chinese gravy." },
    { name: "Spring Roll", category: "chinese", price: 100, description: "Crispy vegetable spring rolls." },
    { name: "Crispy Corn", category: "chinese", price: 130, description: "Crunchy crispy corn." },

    // MAIN COURSE
    { name: "Paneer Butter Masala", category: "main-course", price: 180, description: "Rich and creamy paneer curry." },
    { name: "Shahi Paneer", category: "main-course", price: 190, description: "Creamy paneer gravy." },
    { name: "Kadai Paneer", category: "main-course", price: 190, description: "Paneer cooked with kadai spices." },
    { name: "Palak Paneer", category: "main-course", price: 180, description: "Paneer in spinach gravy." },
    { name: "Matar Paneer", category: "main-course", price: 170, description: "Paneer and peas curry." },
    { name: "Mix Veg", category: "main-course", price: 150, description: "Mixed vegetable curry." },
    { name: "Dal Tadka", category: "main-course", price: 120, description: "Yellow dal with tadka." },
    { name: "Dal Fry", category: "main-course", price: 130, description: "Traditional dal fry." },
    { name: "Chana Masala", category: "main-course", price: 140, description: "Spicy chickpea curry." },
    { name: "Malai Kofta", category: "main-course", price: 190, description: "Kofta in creamy gravy." },
    { name: "Veg Kolhapuri", category: "main-course", price: 170, description: "Spicy vegetable curry." },
    { name: "Special Veg Thali", category: "main-course", price: 220, description: "Complete Indian meal." },

    // STARTERS
    { name: "Paneer Tikka", category: "starters", price: 180, description: "Grilled spicy paneer." },
    { name: "Hara Bhara Kebab", category: "starters", price: 140, description: "Green vegetable kebabs." },
    { name: "Veg Seekh Kebab", category: "starters", price: 150, description: "Vegetable seekh kebab." },
    { name: "Crispy Veg", category: "starters", price: 140, description: "Crispy vegetable starter." },
    { name: "Cheese Balls", category: "starters", price: 130, description: "Crispy cheese balls." },
    { name: "Chilli Potato", category: "starters", price: 120, description: "Spicy crispy potato." },
    { name: "Honey Chilli Potato", category: "starters", price: 140, description: "Sweet and spicy potatoes." },
    { name: "Veg Fingers", category: "starters", price: 110, description: "Crispy vegetable fingers." },
    { name: "Tandoori Mushroom", category: "starters", price: 170, description: "Grilled spicy mushrooms." },
    { name: "Paneer Pakoda", category: "starters", price: 130, description: "Crispy paneer fritters." },

    // SNACKS
    { name: "Veg Burger", category: "snacks", price: 80, description: "Fresh vegetable burger." },
    { name: "Cheese Burger", category: "snacks", price: 100, description: "Burger with cheese." },
    { name: "Paneer Burger", category: "snacks", price: 120, description: "Delicious paneer burger." },
    { name: "Veg Sandwich", category: "snacks", price: 70, description: "Fresh vegetable sandwich." },
    { name: "Cheese Sandwich", category: "snacks", price: 100, description: "Grilled cheese sandwich." },
    { name: "Grilled Sandwich", category: "snacks", price: 90, description: "Toasted vegetable sandwich." },
    { name: "Club Sandwich", category: "snacks", price: 130, description: "Special layered sandwich." },
    { name: "French Fries", category: "snacks", price: 80, description: "Crispy golden fries." },
    { name: "Peri Peri Fries", category: "snacks", price: 100, description: "Spicy peri peri fries." },
    { name: "Garlic Bread", category: "snacks", price: 90, description: "Garlic butter bread." },
    { name: "Cheese Garlic Bread", category: "snacks", price: 120, description: "Cheesy garlic bread." },
    { name: "Veg Momos", category: "snacks", price: 80, description: "Steamed vegetable momos." },

    // BEVERAGES
    { name: "Tea", category: "beverages", price: 20, description: "Fresh Indian tea." },
    { name: "Coffee", category: "beverages", price: 40, description: "Hot refreshing coffee." },
    { name: "Cold Coffee", category: "beverages", price: 80, description: "Chilled creamy coffee." },
    { name: "Hot Chocolate", category: "beverages", price: 90, description: "Rich hot chocolate." },
    { name: "Fresh Lime Soda", category: "beverages", price: 50, description: "Refreshing lime soda." },
    { name: "Lemon Iced Tea", category: "beverages", price: 60, description: "Chilled lemon iced tea." },
    { name: "Chocolate Milkshake", category: "beverages", price: 100, description: "Chocolate milkshake." },
    { name: "Oreo Shake", category: "beverages", price: 110, description: "Creamy Oreo shake." },
    { name: "Vanilla Shake", category: "beverages", price: 90, description: "Vanilla milkshake." },
    { name: "Mango Shake", category: "beverages", price: 90, description: "Fresh mango shake." },

    // DESSERTS
    { name: "Gulab Jamun", category: "desserts", price: 50, description: "Sweet soft gulab jamun." },
    { name: "Rasmalai", category: "desserts", price: 70, description: "Delicious creamy rasmalai." },
    { name: "Vanilla Ice Cream", category: "desserts", price: 60, description: "Classic vanilla ice cream." },
    { name: "Chocolate Ice Cream", category: "desserts", price: 70, description: "Chocolate ice cream." },
    { name: "Butterscotch Ice Cream", category: "desserts", price: 70, description: "Butterscotch ice cream." },
    { name: "Brownie", category: "desserts", price: 90, description: "Soft chocolate brownie." },
    { name: "Chocolate Brownie with Ice Cream", category: "desserts", price: 130, description: "Brownie with ice cream." },
    { name: "Chocolate Sundae", category: "desserts", price: 110, description: "Chocolate ice cream sundae." },
    { name: "Fruit Salad", category: "desserts", price: 80, description: "Fresh seasonal fruit salad." },
    { name: "Kulfi", category: "desserts", price: 50, description: "Traditional Indian kulfi." }

];

// ================= DISPLAY MENU =================

 // ================= DISPLAY MENU =================

const menuGrid = document.getElementById("menuGrid");
const categoryButtons = document.querySelectorAll(".category-btn");
const searchInput = document.getElementById("searchFood");
const noResults = document.getElementById("noResults");

if (menuGrid) {

    let selectedCategory = "all";

    function displayMenu() {

        const searchValue = searchInput
            ? searchInput.value.toLowerCase().trim()
            : "";

        const filteredItems = menuItems.filter(item => {

            const categoryMatch =
                selectedCategory === "all" ||
                item.category === selectedCategory;

            const searchMatch =
                item.name.toLowerCase().includes(searchValue);

            return categoryMatch && searchMatch;
        });

        menuGrid.innerHTML = "";

        filteredItems.forEach(item => {

            const row = document.createElement("div");
            row.className = "menu-card";

            row.innerHTML = `
                <div class="menu-info">
                    <h3>${item.name}</h3>
                    <p>${item.description}</p>
                </div>

                <div class="menu-bottom">
                    <h4>₹${item.price}</h4>

                    <button
                        class="add-btn"
                        data-name="${item.name}"
                        data-price="${item.price}">
                        + Add
                    </button>
                </div>
            `;

            menuGrid.appendChild(row);

        });

        if (noResults) {
            noResults.hidden = filteredItems.length !== 0;
        }
    }

    categoryButtons.forEach(button => {

        button.addEventListener("click", () => {

            categoryButtons.forEach(btn =>
                btn.classList.remove("active")
            );

            button.classList.add("active");

            selectedCategory = button.dataset.category;

            displayMenu();
        });

    });

    if (searchInput) {
        searchInput.addEventListener("input", displayMenu);
    }

    displayMenu();
}

// ================= ADD TO CART =================

document.addEventListener("click", function(event) {

    const button = event.target.closest(".add-btn");

    if (!button) return;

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
// Get table number from URL
const urlParams = new URLSearchParams(window.location.search);
const tableNumber = urlParams.get("table");

// Show table number
if (tableNumber) {
    localStorage.setItem("rasoiTable", tableNumber);
}