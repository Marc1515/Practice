/*
Exercise 5 — Get Category Stats

Create a function called getCategoryStats that receives an array of products.

Return an object where:
- Each category becomes a key.
- Each category contains:
  - count: number of products in that category
  - totalPrice: sum of all product prices in that category
  - averagePrice: average price of the products in that category
  - mostExpensive: the complete most expensive product in that category

Do not modify the original array.

Example:

[
  { id: 1, name: "Mouse", category: "Accessories", price: 20 },
  { id: 2, name: "Keyboard", category: "Accessories", price: 80 },
  { id: 3, name: "Monitor", category: "Displays", price: 300 }
]

Should become:

{
  Accessories: {
    count: 2,
    totalPrice: 100,
    averagePrice: 50,
    mostExpensive: {
      id: 2,
      name: "Keyboard",
      category: "Accessories",
      price: 80
    }
  },
  Displays: {
    count: 1,
    totalPrice: 300,
    averagePrice: 300,
    mostExpensive: {
      id: 3,
      name: "Monitor",
      category: "Displays",
      price: 300
    }
  }
}
*/

function getCategoryStats(products) {
  return products.reduce((acc, product) => {
    if (acc[product.category] === undefined) {
      acc[product.category] = {
        count: 1,
        totalPrice: product.price,
        averagePrice: product.price,
        mostExpensive: product,
      };
    } else {
      const newCount = acc[product.category].count + 1;

      const newTotalPrice = acc[product.category].totalPrice + product.price;
      if (acc[product.category].mostExpensive.price > product.price) {
        acc[product.category] = {
          count: newCount,
          totalPrice: newTotalPrice,
          averagePrice: newTotalPrice / newCount,
          mostExpensive: acc[product.category].mostExpensive,
        };
      } else {
        acc[product.category] = {
          count: newCount,
          totalPrice: newTotalPrice,
          averagePrice: newTotalPrice / newCount,
          mostExpensive: product,
        };
      }
    }
    return acc;
  }, {});
}

console.log(
  getCategoryStats([
    { id: 1, name: "Mouse", category: "Accessories", price: 30 },
    { id: 2, name: "Keyboard", category: "Accessories", price: 90 },
    { id: 3, name: "Monitor", category: "Displays", price: 300 },
    { id: 4, name: "Webcam", category: "Cameras", price: 100 },
    { id: 5, name: "Headphones", category: "Accessories", price: 150 },
    { id: 6, name: "TV", category: "Displays", price: 700 },
    { id: 7, name: "Camera Pro", category: "Cameras", price: 500 },
  ]),
);

/*
  Expected result:
  
  {
    Accessories: {
      count: 3,
      totalPrice: 270,
      averagePrice: 90,
      mostExpensive: {
        id: 5,
        name: "Headphones",
        category: "Accessories",
        price: 150
      }
    },
  
    Displays: {
      count: 2,
      totalPrice: 1000,
      averagePrice: 500,
      mostExpensive: {
        id: 6,
        name: "TV",
        category: "Displays",
        price: 700
      }
    },
  
    Cameras: {
      count: 2,
      totalPrice: 600,
      averagePrice: 300,
      mostExpensive: {
        id: 7,
        name: "Camera Pro",
        category: "Cameras",
        price: 500
      }
    }
  }
  */

/*   Explanation:
The function uses reduce() to calculate statistics for each product category.

If a category does not exist in the accumulator, it creates the initial values using the current product.

If the category already exists, it first calculates the updated count and total price.

The average price is calculated using the updated total price divided by the updated count.

Then, the function compares the current product with the stored most expensive product. If the stored product is more expensive, it keeps it. Otherwise, it replaces it with the current product.

Time Complexity: O(n)
The function iterates through the products array once, and each lookup, comparison, and assignment is O(1) on average.

Space Complexity: O(k)
Where k is the number of unique categories. In the worst case, k can be equal to n. */
