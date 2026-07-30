/** Instructions:
 * You are managing a library system where books and movies are stored in a 2D array,
 * with each row representing a shelf, and each column representing an item on that shelf.
 * 
 * Tasks:
 * Make sure to write code for each task using only bracket notation.
 */

// Task 1: Create a multi-dimensional array with nine books and/or movies of your choice
let libraryShelves = [
    ["The Name of The Wind", "The Way of Kings", "Lord of the Rings: Fellowship of the Ring"],
    ["The Count of Monte Cristo", "The Odyssey", "East of Eden"],
    ["Envelope Poems by Dickinson", "The Bell Jar", "Frankenstein"]
];

// Task 2: Access and log all the elements in the array using bracket notation with numbers
console.log("Log all elements in the array using numbers:\n");
// Shelf 1
console.log(libraryShelves[0][0]);
console.log(libraryShelves[0][1]);
console.log(libraryShelves[0][2]);
// Shelf 2
console.log(libraryShelves[1][0]);
console.log(libraryShelves[1][1]);
console.log(libraryShelves[1][2]);
// Shelf 3
console.log(libraryShelves[2][0]);
console.log(libraryShelves[2][1]);
console.log(libraryShelves[2][2]);

// Task 3: Access and log all the elements in the array using bracket notation with variables as indices. Use the variables "row" and "item"
let row;
let item;

console.log("\nLog all elements in the array using variables \"row\" and \"item\":\n");
// Shelf 1
row = 0;
item = 0;
console.log(libraryShelves[row][item]);
item++;
console.log(libraryShelves[row][item]);
item++;
console.log(libraryShelves[row][item]);
// Shelf 2
row++
item = 0;
console.log(libraryShelves[row][item]);
item++;
console.log(libraryShelves[row][item]);
item++;
console.log(libraryShelves[row][item]);
// Shelf 3
row++
item = 0;
console.log(libraryShelves[row][item]);
item++;
console.log(libraryShelves[row][item]);
item++;
console.log(libraryShelves[row][item]);

// Task 4: Write a loop that prints all the items on the second shelf
console.log("\nLog all elements on the second shelf using a loop:\n");

// Shelf 2
for (i = 0; i < libraryShelves[1].length; i++) {
    console.log(libraryShelves[1][i]);
}