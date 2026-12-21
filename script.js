
// ==========================================
// CAMPUS CANTEEN - INTERACTIVE JAVASCRIPT
// WT LAB TASK - 03
// ==========================================


// MODULE 1: VARIABLES AND SCOPE

const canteenName = "RGUKT Campus Canteen";
const gstRate = 0.05;

let cart = [];

var welcomeMessage = "Welcome to Campus Canteen";


// MODULE 2: FOOD DATA


const foodItems = [
    {
        id: 1,
        name: "Veg Fried Rice",
        price: 80,
        image: "images/fried-rice.jpg"
    },
    {
        id: 2,
        name: "Chicken Biryani",
        price: 150,
        image: "images/biryani.jpg"
    },
    {
        id: 3,
        name: "Masala Dosa",
        price: 60,
        image: "images/dosa.jpg"
    },
    {
        id: 4,
        name: "Sandwich",
        price: 50,
        image: "images/sandwich.jpg"
    },
    {
        id: 5,
        name: "Fresh Juice",
        price: 40,
        image: "images/juice.jpg"
    }
];



// MODULE 3: FUNCTIONS

// A. Function Declaration

function calculateTotal(price, quantity) {
    return price * quantity;
}


// B. Function Expression

const calculateGST = function(amount) {
    return amount * gstRate;
};


// C. Arrow Function

const calculateDiscount = (amount) => amount * 0.10;


// D. IIFE - Application Initialization

(function() {
    console.log("Canteen Application Initialized");
    console.log(welcomeMessage);
    console.log("Canteen:", canteenName);
})();


// MODULE 4: VARIABLES AND SCOPE DEMONSTRATION

function exploreScope() {

    const output = document.getElementById("scopeOutput");

    let result = "";

    // Global Scope
    result += "Global Scope: " + canteenName + "<br>";

    // Function Scope
    function showFunctionScope() {
        let bill = 500;
        result += "Function Scope: " + bill + "<br>";
    }

    showFunctionScope();

    // Block Scope
    if (true) {
        let discount = 50;
        const tax = 5;

        result += "Block Scope - Discount: " + discount + "<br>";
        result += "Block Scope - Tax: " + tax + "<br>";
    }

    // Lexical Scope
    function outerFunction() {
        let cartTotal = 300;

        function innerFunction() {
            result += "Lexical Scope: " + cartTotal + "<br>";
        }

        innerFunction();
    }

    outerFunction();

    // var, let and const
    var food = "Biryani";
    let quantity = 2;
    const price = 150;

    result += "var: " + food + "<br>";
    result += "let: " + quantity + "<br>";
    result += "const: ₹" + price;

    output.innerHTML = result;

    console.log(result);
}

document.getElementById("scopeBtn")
.addEventListener("click", exploreScope);


// FUNCTION DEMONSTRATION BUTTONS

// Function Declaration
document.getElementById("declarationBtn")
.addEventListener("click", function() {

    let total = calculateTotal(100, 2);

    document.getElementById("functionOutput").innerHTML =
        "Function Declaration: Total = ₹" + total;
});


// Function Expression
document.getElementById("expressionBtn")
.addEventListener("click", function() {

    let gst = calculateGST(500);

    document.getElementById("functionOutput").innerHTML =
        "Function Expression: GST = ₹" + gst;
});


// Arrow Function
document.getElementById("arrowBtn")
.addEventListener("click", function() {

    let discount = calculateDiscount(500);

    document.getElementById("functionOutput").innerHTML =
        "Arrow Function: Discount = ₹" + discount;
});


// Anonymous Function
document.getElementById("anonymousBtn")
.addEventListener("click", function() {

    document.getElementById("functionOutput").innerHTML =
        "Anonymous Function: Button clicked successfully!";
});


// IIFE Demonstration
document.getElementById("iifeBtn")
.addEventListener("click", function() {

    (function() {
        document.getElementById("functionOutput").innerHTML =
            "IIFE: Application initialized immediately!";
    })();

});


// MODULE 5: JAVASCRIPT EVENTS

const mouseBtn = document.getElementById("mouseBtn");

mouseBtn.addEventListener("click", function() {
    document.getElementById("eventOutput").innerHTML =
        "Click Event: Mouse button clicked!";
});

mouseBtn.addEventListener("dblclick", function() {
    document.getElementById("eventOutput").innerHTML =
        "Double Click Event detected!";
});

mouseBtn.addEventListener("mouseover", function() {
    document.getElementById("eventOutput").innerHTML =
        "Mouse Over Event detected!";
});

