# 🐝 Bebelé Babywear — Checkout Page

A clean, responsive checkout page for **Bebelé**, a baby clothing brand.
Built with plain HTML, CSS, and JavaScript — no frameworks, no complicated setup.
Just open the file and it works.

---

## 📸 What It Looks Like

The page has **two sides**:

| Left Side | Right Side |
|---|---|
| Contact Information (name, email, phone) | Your order items |
| Shipping Address |
| Price total |
| Cancel + Place Order buttons | Free shipping & return info |

After clicking **Place Order**:
- ✅ A success popup appears with your order number
- ❌ A failure popup appears if the card number starts with `0` (for testing)

---

## 📁 Files in This Project

```
bebele-checkout/
│
├── index.html       → The page structure (what you see)
├── styles.css       → The styling (colours, layout, fonts)
├── validation.js    → Checks that all fields are filled correctly
├── checkout.js      → Makes the page interactive (buttons, popups)
└── README.md        → This file
```

Each file has **detailed comments** written for beginners — every line explains
what it does and why it is there.

---

## 🚀 How to Run It Locally

You only need **two things**: the project files and a web browser (Chrome, Firefox, Edge, Safari — any will work).

### Option 1 — The Simplest Way (just open the file)

1. Download or clone this project to your computer
2. Open the project folder
3. Double-click **`index.html`**
4. It opens in your browser — done! ✅

> ⚠️ Note: Fonts load from Google Fonts, so you need an internet connection
> for the page to look exactly right. The page still works offline, just with
> a fallback font.

---

### Option 2 — Using a Local Server (recommended)

A local server avoids some browser restrictions and is how real developers work.

#### VS Code Live Server (easiest for beginners)

1. Install [Visual Studio Code](https://code.visualstudio.com/) (free)
2. Open VS Code, go to **Extensions** (the icon that looks like 4 squares on the left)
3. Search for **"Live Server"** by Ritwick Dey and click Install
4. Open your project folder in VS Code: `File → Open Folder`
5. Right-click on `index.html` in the file explorer
6. Click **"Open with Live Server"**
7. Your browser opens automatically at `http://127.0.0.1:5500` ✅

**Bonus:** The page auto-refreshes every time you save a file — great for learning!

---

## 🧪 How to Test the Page

### Testing Successful Payment
Fill in all the fields, then use this test card:

| Field | Value |
|---|---|
| Card Number | `4242 4242 4242 4242` |
| Expiry Date | `12/27` |
| CVV | `123` |
| Name on Card | Any name |

Click **Place Order** → the success popup appears 🥳

---

### Testing a Failed Payment
Use a card number that starts with **0** (e.g. `0000 0000 0000 0000`).
Fill in all other fields normally, then click **Place Order** → the failure popup appears 😟

---


### Testing Validation
Click **Place Order** without filling anything in.
Every empty field will turn red with an error message below it.
Fix the fields one by one — they turn green as you correct them.

---

## 📱 Responsive Design

The page works on all screen sizes:

| Screen Size | Layout |
|---|---|
| Desktop (> 860px) | Two columns side by side (form left, summary right) |
| Tablet / Mobile (≤ 860px) | Summary on top, form below (single column) |
| Phone (≤ 500px) | Buttons stack vertically, side-by-side fields stack too |

---

## 🎨 Design Choices

| Choice | Reason |
|---|---|
| **Honey gold** as the main colour | Matches the Bebelé logo |
| **Pacifico font** for the logo | Matches the curly style of the brand name |
| **Nunito font** for everything else | Rounded and friendly — fits a baby brand |
| **One page** instead of multiple steps | Simpler for the user — everything visible at once |
| **Sticky order summary** on desktop | User always sees what they are paying for |
| **Inline error messages** | Clearer than a general error at the top of the page |

---

## 🔐 Validation Rules

| Field | Rule |
|---|---|
| First / Last Name | Required, at least 2 characters, letters only |
| Email | Required, must match `name@domain.com` pattern |
| Phone | Required, 7–15 digits |
| Street Address | Required, at least 5 characters |
| City, State, ZIP | Required |
| Country | Must select an option from the dropdown |
| Card Number | Required, 13–19 digits, passes Luhn algorithm |
| Expiry Date | Required, MM/YY format, must not be expired |
| CVV | Required, exactly 3 or 4 digits |

---

## 🧩 How the Code Is Organised

### index.html
The skeleton of the page. Describes every element with HTML comments.
Structure:
1. Header (logo + secure badge)
2. Two-column layout (form on left, summary on right)
3. Success popup (hidden until payment succeeds)
4. Failure popup (hidden until payment fails)
5. Footer

### styles.css
All the visual styling. Split into **21 numbered sections**, starting from the
simplest (colour variables, resets) to the most complex (popups, animations).
Every CSS property has a comment explaining what it does.

### validation.js
Contains **9 check functions**, one for each type of field.
Each function takes a value and returns `{ ok: true/false, message: "..." }`.
Also includes the **Luhn algorithm** to mathematically verify card numbers.

### checkout.js
Controls all interactive behaviour. Split into **9 parts**:
1. Page data (prices)
2. Card number formatting (auto-spaces)
3. Expiry date formatting (auto-adds /)
4. CVV tooltip
5. Cancel button
6. Place order (validation + fake payment + popups)
7. Popup helpers
---

## 👶 Built For

**Bebelé Babywear** — soft clothes for tiny humans, built with love.

*© 2026 Bebelé Babywear*
