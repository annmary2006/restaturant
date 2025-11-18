const express = require("express");
const app = express();
const path = require("path");

// Menu items (6 items, 3+ categories)
const menuItems = [
  {
    id: 1,
    name: "Margherita Pizza",
    category: "Main Course",
    price: 350,
    isVegetarian: true,
    description: "Classic mozzarella cheese pizza with tomato sauce."
  },
  {
    id: 2,
    name: "Chicken Biryani",
    category: "Main Course",
    price: 450,
    isVegetarian: false,
    description: "Aromatic basmati rice cooked with tender chicken pieces."
  },
  {
    id: 3,
    name: "Garlic Bread",
    category: "Appetizer",
    price: 120,
    isVegetarian: true,
    description: "Crunchy garlic bread with butter."
  },
  {
    id: 4,
    name: "French Fries",
    category: "Appetizer",
    price: 100,
    isVegetarian: true,
    description: "Crispy golden fries with seasoning."
  },
  {
    id: 5,
    name: "Chocolate Brownie",
    category: "Dessert",
    price: 180,
    isVegetarian: true,
    description: "Warm chocolate brownie with nuts."
  },
  {
    id: 6,
    name: "Grilled Fish",
    category: "Main Course",
    price: 500,
    isVegetarian: false,
    description: "Fresh grilled fish with lemon butter sauce."
  }
];

// Middleware to serve static files
app.use(express.static(path.join(__dirname, "public")));

// GET /menu - All items
app.get("/menu", (req, res) => {
  res.json(menuItems);
});

// GET /menu/vegetarian - Only veg items
app.get("/menu/vegetarian", (req, res) => {
  const vegItems = menuItems.filter(item => item.isVegetarian);
  res.json(vegItems);
});

// GET /menu/categories - Unique categories with count
app.get("/menu/categories", (req, res) => {
  const categoryCounts = menuItems.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = 1;
    } else {
      acc[item.category]++;
    }
    return acc;
  }, {});

  const categories = Object.keys(categoryCounts).map(category => ({
    name: category,
    itemCount: categoryCounts[category]
  }));

  res.json({ categories });
});

// Start server
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
