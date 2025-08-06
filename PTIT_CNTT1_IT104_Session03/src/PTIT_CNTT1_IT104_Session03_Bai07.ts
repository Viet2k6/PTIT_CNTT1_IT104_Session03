const input: string = "hello viet";
let output: string = "";
let seen: string = "";
for (let i = 0; i < input.length; i++) {
    const char = input[i];
    let found = false;
    for (let j = 0; j < seen.length; j++) {
        if (seen[j] === char) {
            found = true;
            break;
        }
    }
    if (!found) {
        output += char;
        seen += char;
    }
}
console.log(output);
