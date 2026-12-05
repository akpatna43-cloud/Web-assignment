# Paper Trail

Paper Trail is a responsive stationery and study supplies shop built as a first-semester web development project. It uses plain HTML, CSS, and JavaScript, with no build step or server-side code.

## Pages

| File | What it contains |
| --- | --- |
| `index.html` | Home page, 10 product cards, sample prices, and the shopping cart. |
| `about.html` | Shop story and a demo contact form. |
| `orders.html` | Demo order history, with return and cancel actions. |
| `login.html` | Front-end login form demonstration. |
| `register.html` | Front-end registration form demonstration. |

## Features

- Add products to the cart, change quantities by adding again, remove products, or clear the cart.
- Buy a product directly to create a demo order and open My orders.
- Request a return or cancel an order while its status is `Processing`.
- Show the cart item count in the shared site header.
- Save the cart and demo orders in browser `localStorage`.
- Validate required form fields and show an on-page demo response.
- Use a responsive layout for smaller screens.
- Load all product photos locally from the `images/` folder.

## Run the project

1. Open the project folder in an editor such as Visual Studio Code.
2. Start a local static server, such as the Live Server extension.
3. Open the local address provided by the server and browse from `index.html`.

There is no package installation or build command. Serving the folder from `http://localhost` gives browser storage a consistent website origin. Data stays in the current browser profile and is not shared between devices.

## Project files

```text
index.html       Home page and cart
about.html       Shop story and contact form
orders.html      Demo order history
login.html       Demo login form
register.html    Demo registration form
style.css        Shared layout, colors, and responsive styles
script.js        Cart, demo orders, and form interactions
images/          Product photos used by the website
output/pdf/      Detailed project guide
```

## Products and sample prices

| Product | Image | Sample price |
| --- | --- | ---: |
| Geometry Drawing Set | `geometry-drawing-set.jpeg` | INR 349 |
| Desk Organizer | `desk-organizer.jpeg` | INR 799 |
| Grey Study Backpack | `grey-study-backpack.jpeg` | INR 1,299 |
| Pink Campus Backpack | `pink-campus-backpack.jpeg` | INR 1,499 |
| Maroon School Backpack | `maroon-school-backpack.jpeg` | INR 1,099 |
| Blue Grip Ball Pen | `blue-grip-ball-pen.jpeg` | INR 39 |
| Wood Finish Fountain Pen | `wood-finish-fountain-pen.jpeg` | INR 899 |
| Black Executive Pen | `black-executive-pen.jpeg` | INR 699 |
| Classic Books Bundle | `classic-books-bundle.jpeg` | INR 1,499 |
| Study Desk Bundle | `study-books-pencil-set.jpeg` | INR 999 |

Images are stored once in `images/` and reused where needed. The displayed prices are examples for the class project.

## Browser storage and project limits

The cart uses the `paperTrailCart` local-storage key. Demo orders use `paperTrailOrders`. Both are stored only in the visitor's browser for this site. Clearing browser data can remove them.

Login, registration, and contact forms are demonstrations. They do not create real accounts, send email, or save form submissions to a server. The shop has no backend, database, checkout, or payment processing.

## Hosting

The repository includes a GitHub Actions workflow for Azure Static Web Apps. A push to the `main` branch starts the static site deployment.

For the full walkthrough of the pages, assets, cart, order flow, forms, and web development concepts, see [Paper Trail Project Guide](output/pdf/Paper_Trail_Project_Guide.pdf).
