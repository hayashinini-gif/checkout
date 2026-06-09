function checkNotEmpty(value, fieldName) {
  if (!value || value.trim() === "") {
    return { ok: false, message: fieldName + " is required." };
  }
  return { ok: true, message: "" };
}

function checkName(value, fieldName) {
  var isEmpty = checkNotEmpty(value, fieldName);
  if (!isEmpty.ok) return isEmpty;

  if (value.trim().length <3) {
    return { ok: false, message: fieldName + " must be at least 3 characters." };

  var namePattern = /^[a-zA-ZÀ-ÿ\s'\-]+$/;
  if (!namePattern.test(value.trim())) {
    return { ok: false, message: fieldName + " can only contain letters." };
  }

  return { ok: true, message: "" };
}
}

function checkEmail(value) {

  var isEmpty = checkNotEmpty(value, "Email");
  if (!isEmpty.ok) return isEmpty;

  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  if (!emailPattern.test(value.trim())) {
    return { ok: false, message: "Please enter a valid email address." };
  }

  return { ok: true, message: "" };
}

function checkPhone(value) {

  var isEmpty = checkNotEmpty(value, "Phone number");
  if (!isEmpty.ok) return isEmpty;
  var digitsOnly = value.replace(/\D/g, "");

  if (digitsOnly.length < 7 || digitsOnly.length > 15) {
    return { ok: false, message: "Phone must be 7 to 15 digits." };
  }

  return { ok: true, message: "" };
}

function checkAddress(value) {

  var isEmpty = checkNotEmpty(value, "Street address");
  if (!isEmpty.ok) return isEmpty;

  if (value.trim().length < 5) {
    return { ok: false, message: "Please enter a complete address." };
  }

  return { ok: true, message: "" };
}

function checkSelected(value, fieldName) {
  if (!value || value === "") {
    return { ok: false, message: fieldName + " is required." };
  }
  return { ok: true, message: "" };
}

function checkCardNumber(value) {

  var isEmpty = checkNotEmpty(value, "Card number");
  if (!isEmpty.ok) return isEmpty;
  var digits = value.replace(/\s/g, "");
  if (!/^\d{13,19}$/.test(digits)) {
    return { ok: false, message: "Please enter a valid card number." };
  }
  if (!luhnCheck(digits)) {
    return { ok: false, message: "This card number is not valid." };
  }

  return { ok: true, message: "" };
}

function luhnCheck(cardNumber) {
  var sum = 0;
  var shouldDouble = false; 
  for (var i = cardNumber.length - 1; i >= 0; i--) {
    var digit = parseInt(cardNumber[i], 10);

    if (shouldDouble) {
      digit = digit * 2;
      if (digit > 9) {
        digit = digit - 9;
      }
    }

    sum = sum + digit;
    shouldDouble = !shouldDouble; 
  }
  return sum % 10 === 0;
}

function checkExpiry(value) {

  var isEmpty = checkNotEmpty(value, "Expiry date");
  if (!isEmpty.ok) return isEmpty;
  var parts = value.split("/");

  if (parts.length !== 2) {
    return { ok: false, message: "Use MM/YY format (e.g. 12/27)." };
  }
  var month = parseInt(parts[0], 10);
  var year  = parseInt("20" + parts[1], 10); 

  if (isNaN(month) || month < 1 || month > 12) {
    return { ok: false, message: "Please enter a valid expiry date." };
  }

  var today        = new Date();
  var expiryDate   = new Date(year, month - 1);
  var thisMonth    = new Date(today.getFullYear(), today.getMonth());

  if (expiryDate < thisMonth) {
    return { ok: false, message: "This card has expired." };
  }

  return { ok: true, message: "" };
}

function checkCVV(value) {

  var isEmpty = checkNotEmpty(value, "CVV");
  if (!isEmpty.ok) return isEmpty;
  if (!/^\d{3,4}$/.test(value.trim())) {
    return { ok: false, message: "CVV must be 3 or 4 digits." };
  }

  return { ok: true, message: "" };
}

function applyResult(inputId, result) {

  var inputEl = document.getElementById(inputId);

  var errorEl = document.getElementById("error-" + inputId);

  if (!inputEl) return;

  if (result.ok) {
    inputEl.classList.remove("invalid");
    inputEl.classList.add("valid");

    if (errorEl) errorEl.textContent = "";

  } else {
    inputEl.classList.remove("valid");
    inputEl.classList.add("invalid");

    if (errorEl) errorEl.textContent = result.message;
  }
}

function validateAll() {
  var checks = [
    { id: "firstName",  result: checkName(document.getElementById("firstName").value, "First name") },
    { id: "lastName",   result: checkName(document.getElementById("lastName").value, "Last name") },
    { id: "email",      result: checkEmail(document.getElementById("email").value) },
    { id: "phone",      result: checkPhone(document.getElementById("phone").value) },
    { id: "street",     result: checkAddress(document.getElementById("street").value) },
    { id: "city",       result: checkNotEmpty(document.getElementById("city").value, "City") },
    { id: "state",      result: checkNotEmpty(document.getElementById("state").value, "State") },
    { id: "zip",        result: checkNotEmpty(document.getElementById("zip").value, "ZIP code") },
    { id: "country",    result: checkSelected(document.getElementById("country").value, "Country") },
    { id: "cardName",   result: checkName(document.getElementById("cardName").value, "Name on card") },
    { id: "cardNumber", result: checkCardNumber(document.getElementById("cardNumber").value) },
    { id: "cardExpiry", result: checkExpiry(document.getElementById("cardExpiry").value) },
    { id: "cardCVV",    result: checkCVV(document.getElementById("cardCVV").value) },
  ];

  var allPassed = true; 

  for (var i = 0; i < checks.length; i++) {
    var check = checks[i];
    applyResult(check.id, check.result);
    if (!check.result.ok) {
      allPassed = false;
    }
  }

  return allPassed;
}

var liveChecks = {
  "firstName":  function() { return checkName(document.getElementById("firstName").value, "First name"); },
  "lastName":   function() { return checkName(document.getElementById("lastName").value, "Last name"); },
  "email":      function() { return checkEmail(document.getElementById("email").value); },
  "phone":      function() { return checkPhone(document.getElementById("phone").value); },
  "street":     function() { return checkAddress(document.getElementById("street").value); },
  "city":       function() { return checkNotEmpty(document.getElementById("city").value, "City"); },
  "state":      function() { return checkNotEmpty(document.getElementById("state").value, "State"); },
  "zip":        function() { return checkNotEmpty(document.getElementById("zip").value, "ZIP code"); },
  "country":    function() { return checkSelected(document.getElementById("country").value, "Country"); },
  "cardName":   function() { return checkName(document.getElementById("cardName").value, "Name on card"); },
  "cardNumber": function() { return checkCardNumber(document.getElementById("cardNumber").value); },
  "cardExpiry": function() { return checkExpiry(document.getElementById("cardExpiry").value); },
  "cardCVV":    function() { return checkCVV(document.getElementById("cardCVV").value); },
};

document.addEventListener("DOMContentLoaded", function() {

  var fieldIds = Object.keys(liveChecks);

  for (var i = 0; i < fieldIds.length; i++) {
    (function(fieldId) {

      var el = document.getElementById(fieldId);
      if (!el) return;
      el.addEventListener("blur", function() {
        var result = liveChecks[fieldId]();
        applyResult(fieldId, result);
      });

      el.addEventListener("input", function() {
        var alreadyTouched = el.classList.contains("valid")
                          || el.classList.contains("invalid");
        if (alreadyTouched) {
          var result = liveChecks[fieldId]();
          applyResult(fieldId, result);
        }
      });

    })(fieldIds[i]);
  }

});
