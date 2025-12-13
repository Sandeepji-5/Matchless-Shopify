const productsCart = document.querySelector('.productsCart');
let product = JSON.parse(localStorage.getItem('product_cart')) || [];
const counter = document.getElementById('cart-counter');
counter.innerHTML = Math.max(JSON.parse(localStorage.getItem('count')), 0);
const totalP = document.getElementById('totalPrice');




// for  Total price of all items :- 

function TotalPrice() {
  let updatedProducts = JSON.parse(localStorage.getItem('product_cart'));
  let lengths = updatedProducts.length;
  let TotalP = JSON.parse(localStorage.getItem('countsItem'));
  let Sum = 0;
    for (let i = 0; i < lengths; i++) {
      let pItem = updatedProducts[i];
      let tItem = TotalP.find(p => p.id == pItem.id);
      if (tItem) {
        Sum += pItem.price * tItem.count;
        localStorage.setItem('allPrice', JSON.stringify(Sum.toFixed(2))); 
    }
  }
  console.log("total Sum", Sum);
  totalP.innerHTML = "&nbsp&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;"+"$" + Sum.toFixed(2);
}


//---------------------- Show All the Products details on CART-------------------------------
if (product) {
  for (let i = 0; i < product.length; i++) {
    let productItem = product[i];
    const cartCard = document.createElement("div");
    cartCard.className = 'productCardCart';

    const imageCart = document.createElement("div");
    imageCart.className = 'imgCart';

    const productImage = document.createElement("img");
    productImage.className = 'imageCart';
    productImage.setAttribute("src", productItem.image);
    productImage.setAttribute("alt", productItem.title);

    imageCart.appendChild(productImage);

    const cartDescription = document.createElement("p");
    cartDescription.className = 'descriptionCart';
    cartDescription.textContent = productItem.title;

    const cartPrice = document.createElement("p");
    cartPrice.className = 'priceCart';

    let forPrice = JSON.parse(localStorage.getItem('countsItem'));
    let x = forPrice.find(p => p.id == productItem.id);
    let p = x.count * `${productItem.price}`;
    cartPrice.textContent = "$" + p.toFixed(2);
    // very Important to see that the total price should show here-----------
    TotalPrice();
    const itemCount = document.createElement('span');
    itemCount.setAttribute('id', productItem.id);
    itemCount.className = 'countItem';





// VIEW BUTTON TO SEE THE PARTICULAR PRODUCTS PURCHASING  DETAILS--------------




// - button ----------------------------------------------------->

    const decButton = document.createElement('button');
    decButton.setAttribute('id', productItem.id);
    decButton.className = "minus";
    decButton.textContent = "-";
    itemCount.appendChild(decButton);


    //Decrease the value...............................................................................

decButton.addEventListener("click", () => {
            let itemInLocal3 = JSON.parse(localStorage.getItem('countsItem')) || [];
            let saman3 = itemInLocal3.find(p => p.id == productItem.id);
            // for alert when decrease item less than 1 

            function say_hi() 
            {
                      Swal.fire({
                              title: 'Are you sure you want to remove it from your cart?? 🤔',
                              icon: 'question',
                              showCancelButton: true,
                              confirmButtonText: 'Yes, remove it!',
                              cancelButtonText: 'No, keep it',
                              reverseButtons: true,
                      }).then((result) => {
                              if (result.isConfirmed) 
                                {
                                  saman3.count -= 1;
                                  localStorage.setItem('countsItem', JSON.stringify(itemInLocal3));

                                  let NewTotalItem = Number(JSON.parse(localStorage.getItem('count')));
                                  NewTotalItem -= 1;
                                  localStorage.setItem('count', JSON.stringify(NewTotalItem));
                                  counter.innerHTML = JSON.parse(localStorage.getItem('count')) || 0;
                                  let productDel = product.filter(p => p.id != productItem.id);
                                  localStorage.setItem('product_cart', JSON.stringify(productDel));
                                  TotalPrice();
                                  cartCard.remove();
                                  Swal.fire(
                                    'Removed! 🗑️',
                                    'Item has been removed from your cart.',
                                    'success')
                                } 
                              else {
                                  Swal.fire('Cancelled 😊',
                                    'Your item is safe in the cart!',
                                    'info');
                                  }
                      });

                itemPara.textContent = saman3.count;
            }
            if (saman3) 
              {
                if (saman3.count == 1) {
                  say_hi();
                }
                else {
                  saman3.count -= 1;
                  localStorage.setItem('countsItem', JSON.stringify(itemInLocal3));

                  let NewTotalItem = Number(JSON.parse(localStorage.getItem('count')));
                  NewTotalItem -= 1;

                  localStorage.setItem('count', JSON.stringify(NewTotalItem));
                  counter.innerHTML = JSON.parse(localStorage.getItem('count')) || 0;
                  TotalPrice();
                }
              }
              let forPrice3 = JSON.parse(localStorage.getItem('countsItem'));
              let t = forPrice3.find(p => p.id == productItem.id);
              let r = t.count * productItem.price;
              itemPara.textContent = saman3.count;
              cartPrice.textContent = `$${r.toFixed(2)}`;
              TotalPrice();
    })

// shwing the number of Item in cart----------------------------->

    const itemPara = document.createElement('span');
    itemPara.className = 'countItem';
    itemCount.appendChild(itemPara);


// showing count of the particular count of an Element-------
    const itemsNo = JSON.parse(localStorage.getItem('countsItem'));
    const item = itemsNo.find(p => p.id === productItem.id);
    if (item) {
      itemPara.textContent = item.count;
    }

// + Button  ------------------------------------------------
    const incButton = document.createElement('button');
    incButton.setAttribute('id', productItem.id);
    incButton.className = "plus";
    incButton.textContent = "+";
    itemCount.appendChild(incButton);

// increase Button -------------------------------------------------------->
    incButton.addEventListener("click", () => {
    let itemInLocal = JSON.parse(localStorage.getItem('countsItem')) || [];
      // Find the product in localStorage
      let saman = itemInLocal.find(p => p.id == productItem.id);
      if (saman) {
        // Increase the count
        saman.count += 1;
        itemPara.textContent = saman.count;

        // Save the updated array back tocalStorage
        localStorage.setItem('countsItem', JSON.stringify(itemInLocal));

        // Update total count (ensure it's treated as number)
        let totalCount = Number(localStorage.getItem('count')) || 0;
        totalCount += 1;
        localStorage.setItem('count', JSON.stringify(totalCount));
        counter.innerHTML = JSON.parse(localStorage.getItem('count')) || 0;

      }
      let forPrice2 = JSON.parse(localStorage.getItem('countsItem'));
      let m = forPrice2.find(p => p.id == productItem.id);
      let l = m.count * `${productItem.price}`;
      cartPrice.textContent = "$" + l.toFixed(2);
      TotalPrice();
    });


// view Button ____________________________________________________________________________________
    const viewBtn = document.createElement('button');
    viewBtn.className = 'vbtn';
    viewBtn.textContent = "view"
    viewBtn.setAttribute('id', productItem.id);
// ONCLICK FOR VIEW BTN-----------------------------------------------------------------------------

viewBtn.addEventListener("click", (e) => {
      const id = e.target.id;
      console.log("iddd", id);

      let m = JSON.parse(localStorage.getItem('product_cart'));
      let item = m.find(m => m.id == id);
      console.log("ites", item);

      let c = JSON.parse(localStorage.getItem('countsItem'));
      let f = c.find(p => p.id == id);

      document.getElementById("modalImg").src = item.image;
      document.getElementById("modalTitle").innerText = item.title;
      document.getElementById("modalDesc").innerText = item.description;

      document.getElementById("modalPrice").innerText = "$" + item.price * f.count;
      document.getElementById('modelCount').innerHTML = `<br><h4>Qty: ${f.count}</h4>`;

      document.getElementById("modal").style.display = "flex";

    });

    // HIDE THE OPENED CARD--------------------------------------------------------------------------
    document.getElementById("closeModal").addEventListener("click", () => {
    document.getElementById("modal").style.display = "none";
    });

 // remove button ----------------------------------------------

    const removeBtn = document.createElement("button");
    removeBtn.setAttribute('id', productItem.id);
    removeBtn.className = 'remove';
    removeBtn.textContent = 'Remove';

    // remove the card from cart -----------------------------------------------
    removeBtn.addEventListener("click", (e) => {
      const removeBtnId = e.target.id;
      console.log(removeBtnId);
      // this will delete the product-item if id matched
      let remProduct = product.filter(p => p.id != removeBtnId);
      localStorage.setItem('product_cart', JSON.stringify(remProduct));


      // particular item cart value
      let itemNumber = JSON.parse(localStorage.getItem('countsItem')) || [];


      // Find the product in localStorage
      let saman = itemNumber.find(p => p.id == removeBtnId);


      // update the count of the Cart
      let newCount = JSON.parse(localStorage.getItem('count'));
      newCount -= saman.count;
      localStorage.setItem('count', JSON.stringify(Math.max(0, newCount)));

      if (saman) {
        saman.count = 0;
        localStorage.setItem('countsItem', JSON.stringify(itemNumber));
        TotalPrice();
      }

      counter.innerHTML = localStorage.getItem('count');


      function hi() {
        Swal.fire(
          "Removed! 🗑️",
          `item has been removed from your cart.`,
          "success"
        )
      }
      hi();
      cartCard.remove();
      TotalPrice();
    })


// adding Element in the Body-----------------------------------------

    cartCard.append(imageCart, cartDescription, cartPrice, itemCount, viewBtn, removeBtn);
    productsCart.appendChild(cartCard);
    document.body.appendChild(productsCart);


  }
}


// card wrapper WHEN CART ICON WILL HOVER THEN OPEN THE CART ITEM NUMBER ---------------------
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



// going to home page from the cart page------------------------------------------------------------
document.querySelector('.view-btn').addEventListener("click", () => {
  window.location = "home.html";
})
