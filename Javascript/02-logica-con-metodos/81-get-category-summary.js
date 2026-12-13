function getCategorySummary(products, category) {
  return products.reduce(
    (acc, product) => {
      if (product.category === category) {
        return {
          productCount: acc.productCount + 1,
          totalUnits: acc.totalUnits + product.quantity,
          totalValue: acc.totalValue + product.price * product.quantity,
        };
      }
      return acc;
    },
    { productCount: 0, totalUnits: 0, totalValue: 0 },
  );
}

console.log(
  getCategorySummary(
    [
      { name: "Mouse", category: "Accessories", price: 25, quantity: 2 },
      { name: "Keyboard", category: "Accessories", price: 50, quantity: 3 },
      { name: "Monitor", category: "Displays", price: 200, quantity: 1 },
      { name: "Webcam", category: "Accessories", price: 40, quantity: 0 },
    ],
    "Accessories",
  ),
);

/* {
    productCount: ...,
    totalUnits: ...,
    totalValue: ...
  }


Donde:

    productCount = número de productos diferentes de esa categoría.
    totalUnits = suma de sus cantidades.
    totalValue = suma de price * quantity de todos ellos. */

/*
Explanation:
The reduce() method iterates through the products and uses an object
as the accumulator.

The accumulator stores three values:
- productCount: the number of products in the requested category.
- totalUnits: the total quantity of those products.
- totalValue: the total inventory value calculated as price * quantity.

For each product, we check if its category matches the requested category.

If it matches, we return a new accumulator object with the updated values.
If it does not match, we return the accumulator unchanged.

Using reduce() allows us to calculate all three values in a single
iteration without creating an intermediate filtered array.

Time Complexity: O(n)
We iterate through the products array only once.

Space Complexity: O(1)
The accumulator always contains the same three properties regardless
of the number of products, so the amount of additional space does
not grow with the input size.
*/
