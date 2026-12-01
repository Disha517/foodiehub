
/* =========================================
   FOODIEHUB - JAVASCRIPT
========================================= */
/* =========================================
   AUTHENTICATION
========================================= */

let isSignUp = false;


/* =========================================
   SHOW SIGN IN
========================================= */

function showSignIn() {

    isSignUp = false;

    document.getElementById("signInTab")
        .classList.add("active");

    document.getElementById("signUpTab")
        .classList.remove("active");

    document.getElementById("authTitle").textContent =
        "Welcome Back! 👋";

    document.getElementById("authSubtitle").textContent =
        "Sign in to continue ordering delicious food.";

    document.getElementById("authButton").textContent =
        "Sign In";

    document.getElementById("switchMessage").textContent =
        "Don't have an account?";

    document.getElementById("switchButton").textContent =
        "Sign Up";

    document.getElementById("nameField")
        .classList.add("hidden");

    document.getElementById("emailField")
        .classList.add("hidden");
}


/* =========================================
   SHOW SIGN UP
========================================= */

function showSignUp() {

    isSignUp = true;

    document.getElementById("signUpTab")
        .classList.add("active");

    document.getElementById("signInTab")
        .classList.remove("active");

    document.getElementById("authTitle").textContent =
        "Create Account 🎉";

    document.getElementById("authSubtitle").textContent =
        "Create an account to start ordering food.";

    document.getElementById("authButton").textContent =
        "Create Account";

    document.getElementById("switchMessage").textContent =
        "Already have an account?";

    document.getElementById("switchButton").textContent =
        "Sign In";

    document.getElementById("nameField")
        .classList.remove("hidden");

    document.getElementById("emailField")
        .classList.remove("hidden");
}


/* =========================================
   TOGGLE SIGN IN / SIGN UP
========================================= */

function toggleAuth() {

    if (isSignUp) {
        showSignIn();
    } else {
        showSignUp();
    }

}


/* =========================================
   HANDLE LOGIN / SIGNUP
========================================= */

function handleAuth() {

    const phone =
        document.getElementById("phone").value.trim();

    const password =
        document.getElementById("password").value.trim();


    /* ---------- PHONE VALIDATION ---------- */

    if (!/^[0-9]{10}$/.test(phone)) {

        alert("Please enter a valid 10-digit phone number.");

        return;
    }


    /* ---------- PASSWORD VALIDATION ---------- */

    if (password.length < 6) {

        alert("Password must contain at least 6 characters.");

        return;
    }


    /* =====================================
       SIGN UP
    ===================================== */

    if (isSignUp) {

        const name =
            document.getElementById("name").value.trim();

        const email =
            document.getElementById("email").value.trim();


        /* NAME VALIDATION */

        if (name === "") {

            alert("Please enter your full name.");

            return;
        }


        /* EMAIL VALIDATION */

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            alert("Please enter a valid email address.");

            return;
        }


        /* SAVE USER */

        const user = {

            name: name,

            phone: phone,

            email: email,

            password: password

        };


        localStorage.setItem(
            "foodieUser",
            JSON.stringify(user)
        );


        alert(
            "Account created successfully! 🎉"
        );

        // ================= CART COUNT =================

function updateCartCount() {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let totalQuantity = 0;

    cart.forEach(function(item) {
        totalQuantity += item.quantity;
    });

    const cartCount = document.getElementById("cartCount");

    if (cartCount) {
        cartCount.textContent = totalQuantity;
    }
}
        /* SHOW HOME */

        showHome();

    }


    /* =====================================
       SIGN IN
    ===================================== */

    else {

        const savedUser =
            JSON.parse(
                localStorage.getItem("foodieUser")
            );


        if (!savedUser) {

            alert(
                "No account found. Please Sign Up first."
            );

            return;
        }


        if (
            savedUser.phone !== phone ||
            savedUser.password !== password
        ) {

            alert(
                "Incorrect phone number or password."
            );

            return;
        }


        alert(
            "Login successful! Welcome to FoodieHub 🎉"
        );


        showHome();

    }

}