mouseBtn.addEventListener("mouseout", function() {
    document.getElementById("eventOutput").innerHTML =
        "Mouse Out Event detected!";
});


// Keyboard Events

const keyInput = document.getElementById("keyInput");

keyInput.addEventListener("keydown", function(event) {
    document.getElementById("eventOutput").innerHTML =
        "Key Down: " + event.key;
});

keyInput.addEventListener("keyup", function(event) {
    console.log("Key released:", event.key);
});


// Form Events

const demoForm = document.getElementById("demoForm");
const demoName = document.getElementById("demoName");

demoName.addEventListener("focus", function() {
    this.style.border = "2px solid #e64a19";
});

demoName.addEventListener("blur", function() {
    this.style.border = "1px solid #ccc";
});

demoForm.addEventListener("submit", function(event) {

    event.preventDefault();

    document.getElementById("eventOutput").innerHTML =
        "Form Submitted! Welcome " + demoName.value;
});


// MODULE 6: EVENT HANDLING AND TRIGGERS

const triggerBtn = document.getElementById("triggerBtn");


// DOM Event Property
triggerBtn.onclick = function() {
    document.getElementById("triggerOutput").innerHTML =
        "DOM Event Property: Event triggered!";
};


// Inline Event Handling
window.showInlineMessage = function() {
    document.getElementById("triggerOutput").innerHTML =
        "Inline Event Handling: Button clicked!";
};


// Add an inline event demonstration button
const inlineButton = document.createElement("button");

inlineButton.textContent = "Test Inline Event";

inlineButton.setAttribute("onclick", "showInlineMessage()");

document.getElementById("triggerOutput")
.appendChild(inlineButton);


// addEventListener()

function cartEventMessage() {
    document.getElementById("triggerOutput").innerHTML =
        "addEventListener: Event executed!";
}

triggerBtn.addEventListener("click", cartEventMessage);


// removeEventListener()

document.getElementById("removeListenerBtn")
.addEventListener("click", function() {

    triggerBtn.removeEventListener("click", cartEventMessage);

    document.getElementById("triggerOutput").innerHTML =
        "Event Listener Removed Successfully!";
});


// click() - Programmatically Triggering Events

document.getElementById("autoAddBtn")
.addEventListener("click", function() {

    const firstFoodButton =
        document.querySelector(".add-cart-btn");

    if (firstFoodButton) {
        firstFoodButton.click();

        document.getElementById("triggerOutput").innerHTML =
            "click(): First food item automatically added!";
    }

});


// dispatchEvent()

document.getElementById("customEventBtn")
.addEventListener("click", function() {

    const event = new Event("cartUpdated");

    document.getElementById("cartItems")
    .dispatchEvent(event);

});


// Listen for custom cart event

document.getElementById("cartItems")
.addEventListener("cartUpdated", function() {

    document.getElementById("triggerOutput").innerHTML =
        "Custom Event: Cart Updated Successfully!";

});


// CustomEvent()

document.addEventListener("orderPlaced", function(event) {

    console.log("Custom Order Event:", event.detail);

});


// MODULE 7: POPUP BOXES

// Alert Box
document.getElementById("alertBtn")
.addEventListener("click", function() {

    alert("Welcome to RGUKT Campus Canteen!");

});


// Confirm Box
document.getElementById("confirmBtn")
.addEventListener("click", function() {

    let result = confirm("Do you want to confirm your order?");

    document.getElementById("popupOutput").innerHTML =
        result ? "Order Confirmed!" : "Order Cancelled!";

});


// Prompt Box
document.getElementById("promptBtn")
.addEventListener("click", function() {

    let customerName = prompt("Enter your name:");

    if (customerName !== null && customerName.trim() !== "") {

        document.getElementById("popupOutput").innerHTML =
            "Welcome, " + customerName + "!";

    } else {
        document.getElementById("popupOutput").innerHTML =
            "Name was not entered.";
    }

});


// MODULE 8: FOOD MENU

// Create Search Input

const searchInput = document.createElement("input");

searchInput.type = "text";
searchInput.placeholder = "Search your favourite food...";

document.getElementById("foodMenu")
.before(searchInput);


// Display Food Items

