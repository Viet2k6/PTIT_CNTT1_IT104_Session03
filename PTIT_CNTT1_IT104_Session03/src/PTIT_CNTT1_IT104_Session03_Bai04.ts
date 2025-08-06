let strValue: string = "2";
let numValue: number = 2;
console.log(strValue == numValue);//true
console.log(strValue === numValue);//false
// Với == : TypeScript (JavaScript) tự động chuyển đổi kiểu "2" (string) sang 2 (number), nên kết quả là true.
// Với === : Không có chuyển đổi kiểu, nên "2" (string) khác 2 (number), kết quả là false.