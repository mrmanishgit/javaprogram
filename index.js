let numbers = [10, 20, 30, 40, 50];
//1.pop() method
let poppedElement = numbers.pop();   //  remove the last of the arry index value
console.log("Popped Element:", poppedElement);
console.log("Array after pop():", numbers);
//2.push() method                         // enter value into an arry last index only
let pushedLength = numbers.push(60);
console.log("New Length after push():", pushedLength);
console.log("Array after push():", numbers);
//3.shift() method                         //removing the first index values
let shiftedElement = numbers.shift();
console.log("Shifted Element:", shiftedElement);
console.log("Array after shift():", numbers);
//4.unshift() method                      // adding the first index values
let unshiftedLength = numbers.unshift(5);
console.log("New Length after unshift():", unshiftedLength);
console.log("Array after unshift():", numbers);
//5.concat() method                                //merage 
let moreNumbers = [70, 80, 90];
let concatenatedArray = numbers.concat(moreNumbers);
console.log("Concatenated Array:", concatenatedArray);
//6.slice() method
let slicedArray = concatenatedArray.slice(2, 5);
console.log("Sliced Array (index 2 to 5):", slicedArray);
//7.splice() method
let splicedArray = concatenatedArray.splice(3, 2, 100, 110);
console.log("Spliced Elements:", splicedArray);
console.log("Array after splice():", concatenatedArray);
//8.indexOf() method                                     //
let index = concatenatedArray.indexOf(100);
console.log("Index of 100:", index);
//9.join() method                                       //
let joinedString = concatenatedArray.join(' - ');
console.log("Joined String:", joinedString);
//10.reverse() method
let reversedArray = concatenatedArray.reverse();
console.log("Reversed Array:", reversedArray);
//11.sort() method                                      //sorting the data (assending orders)
let unsortedArray = [3, 1, 4, 5, 2];
let sortedArray = unsortedArray.sort((a, b) => a - b);
console.log("Sorted Array:", sortedArray);
//12.forEach() method                                   //
console.log("forEach() output:");
sortedArray.forEach((num) => console.log(num));
//13.map() method                                       //
let mappedArray = sortedArray.map((num) => num * 2);
console.log("Mapped Array (elements multiplied by 2):", mappedArray);
//14.filter() method
let filteredArray = mappedArray.filter((num) => num > 5);
console.log("Filtered Array (elements greater than 5):", filteredArray);

let eventNumber = unsortedArray.filter((num) => num % 2 === 0);
console.log("Even Numbers from Unsorted Array:", eventNumber);

//15.reduce() method
let sum = filteredArray.reduce((accumulator, currentValue) => accumulator + currentValue, 0);
console.log("Sum of Filtered Array elements:", sum);

//16.find() method
let foundElement = unsortedArray.find((num) => num > 3);
console.log("First element greater than 3:", foundElement);

//17.findIndex() method
let foundIndex = unsortedArray.findIndex((num) => num > 3);
console.log("Index of first element greater than 3:", foundIndex);
//18.some() method
let hasGreaterThanFour = unsortedArray.some((num) => num > 4);
console.log("Array has element greater than 4:", hasGreaterThanFour);
//19.every() method
let allGreaterThanZero = unsortedArray.every((num) => num > 0);
console.log("All elements greater than 0:", allGreaterThanZero);
//20.includes() method
let includesThirty = concatenatedArray.includes(30);
console.log("Array includes 30:", includesThirty);
//21.flat() method
let nestedArray = [1, 2, [3, 4], [5, [6, 7]]];
let flattenedArray = nestedArray.flat(2);
console.log("Flattened Array:", flattenedArray);
//22.flatMap() method
let flatMappedArray = nestedArray.flatMap((num) => (Array.isArray(num) ? num : [num * 2]));
console.log("FlatMapped Array:", flatMappedArray);




// 1. pop()

// Removes the last element.

// Use when: you want to delete the last item from an array.

// 2. push()

// Adds an element at the end.

// Use when: you want to insert values to the last index.

// 3. shift()

// Removes the first element.

// Use when: you want to delete the first element.

// 4. unshift()

// Adds elements to the beginning.

// Use when: you want to insert items at the start.

// 5. concat()

// Merges two arrays.

// Use when: you want to combine arrays without modifying original arrays.

// 6. slice()

// Copies a portion of the array.

// Use when: you want a new small array without changing the main array.

// 7. splice()

// Removes and adds elements.

// Use when: you want to modify the array (remove/replace).

// 8. indexOf()

// Gives the index of a value.

// Use when: you want to find the position of an element.

// 9. join()

// Converts array into a string.

// Use when: you want a readable string version of the array.

// 10. reverse()

// Reverses the array.

// Use when: you need elements in opposite order.

// 11. sort()

// Sorts values.

// Use when: you want ascending or descending order.

// 12. forEach()

// Loops through each element.

// Use when: you want to print or process items without returning anything.

// 13. map()

// Creates a new array by modifying each element.

// Use when: you want to apply a function to all elements.

// 14. filter()

// Extracts items that meet a condition.

// Use when: you need only items that match a specific rule.

// 15. reduce()

// Reduces array to a single value.

// Use when: you want to find sum, product, or final result.

// 16. find()

// Returns first element that matches a condition.

// Use when: you need one matching value.

// 17. findIndex()

// Returns index of the first matching element.

// Use when: you need the position instead of the value.

// 18. some()

// Checks if any element satisfies a condition.

// Use when: you want TRUE/FALSE if one item matches.

// 19. every()

// Checks if all elements satisfy a condition.

// Use when: you want TRUE/FALSE if all items match.

// 20. includes()

// Checks if the array contains a value.

// Use when: you want to know if an element exists.

// 21. flat()

// Flattens nested arrays.

// Use when: you want a single-level array.

// 22. flatMap()

// First maps, then flattens the array.

// Use when: you want mapping + flatten in one step.