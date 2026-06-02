let total = 0;

function addToCart(item, price){

    let cartItems = document.getElementById("cart-items");

    let li = document.createElement("li");

    li.innerHTML = item + " - ₹" + price;

    cartItems.appendChild(li);

    total = total + price;

    document.getElementById("total").innerHTML = total;
}