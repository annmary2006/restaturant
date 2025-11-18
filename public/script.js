const output = document.getElementById("output");

// Fetch all menu items
function getMenu() {
  fetch("/menu")
    .then(res => res.json())
    .then(data => displayMenu(data))
    .catch(err => output.innerHTML = "Error loading menu");
}

// Fetch vegetarian items
function getVegetarian() {
  fetch("/menu/vegetarian")
    .then(res => res.json())
    .then(data => displayMenu(data))
    .catch(err => output.innerHTML = "Error loading vegetarian menu");
}

// Fetch categories
function getCategories() {
  fetch("/menu/categories")
    .then(res => res.json())
    .then(data => {
      output.innerHTML = "";
      data.categories.forEach(cat => {
        output.innerHTML += `
          <div class="card">
            <h2>${cat.name}</h2>
            <p>Items: ${cat.itemCount}</p>
          </div>
        `;
      });
    })
    .catch(err => output.innerHTML = "Error loading categories");
}

// Display menu items
function displayMenu(items) {
  output.innerHTML = "";
  items.forEach(item => {
    output.innerHTML += `
      <div class="card">
        <h2>${item.name}</h2>
        <p><strong>Category:</strong> ${item.category}</p>
        <p><strong>Price:</strong> ₹${item.price}</p>
        <p class="veg">${item.isVegetarian ? "Vegetarian 🌱" : "Non-Veg 🍗"}</p>
        <p>${item.description}</p>
      </div>
    `;
  });
}
