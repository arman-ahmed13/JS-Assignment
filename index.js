// 1) Write a function named ‘calculateSum’ that takes two arguments and returns their sum ?
function calculateSum(n1, n2) {
    return n1 + n2;
};

// 2) Write a function named ‘isEven’ that takes one argument and returns true if the number is even, and false otherwise.
function isEven(num) {
    if (num % 2 === 0) return true;
    return false;
};

// 3) Write a function named ‘findMax’ that takes an array of numbers and returns the largest number in the array.
function findMax(numbers) {
  let largest = numbers[0];
  for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] > largest) {
      largest = numbers[i]; 
    }
  }
  return largest;
};

// 4) Write a function named ‘reverseString’ that takes a string and returns the string reversed.
function reverseString(str) {
  return str.split("").reverse().join("");
};

// 5) Write a function named ‘filterOddNumbers’ that takes an array of numbers and returns a new array containing only the odd numbers.
function filterOddNumbers(numbers) {
   return numbers.filter(function(num) {
    if (num % 2 !== 0) return true;
  });
};

// 6) Write a function named ‘sumArray’ that takes an array of numbers and returns the sum of all elements.
function sumArray(numbers) {
   return numbers.reduce(function(acc, num) {
    return acc + num;
  }, 0);
};

// 7) Write a function named ‘sortArray’ that takes an array of numbers and returns a new array sorted in ascending order.
function sortArray(numbers) {
    return numbers.sort(function(a, b) {
        return a-b;
    })
};
// 8) Write a function named ‘capitalizeFirstLetter’ that takes a string and returns the same string with the first letter capitalized.
function capitalizeFirstLetter(str) {
  return str[0].toUpperCase() + str.slice(1);
};



console.log(calculateSum(7,6));
console.log(isEven(10));
console.log(findMax([5,7,2,8,1,4]))
console.log(reverseString('javascript'));
console.log(filterOddNumbers([2,3,4,5,6,7,8,9]));
console.log(sumArray([4,9,5,8,4,6,9]));
console.log(sortArray([85,15,63,23,77,58,92,87,99]));
console.log(capitalizeFirstLetter("arman"));