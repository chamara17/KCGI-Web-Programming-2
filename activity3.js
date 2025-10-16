console.log("===== Program 1 =====");
const myArray = [1, 7, 11];
console.log(myArray); //Printing all elements of array
console.log(myArray[0]); //1
console.log(myArray[1]); //7
console.log(myArray[2]); //11

console.log("===== Program  2 =====");
const cities = [];
cities.push("Tokyo");
cities.push("Nagoya" );
cities.push("Sapporo" );
cities.pop();
cities.push("Fukuoka" );
cities.reverse();
console.log(cities);

const numbers = [4, 9, 3, 4, 7];
numbers.sort();
console.log(numbers);
numbers.length; //5


console.log("=====  Practice Exercise 1 =====");


// 1. Create a 2D array of countries and capitals
const countries = [
  ["Japan", "Tokyo"],
  ["South Korea", "Seoul"],
  ["Indonesia", "Jakarta"],
];

// 2. Print specific element (Tokyo)
console.log("Capital of Japan:", countries[0][1]); // Tokyo

// 3. Print specific element (South Korea)
console.log("Country name:", countries[1][0]); // South Korea

// 4. Print third outer element (Indonesia and Jakarta)
console.log("Third element of outer array:", countries[2]); // ["Indonesia", "Jakarta"]

// 5. Print length of outer array (number of countries)
console.log("Number of countries:", countries.length); // 3

// 6. Print length of inner array at index 1 (number of items inside one row)
console.log("Number of items in second inner array:", countries[1].length); // 2



console.log("=====  Practice Exercise 2 =====");

const inventory = [
  [ // Type: Computers
    ["Mac-Book", 10],
    ["Sony-PC", 5]
  ],
  [ // Type: Bags
    ["Porter", 30],
    ["Gucci", 20]
  ],
  [ // Type: Snacks
    ["Pringles", 50],
    ["Twix", 40]
  ]
];

console.log("Mac-Book quantity:", inventory[0][0][1]); // 10
console.log("Gucci quantity:", inventory[1][1][1]);    // 20
console.log("Twix quantity:", inventory[2][1][1]);     // 40


console.log("=====  Class Exercise/Activity 3 =====");

// 1. Create the array with given elements
const arr = [6, 3, 20, 70, 10, 2];
// arr now holds six numbers in this order

// 2. Print them all (before sorting)
console.log("Before sorting:", arr);

// 3. Sort them in ascending order using adjacent comparisons (bubble sort)
for (let i = 0; i < arr.length - 1; i++) {
  // i is the current pass index (we need n-1 passes)
  for (let j = 0; j < arr.length - 1 - i; j++) {
    // j compares arr[j] and arr[j+1] and moves the larger one to the right
    if (arr[j] > arr[j + 1]) {
      // swap arr[j] and arr[j+1]
      const temp = arr[j];
      arr[j] = arr[j + 1];
      arr[j + 1] = temp;
      // after swap, the bigger value moved right
    }
  }
}

// 4. Print them all again (after sorting)
console.log("After sorting:", arr);

// 5. Print first element only
console.log("First element (smallest):", arr[0]);
