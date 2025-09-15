const handleaddproduct = () => {
  //   console.log("add to product");

  //? Getting the product when the button is clicked
  const productEle = document.getElementById("product");
  const quantityEle = document.getElementById("quantity");
  const product = productEle.value;
  const quantity = parseInt(quantityEle.value);

  ////   console.log(product);
  ////   console.log(quantity);

  productEle.value = "";
  quantityEle.value = "";

  //   displayproduct(product, quantity);
  addProductToCart(product, quantity);
};

const displayproduct = (product, quantity) => {
  const li = document.createElement("li");
  li.innerText = `${product} : ${quantity}`;

  //? get the container
  const container = document.getElementById("list");
  container.appendChild(li);
};

const getCart = () => {
  //? Creating an Empty object
  let cart = {};

  //? Checking if the stored item is empty
  const cartJson = localStorage.getItem("cart");
  if (cartJson) {
    //? if not therefore making it to the object
    cart = JSON.parse(cartJson);
  }

  //? returning the object
  return cart;
};

const addProductToCart = (product, quantity) => {
  //? getting the object
  const cart = getCart();

  //? Checking if the key is available in the object
  if (cart[product]) {
    cart[product] += quantity;
  } else {
    cart[product] = quantity;
  }
  // //  console.log("cart", cart);

  const cartJson = JSON.stringify(cart);
  localStorage.setItem("cart", cartJson);

  //   displayproduct(product, quantity);
};

const displayStoredProduct = () => {
  //?Getting the object from the local Storage
  const cart = getCart();
  for (product in cart) {
    //? Looping through the object to get the item
    displayproduct(product, cart[product]);
  }
};
displayStoredProduct();

/**
 * To storee or save Object or Array in the local Storage
 * 1. First What we Need to do is to Convert the array or the object to the String File Fomate using JSON
 * 2. LocalStorage.setItem(key, value);
 */
