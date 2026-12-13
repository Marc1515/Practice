function getMostValuableCategory(products) {
  return Object.entries(
    products.reduce((acc, product) => {
      if (acc[product.category] === undefined) {
        return {
          ...acc,
          [product.category]: product.price * product.quantity,
        };
      } else {
        return {
          ...acc,
          [product.category]:
            acc[product.category] + product.price * product.quantity,
        };
      }
    }, {}),
  ).reduce((acc, product) => {
    if (product[1] > acc[1]) {
      return product;
    }

    return acc;
  })[0];
}

console.log(
  getMostValuableCategory([
    { name: "Mouse", category: "Accessories", price: 25, quantity: 2 },
    { name: "Keyboard", category: "Accessories", price: 50, quantity: 3 },
    { name: "Monitor", category: "Displays", price: 200, quantity: 2 },
    { name: "Webcam", category: "Accessories", price: 40, quantity: 1 },
    { name: "TV", category: "Displays", price: 300, quantity: 1 },
  ]),
);

/*
Explanation:
First, we use reduce() to create an object where each property represents
a product category and its value represents the total inventory value
of that category.

For every product, we calculate its inventory value using:

price * quantity

If the category does not exist in the accumulator yet, we create it.
If it already exists, we add the current product value to the existing
category total.

Then, Object.entries() converts the object into an array of
[category, totalValue] pairs.

Finally, we use another reduce() to compare the total values and keep
the entry with the highest value.

After the reduction, we access index 0 of the winning entry to return
only the category name.

Time Complexity: O(n)
The first reduce() iterates through all products.
Object.entries() iterates through the categories, and the second reduce()
also iterates through the categories.
Since the number of categories cannot be greater than the number of
products, the overall time complexity remains O(n).

Space Complexity: O(n)
The first reduce() creates an object containing the categories, and
Object.entries() creates an additional array containing those category
entries. In the worst case, every product could belong to a different
category.
*/
