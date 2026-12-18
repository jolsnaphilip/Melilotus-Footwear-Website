
// ====================================
// 1. NAVIGATION
// ====================================

let menuButton = document.getElementById("menuButton");

let navigation = document.querySelector(".navigation");

if (menuButton && navigation) {

    menuButton.addEventListener("click", function() {

        navigation.classList.toggle("show");

        let isOpen = navigation.classList.contains("show");

        menuButton.setAttribute("aria-expanded", isOpen);

    });

    let navigationLinks = navigation.querySelectorAll("a");

    navigationLinks.forEach(function(link) {

        link.addEventListener("click", function() {

            navigation.classList.remove("show");

            menuButton.setAttribute("aria-expanded", "false");

        });

    });

}


// ====================================
// 2. WEBSITE SEARCH
// ====================================

let searchInput = document.getElementById("siteSearch");

let searchStatus = document.getElementById("searchStatus");

let searchableCards = document.querySelectorAll(
    ".product-card, .category-card, .new-arrival-card"
);

if (searchInput) {

    searchInput.addEventListener("input", function() {

        let searchText = searchInput.value.toLowerCase().trim();

        let matchCount = 0;

        searchableCards.forEach(function(card) {

            let cardText = card.textContent.toLowerCase();

            let image = card.querySelector("img");

            if (image) {
                cardText += " " + image.alt.toLowerCase();
            }

            if (cardText.includes(searchText)) {

                card.hidden = false;
                matchCount++;

            } else {

                card.hidden = true;

            }

        });

        if (searchText === "") {

            searchStatus.textContent = "";

        } else if (matchCount === 0) {

            searchStatus.textContent =
                "No matching footwear found.";

        } else {

            searchStatus.textContent =
                matchCount + " matching items found.";

        }

    });


    searchInput.addEventListener("keydown", function(event) {

        if (event.key === "Enter") {

            let firstMatch = Array.from(searchableCards).find(
                function(card) {
                    return !card.hidden;
                }
            );

            if (firstMatch) {

                firstMatch.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });

            }

        }

    });

}


// ====================================
// 3. SHOPPING BAG
// ====================================

let cart = [];

let cartButton = document.getElementById("cartButton");

let cartCount = document.getElementById("cartCount");

let cartOverlay = document.getElementById("cartOverlay");

let closeCart = document.getElementById("closeCart");

let cartItems = document.getElementById("cartItems");

let cartSummary = document.getElementById("cartSummary");

let clearCart = document.getElementById("clearCart");

let continueShopping =
    document.getElementById("continueShopping");


// UPDATE SHOPPING BAG

function updateCart() {

    let totalItems = 0;

    cart.forEach(function(item) {
        totalItems += item.quantity;
    });

    cartCount.textContent = totalItems;

    cartSummary.textContent =
        totalItems + " items in your bag";

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        let emptyMessage = document.createElement("p");

        emptyMessage.textContent =
            "Your shopping bag is empty.";

        cartItems.appendChild(emptyMessage);

    }

    cart.forEach(function(item, index) {

        let cartRow = document.createElement("div");

        cartRow.className = "cart-item";

        let productName = document.createElement("p");

        productName.textContent =
            item.name + " × " + item.quantity;

        let removeButton = document.createElement("button");

        removeButton.textContent = "Remove";

        removeButton.type = "button";

        removeButton.addEventListener("click", function() {

            cart.splice(index, 1);

            updateCart();

        });

        cartRow.appendChild(productName);

        cartRow.appendChild(removeButton);

        cartItems.appendChild(cartRow);

    });

}


// ADD PRODUCT TO BAG

let addButtons = document.querySelectorAll(".add-to-bag");

addButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        let productName = button.dataset.product;

        let existingProduct = cart.find(function(item) {

            return item.name === productName;

        });

        if (existingProduct) {

            existingProduct.quantity++;

        } else {

            cart.push({
                name: productName,
                quantity: 1
            });

        }

        updateCart();

        cartOverlay.hidden = false;

    });

});


// OPEN BAG

if (cartButton) {

    cartButton.addEventListener("click", function() {

        updateCart();

        cartOverlay.hidden = false;

    });

}


// CLOSE BAG

function closeShoppingBag() {

    cartOverlay.hidden = true;

    if (cartButton) {
        cartButton.focus();
    }

}

if (closeCart) {

    closeCart.addEventListener("click", closeShoppingBag);

}

if (continueShopping) {

    continueShopping.addEventListener(
        "click",
        closeShoppingBag
    );

}


// CLOSE WHEN CLICKING OUTSIDE

if (cartOverlay) {

    cartOverlay.addEventListener("click", function(event) {

        if (event.target === cartOverlay) {

            closeShoppingBag();

        }

    });

}


// CLEAR BAG

if (clearCart) {

    clearCart.addEventListener("click", function() {

        cart = [];

        updateCart();

    });

}


// ESCAPE KEY

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape" && cartOverlay && !cartOverlay.hidden) {

        closeShoppingBag();

    }

});


// ====================================
// 4. ACCOUNT BUTTON
// ====================================

let accountButton = document.getElementById("accountButton");

if (accountButton) {

    accountButton.addEventListener("click", function() {

        alert(
            "Account login is not connected in this website demo yet."
        );

    });

}


// ====================================
// 5. NEWSLETTER FORM
// ====================================

let newsletterForm =
    document.getElementById("newsletterForm");

let newsletterMessage =
    document.getElementById("newsletterMessage");

if (newsletterForm) {

    newsletterForm.addEventListener("submit", function(event) {

        event.preventDefault();

        newsletterMessage.textContent =
            "Thank you! This is a demo signup and no email was sent.";

        newsletterForm.reset();

    });

}


// ====================================
// 6. AUTOMATIC BOOTSTRAP CAROUSEL
// ====================================

let galleryCarousel =
    document.getElementById("galleryCarousel");

if (galleryCarousel) {

    let carousel = new bootstrap.Carousel(
        galleryCarousel,
        {
            interval: 3000,
            pause: false,
            wrap: true
        }
    );

    carousel.cycle();

}
