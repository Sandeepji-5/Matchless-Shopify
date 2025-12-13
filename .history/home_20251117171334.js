// -----------------------------------------------
// SELECTORS
// -----------------------------------------------
const productCard = document.querySelectorAll(".productCard");
const image = document.querySelectorAll(".productCard .img .image");
const description = document.querySelectorAll(".productCard .details .description");
const price = document.querySelectorAll(".productCard .details .price");
const addCartBtns = document.querySelectorAll(".add-cart");
const counter = document.getElementById('cart-counter');
const products = [];


// -----------------------------------------------
// INITIALIZE LOCALSTORAGE ARRAYS
// -----------------------------------------------
let existingData = JSON.parse(localStorage.getItem('product_cart')) || [];
let itemCount = JSON.parse(localStorage.getItem('countsItem')) || [];
let CountTotal = Number(localStorage.getItem('count')) || 0;

counter.innerHTML = CountTotal;


// -----------------------------------------------
// FETCH API DATA
// -----------------------------------------------
fetch('https://fakestoreapi.com/products')
  .then(response => response.json())
  .then(data => {

    for (let i = 0; i < productCard.length; i++) {

      image[i].src = data[i].image;
      image[i].id = data[i].id;

      description[i].innerHTML = data[i].title;
      price[i].innerHTML = `$${data[i].price}`;

      addCartBtns[i].id = data[i].id;

      products[i] = data[i];

      // Store Product Count Only Once
      if (!itemCount.some(item => item.id == data[i].id)) {
        itemCount.push({ id: data[i].id, count: 0 });
      }
    }

    localStorage.setItem('countsItem', JSON.stringify(itemCount));
  });


// -----------------------------------------------
// ADD TO CART CLICK
// -----------------------------------------------
addCartBtns.forEach(btn => {
  btn.addEventListener("click", (e) => {
    const id = e.target.id;

    let itemInLocal = JSON.parse(localStorage.getItem('countsItem')) || [];
    let item = itemInLocal.find(p => p.id == id);

    if (item && item.count === 0) {

      let findProduct = products.find(p => p.id == id);

      // Update count for this item
      item.count += 1;
      localStorage.setItem('countsItem', JSON.stringify(itemInLocal));

      // Add product to cart array
      existingData.push(findProduct);
      localStorage.setItem('product_cart', JSON.stringify(existingData));

      // Update total cart count
      CountTotal++;
      localStorage.setItem("count", CountTotal);
      counter.innerHTML = CountTotal;
    }
  });
});


// -----------------------------------------------
// PRODUCT MODAL POPUP
// -----------------------------------------------
const productPopup = {
  title: "Bhagavad Gita Poster",
  desc: "A beautiful ISKCON-style spiritual poster showing the dangers of lust, greed and anger.",
  price: "₹250",
};

const allImages = document.querySelectorAll(".image");

allImages.forEach((img) => {
  img.addEventListener("click", () => {

    document.getElementById("modalImg").src = img.src;
    document.getElementById("modalTitle").innerText = productPopup.title;
    document.getElementById("modalDesc").innerText = productPopup.desc;
    document.getElementById("modalPrice").innerText = productPopup.price;

    document.getElementById("modal").style.display = "flex";
  });
});

document.getElementById("closeModal").addEventListener("click", () => {
  document.getElementById("modal").style.display = "none";
});
