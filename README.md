Royal Spice Bistro – Menu App

1. About the Restaurant

Royal Spice Bistro is a small fictional restaurant that serves delicious fusion-style dishes. The food mixes Indian flavors with a modern touch. Our goal is to offer fresh, colorful, and tasty meals that everyone can enjoy.

2. Project Description

This project is a simple Restaurant Menu Application.
It has two parts:

A backend API made using Node.js + Express.js

A frontend webpage made using HTML, CSS, and JavaScript

The API provides menu data, and the frontend displays it to the user.

3. Menu Categories

The restaurant menu includes:

Starters

Main Course

Desserts

Beverages

4. Project Structure
restaurant-menu-api/
│── server.js
│── package.json
│── node_modules/
│
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
└── data/
    └── menu.json

5. API Documentation
1️.Get All Menu Items

URL: /api/menu
Method: GET
What it does: Shows the full menu.

Sample Response:

[
  { "id": 1, "name": "Crispy Paneer Bites", "price": 180, "category": "Starters" }
]

2️.Get Menu by Category

URL: /api/menu/:category
Method: GET
What it does: Shows dishes from a specific category.

Example:
/api/menu/starters

Sample Response:

[
  { "id": 1, "name": "Crispy Paneer Bites", "price": 180 }
]

3️.Search for a Dish

URL: /api/search?name=dishName
Method: GET
What it does: Finds dishes by name.

Example:
/api/search?name=paneer

Sample Response:

[
  { "id": 1, "name": "Crispy Paneer Bites", "price": 180, "category": "Starters" }
]

6. How to Run the Project
Step 1: Clone the Repo
git clone https://github.com/annmary2006/restaturant.git

Step 2: Go Inside the Project
cd restaurant-menu-api

Step 3: Install Packages
npm install

Step 4: Start the Server
npm start

Step 5: Open the Website

Go to this link in your browser:

http://localhost:3000

API Endpoints

All Menu → http://localhost:3000/api/menu

Category Menu → http://localhost:3000/api/menu/starters

Search → http://localhost:3000/api/search?name=paneer

7. Features

Clean and simple API

Category-wise dishes

Search option

Easy frontend to view menu

JSON-based data

8. GitHub Link

(Add your GitHub repository link here)

https://github.com/annmary2006/restaturant.git
9. Author

Ann Mary Biju