let searchfield=document.getElementById("search_field")
let TiffineContainer=document.getElementById("menu_two")
let Tiffinecards=document.querySelectorAll(".card_container")
// console.log(searchfield);
// console.log(TiffineContainer);
// console.log(Tiffinecards);
searchfield.addEventListener("input",()=>{
    let searchterm=searchfield.value.toLowerCase().trim();
    let hasResults=false;
    Tiffinecards.forEach((card)=>{
        let name=card.id
        if(name.startsWith(searchterm)){
            card.style.display="flex"
            hasResults=true
        }
        else{
            card.style.display="none"
            hasResults=false
        }
    }
)
})

//! 23/06/2025

let cartQuantity = document.getElementById("quantity")
let cartPrice = document.getElementById("price")

// console.log(cardQuantity);
// console.log(cartPrice);


let cart = {}
let totalQuantity = 0
let totalPrice = 0

let cards = document.querySelectorAll(".card_container")
cards.forEach((card)=>{
    let itemId = card.id
    let itemName = card.querySelector(".food_title").innerText
    let itemPrice = Number(card.querySelector(".food_price").innerText.replace("₹",""))
    let itemQuantity = card.querySelector("span")
    let minusBtn = card.querySelectorAll(".quantity_btns")[0]
    let plusBtn = card.querySelectorAll(".quantity_btns")[1]
    // console.log(cards);
    // console.log(itemId);
    // console.log(itemName);
    // console.log(itemPrice);
    // console.log(itemQuantity);
    // console.log(minusBtn);
    // console.log(plusBtn);

    //! 24/06/2025

  cart[itemId] = {
    name:itemName,
    price:itemPrice,
    quantity:0,
};


plusBtn.addEventListener("click",()=>{
    cart[itemId].quantity++;
    // console.log(cart[itemId]);
    totalQuantity++;
    totalPrice += itemPrice;

    itemQuantity.innerText=cart[itemId].quantity
    updateCart();
});

minusBtn.addEventListener("click",()=>{
    if (cart[itemId].quantity > 0){

        cart[itemId].quantity--;
    // console.log(cart[itemId]);
    totalQuantity--;
    totalPrice -= itemPrice;

    itemQuantity.innerText=cart[itemId].quantity
    updateCart();
    }
    

});
});

function updateCart  (){
    cartQuantity.innerText = totalQuantity
    cartPrice.innerText = `₹${totalPrice.toFixed(2)}`
}



//! 25/06/2025


let cart_icon = document.getElementById("cart_icon");
let closeBtn = document.querySelector("#popup_container>button");
let main = document.querySelector("main");


cart_icon.addEventListener("click",() =>{
    main.style.display = "flex";
});

closeBtn.addEventListener("click",()=>{
    main.style.display = "none";
});