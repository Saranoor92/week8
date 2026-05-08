let cart = [];
let total = 0;

function addSneakers() {
  cart.push("White Sneakers");
  total = total + 59.99;

  document.getElementById("cart-items").innerHTML += "<li>White Sneakers - $59.99</li>";
  document.getElementById("total").innerHTML = total.toFixed(2);
}

function addHoodie() {
  cart.push("Black Hoodie");
  total = total + 39.99;

  document.getElementById("cart-items").innerHTML += "<li>Black Hoodie - $39.99</li>";
  document.getElementById("total").innerHTML = total.toFixed(2);
}

function addWatch() {
  cart.push("Gold Watch");
  total = total + 89.99;

  document.getElementById("cart-items").innerHTML += "<li>Gold Watch - $89.99</li>";
  document.getElementById("total").innerHTML = total.toFixed(2);
}