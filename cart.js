function loadCart(){
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const container = document.getElementById("cartItems");

    container.innerHTML = "";

    cart.forEach((item, index) =>{
        container.innerHTML += `
            <div class="cart-item">
                <img src="${item.img}" alt="">
                <div>
                    <h3>${item.name}</h3>
                    <p>₹${item.price}</p>
                </div>

                <button class="remove-btn" onclick="removeItem(${index})">Remove</button>
            </div>
        `;
    });
}

function removeItem(i){
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.splice(i,1);
    localStorage.setItem("cart", JSON.stringify(cart));
    loadCart();
}

function goCheckout(){
    window.location.href = "checkout.html";
}

loadCart();
