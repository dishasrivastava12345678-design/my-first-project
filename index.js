//NAVBAR SCROLL */
window.addEventListener("scroll", () => {
    let navbar = document.querySelector(".header");
    navbar.classList.toggle("scrolled", window.scrollY > 20);
});

/* TO TOP BUTTON */
let toTop = document.getElementById("to-top");
window.addEventListener("scroll", () => {
    if (window.scrollY > 300) toTop.classList.add("show");
    else toTop.classList.remove("show");
});
toTop.onclick = () =>
    window.scrollTo({ top: 0, behavior: "smooth" });

/* MOBILE MENU */
const menuBtn = document.getElementById("menu_btn");
const navLinks = document.getElementById("nav_links");
const menuIcon = document.querySelector(".menu-btn i");

menuBtn.onclick = () => {
    navLinks.classList.toggle("open");
    menuIcon.classList = navLinks.classList.contains("open")
        ? "ri-close-line"
        : "ri-menu-line";
};

/* LOGIN POPUP */
let loginPopup = document.getElementById("loginPopup");
document.getElementById("openLogin").onclick = () =>
    loginPopup.classList.add("active");
document.getElementById("closeLogin").onclick = () =>
    loginPopup.classList.remove("active");
window.onclick = (e) => {
    if (e.target === loginPopup) loginPopup.classList.remove("active");
};

/* SLIDER */
let slides = document.querySelectorAll(".slide");
let index = 0;
setInterval(() => {
    slides.forEach(s => s.classList.remove("active"));
    slides[index].classList.add("active");
    index = (index + 1) % slides.length;
})

        /* CART SYSTEM FIXED */
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let cartCount = document.getElementById("cartCount");

document.querySelectorAll(".add-cart").forEach((btn) => {
    btn.onclick = (e) => {
        let card = e.target.closest(".menu-card");

        let item = {
            name: card.querySelector("h3").innerText,  // FIXED
            price: parseInt(card.querySelector(".price").innerText.replace("₹","")), // FIXED
            img: card.querySelector("img").src  // FIXED
        };

        cart.push(item);
        cartCount.innerText = cart.length;

        localStorage.setItem("cart", JSON.stringify(cart));

        alert(item.name + " added to cart!");
    };
});




addToCartButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Button ke parent element se food name le rahe hain
        const parent = button.parentElement;
        const itemName = parent.querySelector('.food-name').innerText;
        const itemPrice = parent.querySelector('.food-price').innerText;

        console.log("Item Name:", itemName);  // Ye undefined nahi aana chahiye
        console.log("Price:", itemPrice);
    });
});
