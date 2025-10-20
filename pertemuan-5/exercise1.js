//NAMA : Rantung, Chelsea vristy juliayarnes

// 1. IIFE
let calculateBMI = (function (berat, tinggi){
        let bmi = berat / (tinggi*tinggi)
    return bmi > 25 ? "BMI anda : " + bmi + ",kategori kelebihan berat" : "BMI anda : "  + bmi + ",kategori normal"
})(45, 1.65);
console.log(calculateBMI)

//2. callback function
function calculateBMIwithcallback(berat, tinggi, Callback){
    let bmi = berat / (tinggi * tinggi)
    Callback(bmi);
    console.log(bmi)
}

//callback function must be an anonymous function 
calculateBMIwithcallback(45, 1.65, function(bmi){
    return bmi > 25 ? "BMI anda : " + bmi + ",kategori kelebihan berat" : "BMI anda : "  + bmi + ",kategori normal"
});