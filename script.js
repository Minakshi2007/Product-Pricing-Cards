
const billingToggle = document.getElementById("billingToggle");

const prices = document.querySelectorAll(".price");


// Monthly and Yearly Price Toggle

billingToggle.addEventListener("change", function() {

    prices.forEach(function(price) {

        const monthPrice = price.getAttribute("data-month");

        const yearPrice = price.getAttribute("data-year");

        if (billingToggle.checked) {

            price.innerHTML = "₹" + yearPrice + " <small>/month</small>";

        } else {

            price.innerHTML = "₹" + monthPrice + " <small>/month</small>";

        }

    });

});


// Choose Plan Button

const buttons = document.querySelectorAll(".plan-btn");

buttons.forEach(function(button) {

    button.addEventListener("click", function() {

        const planName = this.parentElement.querySelector("h2").textContent;

        alert("You selected the " + planName + " Plan!");

    });

});
