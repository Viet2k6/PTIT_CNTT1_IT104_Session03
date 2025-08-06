let sentence: string = "hello world apple banana orange pumpkin cucumber";
let hasDup = (word: string): boolean => {
    let seen = "";
    for (let char of word) {
        if (seen.includes(char)) {
            return true;
        }
        seen += char;
    }
    return false;
};

let longestWord = (input: string): string => {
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
