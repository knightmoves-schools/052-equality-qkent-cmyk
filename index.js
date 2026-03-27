var priceCheck = function(price) {
  if (price == 1.50) {
    return 'match';
  }
};

var strictPriceCheck = function(price) {
  if (price === 1.50) {
    return 'match';
  }
};
