function formatCardNumber(inputElement) {

  var digitsOnly = inputElement.value.replace(/\D/g, "").slice(0, 16);

  var groups = digitsOnly.match(/.{1,4}/g);

  inputElement.value = groups ? groups.join(" ") : digitsOnly;
}

function formatExpiry(inputElement) {

  var digitsOnly = inputElement.value.replace(/\D/g, "").slice(0, 4);

  if (digitsOnly.length >= 3) {
    inputElement.value = digitsOnly.slice(0, 2) + "/" + digitsOnly.slice(2);
  } else {
    inputElement.value = digitsOnly;
  }
}

function toggleCVVTip() {
  var tip = document.getElementById("cvvTip");
  if (tip) {
    tip.classList.toggle("visible");
  }
}

document.addEventListener("click", function(event) {
  if (!event.target.classList.contains("cvv-help-btn")) {
    var tip = document.getElementById("cvvTip");
    if (tip) tip.classList.remove("visible");
  }
});

function cancelOrder() {
  var confirmed = confirm("Are you sure you want to cancel? Your form will be cleared.");

  if (confirmed) {
    window.location.reload(); /* reload the page = clear everything */
  }
}

async function placeOrder() {

  var isValid = validateAll();

  if (!isValid) {
    var btn = document.getElementById("placeOrderBtn");
    btn.style.animation = "none";
    btn.offsetHeight; 
    btn.style.animation = "shake 0.4s ease";

    var firstError = document.querySelector(".invalid");
    if (firstError) {
      firstError.scrollIntoView({ behavior: "smooth", block: "center" });
      firstError.focus();
    }

    return; 
  }

  var btn = document.getElementById("placeOrderBtn");
  var btnMobile = document.getElementById("placeOrderBtnMobile");
  [btn, btnMobile].forEach(function(b) { if (b) { b.disabled = true; b.innerHTML = '<span class="spinner"></span> Processing...'; } });

  await new Promise(function(resolve) {
    setTimeout(resolve, 2000);
  });

  var cardNumber = document.getElementById("cardNumber").value;
  var paymentFailed = cardNumber.startsWith("0");

  if (paymentFailed) {
    [btn, btnMobile].forEach(function(b) { if (b) { b.disabled = false; b.innerHTML = "Place Order 🛒"; } });

    showPopup("failurePopup");

  } else {

    var emailInput = document.getElementById("email");
    var confirmEmailSpan = document.getElementById("confirmEmail");
    if (emailInput && confirmEmailSpan) {
      confirmEmailSpan.textContent = emailInput.value;
    }

    var orderNum = Math.floor(10000 + Math.random() * 90000);
    document.getElementById("orderNumber").textContent = orderNum;

    showPopup("successPopup");
  }
}

function showPopup(popupId) {
  var popup = document.getElementById(popupId);
  if (popup) {
    popup.classList.add("show");
  }
}

function closePopup() {
  var popups = document.querySelectorAll(".popup-overlay");
  popups.forEach(function(popup) {
    popup.classList.remove("show");
  });

  var btn = document.getElementById("placeOrderBtn");
  var btnMobile = document.getElementById("placeOrderBtnMobile");
  [btn, btnMobile].forEach(function(b) { if (b) { b.disabled = false; b.innerHTML = "Place Order 🛒"; } });
}

/* Also close a popup when clicking on the dark overlay (outside the box) */
document.addEventListener("DOMContentLoaded", function() {

  var overlays = document.querySelectorAll(".popup-overlay");

  overlays.forEach(function(overlay) {
    overlay.addEventListener("click", function(event) {
      if (event.target === overlay) {
        closePopup();
      }
    });
  });

});
