const productCard = document.querySelectorAll(".productCard");
const image = document.querySelectorAll(".productCard .img .image");
const description = document.querySelectorAll(".productCard .details .description");
const price = document.querySelectorAll(".productCard .details .price");
const addCartBtns = document.querySelectorAll(".add-cart");
const counter = document.getElementById('cart-counter')
const products = [];
// import { TotalPrice } from './cart.js';

// TotalPrice(); 



let priceStore = Number(JSON.parse(localStorage.getItem('allPrice')));
let priceTotal = document.getElementById('subTotal');
priceTotal.innerText = "$"+priceStore


counter.innerHTML = Math.max(JSON.parse(localStorage.getItem('count'))|| 0);
document.querySelector(".view-btn").addEventListener("click", () => {
    window.location.href = "cart.html";
});






// let product_cart = []

// localStorage.setItem('product_cart', JSON.stringify(product_cart));

// to store id and count of each product 
let existingArrayCard = JSON.parse(localStorage.getItem('countsItem'));
let itemCount = existingArrayCard || [];


let CountTotal = Number(JSON.parse(localStorage.getItem('count'))) ;
        // overall count increase in the cart----------------------------------
        localStorage.setItem('count', JSON.stringify(CountTotal));
        counter.innerHTML = CountTotal ;


console.log("hello", CountTotal);




//-------------------------------------------------------------------------------------------------------------------
fetch('https://fakestoreapi.com/products')
  .then(response => response.json())
  .then(data => {
    for (let i = 0; i < productCard.length; i++) {
      image[i].setAttribute('src', data[i].image);
      image[i].setAttribute('id', data[i].id);
      description[i].innerHTML = data[i].title;
      price[i].innerHTML = `$${data[i].price}`;
      price[i].setAttribute('id',data[i].id );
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







let count = 0;
let existingData = JSON.parse(localStorage.getItem('product_cart')) || [];
localStorage.setItem('product_cart', JSON.stringify(existingData));

counter.innerHTML = JSON.parse(localStorage.getItem('count'));


// clicking on Add to Cart
addCartBtns.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    const id = e.target.id;

    console.log("id", id)

    //localStorage.setItem('product', JSON.stringify('product'))

    // increasing the one item's  count ----------------------------------> 
    let itemInLocal = JSON.parse(localStorage.getItem('countsItem')) || [];
    let item = itemInLocal.find(p => p.id == id);
    if (item) {
      if (item.count == 0) {  // i will  allow to click one time at one time only
      const findProduct =  products.find(p => p.id == id)
      console.log("findProduct", findProduct);
      item.count += 1;
      
      //  let cardProduct = JSON.parse(localStorage.getItem('product_cart'))
      // cardProduct.push(findProduct);
      existingData.push(findProduct);
      localStorage.setItem('product_cart', JSON.stringify(existingData));
        // particular Item counts increase in localStorage ------------------
      localStorage.setItem('countsItem', JSON.stringify(itemInLocal));
      let newCount = Number(JSON.parse(localStorage.getItem('count'))) + 1;
        // overall count increase in the cart----------------------------------
        localStorage.setItem("count", JSON.stringify(newCount));
        counter.innerHTML = newCount;
// price on click

TotalPrice();
let pOnclick = Number(JSON.parse(localStorage.getItem('allPrice')));
priceTotal.innerText = "$"+ pOnclick;

      }
    }
    
  });
});




// const product = {
//     title: "Bhagavad Gita Poster",
//     desc: "A beautiful ISKCON-style spiritual poster showing the dangers of lust, greed and anger.",
//     price: "₹250",
//     // img: "products[0].image"
// };



// model
const allImages = document.querySelectorAll(".image"); // add your image class


allImages.forEach((img) => {
  img.addEventListener("click", (e) => {
    const id = e.target.id;  
    console.log("Products", products);

    document.getElementById("modalImg").src = img.src; 
    document.getElementById("modalTitle").innerText = products[id-1].title;
    document.getElementById("modalDesc").innerText = products[id-1].description;
    document.getElementById("modalPrice").innerText = "$"+products[id-1].price;
    document.getElementById("modal").style.display = "flex";
 
  })
});

document.getElementById("closeModal").addEventListener("click", () => {
    document.getElementById("modal").style.display = "none";
});



//cartIcon and wrapperPage Js 


 const cartBtn = document.querySelector(".cart-btn");
        const miniCart = document.getElementById("miniCart");

        let timer;

        // SHOW on hover
        cartBtn.addEventListener("mouseenter", () => {
            clearTimeout(timer);
            miniCart.style.display = "block";
        });

        // SHOW when hovering on minicart also
        miniCart.addEventListener("mouseenter", () => {
            clearTimeout(timer);
            miniCart.style.display = "block";
        });

        // HIDE only when mouse leaves BOTH
        cartBtn.addEventListener("mouseleave", () => {
            timer = setTimeout(() => {
                miniCart.style.display = "none";
            }, 200);
        });

        miniCart.addEventListener("mouseleave", () => {
            timer = setTimeout(() => {
                miniCart.style.display = "none";
            }, 200);
        });
