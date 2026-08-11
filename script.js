/* ================= CART ================= */

let cart = [];


/* ================= ADD TO CART ================= */

function addToCart(name, price) {

    let existingProduct = cart.find(function(item) {

        return item.name === name;

    });


    if (existingProduct) {

        existingProduct.quantity++;

    } else {

        cart.push({

            name: name,

            price: price,

            quantity: 1

        });

    }


    updateCart();


    alert(name + " added to cart! 🛒");

}


/* ================= UPDATE CART COUNT ================= */

function updateCart() {

    let count = 0;


    cart.forEach(function(item) {

        count += item.quantity;

    });


    document.getElementById("cartCount").innerText = count;

}


/* ================= OPEN CART ================= */

function openCart() {

    document.getElementById("cartModal").style.display = "flex";

    displayCart();

}


/* ================= CLOSE CART ================= */

function closeCart() {

    document.getElementById("cartModal").style.display = "none";

}


/* ================= DISPLAY CART ================= */

function displayCart() {

    let cartItems = document.getElementById("cartItems");

    let total = 0;


    if (cart.length === 0) {

        cartItems.innerHTML = `

            <div class="empty-cart">

                <h3>
                    Your cart is empty 🛒
                </h3>

                <p>
                    Add some products to your cart.
                </p>

            </div>

        `;


        document.getElementById("cartTotal").innerText = "0";

        return;

    }


    cartItems.innerHTML = "";


    cart.forEach(function(item, index) {

        let itemTotal = item.price * item.quantity;


        total += itemTotal;


        cartItems.innerHTML += `

            <div class="cart-item">

                <div>

                    <h3>
                        ${item.name}
                    </h3>

                    <p>
                        ₹${item.price}
                    </p>

                </div>


                <div class="quantity">

                    <button
                        onclick="decreaseQuantity(${index})"
                    >
                        −
                    </button>


                    <span>
                        ${item.quantity}
                    </span>


                    <button
                        onclick="increaseQuantity(${index})"
                    >
                        +
                    </button>

                </div>


                <strong>
                    ₹${itemTotal}
                </strong>

            </div>

        `;

    });


    document.getElementById("cartTotal").innerText = total;

}


/* ================= INCREASE QUANTITY ================= */

function increaseQuantity(index) {

    cart[index].quantity++;


    updateCart();

    displayCart();

}


/* ================= DECREASE QUANTITY ================= */

function decreaseQuantity(index) {

    if (cart[index].quantity > 1) {

        cart[index].quantity--;

    } else {

        cart.splice(index, 1);

    }


    updateCart();

    displayCart();

}


/* ================= FILTER PRODUCTS ================= */

function filterProducts(category) {

    let products =
        document.querySelectorAll(".product");


    products.forEach(function(product) {

        if (category === "all") {

            product.style.display = "block";

        } else {

            if (
                product.dataset.category === category
            ) {

                product.style.display = "block";

            } else {

                product.style.display = "none";

            }

        }

    });


    document.querySelector(
        ".products-section"
    ).scrollIntoView({

        behavior: "smooth"

    });

}


/* ================= SEARCH ================= */

function searchProducts() {

    let search =
        document
            .getElementById("searchInput")
            .value
            .toLowerCase();


    let products =
        document.querySelectorAll(".product");


    products.forEach(function(product) {

        let name =
            product.dataset.name.toLowerCase();


        if (name.includes(search)) {

            product.style.display = "block";

        } else {

            product.style.display = "none";

        }

    });

}


/* ================= SORT PRODUCTS ================= */

function sortProducts() {

    let container =
        document.getElementById("productList");


    let products =
        Array.from(
            container.querySelectorAll(".product")
        );


    let sortValue =
        document.getElementById(
            "sortProducts"
        ).value;


    if (sortValue === "low") {

        products.sort(function(a, b) {

            return Number(a.dataset.price)
                -
                Number(b.dataset.price);

        });

    }


    else if (sortValue === "high") {

        products.sort(function(a, b) {

            return Number(b.dataset.price)
                -
                Number(a.dataset.price);

        });

    }


    else if (sortValue === "rating") {

        products.sort(function(a, b) {

            return Number(b.dataset.rating)
                -
                Number(a.dataset.rating);

        });

    }


    products.forEach(function(product) {

        container.appendChild(product);

    });

}


/* ================= WISHLIST ================= */

function addWishlist(element) {

    element.classList.toggle("active");


    if (
        element.classList.contains("active")
    ) {

        element.innerText = "♥";

    } else {

        element.innerText = "♡";

    }

}


/* ================= LOGIN ================= */

function openLogin() {

    document.getElementById(
        "loginModal"
    ).style.display = "flex";

}


function closeLogin() {

    document.getElementById(
        "loginModal"
    ).style.display = "none";

}


/* ================= LOGIN FUNCTION ================= */

function login() {

    let mobile =
        document.getElementById(
            "mobile"
        ).value;


    let password =
        document.getElementById(
            "password"
        ).value;


    if (
        mobile === "" ||
        password === ""
    ) {

        alert(
            "Please enter mobile number and password."
        );

        return;

    }


    alert(
        "Login successful! 🎉"
    );


    closeLogin();

}


/* ================= SUBSCRIBE ================= */

function subscribe() {

    let email =
        document.getElementById(
            "email"
        ).value;


    if (email === "") {

        alert(
            "Please enter your email."
        );

        return;

    }


    alert(
        "Thank you for subscribing! 🎉"
    );


    document.getElementById(
        "email"
    ).value = "";

}


/* ================= CHECKOUT ================= */

function checkout() {

    if (cart.length === 0) {

        alert(
            "Your cart is empty!"
        );

        return;

    }


    alert(
        "Order placed successfully! 🎉"
    );


    cart = [];


    updateCart();

    displayCart();

}