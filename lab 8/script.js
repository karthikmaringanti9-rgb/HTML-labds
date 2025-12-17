// Base Product class
class Product {
    constructor(name, price, image) {
        this.name = name;
        this.price = price;
        this.image = image;
    }

    getHTML() {
        return `
            <div class="product-card">
                <img src="${this.image}" alt="${this.name}">
                <h2>${this.name}</h2>
                <p class="price">$${this.price}</p>
            </div>
        `;
    }
}

// Inherited class (Electronics)
class Electronics extends Product {
    constructor(name, price, image, brand) {
        super(name, price, image);
        this.brand = brand;
    }

    getHTML() {
        return `
            <div class="product-card">
                <img src="${this.image}" alt="${this.name}">
                <h2>${this.name}</h2>
                <p>${this.brand}</p>
                <p class="price">$${this.price}</p>
            </div>
        `;
    }
}

// Inherited class (Clothing)
class Clothing extends Product {
    constructor(name, price, image, size) {
        super(name, price, image);
        this.size = size;
    }

    getHTML() {
        return `
            <div class="product-card">
                <img src="${this.image}" alt="${this.name}">
                <h2>${this.name}</h2>
                <p>Size: ${this.size}</p>
                <p class="price">$${this.price}</p>
            </div>
        `;
    }
}

// Create Product objects
const products = [
    new Electronics("Smartphone", 299, "https://via.placeholder.com/150", "Samsung"),
    new Electronics("Laptop", 799, "https://via.placeholder.com/150", "Dell"),
    new Clothing("T-Shirt", 25, "https://via.placeholder.com/150", "L"),
    new Clothing("Jeans", 49, "https://via.placeholder.com/150", "M")
];

// Display products
const productList = document.getElementById("product-list");
productList.innerHTML = products.map(p => p.getHTML()).join("");

// Theme Switching
document.getElementById("light").onclick = () =>
    document.documentElement.setAttribute("data-theme", "light");

document.getElementById("dark").onclick = () =>
    document.documentElement.setAttribute("data-theme", "dark");
