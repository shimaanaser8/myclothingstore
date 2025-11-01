function goToCheckout() {
    window.location.href = "checkout.html";
}


document.addEventListener("DOMContentLoaded", function () {
    
    const cartItemsList = document.querySelector(".cart-items"); 
    const totalAmount = document.querySelector(".total-amount"); 
    let totalPrice = 0; 

    const addToCartButtons = document.querySelectorAll(".product button, .product2 button");


    addToCartButtons.forEach((button) => {
        button.addEventListener("click", function () {
            const product = button.parentElement; 
            const productName = product.querySelector("h3").textContent; 
            const productPrice = parseFloat(product.querySelector("p").textContent.replace("$", ""));

          
            const cartItem = document.createElement("li");
            cartItem.textContent = `${productName} - $${productPrice}`;
            cartItem.style.cursor = "pointer";
            cartItem.style.padding = "5px";
            cartItem.style.borderBottom = "1px solid #ccc";


            cartItem.addEventListener("click", function () {
                cartItemsList.removeChild(cartItem);
                totalPrice -= productPrice; 
                totalAmount.textContent = `Total: $${totalPrice}`;
            });

            cartItemsList.appendChild(cartItem);


            totalPrice += productPrice;
            totalAmount.textContent = `Total: $${totalPrice}`;
        });
    });


    function goToCheckout() {
        window.location.href = "checkout.html";
    }


    const catalogLink = document.querySelector("nav a:nth-child(1)");
    const cartLink = document.querySelector("nav a:nth-child(2)");
    const checkoutLink = document.querySelector("nav a:nth-child(3)");

    const catalogSection = document.querySelector(".catalog");
    const cartSection = document.querySelector(".cart");
    const checkoutPage = "checkout.html";

    catalogLink.addEventListener("click", function (event) {
        event.preventDefault();
        catalogSection.scrollIntoView({ behavior: "smooth" });
    });

    cartLink.addEventListener("click", function (event) {
        event.preventDefault();
        cartSection.scrollIntoView({ behavior: "smooth" });
    });

    checkoutLink.addEventListener("click", function (event) {
        event.preventDefault();
        window.location.href = checkoutPage;
    });
});



document.addEventListener("DOMContentLoaded", function () {
    const checkoutForm = document.getElementById("checkoutForm");
    const thankYouMessage = document.getElementById("thankYouMessage");

    checkoutForm.addEventListener("submit", function (event) {
        event.preventDefault(); 

      
        checkoutForm.style.display = "none";
        thankYouMessage.style.display = "block";
    });
});


function goHome() {
    window.location.href = "index.html"; 
}





