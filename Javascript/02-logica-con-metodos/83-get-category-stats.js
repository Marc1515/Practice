/*
Exercise 83 - getCategoryStats

Create a function called getCategoryStats(products).

The function receives an array of products.

You must return an object where each property represents a category.

For each category, store:
- productCount: number of different products in that category
- totalUnits: total quantity of products in that category
- totalValue: total inventory value of that category

The inventory value of each product is:

price * quantity

Do not modify the original array.
Choose the methods and data structures you think are appropriate.
*/

function getCategoryStats(products) {
  return products.reduce((acc, product) => {
    if (acc[product.category] === undefined) {
      return {
        ...acc,
        [product.category]: {
          productCount: 1,
          totalUnits: product.quantity,
          totalValue: product.quantity * product.price,
        },
      };
    } else {
      return {
        ...acc,
        [product.category]: {
          productCount: acc[product.category].productCount + 1,
          totalUnits: acc[product.category].totalUnits + product.quantity,
          totalValue:
            acc[product.category].totalValue + product.quantity * product.price,
        },
      };
    }
  }, {});
}

console.log(
  getCategoryStats([
    { name: "Mouse", category: "Accessories", price: 25, quantity: 2 },
    { name: "Keyboard", category: "Accessories", price: 50, quantity: 3 },
    { name: "Monitor", category: "Displays", price: 200, quantity: 2 },
    { name: "Webcam", category: "Accessories", price: 40, quantity: 1 },
    { name: "TV", category: "Displays", price: 300, quantity: 1 },
    { name: "Phone", category: "Phones", price: 500, quantity: 4 },
  ]),
);

/*
  Expected result:
  
  {
    Accessories: {
      productCount: 3,
      totalUnits: 6,
      totalValue: 240
    },
    Displays: {
      productCount: 2,
      totalUnits: 3,
      totalValue: 700
    },
    Phones: {
      productCount: 1,
      totalUnits: 4,
      totalValue: 2000
    }
  }
  */

/*
Explanation:
The reduce() method iterates through all products and builds an object
where each property represents a category.

The category name is used as a dynamic property using:

[product.category]

If the category does not exist in the accumulator, we create it with
the initial values for productCount, totalUnits, and totalValue.

If the category already exists, we access its previous values through:

acc[product.category]

and create an updated object by increasing the product count, adding
the quantity, and adding the inventory value calculated as:

price * quantity

The final accumulator contains the statistics for every category.

Time Complexity: O(n²) in the worst case
The reduce() iterates through all products, but spreading the accumulator
with ...acc copies its existing properties on every iteration.

If every product belongs to a different category, the accumulator keeps
growing, producing a worst-case quadratic complexity.

Space Complexity: O(n)
In the worst case, every product could belong to a different category,
so the accumulator could contain one property for every product.
*/