/* =========================================
   SHOW HOME PAGE
========================================= */

function showHome() {

    const authPage =
        document.getElementById("authPage");

    const homePage =
        document.getElementById("homePage");


    if (authPage) {
        authPage.classList.add("hidden");
    }

    if (homePage) {
        homePage.classList.remove("hidden");
    }


    updateCartCount();

}


/* =========================================
   LOGOUT
========================================= */

function logout() {

    document.getElementById("homePage")
        .classList.add("hidden");

    document.getElementById("authPage")
        .classList.remove("hidden");

    showSignIn();

    alert("You have been logged out.");

}

/* =========================================
   ADD TO CART
   (Will be used by Menu page)
========================================= */

function addToCart(food) {

    let cart =
        JSON.parse(
            localStorage.getItem("cart")
        ) || [];


    const existingItem =
        cart.find(
            item => item.name === food.name
        );


    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({

            name: food.name,

            price: food.price,

            image: food.image,

            quantity: 1

        });

    }


    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );


    updateCartCount();


    alert(
        food.name + " added to cart! 🛒"
    );

}


/* =========================================
   PAGE LOAD
========================================= */

document.addEventListener(
    "DOMContentLoaded",
    function() {

        updateCartCount();

    }
);
/* =========================================
   MENU PAGE - FOOD ITEMS
========================================= */

const foodItems = [

    {
        name: "Margherita Pizza",
        category: "Pizza",
        price: 249,
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002"
    },

    {
        name: "Farmhouse Pizza",
        category: "Pizza",
        price: 299,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38"
    },

    {
        name: "Cheese Burger",
        category: "Burger",
        price: 199,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd"
    },

    {
        name: "Veggie Burger",
        category: "Burger",
        price: 179,
        rating: 4.4,
        image: "https://images.unsplash.com/photo-1520072959219-c595dc870360"
    },

    {
        name: "Paneer Butter Masala",
        category: "Indian",
        price: 229,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7"
    },

    {
        name: "Masala Dosa",
        category: "Indian",
        price: 129,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976"
    },

    {
        name: "White Sauce Pasta",
        category: "Pasta",
        price: 219,
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601"
    },

    {
        name: "Arrabbiata Pasta",
        category: "Pasta",
        price: 229,
        rating: 4.4,
        image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9"
    },

    {
        name: "Chocolate Cake",
        category: "Dessert",
        price: 149,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587"
    },

    {
        name: "Gulab Jamun",
        category: "Dessert",
        price: 89,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1601303516534-9b7c5f9b6d87"
    },

    {
        name: "Cold Coffee",
        category: "Drinks",
        price: 99,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735"
    },

    {
        name: "Fresh Lemonade",
        category: "Drinks",
        price: 79,
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1523677011781-c91d1bbe2f3c"
    }

];


/* =========================================
   DISPLAY FOOD
========================================= */

function displayFood(items) {

    const container =
        document.getElementById("foodContainer");

    if (!container) {
        return;
    }


    container.innerHTML = "";


    if (items.length === 0) {

        container.innerHTML = `
            <div class="no-food">
                <h2>😔 Food Not Found</h2>
                <p>
                    Try searching for something else.
                </p>
            </div>
        `;

        return;
    }


    items.forEach(function(food) {

        /*
           Find original index of food.
           This helps us identify the food
           when Add to Cart is clicked.
        */

        const originalIndex =
            foodItems.indexOf(food);


        container.innerHTML += `

            <div class="food-card">

                <div class="food-image">

                    <img
                        src="${food.image}"
                        alt="${food.name}"
                    >

                </div>


                <div class="food-info">

                    <span class="food-category">
                        ${food.category}
                    </span>


                    <h3>
                        ${food.name}
                    </h3>


                    <div class="rating">
                        ⭐ ${food.rating}
                    </div>


                    <div class="food-bottom">

                        <span class="price">
                            ₹${food.price}
                        </span>


                        <button
                            class="add-btn"
                            onclick="addFoodToCart(${originalIndex})">

                            <i class="fa-solid fa-plus"></i>

                            Add

                        </button>

                    </div>

                </div>

            </div>

        `;
    });

}


