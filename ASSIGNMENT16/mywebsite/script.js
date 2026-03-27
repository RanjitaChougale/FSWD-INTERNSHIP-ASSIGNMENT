let products = [
    {
        name: "Phone",
        price: 15000,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
    },
    {
        name: "Laptop",
        price: 50000,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8"
    },
    {
        name: "T-Shirt",
        price: 500,
        category: "clothing",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"
    },
    {
        name: "Jeans",
        price: 1200,
        category: "clothing",
        image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246"
    }
];
function displayProducts(data){
    let container = document.getElementById("products");
    container.innerHTML = "";

    data.forEach(product => {
        container.innerHTML += `
            <div class="card">
                <img src="${product.image}">
                <h3>${product.name}</h3>
                <p>₹${product.price}</p>
            </div>
        `;
    });
}

function filterProducts(){
    let value = document.getElementById("filter").value;

    if(value === "all"){
        displayProducts(products);
    } else {
        let filtered = products.filter(p => p.category === value);
        displayProducts(filtered);
    }
}

// Initial load
displayProducts(products);