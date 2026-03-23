//Task 1: Create a multi-dimensional array with nine books and/or movies of your
//choice.
let library = [
  ["Harry Potter", "The Hobbit", "The Alchemist"],
  ["Inception", "Titanic", "Avatar"],
  ["Interstellar", "The Matrix", "The Lion King"]
];
console.log(library);

//Task 2: Access and log all the elements in the array using bracket notation with
//numbers.
console.log(library[0][0]); // Harry Potter
console.log(library[0][1]); // The Hobbit
console.log(library[0][2]); // The Alchemist
console.log(library[1][0]); // Inception
console.log(library[1][1]); // Titanic
console.log(library[1][2]); // Avatar
console.log(library[2][0]); // Interstellar
console.log(library[2][1]); // The Matrix
console.log(library[2][2]); // The Lion King

//Task 3: Access and log all the elements in the array using bracket notation with
//variables as indices. Use the variables row and item.
for (let row = 0; row < library.length; row++) {
  for (let item = 0; item < library[row].length; item++) {
    console.log(library[row][item]);
  }
}
//Task 4: Write a loop that prints all the items on the second shelf.
for (let item = 0; item < library[1].length; item++) {
console.log("second shelf:", library[1][item]);
}
