# My Café

A full-stack café website for browsing vegetarian food menus across
cuisines. The project is being developed with a reusable menu
architecture so additional cuisines and café-management features can be
added without duplicating the same logic.

> **Project status:** The PostgreSQL/Prisma foundation, backend
> authentication, menu APIs, sample Desi menu data, and frontend menu
> integration have been implemented. The frontend login/register
> connection is the next task. Cart, orders, payments, and the admin
> dashboard are planned, not yet implemented.

------------------------------------------------------------------------

## Table of contents

-   [Project overview](#project-overview)
-   [Technology stack](#technology-stack)
-   [Current menu structure](#current-menu-structure)
-   [Architecture](#architecture)
-   [Repository structure](#repository-structure)
-   [Implemented features](#implemented-features)
-   [Pending work and roadmap](#pending-work-and-roadmap)
-   [Prerequisites](#prerequisites)
-   [Local setup](#local-setup)
-   [Environment variables](#environment-variables)
-   [Database and Prisma commands](#database-and-prisma-commands)
-   [Running the application](#running-the-application)
-   [API overview](#api-overview)
-   [Development conventions](#development-conventions)
-   [Security notes](#security-notes)
-   [Testing and verification](#testing-and-verification)

------------------------------------------------------------------------

## Project overview

The application has two main parts:

1.  **Frontend:** A React website where customers can browse the café's
    menu.
2.  **Backend:** A Node.js/Express API connected to PostgreSQL through
    Prisma.

The menu is data-driven. North Indian and South Indian use the same menu
API and database structure. They are not separate backend
implementations. This makes it easier to add more cuisines later.

The project is being built in stages. Features listed as pending below
should not be treated as already available.

## Technology stack

  -----------------------------------------------------------------------
  Area                                Technology
  ----------------------------------- -----------------------------------
  Frontend                            React

  Frontend routing                    React Router (where configured)

  API communication                   Axios

  Shared frontend state               React Context API (for
                                      authentication as implemented)

  Backend                             Node.js, Express.js

  Database                            PostgreSQL

  ORM                                 Prisma

  Authentication                      JWT and bcrypt

  Validation                          Zod (installed/planned in backend;
                                      verify actual usage)

  Styling                             Existing project CSS and components
  -----------------------------------------------------------------------

## Current menu structure

``` text
Menu
├── Desi
│   ├── North Indian
│   │   ├── Breakfast
│   │   ├── Lunch
│   │   └── Dinner
│   └── South Indian
│       ├── Breakfast
│       ├── Lunch
│       └── Dinner
└── Multicuisine
    ├── Italian       (future)
    ├── Mexican       (future)
    ├── American      (future)
    ├── Chinese       (future)
    └── English       (future)
```

### Menu design principles

-   North Indian and South Indian share the same menu implementation.
-   Cuisine, sub-cuisine, meal period, and menu item information are
    stored as database records.
-   Meal periods are reusable data, not separate backend modules.
-   A menu item can be associated with one or more meal periods through
    a relationship table, if supported by the current schema.
-   New cuisines should be added through data rather than by copying an
    entire backend module.

## Architecture

``` text
Customer
   |
   v
React frontend
   |
   | Axios / HTTP requests
   v
Express backend
   |
   +--> Routes
   |      Define API endpoints
   |
   +--> Controllers
   |      Handle HTTP requests and responses
   |
   +--> Services
   |      Contain application/business logic
   |
   +--> Middleware
   |      Authentication, authorization, and error handling
   |
   v
Prisma ORM
   |
   v
PostgreSQL database
```

### Backend layer responsibilities

  -----------------------------------------------------------------------
  Layer                               Responsibility
  ----------------------------------- -----------------------------------
  Routes                              Map HTTP methods and URLs to
                                      controller functions

  Controllers                         Read request data and return HTTP
                                      responses

  Services                            Apply business rules and coordinate
                                      data operations

  Middleware                          Handle shared concerns such as
                                      authentication and errors

  Prisma                              Query and update the database

  PostgreSQL                          Persist application data
  -----------------------------------------------------------------------

## Repository structure

The repository currently has separate `frontend` and `backend`
directories. The structure below describes the intended organization;
actual filenames may differ slightly as implementation evolves.

``` text
my-cafe/
├── frontend/
│   ├── public/
│   └── src/
│       ├── api-routes/       # Centralized frontend API functions
│       ├── assets/           # Images and other static assets
│       ├── components/       # Reusable UI components
│       ├── data/             # Static frontend data, if still needed
│       ├── pages/             # Website pages
│       ├── App.jsx
│       ├── App.css
│       ├── index.css
│       └── main.jsx
│
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma     # Database models and relations
│   │   └── seed.js           # Sample/initial data, if configured
│   ├── src/
│   │   ├── config/           # Database and environment configuration
│   │   ├── modules/
│   │   │   ├── auth/         # Authentication routes/controllers/services
│   │   │   └── menu/         # Generic menu routes/controllers/services
│   │   ├── middleware/       # Authentication, roles, errors
│   │   ├── app.js
│   │   └── server.js
│   ├── .env                  # Local secrets; never commit
│   └── package.json
│
├── README.md
└── .gitignore
```

## Implemented features

### Database and backend foundation

-   [x] PostgreSQL installed and running locally.
-   [x] Local PostgreSQL database and application user created.
-   [x] Prisma initialized in the backend.
-   [x] Prisma schema and initial migration created.
-   [x] Reusable meal-period data model.
-   [x] Decimal-safe storage for menu prices.
-   [x] Backend authentication endpoints and logic implemented.
-   [x] Generic menu APIs implemented.
-   [x] Sample Desi/Indian menu data added.

### Frontend

-   [x] Existing React frontend retained.
-   [x] Menu pages connected to the backend API.
-   [x] Cuisine selection flow.
-   [x] North Indian and South Indian menu navigation.
-   [x] Meal-period selection.
-   [x] Dish listing and individual item details.
-   [x] Reusable menu cards.
-   [x] Loading and error states.
-   [x] Menu navigation updated while retaining the existing homepage
    style.
-   [x] Image URLs centralized in `frontend/src/data/imageUrls.js` (as
    shown in the project workspace).

### Verification reported so far

-   [x] Backend tests passed.
-   [x] Frontend production build passed.
-   [x] Frontend lint command exits successfully, with warnings still
    reported.

> These checks reflect the latest reported project status. Run them
> again after making further changes.

## Pending work and roadmap

### Stage 7 --- Frontend authentication integration

**Status: Pending / next task**

-   [ ] Connect the Register page to the existing registration API.
-   [ ] Connect the Login page to the existing login API.
-   [ ] Centralize authentication requests in `auth.api.js`.
-   [ ] Add or finish shared authentication state using Context API.
-   [ ] Restore the user's session appropriately after refresh,
    according to the backend token strategy.
-   [ ] Update the Navbar for logged-in and logged-out states.
-   [ ] Implement logout.
-   [ ] Add protected frontend routes where required.
-   [ ] Verify customer/admin role handling.
-   [ ] Test successful login, invalid credentials, duplicate email,
    refresh, and logout.

### Stage 8 --- Cart

-   [ ] Add an existing menu item to the customer's cart.
-   [ ] View cart items.
-   [ ] Remove an item.
-   [ ] Change item quantity.
-   [ ] Calculate subtotal and total using trusted server-side menu
    prices.
-   [ ] Associate the cart with the authenticated customer.
-   [ ] Decide whether guest carts are supported and how they merge
    after login.

### Stage 9 --- Orders

-   [ ] Create an order from the cart.
-   [ ] Validate item availability and prices on the backend.
-   [ ] Store order-item name and price snapshots.
-   [ ] Add order status and order history.
-   [ ] Prevent duplicate or invalid order submissions.

### Stage 10 --- Payments

-   [ ] Select and integrate a payment provider.
-   [ ] Verify payment status on the backend.
-   [ ] Handle successful, failed, and pending payments.
-   [ ] Store payment references and status safely.
-   [ ] Never treat a frontend success message as proof of payment.

### Stage 11 --- Admin dashboard

-   [ ] Admin login and authorization.
-   [ ] Create, edit, and deactivate menu items.
-   [ ] Manage cuisine and meal-period associations.
-   [ ] Update prices and availability.
-   [ ] View and manage customer orders.
-   [ ] Protect all admin operations on the backend.

### Stage 12 --- Staff and café operations

-   [ ] Staff accounts and roles, if required.
-   [ ] Order preparation and status workflow.
-   [ ] Additional operational features based on actual café
    requirements.

### Stage 13 --- Production readiness

-   [ ] Add/expand automated tests.
-   [ ] Review authentication and authorization security.
-   [ ] Add structured logging and monitoring.
-   [ ] Configure production environment variables.
-   [ ] Set up database backups.
-   [ ] Deploy frontend and backend.
-   [ ] Configure production database and migrations.
-   [ ] Test the deployed application.

## Prerequisites

Install the following before running the project:

-   Node.js and npm.
-   PostgreSQL.
-   Git.
-   A code editor such as VS Code.

The development machine used so far is Fedora Linux. Commands below are
suitable for a local Fedora/Linux setup; adapt package installation
commands for other operating systems.

## Local setup

### 1. Clone the repository

``` bash
git clone <repository-url>
cd my-cafe
```

If the repository is already on your machine, open the project root
instead.

### 2. Set up PostgreSQL

On Fedora, install PostgreSQL packages if they are not already
installed:

``` bash
sudo dnf install postgresql-server postgresql-contrib
```

Initialize the database directory only if it has not already been
initialized:

``` bash
sudo postgresql-setup --initdb
```

If this reports that the data directory is not empty, do not delete the
directory or reinitialize it blindly. Check the service first.

Start and enable PostgreSQL:

``` bash
sudo systemctl enable --now postgresql
sudo systemctl status postgresql
```

Create an application user and database, if they do not already exist:

``` bash
sudo -u postgres psql
```

In the PostgreSQL prompt:

``` sql
CREATE USER cafe_user WITH PASSWORD 'replace_with_a_strong_password';
CREATE DATABASE cafe_db OWNER cafe_user;
\q
```

If the user or database already exists, do not run the same `CREATE`
command again. Connect to PostgreSQL and inspect the existing objects
instead.

Test the connection:

``` bash
psql -h localhost -U cafe_user -d cafe_db
```

Exit with:

``` sql
\q
```

### 3. Install backend dependencies

``` bash
cd backend
npm install
```

### 4. Configure backend environment variables

Create `backend/.env` using the example below. Use your own database
password and a newly generated JWT secret.

Generate a 32-byte random secret:

``` bash
openssl rand -hex 32
```

Do not paste real credentials into this README or commit them to version
control.

### 5. Apply Prisma migrations

From the `backend` directory:

``` bash
npx prisma migrate dev
npx prisma generate
```

If the project uses a seed script, run it using the seed command
configured in `backend/package.json` or Prisma configuration. Check that
configuration before assuming a particular seed command.

### 6. Install frontend dependencies

Open another terminal:

``` bash
cd frontend
npm install
```

## Environment variables

### Backend `.env`

Create `backend/.env` locally:

``` env
DATABASE_URL="postgresql://cafe_user:YOUR_DATABASE_PASSWORD@localhost:5432/cafe_db?schema=public"

PORT=5000

JWT_SECRET="YOUR_GENERATED_RANDOM_SECRET"
JWT_EXPIRES_IN="1d"
```

The exact variable names must match the names read by the current
backend code and Prisma schema. If the project uses additional variables
(for example, a frontend origin or cookie settings), document them here
when they are introduced.

### Frontend environment

If the frontend uses a configurable backend URL, create the appropriate
frontend environment file and use the exact variable name referenced by
the Axios configuration. For Vite projects, variables exposed to browser
code generally use the `VITE_` prefix.

Example only:

``` env
VITE_API_BASE_URL="http://localhost:5000/api"
```

Do not put database credentials, JWT signing secrets, or other server
secrets in frontend environment variables.

## Database and Prisma commands

Run these commands from the `backend` directory.

  --------------------------------------------------------------------------------------
  Command                                            Purpose
  -------------------------------------------------- -----------------------------------
  `npx prisma migrate dev --name <migration_name>`   Create and apply a development
                                                     migration

  `npx prisma migrate deploy`                        Apply existing migrations in
                                                     deployment environments

  `npx prisma generate`                              Generate Prisma Client

  `npx prisma studio`                                Open the visual database browser

  `npx prisma validate`                              Validate the Prisma schema

  `npx prisma format`                                Format the Prisma schema
  --------------------------------------------------------------------------------------

Do not edit an already-applied migration to change the database. Create
a new migration for subsequent schema changes.

## Running the application

The frontend and backend run as separate processes.

### Backend

From `backend/`, inspect `package.json` for the available scripts:

``` bash
npm run
```

Use the development script defined there (commonly `npm run dev`, if
configured).

### Frontend

From `frontend/`, inspect `package.json`:

``` bash
npm run
```

For a Vite project, the development server is commonly started with:

``` bash
npm run dev
```

Use the scripts actually defined in each package rather than assuming
they are identical.

## API overview

The backend currently includes authentication and generic menu APIs.
Confirm the exact route paths and request/response shapes in the backend
route files before relying on this list.

### Authentication

Implemented on the backend; frontend integration is pending.

  -----------------------------------------------------------------------
  Operation                           Purpose
  ----------------------------------- -----------------------------------
  Register                            Create a customer account

  Login                               Verify credentials and issue the
                                      configured authentication token

  Current user                        Retrieve the authenticated user's
                                      information, if exposed by the
                                      current API
  -----------------------------------------------------------------------

### Menu

Implemented.

  Operation         Purpose
  ----------------- ----------------------------------------------------
  List cuisines     Retrieve main cuisine categories
  Get cuisine       Retrieve a cuisine and its sub-cuisines
  Get sub-cuisine   Retrieve a sub-cuisine and its meal periods
  List menu items   Retrieve items, optionally filtered by meal period
  Get menu item     Retrieve an individual item's details

### Planned APIs

The following are future capabilities, not claims about currently
available endpoints:

-   Cart: add item, view cart, update quantity, remove item.
-   Orders: checkout, create order, retrieve order history.
-   Payments: initiate and verify payment.
-   Admin: manage menu items, availability, prices, and orders.

## Development conventions

-   Keep frontend and backend source code separate.
-   Organize backend code by business feature, not by individual
    cuisine.
-   Keep routes, controllers, and services separate.
-   Centralize frontend API calls in `frontend/src/api-routes/`.
-   Reuse components instead of duplicating UI.
-   Keep environment-specific values in environment variables.
-   Validate untrusted input on the backend.
-   Use database relations for cuisines, sub-cuisines, meal periods, and
    menu items.
-   Use decimal-safe database types for money.
-   Calculate totals using trusted database prices on the backend.
-   Keep API responses and error handling consistent.
-   Add tests when introducing or changing functionality.
-   Update this README when implementation status or setup instructions
    change.

## Security notes

-   Never commit `.env` files.
-   Never expose the JWT signing secret to the frontend.
-   Hash passwords with bcrypt; never store plaintext passwords.
-   Public registration must not allow a customer to assign themselves
    an ADMIN role.
-   Enforce authorization on the backend, not only by hiding frontend
    controls.
-   Validate IDs, request bodies, and query parameters.
-   Do not trust prices or totals sent by the browser.
-   Use HTTPS and secure cookie settings in production if cookie-based
    authentication is used.
-   Keep dependencies updated and review security advisories.

## Testing and verification

After changes, run the scripts available in the relevant `package.json`
files.

The latest reported verification status:

  Check                                 Reported status
  ------------------------------------- -------------------------------------
  Backend tests                         Passed
  Frontend production build             Passed
  Frontend lint                         Exits successfully; warnings remain
  Frontend login/register integration   Not completed yet

Re-run tests, build, and lint after the authentication frontend work and
after each major feature.

------------------------------------------------------------------------

## Current next action

**Complete Stage 7: Frontend authentication integration.**

Connect the existing Login and Register pages to the already implemented
backend authentication APIs. Then test registration, login, invalid
credentials, session restoration, logout, and protected routes.

Do not start cart or checkout implementation until the authentication
flow is working end to end.
