const convertToNumber = (value: number | string): number | null => {
    if (value === null || value === undefined) {
        return null;
    }
    if (typeof value === "number") {
        return value;
    }
    const converted = Number(value);
    return isNaN(converted) ? null : converted;
};

const add = (num1: number | string, num2: number | string): string | number => {
    const number1 = convertToNumber(num1);
    const number2 = convertToNumber(num2);

    if (number1 === null || number2 === null) {
        return "phải nhập số, không nhập chữ";
    }
    return number1 + number2;
};

const subtract = (num1: number | string, num2: number | string): string | number => {
    const number1 = convertToNumber(num1);
    const number2 = convertToNumber(num2);
    if (number1 === null || number2 === null) {
        return "phải nhập số, không nhập chữ";
    }
    return number1 - number2;
};

const multiply = (num1: number | string, num2: number | string): string | number => {
    const number1 = convertToNumber(num1);
    const number2 = convertToNumber(num2);
    if (number1 === null || number2 === null) {
        return "phải nhập số, không nhập chữ";
    }
    return number1 * number2;
};

const divide = (num1: number | string, num2: number | string): string | number => {
    const number1 = convertToNumber(num1);
    const number2 = convertToNumber(num2);
    if (number1 === null || number2 === null) {
        return "phải nhập số, không nhập chữ";
    }
    if (number2 === 0) {
        return "phải nhập số, không nhập 0";
    }
    return number1 / number2;
};

console.log(add("10", "5"));         
console.log(subtract("20", 8));      
console.log(multiply("3", "abc"));   
console.log(divide("a", 2));        
