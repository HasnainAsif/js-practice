// Write a function to check if second string is anagram of first one

// validAnagram('','') // true
// validAnagram('aaz','zza') // false
// validAnagram('anagram','nagaram') // true
// validAnagram('rat','car') // false
// validAnagram('awesome','awesom') // false
// validAnagram('qwerty','qeywrt') // true
// validAnagram('texttwisttime','timetwisttext') // true

/**
 * if st1 and st2 length is not same, return false
 * str1 and str2, alphabets count in separete objects named as obj1 and obj2 respectively.
 * loop through 1st object and check if each value of obj2 with key of obj1 matches with obj2 value.
 * if any value does not match, return false.
 * Otherwise, return true
 */

const validAnagram = (str1, str2) => {
  if (str1.length !== str2.length) return console.log(false);

  const obj1 = [...str1].reduce((acc, cur) => {
    acc[cur] = (acc[cur] || null) + 1;

    return acc;
  }, {});

  const obj2 = [...str2].reduce((acc, cur) => {
    acc[cur] = (acc[cur] || null) + 1;

    return acc;
  }, {});

  for (const key in obj1) {
    if (Object.hasOwnProperty.call(obj1, key)) {
      // const element = obj1[key];

      if (obj2[key] !== obj1[key]) return console.log(false);
    }
  }

  return console.log(true);
};

validAnagram('', ''); // true
validAnagram('aaz', 'zza'); // false
validAnagram('anagram', 'nagaram'); // true
validAnagram('rat', 'car'); // false
validAnagram('awesome', 'awesom'); // false
validAnagram('qwerty', 'qeywrt'); // true
validAnagram('texttwisttime', 'timetwisttext'); // true
