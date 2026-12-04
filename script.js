// Waits until the browser has read the page elements.
document.addEventListener("DOMContentLoaded", function () { // Starts the page setup.
  // Finds the cart count in the page header.
  const bagCount = document.getElementById("bag-count"); // Saves the count element.
  // Finds the elements used by the cart on the home page.
  const cartList = document.getElementById("cart-items"); // Saves the cart list.
  const cartTotal = document.getElementById("cart-total"); // Saves the total display.
  const cartEmpty = document.getElementById("cart-empty"); // Saves the empty message.
  // Starts with an empty cart in case the saved data is not valid.
  let cart = []; // Holds each product and its quantity.
  // Tries to read the cart saved in this browser.
  try { // Starts the storage check.
    cart = JSON.parse(localStorage.getItem("paperTrailCart") || "[]"); // Reads saved cart data.
  } catch (error) { // Handles saved data that is not valid JSON.
    cart = []; // Starts over with an empty cart.
  } // Ends the storage check.
  // Saves the current cart in browser storage.
  function saveCart() { // Starts the save function.
    localStorage.setItem("paperTrailCart", JSON.stringify(cart)); // Stores the cart as JSON.
  } // Ends the save function.
  // Updates the header count and the cart list.
  function updateCart() { // Starts the cart update function.
    // Counts every item, including repeated products.
    const itemCount = cart.reduce(function (count, item) { // Adds quantities together.
      return count + item.quantity; // Returns the updated count.
    }, 0); // Starts counting at zero.
    // Shows the item count in the header when available.
    if (bagCount) { // Checks for the header count.
      bagCount.textContent = itemCount; // Updates the header count.
    } // Ends the header count check.
    // Updates the cart details only on the home page.
    if (cartList && cartTotal && cartEmpty) { // Checks for the cart section.
      cartList.innerHTML = ""; // Clears the old cart rows.
      let totalPrice = 0; // Starts the total at zero.
      // Shows each product currently in the cart.
      cart.forEach(function (item) { // Starts the cart item loop.
        const row = document.createElement("li"); // Makes a row for the product.
        const itemName = document.createElement("span"); // Makes a label for the product.
        const itemPrice = document.createElement("strong"); // Makes a label for its price.
        const removeButton = document.createElement("button"); // Makes a remove button.
        const linePrice = item.price * item.quantity; // Calculates this row's price.
        totalPrice = totalPrice + linePrice; // Adds the row price to the total.
        row.className = "cart-row"; // Gives the row its styles.
        itemName.textContent = item.name + " × " + item.quantity; // Shows the name and quantity.
        itemPrice.textContent = "₹" + linePrice; // Shows the row price.
        removeButton.className = "small-button remove-button"; // Gives the button its styles.
        removeButton.textContent = "Remove"; // Labels the remove button.
        removeButton.type = "button"; // Prevents it from submitting a form.
        // Removes this product from the cart when clicked.
        removeButton.addEventListener("click", function () { // Starts the remove action.
          cart = cart.filter(function (cartItem) { // Keeps the other products.
            return cartItem.name !== item.name; // Drops the selected product.
          }); // Ends the filter.
          saveCart(); // Saves the changed cart.
          updateCart(); // Refreshes the cart display.
        }); // Ends the remove action.
        row.appendChild(itemName); // Adds the product name to its row.
        row.appendChild(itemPrice); // Adds the price to its row.
        row.appendChild(removeButton); // Adds the button to its row.
        cartList.appendChild(row); // Adds the row to the cart list.
      }); // Ends the cart item loop.
      cartTotal.textContent = totalPrice; // Shows the full price.
      cartEmpty.hidden = cart.length > 0; // Hides the empty message when needed.
    } // Ends the cart section check.
  } // Ends the cart update function.
  // Shows the saved cart when the page opens.
  updateCart(); // Draws the cart for this page.
  // Finds the add buttons below the products.
  const addButtons = document.querySelectorAll(".add-button"); // Saves all add buttons.
  // Adds a click action to every product button.
  addButtons.forEach(function (button) { // Starts the button loop.
    button.addEventListener("click", function () { // Starts the click action.
      const productName = button.dataset.name; // Reads the product name.
      const productPrice = Number(button.dataset.price); // Reads the product price.
      const cartItem = cart.find(function (item) { // Looks for this product in the cart.
        return item.name === productName; // Compares product names.
      }); // Ends the product search.
      // Increases the quantity when this product is already in the cart.
      if (cartItem) { // Checks whether the product was found.
        cartItem.quantity = cartItem.quantity + 1; // Adds one to its quantity.
      } else { // Runs when this is a new cart product.
        cart.push({ name: productName, price: productPrice, quantity: 1 }); // Adds the product.
      } // Ends the product check.
      saveCart(); // Saves the changed cart.
      updateCart(); // Refreshes the count and cart section.
      const oldText = button.textContent; // Remembers the button label.
      button.textContent = "Added!"; // Shows that the item was added.
      window.setTimeout(function () { // Starts a short timer.
        button.textContent = oldText; // Restores the button label.
      }, 900); // Waits less than one second.
    }); // Ends the click action.
  }); // Ends the button loop.
  // Lets a visitor clear all products from the cart.
  const clearButton = document.getElementById("clear-cart"); // Finds the clear button.
  if (clearButton) { // Checks that this page has a clear button.
    clearButton.addEventListener("click", function () { // Starts the clear action.
      cart = []; // Removes every product from the cart.
      saveCart(); // Saves the empty cart.
      updateCart(); // Shows the empty cart message.
    }); // Ends the clear action.
  } // Ends the clear button check.
  // Finds every demo form on the site.
  const forms = document.querySelectorAll(".demo-form"); // Saves all demo forms.
  // Adds a submit action to each demo form.
  forms.forEach(function (form) { // Starts the form loop.
    form.addEventListener("submit", function (event) { // Starts the submit action.
      event.preventDefault(); // Keeps the browser on the same page.
      const message = form.querySelector(".form-message"); // Finds the response area.
      message.textContent = ""; // Clears any earlier response.
      // Checks that the two registration passwords match.
      if (form.id === "register-form") { // Checks for the register form.
        const password = form.querySelector("#register-password").value; // Reads the password.
        const confirmPassword = form.querySelector("#confirm-password").value; // Reads confirmation.
        if (password !== confirmPassword) { // Finds passwords that do not match.
          message.textContent = "Those passwords do not match. Please check them."; // Explains the problem.
          return; // Stops before showing another response.
        } // Ends the password check.
        message.textContent = "Looks good. This class demo does not save accounts yet."; // Shows the demo response.
      } // Ends the register form check.
      // Shows a simple response for the login form.
      if (form.id === "login-form") { // Checks for the login form.
        message.textContent = "Thanks. This class demo is not connected to an account."; // Shows the demo response.
      } // Ends the login form check.
      // Shows a simple response for the contact form.
      if (form.id === "contact-form") { // Checks for the contact form.
        message.textContent = "Thanks for writing. This class demo does not send messages."; // Shows the demo response.
        form.reset(); // Clears the contact fields.
      } // Ends the contact form check.
    }); // Ends the submit action.
  }); // Ends the form loop.
}); // Ends the page setup.
