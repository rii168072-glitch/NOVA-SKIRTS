
const products = [
    {
        id: 1,
        name: "Elegant Beige Skirt",
        price: 299,
        image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=700"
    },
    {
        id: 2,
        name: "Classic Black Skirt",
        price: 349,
        image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=700"
    },
    {
        id: 3,
        name: "Luxury Pleated Skirt",
        price: 399,
        image: "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=700"
    }
];

let cart = [];

// حط هنا رقم WhatsApp ديال المتجر، بلا + ولا مسافات
const WHATSAPP_NUMBER = "2126XXXXXXXX";

const productContainer = document.getElementById("products");
const cartOverlay = document.getElementById("cart-overlay");
const orderOverlay = document.getElementById("order-overlay");

function displayProducts() {
    productContainer.innerHTML = "";

    products.forEach(product => {
        const card = document.createElement("article");
        card.className = "product-card";

        const img = document.createElement("img");
        img.src = product.image;
        img.alt = product.name;

        const title = document.createElement("h3");
        title.textContent = product.name;

        const price = document.createElement("p");
        price.textContent = product.price + " MAD";

        const button = document.createElement("button");
        button.textContent = "ADD TO BAG";

        button.addEventListener("click", () => {
            cart.push(product);
            updateCart();
            button.textContent = "ADDED ✓";

            setTimeout(() => {
                button.textContent = "ADD TO BAG";
            }, 1000);
        });

        card.append(img, title, price, button);
        productContainer.appendChild(card);
    });
}

function updateCart() {
    document.getElementById("cart-button").textContent =
        `BAG (${cart.length})`;

    const items = document.getElementById("cart-items");
    items.innerHTML = "";

    let total = 0;

    cart.forEach((product, index) => {
        total += product.price;

        const row = document.createElement("div");
        row.className = "cart-item";

        const name = document.createElement("span");
        name.textContent = `${product.name} - ${product.price} MAD`;

        const remove = document.createElement("button");
        remove.textContent = "REMOVE";

        remove.addEventListener("click", () => {
            cart.splice(index, 1);
            updateCart();
        });

        row.append(name, remove);
        items.appendChild(row);
    });

    document.getElementById("cart-total").textContent = total;
    document.getElementById("order-total").textContent = total;
}

document.getElementById("cart-button").addEventListener("click", () => {
    cartOverlay.style.display = "flex";
});

document.getElementById("close-cart").addEventListener("click", () => {
    cartOverlay.style.display = "none";
});

document.getElementById("checkout").addEventListener("click", () => {
    if (cart.length === 0) {
        alert("Your bag is empty!");
        return;
    }

    cartOverlay.style.display = "none";
    orderOverlay.style.display = "flex";
    updateCart();
});

document.getElementById("close-order").addEventListener("click", () => {
    orderOverlay.style.display = "none";
});

document.getElementById("order-form").addEventListener("submit", (event) => {
    event.preventDefault();

    if (cart.length === 0) {
        alert("Your bag is empty!");
        return;
    }

    if (WHATSAPP_NUMBER.includes("X")) {
        alert("First, add your store WhatsApp number in script.js");
        return;
    }

    const name = document.getElementById("customer-name").value.trim();
    const phone = document.getElementById("customer-phone").value.trim();
    const city = document.getElementById("customer-city").value.trim();
    const address = document.getElementById("customer-address").value.trim();

    let message = "Hello NOVA SKIRTS! I want to place an order:%0A%0A";
    let total = 0;

    cart.forEach(product => {
        message += `- ${product.name}: ${product.price} MAD%0A`;
        total += product.price;
    });

    message += `%0ATotal: ${total} MAD`;
    message += `%0A%0AName: ${encodeURIComponent(name)}`;
    message += `%0APhone: ${encodeURIComponent(phone)}`;
    message += `%0ACity: ${encodeURIComponent(city)}`;
    message += `%0AAddress: ${encodeURIComponent(address)}`;

    const whatsappURL =
        `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;

    window.open(whatsappURL, "_blank");
});

displayProducts();
updateCart();
