const products = [
  {name:"Luxury Teddy", price:1499, img:"https://i.imgur.com/8Q1ZQ1Z.png"},
  {name:"Golden Clutch", price:2999, img:"https://i.imgur.com/JR9J6jC.png"},
  {name:"Glow Serum", price:1999, img:"https://i.imgur.com/6n8ZQZQ.png"},
  {name:"Kids Robot", price:2499, img:"https://i.imgur.com/7N6FZ5R.png"}
];

let cart = [];
let total = 0;

const productList = document.getElementById("product-list");

products.forEach(p => {
  productList.innerHTML += `
    <div class="card">
      <img src="${p.img}">
      <h3>${p.name}</h3>
      <p>₹${p.price}</p>
      <button onclick="addToCart('${p.name}',${p.price})">Add to Cart</button>
    </div>`;
});

function addToCart(name, price){
  cart.push({name, price});
  total += price;
  document.getElementById("count").innerText = cart.length;
  document.getElementById("total").innerText = total;

  document.getElementById("cart-items").innerHTML += `<li>${name} - ₹${price}</li>`;
}

function toggleCart(){
  document.getElementById("cart").classList.toggle("open");
}

function searchProducts(value){
  const cards = document.querySelectorAll(".card");
  cards.forEach(card=>{
    card.style.display = card.innerText.toLowerCase().includes(value.toLowerCase()) ? "block":"none";
  });
}
