const PRODUCT_URL = "http://localhost:5000/api/products";
const LOW_STOCK_LIMIT = 5;

// Load products when page opens
window.onload = loadProducts;

function loadProducts() {
    fetch(PRODUCT_URL, { cache: "no-store" })
        .then(res => res.json())
        .then(products => {
            const table = document.getElementById("productTable");
            table.innerHTML = "";

            products.forEach(p => {
                const lowStock = p.quantity <= LOW_STOCK_LIMIT ? "⚠️ Low Stock" : "";

                table.innerHTML += `
                    <tr>
                        <td>${p.name} ${lowStock}</td>
                        <td>
                            <input type="number" id="price-${p._id}" value="${p.price}">
                        </td>
                        <td>
                            <input type="number" id="qty-${p._id}" value="${p.quantity}">
                        </td>
                        <td>
                            <button onclick="updateProduct('${p._id}')">Update</button>
                            <button onclick="deleteProduct('${p._id}')">Delete</button>
                        </td>
                    </tr>
                `;
            });
        })
        .catch(err => console.error("Load error:", err));
}

// ADD product
function addProduct() {
    const name = document.getElementById("name").value;
    const price = document.getElementById("price").value;
    const quantity = document.getElementById("quantity").value;

    fetch(PRODUCT_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, price, quantity })
    })
    .then(res => res.json())
    .then(() => loadProducts());
}

// UPDATE product
function updateProduct(id) {
    const price = document.getElementById(`price-${id}`).value;
    const quantity = document.getElementById(`qty-${id}`).value;

    fetch(`${PRODUCT_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ price, quantity })
    })
    .then(res => res.json())
    .then(() => loadProducts());
}

// DELETE product
function deleteProduct(id) {
    fetch(`${PRODUCT_URL}/${id}`, {
        method: "DELETE"
    })
    .then(res => res.json())
    .then(() => loadProducts());
}
