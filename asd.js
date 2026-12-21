// CREATE DISTINCT PALANDROMES FROM A STRING
// input --> abab ---- output --> [ ‘aba’, ‘bab’, ‘abba’, ‘bb’, ‘aa’, ‘baab’ ].

function isPalindrome(str) {
  const reversedStr = str.split('').reverse().join('');
  return str === reversedStr;
}

function getDistinctPalindromes(inputString) {
  const distinctPalindromes = new Set();

  for (let i = 0; i < inputString.length; i++) {
    for (let j = i + 1; j <= inputString.length; j++) {
      const substring = inputString.slice(i, j);
      console.log(substring)
      if (isPalindrome(substring)) {
        distinctPalindromes.add(substring);
      }
    }
  }

  return Array.from(distinctPalindromes);
}

const inputString = 'abab';
const palindromes = getDistinctPalindromes(inputString);
// console.log(palindromes);

// create all possible comparisons of strings
// check each string if its a palindrome
// check each palindrome if it already exists in palindromes array
// if palindrome is not available in existing array, push it into palindrome array

console.log('----------------------')
const arr = [];
function generateCombinations(inputString, currentCombination = '', index = 0) {
  arr.push(currentCombination);

  for (let i = index; i < inputString.length; i++) {
    currentCombination += inputString[i];
    generateCombinations(inputString, currentCombination, i + 1);
    currentCombination = currentCombination.slice(0, -1);
  }
}

generateCombinations('abab');

const palin = [];
for (const val of arr) {
  if (isPalindrome(val)) {
    palin.push(val);
  }
}

console.log(arr)
console.log(palin);
