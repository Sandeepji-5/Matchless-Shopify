const productCard = document.querySelectorAll(".productCard");
const image = document.querySelectorAll(".productCard .img .image");
const description = document.querySelectorAll(".productCard .details .description");
const price = document.querySelectorAll(".productCard .details .price");
const addCartBtns = document.querySelectorAll(".add-cart");
const counter = document.getElementById('cart-counter')
const products = [];

// let product_cart = []



// to store id and count of each product 
let existingArrayCard = JSON.parse(localStorage.getItem('countsItem'));
let itemCount = existingArrayCard || [];


let CountTotal = Number(JSON.parse(localStorage.getItem('count'))) ;
        // overall count increase in the cart----------------------------------
        localStorage.setItem('count', JSON.stringify(CountTotal));
        counter.innerHTML = CountTotal ;








//-------------------------------------------------------------------------------------------------------------------
fetch('https://fakestoreapi.com/products')
  .then(response => response.json())
  .then(data => {
    for (let i = 0; i < productCard.length; i++) {
      image[i].setAttribute('src', data[i].image);
      image[i].setAttribute('id', data[i].id);
      description[i].innerHTML = data[i].title;
      price[i].innerHTML = `$${data[i].price}`;
      addCartBtns[i].setAttribute("id", data[i].id);
      products[i] = data[i];
      
      // Create object for this product
      let obj = { id: data[i].id, count: 0 };
      // Only add if it doesn't already exist
      const alreadyExists = itemCount.some(item => item.id === obj.id);
      if (!alreadyExists) {
        itemCount.push(obj);
      }
    }
    localStorage.setItem('countsItem', JSON.stringify(itemCount));
  });
//------------------------------------------------------------------------------------------------------------------

console.log("jai  shree",products)


let count = 0;
// Handle existing data in the Cart
let existingData = JSON.parse(localStorage.getItem('product_cart')) || [];


// clicking on Add to Cart
addCartBtns.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    const id = e.target.id;
    console.log("Clicked Product ID:", id);

    // Item count stored in localStorage
    let itemInLocal = JSON.parse(localStorage.getItem('countsItem')) || [];
    let item = itemInLocal.find(p => p.id == id);

    // If item exists in count array
    if (item) {

      // Allow adding only when count is 0
      if (item.count === 0) {

        // Find full product details
        const findProduct = products.find(p => p.id == id);
        console.log("findProduct", findProduct);

        // Increase item count
        item.count += 1;

        // Update countsItem in localStorage
        localStorage.setItem('countsItem', JSON.stringify(itemInLocal));

        // Add product to cart array
        existingData.push(findProduct);
        localStorage.setItem('product_cart', JSON.stringify(existingData));

        // Increase overall cart count
        let newCount = Number(localStorage.getItem('count') || 0) + 1;
        localStorage.setItem("count", newCount);
        counter.innerHTML = newCount;
      }
    }
  });
});



//----------------------Model -------------------------------------------------------



// Product Data
const product = {
    title: "Bhagavad Gita Poster",
    desc: "A beautiful ISKCON-style spiritual poster showing the dangers of lust, greed and anger.",
    price: "₹250",
    // img: "products[0].image"
};

const allImages = document.querySelectorAll(".image"); // add your image class

allImages.forEach((img) => {
  img.addEventListener("click", (e) => {
    const id = e.target.id;  
    console.log("hehuehd", products[0])
    document.getElementById(id).addEventListener('click', ()=>{
   document.getElementById("modalImg").src = img.src;
    document.getElementById("modalTitle").innerText = product.title;
    document.getElementById("modalDesc").innerText = product.desc;
    document.getElementById("modalPrice").innerText = product.price;
    document.getElementById("modal").style.display = "flex";
    })
  })
});

document.getElementById("closeModal").addEventListener("click", () => {
    document.getElementById("modal").style.display = "none";
});