function displayFoodItems(items) {

    const foodMenu = document.getElementById("foodMenu");

    foodMenu.innerHTML = "";

    items.forEach(function(food) {

        const card = document.createElement("div");

        card.className = "food-card";

        
card.innerHTML = `
    <img src="${food.image}" alt="${food.name}" class="food-image">

    <h3>${food.name}</h3>

    <p>Price: ₹${food.price}</p>

    <button class="add-cart-btn" data-id="${food.id}">
        Add to Cart
    </button>
`;


        card.addEventListener("dblclick", function() {
            alert(food.name + " costs ₹" + food.price);
        });

        card.addEventListener("mouseover", function() {
            card.style.borderColor = "#e64a19";
        });

        card.addEventListener("mouseout", function() {
            card.style.borderColor = "#eee";
        });

        foodMenu.appendChild(card);

    });

}


// Search Events

searchInput.addEventListener("input", function() {

    const searchText = this.value.toLowerCase();

    const filteredItems = foodItems.filter(function(food) {
        return food.name.toLowerCase().includes(searchText);
    });

    displayFoodItems(filteredItems);

});


// MODULE 9: SHOPPING CART

function addToCart(foodId) {

    const food = foodItems.find(item => item.id === foodId);

    if (!food) return;

    const existingItem = cart.find(item => item.id === foodId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...food,
            quantity: 1
        });
    }

    updateCart();

    document.getElementById("cartItems")
    .dispatchEvent(new Event("cartUpdated"));
}


// Add to Cart Button Events

document.getElementById("foodMenu")
.addEventListener("click", function(event) {

    if (event.target.classList.contains("add-cart-btn")) {

        const foodId = Number(event.target.dataset.id);

        addToCart(foodId);

    }

});


// Increase or Decrease Quantity

function changeQuantity(foodId, change) {

    const item = cart.find(item => item.id === foodId);

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {

        cart = cart.filter(item => item.id !== foodId);

    }

    updateCart();

}


// Remove Item

function removeItem(foodId) {

    cart = cart.filter(item => item.id !== foodId);

    updateCart();

}


// MODULE 10: BILL CALCULATION

function updateCart() {

    const cartItems = document.getElementById("cartItems");

    const billDetails = document.getElementById("billDetails");

    cartItems.innerHTML = "";

    let subtotal = 0;

    if (cart.length === 0) {

        cartItems.innerHTML = "<p>Your cart is empty.</p>";

    }

    cart.forEach(function(item) {

        let itemTotal = calculateTotal(
            item.price,
            item.quantity
        );

        subtotal += itemTotal;

        const div = document.createElement("div");

        div.className = "cart-item";

        div.innerHTML = `
            <strong>${item.name}</strong>
            <p>Price: ₹${item.price}</p>
            <p>Quantity: ${item.quantity}</p>
            <p>Subtotal: ₹${itemTotal}</p>

            <button onclick="changeQuantity(${item.id}, 1)">+</button>

            <button onclick="changeQuantity(${item.id}, -1)">-</button>

            <button onclick="removeItem(${item.id})">Remove</button>
        `;

        cartItems.appendChild(div);

    });


    let gst = calculateGST(subtotal);

    let discount = calculateDiscount(subtotal);

    let finalTotal = subtotal + gst - discount;


    billDetails.innerHTML = `
        <h3>Bill Summary</h3>

        <p>Subtotal: ₹${subtotal.toFixed(2)}</p>

        <p>GST (5%): ₹${gst.toFixed(2)}</p>

        <p>Discount (10%): ₹${discount.toFixed(2)}</p>

        <hr>

        <h3>Final Total: ₹${finalTotal.toFixed(2)}</h3>
    `;

}


// MODULE 11: PLACE ORDER

document.getElementById("placeOrderBtn")
.addEventListener("click", function() {

    if (cart.length === 0) {

        alert("Please add food items to your cart first!");

        return;

    }

    const confirmed = confirm(
        "Do you want to place your order?"
    );

    if (!confirmed) {

        alert("Order Cancelled!");

        return;

    }

    const customerName = prompt("Enter your name:");

    if (customerName === null || customerName.trim() === "") {

        alert("Please enter a valid customer name. Order not placed.");

        return;

    }

    const orderDetails = {
        orderId: Date.now(),
        customer: customerName.trim(),
        status: "Success"
    };

    document.dispatchEvent(
        new CustomEvent("orderPlaced", {
            detail: orderDetails
        })
    );

    alert(
        "Order placed successfully!\nThank you, " +
        customerName + "!"
    );

    document.getElementById("popupOutput").innerHTML =
        "Order successfully placed by " + customerName + "!";

    cart = [];

    updateCart();

});


// INITIALIZE APPLICATION

displayFoodItems(foodItems);

updateCart();

console.log("All JavaScript Modules Loaded Successfully!");
