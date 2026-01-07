// 1. Select Elements
const mainImage = document.getElementById('main-image');
const thumbnails = document.querySelectorAll('.thumb');
const qtyDisplay = document.getElementById('qty');
const cartCount = document.getElementById('cart-count');
const toast = document.getElementById('toast');

// 2. Global State Variables
let currentQuantity = 1;
let totalCartItems = 0;

// 3. Function to Change Main Image
function changeImage(src) {
    mainImage.src = src;
    
    // Update active class on thumbnails
    thumbnails.forEach(thumb => {
        // Reset all styles
        thumb.classList.remove('active');
        // If this thumb's source matches the clicked source, add active
        if(thumb.src === src) {
            thumb.classList.add('active');
        }
    });
}

// 4. Function to Handle Quantity (+ / -)
function handleQuantity(type) {
    if (type === 'plus') {
        currentQuantity++;
    } else if (type === 'minus') {
        if (currentQuantity > 1) {
            currentQuantity--;
        }
    }
    // Update the HTML text
    qtyDisplay.innerText = currentQuantity;
}

// 5. Function to Add to Cart
function addToCart() {
    if (currentQuantity > 0) {
        totalCartItems += currentQuantity;
        
        // Update Cart Badge
        cartCount.innerText = totalCartItems;
        cartCount.style.display = 'block'; // Show the badge
        
        // Reset selector
        currentQuantity = 1;
        qtyDisplay.innerText = currentQuantity;
        
        // Show Success Message (Toast)
        showToast();
    }
}

// 6. Toast Notification Logic
function showToast() {
    toast.className = "show";
    // After 3 seconds, remove the class to hide it
    setTimeout(function(){ 
        toast.className = toast.className.replace("show", ""); 
    }, 3000);
}