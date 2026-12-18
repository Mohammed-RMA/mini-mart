# Mini Mart

Mini Mart is a lightweight marketplace where customers can browse and buy products, sellers can list products, and administrators can manage users, listings, and orders.

## Features

### Customers

- Register and sign in.
- Browse approved products, search by name, and filter by category.
- View product details, availability, and seller information.
- Add products to a cart, adjust quantities, and place a single order for multiple cart items.
- View order information in the user dashboard.

### Sellers

- Add products with a description, category, price, stock, and image.
- Edit product information from the user dashboard.
- Submit new products for administrator approval before they appear in the public catalogue.
- View orders in the user dashboard.

### Administrators

- View dashboard statistics for users, products, and orders.
- Activate or ban user accounts.
- Approve or unapprove product listings, and delete products.
- Review orders.

## Built With

- HTML, css, and vanilla JavaScript
- Bootstrap and Font Awesome
- JSON Server and JSON Server Auth for the REST API and authentication
- `http-server` for serving the frontend
- `concurrently` to run the frontend and backend together

## Requirements

- Node.js and npm

## Run Locally

1. Clone or download this repository.
2. From the project root, install the dependencies:

   ```bash
   npm install
   ```

3. Start the frontend and backend:

   ```bash
   npm run server
   ```

4. Open the frontend at [http://localhost:5500](http://localhost:5500).

The frontend is served on port `5500`; the API is served on port `3000`. Keep the terminal running while using the app.

## Demo Accounts

Use these seeded accounts on the login page:

| Role | Email | Password |
| --- | --- | --- |
| Administrator | `admin@gmail.com` | `Admin@123` |
| Customer / Seller | `user@gmail.com` | `User@123` |

You can also register a new account to test the customer and seller experience. New product listings require administrator approval before appearing in the catalogue.

## Project Structure

```text
backend/
  db.json                 Seed data and JSON Server database
frontend/
  index.html              Home page
  assets/
    css/                  Application styles
    images/               Product and site images
    js/                   Page behavior, authentication, cart, and dashboards
  pages/                  Login, registration, product, and dashboard pages
package.json              Dependencies and run scripts
```

## Data and Local Testing

- The backend reads and updates `backend/db.json`; actions such as registering, adding products, and placing orders modify the local database.
- The signed-in user and cart are stored in the browser's local storage.
- To reset the demo data, restore `backend/db.json` to its original seed data and clear the site's local storage.
- The app is configured for local development and uses `http://localhost:3000` for API requests.