/* =========================================
   CATEGORY FILTER
========================================= */

const categoryButtons =
    document.querySelectorAll(".category-btn");


categoryButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        /* Remove active from all buttons */

        categoryButtons.forEach(function(btn) {

            btn.classList.remove("active");

        });


        /* Add active to clicked button */

        this.classList.add("active");


        const category =
            this.getAttribute("data-category");


        if (category === "All") {

            displayFood(foodItems);

        } else {

            const filteredFood =
                foodItems.filter(function(food) {

                    return food.category === category;

                });


            displayFood(filteredFood);

        }

    });

});


/* =========================================
   SEARCH FOOD
========================================= */

const searchInput =
    document.getElementById("searchInput");


if (searchInput) {

    searchInput.addEventListener(
        "input",
        function() {

            const searchText =
                this.value.toLowerCase().trim();


            const searchedFood =
                foodItems.filter(function(food) {

                    return (
                        food.name
                            .toLowerCase()
                            .includes(searchText)

                        ||

                        food.category
                            .toLowerCase()
                            .includes(searchText)
                    );

                });


            displayFood(searchedFood);

        }
    );

}


/* =========================================
   ADD FOOD TO CART
========================================= */
function addFoodToCart(index) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let food = foodItems[index];

    let existingItem = cart.find(function(item) {
        return item.name === food.name;
    });

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            name: food.name,
            category: food.category,
            price: food.price,
            rating: food.rating,
            image: food.image,
            quantity: 1
        });

    }

    // Save cart
    localStorage.setItem("cart", JSON.stringify(cart));


    // DIRECTLY UPDATE CART NUMBER
    let cartCount = document.getElementById("cartCount");

    if (cartCount) {

        let totalItems = 0;

        cart.forEach(function(item) {
            totalItems += item.quantity;
        });

        cartCount.textContent = totalItems;
    }


    alert(food.name + " added to cart! 🛒");
}


// ================= CART PAGE =================

