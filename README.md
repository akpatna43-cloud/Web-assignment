# Paper Trail

Paper Trail is a small stationery and study supplies e-commerce website made as a first-semester web development project. It uses basic HTML, CSS, and JavaScript.

## Pages

- **Home** (`index.html`) — shows 10 products and the shopping cart.
- **About us** (`about.html`) — tells the shop story and includes the Contact us form.
- **Login** (`login.html`) — a front-end login form demo.
- **Register** (`register.html`) — a front-end registration form demo.
- **My orders** (`orders.html`) — lists demo purchases and lets visitors record a return request or cancel an order.

The Contact us form is part of the About us page, so there is no separate Contact page.

## Features

- Add products to the cart and see the quantity and total price.
- Buy a product directly and view the saved demo order in My orders.
- Return and cancel actions update the demo order status.
- The header cart button shows the item count and links to the cart section.
- Remove an item or clear the whole cart.
- The cart is saved in the browser with `localStorage`.
- Demo orders are saved in the browser with `localStorage`.
- The forms check required fields and show a message when submitted.
- The layout adjusts for smaller screens.
- All 10 supplied product photos are stored locally in the `images` folder.
- The product prices are sample prices for this class project.

## How to open the website

1. Open the project folder.
2. Double-click `index.html` to open the home page in a web browser.
3. Use the menu to visit the other pages.

## Project guide

The [detailed project guide PDF](output/pdf/Paper_Trail_Project_Guide.pdf) explains the pages, code, cart storage, forms, and syllabus concepts used so far.

## Project files

- `index.html` — home page and cart.
- `about.html` — about information and contact form.
- `login.html` — login form.
- `register.html` — registration form.
- `orders.html` — demo order history.
- `style.css` — styles shared by all pages.
- `script.js` — cart and form interactions.
- `images/` — product photos used on the home page.

## Products and sample prices

| Product | Image file | Sample price |
| --- | --- | ---: |
| Geometry Drawing Set | `images/geometry-drawing-set.jpeg` | Rs. 349 |
| Desk Organizer | `images/desk-organizer.jpeg` | Rs. 799 |
| Grey Study Backpack | `images/grey-study-backpack.jpeg` | Rs. 1,299 |
| Pink Campus Backpack | `images/pink-campus-backpack.jpeg` | Rs. 1,499 |
| Maroon School Backpack | `images/maroon-school-backpack.jpeg` | Rs. 1,099 |
| Blue Grip Ball Pen | `images/blue-grip-ball-pen.jpeg` | Rs. 39 |
| Wood Finish Fountain Pen | `images/wood-finish-fountain-pen.jpeg` | Rs. 899 |
| Black Executive Pen | `images/black-executive-pen.jpeg` | Rs. 699 |
| Classic Books Bundle | `images/classic-books-bundle.jpeg` | Rs. 1,499 |
| Study Desk Bundle | `images/study-books-pencil-set.jpeg` | Rs. 999 |

## Product images

The images supplied with the project are copied into `images/` and connected to their matching product cards. They are local files, so the product photos do not need an internet connection.

## Note

This is a front-end class project. The login and register forms do not create or check real accounts, and the contact form does not send messages.
