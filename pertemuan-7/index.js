//JavaScript conditional & loop

// //1. JavaScript conditional
// //a. if-else
// let suhu = 38;
// if (suhu >= 37) {
//     console.log("suhu panas");
// } else {
//     console.log("suhu normal");
// }

// //b. if-else if-else
// //jika nilai 91 - 100 nilai A
// //jika nilai 81 - 90 nilai B
// //jika nilai 71 - 80 nilai C
// //jika nilai <= 70 nilai D
// let nilai = 85;
// if (nilai >= 91 && nilai <= 100){
//     console.log("Nilai A");
// } else if (nilai >= 81 && nilai <= 90) {
//     console.log("Nilai B");
// } else if (nilai >= 71 && nilai <= 80) {
//     console.log("Nilai C");
// } else if (nilai <= 70)  {
//     console.log("Nilai D");
// } else {
//     console.log("out of range");
// }

// //3. switch - case

// let hari = 1;
// switch(hari) {
//     case 1: //if (hari === 1)
//         console.log("minggu");
//     break;
//     case 2:
//         console.log("senin");
//         break;
//      case 3:
//         console.log("selasa");
//         break;
//      case 4:
//         console.log("rabu");
//         break;
//      case 5:
//         console.log("kamis");
//         break;
//      case 6:
//         console.log("jumat");
//         break;
//      case 7:
//         console.log("sabtu");
//         break;
//      default:
//         console.log("out of range");
// }

// //2. JavaScript loop
// //a. for-loop
// for (let i=0 ; i<10;i++){
//     console.log(i);
// }

// //b. while-loop
// let i = 1;
// while (i <= 10) {
//     console.log(i);
//     i++;
// }

// //c. do-while loop
// let i = 1
// do {
//     console.log(i);
//     i++;
// } while (i <= 10);

//array built-in method
let numbers = [1, 2, 3, 4, 5];

console.log(numbers)

for(let i = 0; i<5;i++) {
    console.log(numbers [i]);
}
// //1. forEach()
// numbers.forEach(function(value) {
//     console.log(value);
// });

// //2. map()
// let output = numbers.map(function (value) {
//     return value + 2;
// });
// console.log(output);

// //3. filter()
// let output = numbers.filter(function (value) {
//     return value > 2;
// });
// console.log(output);

//4.find()
let output = numbers.find(function (value) {
    return value > 2;
});
console.log(output);