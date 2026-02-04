const API_URL = 'https://fakestoreapi.com/products/';
let products = [];

// pagination variables
let currentPage = 1;
const itemsPerPage = 4;

// fetch data
async function fetchProducts() {
  try {
    const response = await fetch(API_URL);
    products = await response.json();
    displayProducts();
  } catch (error) {
    console.log(error);
  }
}

// display products
function displayProducts() {
  const container = document.getElementById("container");
  const selection = document.getElementById("users").value;
  const sortValue = document.getElementById("sort").value;

  container.innerHTML = "";

  // filter
  let filterProducts = products.filter(item => {
    if (selection === "All") return true;
    return item.category === selection;
  });

  // sort
  if (sortValue === "low") {
    filterProducts.sort((a, b) => a.price - b.price);
  } else if (sortValue === "high") {
    filterProducts.sort((a, b) => b.price - a.price);
  }

  // pagination logic
  let start = (currentPage - 1) * itemsPerPage;
  let end = start + itemsPerPage;
  let paginatedProducts = filterProducts.slice(start, end);

  // show data
  paginatedProducts.forEach(item => {
    const p = document.createElement("p");
    p.innerHTML = `
      <strong>${item.title}</strong><br><br>
      <img src="${item.image}" width="120"><br><br>
      <strong>Price:</strong> $${item.description}<br>
      <strong>Price:</strong> $${item.price}<br>
      <strong>Category:</strong> ${item.category}<br>
      ⭐ ${item.rating.rate} (${item.rating.count})
      <hr>
    `;
    container.appendChild(p);
  });

  // disable buttons
  document.getElementById("prev").disabled = currentPage === 1;
  document.getElementById("next").disabled = end >= filterProducts.length;
}

// pagination buttons
document.getElementById("prev").addEventListener("click", () => {
  if (currentPage > 1) {
    currentPage--;
    displayProducts();
  }
});

document.getElementById("next").addEventListener("click", () => {
  currentPage++;
  displayProducts();
});

// call api
fetchProducts();
