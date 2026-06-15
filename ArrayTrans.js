// Array of prices
const prices = [10, 20, 30, 50];

//Function expression
const applyTax = function(price) {
  return price * 1.12;
};

//ProcessPrices loops and transforms
function processPrices(arr, transform) {
  for (let i = 0; i < arr.length; i++) {
    const result = transform(arr[i]);
    console.log(result);
  }
}

processPrices(prices, applyTax);