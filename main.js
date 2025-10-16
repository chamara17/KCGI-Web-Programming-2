// Program 1: Variables and console.log
let myName = "Alice";                 // declare variable myName and set to "Alice"
console.log("myName initial:", myName); // prints: myName initial: Alice

myName = "Bob";                       // change the value stored in myName
console.log("myName after change:", myName); // prints: myName after change: Bob

// Program 2: Numbers and arithmetic
let my_number = 42;           // integer
console.log("my_number:", my_number); // prints 42

my_number = 10.9;             // float
console.log("my_number now:", my_number); // prints 10.9

let a = 7;
let b = 3;
console.log("a + b =", a + b); // addition -> 10
console.log("a % b =", a % b); // modulus (remainder) -> 1

// Program 3: If / If-Else (example from slides)
let myNumber1 = 10;

if (myNumber1 > 0) {
  console.log('myNumber is positive');
} else {
  console.log('myNumber is negative or zero');
}

// Program 4: Odd or Even
function oddOrEven() {
  const input = prompt("Enter an integer to test odd/even:"); // pop-up for user input
  const n = parseInt(input, 10); // convert string to integer (base 10)

  if (Number.isNaN(n)) { // invalid input check
    console.log("You didn't enter a valid integer.");
    return;
  }

  // modulus operator: remainder after division by 2
  if (n % 2 === 0) {
    console.log(n + " is even");
    alert(n + " is even"); // optional pop-up to show result
  } else {
    console.log(n + " is odd");
    alert(n + " is odd");
  }
}

// Call it so it runs when page loads (or call from console)
oddOrEven();
// Program 5: Grade Converter
function gradeConverter() {
  const s = prompt("Enter numeric grade (0-100):");
  const score = parseInt(s, 10);

  if (Number.isNaN(score) || score < 0 || score > 100) {
    console.log("Invalid score. Enter a number between 0 and 100.");
    alert("Invalid score. Enter 0-100.");
    return;
  }

  let grade = "";

  switch (true) {
    case (score >= 90):
      grade = "A";
      break;
    case (score >= 80):
      grade = "B";
      break;
    case (score >= 70):
      grade = "C";
      break;
    case (score >= 60):
      grade = "D";
      break;
    default:
      grade = "F";
  }

  console.log(`Your letter grade is ${grade}`);
  alert(`Your letter grade is ${grade}`);
}

// Call it (or run from console)
gradeConverter();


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
