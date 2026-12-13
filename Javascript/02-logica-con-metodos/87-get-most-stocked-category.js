/*
Exercise 87 - getMostStockedCategory

Create a function called getMostStockedCategory(products).

The function receives an array of products.

Return the name of the category with the highest total stock quantity.

Steps to think about:
- Group the total quantity by category.
- Then determine which category has the highest total.

If a category appears for the first time, initialize its value
with the quantity of the current product.

If the category already exists, add the current product quantity
to the value already stored for that category.

Assume the products array is not empty.
*/

function getMostStockedCategory(products) {
  return Object.entries(
    products.reduce((acc, product) => {
      if (acc[product.category] === undefined) {
        return {
          ...acc,
          [product.category]: product.quantity,
        };
      } else {
        return {
          ...acc,
          [product.category]: acc[product.category] + product.quantity,
        };
      }
    }, {}),
  ).reduce((acc, category) => {
    if (category[1] > acc[1]) {
      return category;
    }
    return acc;
  })[0];
}

console.log(
  getMostStockedCategory([
    { name: "Mouse", category: "Accessories", quantity: 2 },
    { name: "Keyboard", category: "Accessories", quantity: 3 },
    { name: "Monitor", category: "Displays", quantity: 4 },
    { name: "Webcam", category: "Accessories", quantity: 1 },
    { name: "TV", category: "Displays", quantity: 5 },
    { name: "Phone", category: "Phones", quantity: 7 },
  ]),
);

/*
  Expected result:
  
  "Displays"
  */
