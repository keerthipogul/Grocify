// ==========================
// Shopping Cart
// ==========================

let cart = [];
let total = 0;

function addToCart(product, price) {

    cart.push({
        name: product,
        price: price
    });

    total += price;

    document.getElementById("total").innerText = total;

    let li = document.createElement("li");
    li.className = "list-group-item";
    li.innerHTML = `${product} - ₹${price}`;

    document.getElementById("cartItems").appendChild(li);

    alert(product + " added to cart!");
}


// ==========================
// Search Products
// ==========================

function searchProducts() {

    let input = document.getElementById("searchInput").value.toLowerCase();

    let products = document.querySelectorAll(".product-item");

    products.forEach(function(product){

        let productName = product.querySelector("h5").textContent.toLowerCase();

        if(input === ""){
            product.style.display = "";
        }
        else if(productName.includes(input)){
            product.style.display = "";
        }
        else{
            product.style.display = "none";
        }

    });

}


// ==========================
// Filter Products
// ==========================

function filterProducts() {

    let category = document.getElementById("categoryFilter").value;

    let products = document.querySelectorAll(".product-item");

    products.forEach(function(product){

        if(category === "all"){
            product.style.display = "";
        }
        else if(product.classList.contains(category)){
            product.style.display = "";
        }
        else{
            product.style.display = "none";
        }

    });

}
async function placeOrder() {

    let name = document.getElementById("customerName").value;
    let phone = document.getElementById("customerPhone").value;
    let address = document.getElementById("customerAddress").value;

    if (name === "" || phone === "" || address === "") {
        alert("Please fill all the details.");
        return;
    }

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const orderData = {
        customerName: name,
        customerPhone: phone,
        customerAddress: address,
        items: cart,
        total: total
    };

    try {

        const response = await fetch("http://localhost:5000/api/orders", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(orderData)

        });

        const data = await response.json();

        alert(data.message);

        cart = [];
        total = 0;

        document.getElementById("cartItems").innerHTML = "";
        document.getElementById("total").innerText = "0";

        document.getElementById("checkoutForm").reset();

    } catch (error) {

        alert("Failed to place order!");

        console.log(error);

    }

}