
let sentence = "hello world apple banana orange pumpkin cucumber";
let hasDup = (word) => {
    let seen = "";
    for (let char of word) {
        if (seen.includes(char)) {
            return true;
        }
        seen += char;
    }
    return false;
};
let longestWord = (input) => {
    let words = input.split(" ");
    let longest = "";
    for (let word of words) {
        if (!hasDup(word) && word.length > longest.length) {
            longest = word;
        }
    }
    return longest;
};
console.log(longestWord(sentence));
