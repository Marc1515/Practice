/*
Exercise 88 - getMostExpensiveByCategory

Create a function called getMostExpensiveByCategory(products).

The function receives an array of products.

Return an object where:
- Each property is a category.
- The value is the most expensive product found in that category.

If a category appears for the first time, store the current product.

If the category already exists, compare the price of the current product
with the price of the product already stored for that category.

Keep the product with the highest price.

Do not modify the original array.
*/

function getMostExpensiveByCategory(products) {
  return products.reduce((acc, product) => {
    if (acc[product.category] === undefined) {
      return {
        ...acc,
        [product.category]: {
          name: product.name,
          category: product.category,
          price: product.price,
        },
      };
    } else {
      if (acc[product.category].price < product.price) {
        return {
          ...acc,
          [product.category]: {
            name: product.name,
            category: product.category,
            price: product.price,
          },
        };
      }
      return acc;
    }
  }, {});
}

console.log(
  getMostExpensiveByCategory([
    { name: "Mouse", category: "Accessories", price: 25 },
    { name: "Keyboard", category: "Accessories", price: 50 },
    { name: "Monitor", category: "Displays", price: 200 },
    { name: "Webcam", category: "Accessories", price: 40 },
    { name: "TV", category: "Displays", price: 300 },
    { name: "Phone", category: "Phones", price: 500 },
  ]),
);

/*
  Expected result:
  
  {
    Accessories: {
      name: "Keyboard",
      category: "Accessories",
      price: 50
    },
    Displays: {
      name: "TV",
      category: "Displays",
      price: 300
    },
    Phones: {
      name: "Phone",
      category: "Phones",
      price: 500
    }
  }
  */

/*
Explanation:
The reduce() method iterates through all products and builds an object
where each property represents a category.

The value stored for each category is the most expensive product found
in that category.

If the category does not exist in the accumulator yet, we store the
current product.

If the category already exists, we compare the price of the stored
product with the price of the current product.

If the current product is more expensive, we replace the previously
stored product with the current one.

If it is not more expensive, we return the accumulator unchanged.

Time Complexity: O(n²) in the worst case
The reduce() method iterates through all products, but spreading the
accumulator with ...acc copies its existing properties whenever a new
accumulator object is created.

If many different categories exist, repeatedly copying the growing
accumulator can lead to quadratic time in the worst case.

Space Complexity: O(n)
In the worst case, every product belongs to a different category, so
the accumulator could store one product for every input product.
*/
