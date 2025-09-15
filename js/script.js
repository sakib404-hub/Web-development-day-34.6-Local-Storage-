const addNumbersToLs = () => {
  const number = Math.round(Math.random() * 100);
  localStorage.setItem("number", number);
};

const setObjectLs = () => {
  const customer = {
    name: "Md. kalu Khan",
    product: 3,
    price: 75,
  };
  const customerToString = JSON.stringify(customer);
  //   console.log(customerToString);
  //   console.log(typeof customerToString);
  //?   const customertoObject = JSON.parse(customerToString);
  //?   console.log(customertoObject);
  //?   console.log(typeof customertoObject);
  localStorage.setItem("customer", customerToString);
};

const readObject = () => {
  const customer = JSON.parse(localStorage.getItem("customer"));
  console.log(customer.name);
};

const getNumberFromLs = () => {
  const number = localStorage.getItem("number");
  console.log(`Number from Saved Local Storage : ${number}`);
};

const setArray = () => {
  const number = [1, 2, 3, 4, 5, 6];
  const numberToString = number.toString();
  console.log(typeof numberToString);
  console.log(numberToString);

  localStorage.setItem("Array", numberToString);
};

const readArrayNumber = () => {
  const number = localStorage.getItem("Array");
  console.log(number.split(","));
};
