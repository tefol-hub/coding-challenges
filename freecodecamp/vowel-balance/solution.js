function isBalanced(s) {
  let lowerCase = s.toLowerCase();
  let evenString;
  let balanced;

  if (lowerCase.length % 2 != 0) {
    evenString = lowerCase.replace(
      lowerCase[Math.floor(lowerCase.length / 2)], 
      ""
    );
  } else {
    evenString = lowerCase;
  }

  let indexOfHalf = (evenString.length / 2);

  let firstHalf = evenString.slice(0, indexOfHalf);
  let secondHalf = evenString.slice(-indexOfHalf);

  let firstHalfVowels = firstHalf.match(/[aeiou]/gi);
  let secondHalfVowels = secondHalf.match(/[aeiou]/gi);

  if (s != " ") {
    if (firstHalfVowels && secondHalfVowels) {
      if (firstHalfVowels.length == secondHalfVowels.length) {
        balanced = true;
      } else {
        balanced = false;
      }
    } else {
      balanced = false;
    }
  } else {
    balanced = true;
  }

  console.log(`${evenString} \n${firstHalf}-> ${firstHalfVowels} \n${secondHalf}-> ${secondHalfVowels} \nTherefore: ${balanced}\n`)

  return balanced;
}



let string = " ";

let output = isBalanced(string)

console.log(output);
