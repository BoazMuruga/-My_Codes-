function reverseWords(message) {

    // Step 1: Split the sentence into an array of words
    let words = message.split(" ");

    // Step 2: Reverse the order of the words
    words.reverse();

    // Step 3: Join the words back into one sentence
    return words.join(" ");
}

// Example
let message = "we are learning JavaScript";

let result = reverseWords(message);

console.log(result); // Output: JavaScript learning are we