function displayCart() {
    const cartItemsContainer = document.getElementById("cartItems");

    if (!cartItemsContainer) {
        return;
    }

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <h2>Your Cart is Empty 🛒</h2>
                <p>Add some delicious food from the menu!</p>
                <a href="menu.html" class="checkout-btn">Go to Menu</a>
            </div>
        `;

        document.getElementById("subtotal").textContent = "₹0";
        document.getElementById("deliveryFee").textContent = "₹0";
        document.getElementById("total").textContent = "₹0";
        return;
    }

    let subtotal = 0;

    cartItemsContainer.innerHTML = cart.map((item, index) => {

        let itemTotal = item.price * item.quantity;
        subtotal += itemTotal;

        return `
            <div class="cart-item">

                <img src="${item.image}" alt="${item.name}">

                <div class="cart-item-info">
                    <h3>${item.name}</h3>
                    <p class="cart-category">${item.category}</p>
                    <p>₹${item.price}</p>
                </div>

                <div class="quantity-control">
                    <button onclick="decreaseQuantity(${index})">−</button>
                    <span>${item.quantity}</span>
                    <button onclick="increaseQuantity(${index})">+</button>
                </div>

                <div class="cart-item-total">
                    ₹${itemTotal}
                </div>

                <button class="remove-btn"
                    onclick="removeFromCart(${index})">
                    🗑
                </button>

            </div>
        `;
    }).join("");

    let deliveryFee = 40;
    let total = subtotal + deliveryFee;

    document.getElementById("subtotal").textContent = `₹${subtotal}`;
    document.getElementById("deliveryFee").textContent = `₹${deliveryFee}`;
    document.getElementById("total").textContent = `₹${total}`;
}


// Increase quantity
function increaseQuantity(index) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart[index].quantity++;

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();
    updateCartCount();
}


// Decrease quantity
function decreaseQuantity(index) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (cart[index].quantity > 1) {
        cart[index].quantity--;
    } else {
        cart.splice(index, 1);
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();
    updateCartCount();
}


// Remove item
function removeFromCart(index) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.splice(index, 1);

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();
    updateCartCount();
}


// Checkout
function goToCheckout() {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    window.location.href = "checkout.html";
}


// Load cart when page opens
document.addEventListener("DOMContentLoaded", function () {

    displayCart();
    updateCartCount();

});
// ================= CHECKOUT PAGE =================

function displayCheckout() {

    const checkoutItems = document.getElementById("checkoutItems");

    if (!checkoutItems) {
        return;
    }

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (cart.length === 0) {

        checkoutItems.innerHTML = `
            <p>Your cart is empty.</p>
        `;

        document.getElementById("checkoutSubtotal").textContent = "₹0";
        document.getElementById("checkoutTotal").textContent = "₹0";

        return;
    }

    let subtotal = 0;

    checkoutItems.innerHTML = cart.map(item => {

        let itemTotal = item.price * item.quantity;

        subtotal += itemTotal;

        return `
            <div class="checkout-item">

                <img src="${item.image}" alt="${item.name}">

                <div class="checkout-item-info">

                    <h4>${item.name}</h4>

                    <p>
                        ₹${item.price} × ${item.quantity}
                    </p>

                </div>

                <div class="checkout-item-price">
                    ₹${itemTotal}
                </div>

            </div>
        `;

    }).join("");


    let deliveryFee = 40;

    let total = subtotal + deliveryFee;


    document.getElementById("checkoutSubtotal").textContent =
        `₹${subtotal}`;

    document.getElementById("checkoutTotal").textContent =
        `₹${total}`;
}



// PLACE ORDER

const checkoutForm = document.getElementById("checkoutForm");

if (checkoutForm) {

    checkoutForm.addEventListener("submit", function(event) {

        event.preventDefault();


        let name = document.getElementById("customerName").value;

        let phone = document.getElementById("customerPhone").value;

        let email = document.getElementById("customerEmail").value;

        let address = document.getElementById("address").value;

        let payment =
            document.querySelector('input[name="payment"]:checked').value;


        if (!/^[0-9]{10}$/.test(phone)) {

            alert("Please enter a valid 10 digit phone number.");

            return;
        }


        let order = {

            name: name,
            phone: phone,
            email: email,
            address: address,
            payment: payment,
            cart: JSON.parse(localStorage.getItem("cart")) || []

        };


        localStorage.setItem(
            "foodieOrder",
            JSON.stringify(order)
        );


        window.location.href = "order-confirmation.html";

    });

}



// LOAD CHECKOUT

document.addEventListener("DOMContentLoaded", function() {

    displayCheckout();

});
// ================= ORDER CONFIRMATION =================

function displayOrderConfirmation() {

    const orderIdElement = document.getElementById("orderId");

    if (!orderIdElement) {
        return;
    }

    let order = JSON.parse(localStorage.getItem("foodieOrder"));

    if (!order) {
        alert("No order found.");
        window.location.href = "menu.html";
        return;
    }


    // Generate Order ID
    let orderId = "FH" + Math.floor(100000 + Math.random() * 900000);


    // Calculate total
    let subtotal = 0;

    order.cart.forEach(item => {
        subtotal += item.price * item.quantity;
    });

    let total = subtotal + 40;


    document.getElementById("orderId").textContent = orderId;

    document.getElementById("orderName").textContent =
        order.name;

    document.getElementById("orderPayment").textContent =
        order.payment;

    document.getElementById("orderTotal").textContent =
        "₹" + total;


    // Empty cart after successful order
    localStorage.removeItem("cart");

    updateCartCount();
}


document.addEventListener("DOMContentLoaded", function() {

    displayOrderConfirmation();

});
function submitContact(event) {

    event.preventDefault();

    alert("Thank you! Your message has been sent successfully. ❤️");

    event.target.reset();
}

