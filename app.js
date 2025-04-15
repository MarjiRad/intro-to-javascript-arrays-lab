console.log('Hello the sky is blue');


/*
Exercise 1: Define an empty array
Create an empty array and assign it to a variable called `foods`.
*/

const foods = [];  

console.log('Exercise 1 result:', foods);



//-----------------------------------------------
/*
Exercise 2: Add strings to the array
Add 'pizza' and 'cheeseburger' to the `foods` array. 
*/
foods.push("Pizza", "Cheeseburger");

console.log('Exercise 2 result:', foods);




//-----------------------------------------------
/*
Exercise 3: Insert at the beginning
Insert the string 'taco' at the beginning of the `foods` array.
*/

foods.unshift("Taco");

console.log('Exercise 3 result:', foods);



//-----------------------------------------------
/*
Exercise 4: Access an array element
Retrieve the 'pizza' string from the array based on its position (index) in the array.  
Assign it to a variable called `favFood`.
*/

let favFood = foods[1]

console.log('Exercise 4 result:', favFood);



//-----------------------------------------------
/*
Exercise 5: Insert an element between two others
Insert the string 'tofu' between 'pizza' and 'cheeseburger' in the array.
*/

foods.splice(2, 0, "Tofu");

console.log('Exercise 6 result:', foods);




//-----------------------------------------------
/*
Exercise 6: Replace elements
Replace 'pizza' in the `foods` array with 'sushi' and 'cupcake'.
*/

foods.splice(1, 1, "Sushi", "Cupcake");

console.log('Exercise 6 result:', foods);




//-----------------------------------------------
/*
Exercise 7: Using the `slice()` method
Use the `slice()` method to create a new array that contains 'sushi' and 'cupcake'.
Assign it to a variable named `yummy`.
*/
 const yummy = foods.slice(1, 3);

 console.log('Exercise 7 result:', yummy);




//-----------------------------------------------
/*
Exercise 8: Finding an index
Using the `indexOf()` method, find the index of the string 'tofu' in the `foods` array. 
Assign it to a variable named `soyIdx`.
*/

const soyIdx = foods.indexOf("Tofu");

console.log('Exercise 8 result:', soyIdx);





//-----------------------------------------------
/*
Exercise 9: Joining elements
Use the `join()` method to concatenate the strings in the `foods` array, separated by ' -> '. 
Assign the result to a variable called `allFoods`. 
Note: The final result should log as:
'taco -> sushi -> cupcake -> tofu -> cheeseburger'
*/

const allFoods = foods.join(" -> ");

console.log('Exercise 9 result:', allFoods);





//-----------------------------------------------
/*
Exercise 10: Check for an element
Using the .includes() method, check if the `foods` array contains the string 'soup'.
Assign the result to a variable called `hasSoup``.
*/

const hasSoup = foods.includes("Soup")

console.log('Exercise 10 result:', hasSoup);





for (let i = 0; i < foods.length; i++) {
    console.log(foods[i]);
  }


  for (const element of foods) {
    console.log(foods);
  }


  foods.forEach((element) => {
    console.log(element);
  });





//-----------------------------------------------
/*
Exercise 11: Odd numbers from an array
Choose a method to iterate through the `nums` array.
Push each odd number to a new array named `odds`.
Hint: Initialize the `odds` variable to an empty array before the iteration.
*/

const nums = [100, 5, 23, 15, 21, 72, 9, 45, 66, 7, 81, 90];
const odds = [];
//check each number in array if it is odd and add it to the odds
nums.forEach(num => {
    if(num % 2 !== 0 ) {
        odds.push(num);
    }
});

console.log('Exercise 11 result:', odds);




//-----------------------------------------------
/*
Exercise 12: FizzBuzz with arrays
As you loop, sort the numbers into new arrays based on the following rules:
- Push any number evenly divisible by 3 to an array called `fizz`.
- Push any number evenly divisible by 5 to an array called `buzz`.
- Push any number that is evenly divisible by 3 and 5 to an array called `fizzbuzz`.
Note: A single number may meet more than one of the above rules. If it does,
it should be placed in multiple arrays. For example, the number `15`
will appear in the `fizz`, `buzz`, and `fizzbuzz` arrays.
*/

const fizz = [];
const buzz = [];
const fizzbuzz = [];

nums.forEach(num => {
    if(num % 3 === 0 && num % 5 === 0) {
        fizzbuzz.push(num);
    }
    else if(num % 5 === 0) {
        buzz.push(num);
    }
    else if(num % 3 === 0) {
        fizz.push(num);
    }
});

console.log('Exercise 12 Results:');
console.log('  fizz:', fizz);
console.log('  buzz:', buzz);
console.log('  fizzbuzz:', fizzbuzz);







//-----------------------------------------------
/*
Exercise 13: Retrieve the Last Array
Assign the last nested array in the `numArrays` below to a variable named
`numList`. As you do this, also fulfill these goals:
Assume you don't know how many nested arrays `numArrays` contains.
Do not alter the original `numArrays` array.
*/

const numArrays = [
	[100, 5, 23],
	[15, 21, 72, 9],
	[45, 66],
	[7, 81, 90]
];

const numList = numArrays[numArrays.length - 1];

console.log('Exercise 13 result:', numList);






//-----------------------------------------------
/*
Exercise 14: Accessing within nested arrays
Retrieve the number `66` from the `numArrays` array. As part of this process
do not alter the original `numArrays` array.
Assign it to a variable called `num`.
*/

const num = numArrays[2][1];

console.log('Exercise 14 result:', num);
 




//-----------------------------------------------
/*
Exercise 15: Nested array sum
Use nested loops or `forEach()` methods to sum up all numbers within 
`numArrays` nested arrays.
Assign the sum to a variable called `total`.
Hint: Be sure to declare and initialize the total variable before the iterations.
*/

const total = 0;
for (let i = 0; i < numArrays.length; i++) {
    for (let j = 0; j < numArrays[i].length; j++) {
        total = total + numArrays[i][j];
    };
};

console.log("Exercise 15 result:\n", total);