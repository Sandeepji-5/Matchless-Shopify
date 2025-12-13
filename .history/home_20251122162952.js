const productCard = document.querySelector(".productCard");
const image = document.querySelectorAll(".productCard .img .image");
const description = document.querySelectorAll(".productCard .details .description");
const price = document.querySelectorAll(".productCard .details .price");
 const addCartBtns = document.querySelectorAll(".add-cart");
const counter = document.getElementById('cart-counter')
const products = []; // TO STORE THE ALL DETAILS OF PRODUCTS FROM API

let priceStore = Number(JSON.parse(localStorage.getItem('allPrice')));
let priceTotal = document.getElementById('subTotal');
priceTotal.innerText = "$"+priceStore

// ONCLICK ON THE VIEW cART AFTER HOVER ON THE CART ICON
counter.innerHTML = Math.max(JSON.parse(localStorage.getItem('count'))|| 0);
document.querySelector(".view-btn").addEventListener("click", () => {
    window.location.href = "cart.html";
});

// to store id and count of each product ----------------------------------------------------------------------------
let existingArrayCard = JSON.parse(localStorage.getItem('countsItem'));
let itemCount = existingArrayCard || [];

// TOTAL COUNT OF THE 
let CountTotal = Number(JSON.parse(localStorage.getItem('count'))) ;
        // overall count increase in the cart----------------------------------
        localStorage.setItem('count', JSON.stringify(CountTotal));
        counter.innerHTML = CountTotal ;














//--------------------- aDDING DATA FROM API ----------------------------------------------------------------------------------------------
fetch('https://fakestoreapi.com/products')
  .then(response => response.json())
  .then(data => {
    for (let i = 0; i < productCard.length; i++) {
// let allCardData = document.querySelector('.products');


// let divCard = document.createElement('div');
//         divCard.className =  "productCard";


//         let imgDiv = document.createElement('div');
//         imgDiv.className = "img";

//         let imgPhoto = document.createElement("img");
    
//         imgPhoto.className = "image";

//         imgDiv.appendChild(imgPhoto);

//         let detailCard = document.createElement("div")
//         detailCard.className = "details";

//         let p1 = document.createElement("p");
//         p1.className  = "description";

//         let p2 = document.createElement("p")
//         p2.className = "price";
//         p2.textContent = " Hare Krishna "

//         let buttonCard = document.createElement('button');
//         buttonCard.className = "add-cart";

//         detailCard.appendChild(p1, p2, buttonCard);
//         divCard.appendChild(imgDiv, detailCard);

//         allCardData.appendChild(divCard);


// const image = document.querySelectorAll(".productCard .img .image");
// const description = document.querySelectorAll(".productCard .details .description");
// const price = document.querySelectorAll(".productCard .details .price");
// const addCartBtns = document.querySelectorAll(".add-cart");


      image[i].setAttribute('src', data[i].image);
      image[i].setAttribute('id', data[i].id);
      description[i].innerHTML = data[i].title;
      price[i].innerHTML = `$${data[i].price}`;
      price[i].setAttribute('id',data[i].id );
      addCartBtns[i].setAttribute("id", data[i].id);
      products[i] = data[i];     // STORING IN A ARRAY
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
addCartBtns.forEach((btn) => 
  {
      btn.addEventListener("click", (e) => {
                  const id = e.target.id;

            // onclick to the add to cart------------------------------------------------------
            function addPrice()
             {
                      let updatedPro = JSON.parse(localStorage.getItem('product_cart'));
                      let l = updatedPro.length;
                      let TP = JSON.parse(localStorage.getItem('countsItem'));
                      let Sum = 0;
                        for (let i = 0; i < l; i++) {
                          let pItem = updatedPro[i];
                          let tItem = TP.find(p => p.id == pItem.id);
                          if (tItem) {
                            Sum += pItem.price * tItem.count;
                            localStorage.setItem('allPrice', JSON.stringify(Sum)); 
                        }
                      }
                      console.log("total Sum", Sum);
                      priceTotal.innerText = "$"+ Sum.toFixed(2);

              }

   
// increasing the one item's  count ----------------------------------> 
              let itemInLocal = JSON.parse(localStorage.getItem('countsItem')) || [];
              let item = itemInLocal.find(p => p.id == id);
              if (item) 
                {
                    if (item.count == 0)
                      {      // i will  allow to click one time at one time only
                              // onclick if already not added in the cart
                            Swal.fire({
                          title: "🎉 Thank You!",
                          text: "Item added to the cart!",
                          icon: "success",
                          iconColor: "#28a745",
                          background: "#e8fff1",
                          color: "#2e7d32",
                          confirmButtonText: "Great! 👍",
                          confirmButtonColor: "#28a745",
                          showClass: {
                            popup: "animate__animated animate__zoomIn"
                          },
                          hideClass: {
                            popup: "animate__animated animate__zoomOut"
                          }
                            });
                            const findProduct =  products.find(p => p.id == id)
                            console.log("findProduct", findProduct);
                            item.count += 1;
                            existingData.push(findProduct);
                            localStorage.setItem('product_cart', JSON.stringify(existingData));
                            // particular Item counts increase in localStorage ------------------
                            localStorage.setItem('countsItem', JSON.stringify(itemInLocal));
                            // overall count increase in the cart----------------------------------
                            let newCount = Number(JSON.parse(localStorage.getItem('count'))) + 1;
                            localStorage.setItem("count", JSON.stringify(newCount));
                            counter.innerHTML = newCount;
                            // price on click
                            let pOnclick = Number(JSON.parse(localStorage.getItem('allPrice')));
                            priceTotal.innerText = "$"+ pOnclick;

                        }
                      else{
                              Swal.fire({
                                title: "✨ Wooh hoo! ✨",
                                text: "This item is already in your cart!",
                                icon: "warning",
                                iconColor: "#d8cf1bff",
                                background: "#fff7e6",
                                color: "#4b2e83",
                                confirmButtonText: "Okay 🙏",
                                confirmButtonColor: "#b7c313ff",
                                showClass: {
                                  popup: "animate__animated animate__fadeInDown"
                                },
                                hideClass: {
                                  popup: "animate__animated animate__fadeOutUp"
                                }
                              });
                          }
                  } 

                     addPrice();
      });
});














// model
const allImages = document.querySelectorAll(".image"); // add your image class
allImages.forEach((img) => {
  img.addEventListener("click", (e) => {
    const id = e.target.id;  
    document.getElementById("modalImg").src = img.src; 
    document.getElementById("modalTitle").innerText = products[id-1].title;
    document.getElementById("modalDesc").innerText = products[id-1].description;
    document.getElementById("modalPrice").innerText = "$"+products[id-1].price;
    document.getElementById("modal").style.display = "flex";
  })
});

// CLOSING THE OPEN MODEL OF THE PRODUCT------------------------------------------------------------
document.getElementById("closeModal").addEventListener("click", () => {
    document.getElementById("modal").style.display = "none";
});



//cartIcon and wrapperPage Js -----------------------------------------------------------------------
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
