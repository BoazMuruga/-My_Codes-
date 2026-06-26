// Function to find two badge numbers that add up to the target
function findPair(badge, target) {

  // First loop picks the first number
  for (let i = 0; i < badge.length; i++) {

    // Second loop picks the next number
    for (let j = i + 1; j < badge.length; j++) {

      // Check if the two numbers add up to the target
      if (badge[i] + badge[j] === target) {

        // Return their positions (indices)
        return [i, j];
      }
    }
  }

  // If no pair is found
  return [-1, -1];
}

// Given values
let badge = [5, 3, 2, 7, 11, 15];
let target = 9;

// Display the answer
console.log(findPair(badge, target));