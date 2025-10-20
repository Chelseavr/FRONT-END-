//IIFE & Callback Function
// 1. IIFE (Immediately Invoked Function Expression)
//  self-executing anonymous function
// (function () {
//     console.log("Hello World");
// })();
// // IIFE with parameter & return value
// let output = (function (fullName) {
//     return "Hello" + fullName;
// })("John");

// console.log(output);

// 2. callback function
// function passed into another function as an argument
// function greetings(callback){
//     callback();
// }
// //calback function must be an anonymous function
// greetings(function () {
//     console.log("Hello Callback");
// });

function greetings(callback) {
    let result = callback("John");
    return result;
}
//calback function must be an anonymous function
let output = greetings(function (fullName) {
    return "Hello" + fullName;
});
console.log(output);

//buatlah program untuk menghitung BMI dimana menggunakan
//1.IIFE
//2.Callback Function
//yang memiliki parameter dan return value