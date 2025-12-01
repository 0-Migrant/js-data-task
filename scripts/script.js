const products = [
  {
    id: 1,
    slug: "galaxy-s24-ultra",
    title: "Samsung Galaxy S24 Ultra",
    description: "6.8-inch AMOLED display, Snapdragon 8 Gen 3, 200MP camera.",
    image: "../assets/samsung.png",
    old_price: 1499,
    price_after_sale: 1299,
    currency: "USD",
  },
  {
    id: 2,
    slug: "iphone-15-pro-max",
    title: "Apple iPhone 15 Pro Max",
    description:
      "A17 Pro chip, titanium design, 48MP camera, long battery life.",
    image: "../assets/img.svg",
    old_price: 1599,
    price_after_sale: 1499,
    currency: "USD",
  },
  {
    id: 3,
    slug: "macbook-air-m3",
    title: "MacBook Air M3",
    description: "13-inch Retina display, M3 chip, 8GB RAM, 256GB SSD.",
    image: "../assets/samsung.png",
    old_price: 1399,
    price_after_sale: 1249,
    currency: "USD",
  },
  {
    id: 4,
    slug: "lenovo-legion-7",
    title: "Lenovo Legion 7",
    description:
      "AMD Ryzen 9, RTX 4070, 16GB RAM, 1TB SSD, 16-inch QHD display.",
    image: "../assets/img.svg",
    old_price: 2199,
    price_after_sale: 1999,
    currency: "USD",
  },
  {
    id: 5,
    slug: "anker-powercore-20000",
    title: "Anker PowerCore 20000mAh Power Bank",
    description: "High-capacity portable charger with fast charging.",
    image: "../assets/samsung.png",
    old_price: 69,
    price_after_sale: 49,
    currency: "USD",
  },
  {
    id: 6,
    slug: "sony-wh-1000xm5",
    title: "Sony WH-1000XM5 Headphones",
    description: "Industry-leading noise-canceling wireless headphones.",
    image: "../assets/img.svg",
    old_price: 399,
    price_after_sale: 349,
    currency: "USD",
  },
  {
    id: 7,
    slug: "logitech-mx-master-3s",
    title: "Logitech MX Master 3S Mouse",
    description:
      "Ergonomic wireless mouse with precision tracking and fast scrolling.",
    image: "../assets/samsung.png",
    old_price: 119,
    price_after_sale: 99,
    currency: "USD",
  },
  {
    id: 8,
    slug: "apple-airpods-pro-2",
    title: "Apple AirPods Pro (2nd Gen)",
    description:
      "Active noise cancellation, personalized spatial audio, USB-C case.",
    image: "../assets/img.svg",
    old_price: 299,
    price_after_sale: 269,
    currency: "USD",
  },
];

// This will make me map on the data and put them into the product cards
document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".product-card");
  for (let i = 0; i < products.length; i++) {
    const product = products[i];
    const card = cards[i];
    if (!product || !card) continue;
    // I used dir for make it better to mintance, but simple i can use >>> if (img && basename) img.src = "./assist/" + basename; <<< if i want one line
    const img = card.querySelector("img");
    let dir = "./assist/";
    const basename = product.image ? product.image.split("/").pop() : "";
    if (img && basename) img.src = dir + basename;
    if (img && product.title) img.alt = product.title;

    const data = card.querySelector(".data-container");
    const titleEl = data ? data.querySelector(".product-title") : null;
    const descEl = data ? data.querySelectorAll(".product-desc")[0] : null;
    const priceEl = data ? data.querySelector(".price") : null;

    if (titleEl && product.title) titleEl.textContent = product.title;
    if (descEl && product.description) descEl.textContent = product.description;
    if (
      priceEl &&
      typeof product.price_after_sale === "number" &&
      typeof product.old_price === "number"
    ) {
      priceEl.innerHTML = `${product.price_after_sale.toFixed(
        2
      )}$<del> ${product.old_price.toFixed(2)}$</del>`;
    }
  }
});
