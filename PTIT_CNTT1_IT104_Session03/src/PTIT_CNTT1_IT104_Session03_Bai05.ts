let firstName: string = "john";
let lastName: string = "doe";
if (firstName.length > 0) {
    let firstChar = firstName.charAt(0).toUpperCase();
    let restChars = firstName.slice(1);
    firstName = firstChar + restChars;
}
if (lastName.length > 0) {
    let firstChar = lastName.charAt(0).toUpperCase();
    let restChars = lastName.slice(1);
    lastName = firstChar + restChars;
}

const fullName: string = firstName + " " + lastName;
console.log("Full Name:", fullName);
