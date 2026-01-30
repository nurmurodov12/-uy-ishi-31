// 1-masala
// const power = function (a, n) {
//     let res = a ** n
//     return res
// }
// const res = power(3, 5)
// console.log(res);

// 2-masala
// const mean = function(a, b) {
//     let ortaQiymat = (a + b) / 2
//     let geometrikQiymat = Math.sqrt(a * b)
//     console.log(ortaQiymat, geometrikQiymat);

// }
// mean(12,48)
// arrow
// const mean = (a, b) => {
//     let ortaQiymat = (a + b) / 2
//     let geometrikQiymat = Math.sqrt(a * b)
//     console.log(ortaQiymat, geometrikQiymat);

// }

// mean(12,48)

// 3-masala
// const sign = function(n) {
//     if (n < 0) {
//         return -1
//     } else if (n > 0) {
//         return 1
//     } else {
//         return 0
//     }

// }
// const res = sign(0)
// console.log(res);

// arrow
// const sign = (n) => {
//     if (n < 0) {
//         return -1
//     } else if (n > 0) {
//         return 1

//     } else {
//         return 0
//     }
// }
// const res = sign (0)
// console.log(res);

// 5-masala
// const areaCircle = function (R) {
//     let S = Math.floor(3.14 * R ** 2)
//     return S
// }
// const res = areaCircle(35)
// console.log(res);

// arrow
// const areaCircle = (R) => {
//     let S = Math.floor(3.14 * R ** 2)
//     return S
// }
// const res = areaCircle(12)
// console.log(res);

// 6-masala
// const sumRange = function (a, b) {
//     let s = 0
//     if (a > b) {
//         return 0
//     } else {
//         for (let i = a; i <= b; i++) {
//             s += i
//         }
//         return s
//     }
// }
// const res = sumRange(8,10)
// console.log(res);

// arrow
// const sumRange = (a, b) => {
//     let s = 0
//     if (a > b) {
//         return 0
//     } else {
//         for (let i = a; i <= b; i++) {  
//             s += i
//         }
//         return s
//     } 
// }
// const res = sumRange(10, 100)
// console.log(res);

// 7-masala
// const calc = function(A, B, S) {
//     switch (S) {
//         case "+":
//             let qoshish = A + B
//             return qoshish
//         case "-":
//             let ayirish = A - B
//             return ayirish
//         case "*":
//             let kopaytirish = A * B
//             return kopaytirish
//         case "/":
//             let bolish = A / B
//             return bolish
//         default :
//             console.log("no turi amal berilgan bu yerda");

//     }
// }

// const res = calc(15, 45, "*")
// console.log(res);

// arrow
// const calc = (A, B, S) => {
//     switch (S) {
//         case "+":
//             let qoshish = A + B
//             return qoshish
//         case "-" :
//             let ayirish = A - B
//             return ayirish
//         case "*" :
//             let kopaytirish = A * B
//             return kopaytirish
//         case "/" :
//             let bolish = A / B
//             return kopaytirish
//         default:
//             console.log("no turi amal");

//     }
// }

// const res = calc(14,15, "+")
// console.log(res);

// 8-masala
// const isEven = function (K) {
//     if (K == 0) {
//         return 0
//     } else if (K % 2 == 0) {
//         return true
//     } else {
//         return false
//     }
// }
// const res = isEven(12)
// console.log(res);

// arrow
// const isEven = (K) => {
//     if (K == 0) {
//         return 0
//     } else if (K % 2 == 0) {
//         return true
//     } else {
//         return false
//     }
// }
// const res = isEven(12)
// console.log(res);

// 9-masala
/*
const sortABC = function (a, b, c) {
    let min, mid, max;
    if ((a < b && c > b) || (a > b && b > c)) {
        mid = b
        min = a > c ? c : a
        max = a < c ? c : a
    } else if ((b < a && a < c) || (b > a && c < a)) {
        mid = a
        min = b > c ? c : b
        max = b < c ? c : b
    } else {
        mid = c
        min = a > b ? b : a
        max = a < b ? b : a
    }
    console.log(min,mid,max);  
    
}
sortABC(17, 95,47)*/

// 10-masala
// const isPower = function (k, n) {
//     let s = 1
//     for (let i = 1; i <= k; i++) {
//         s *= n
//         if (s == k) {
//             return true
//         } else if (s > k) {
//             return false
//         }
//     }

// }
// const res = isPower(32, 2)
// console.log(res);

// arrow function
// const isPower = (k, n) => {
//     let s = 1
//     for (let i = 1; i <= k; i++) {
//         s *= n
//         if (s == k) {
//             return true
//         } else if (s > k) {
//             return false
//         }
//     }
// }
// const res = isPower(27, 9)
// console.log(res);

// 14-masala
// const inverseNumber = function (N) {
//     let teskari = 0
//     let digit = 0
//     while (N > 0) {
//         digit = N % 10
//         teskari = teskari * 10 + digit
//         N = Math.floor(N / 10)
//     }
//     return teskari
// }
// const res = inverseNumber(12345)
// console.log(res);

// arrrow
// const inverseNumber = (N) => {
//     let teskari = 0
//     let digit = 0

//     while(N > 0) {
//         digit = N % 10
//         teskari = teskari * 10 + digit
//         N = Math.floor(N / 10)
//     }
//     return teskari
// }
// const res = inverseNumber(45687)
// console.log(res);

// 16-masala
// const factorial = function(N) {
//     let s = 1
//     if (N == 0) {
//         return 0
//     } else if (N < 0) {
//         return 1
//     } else {
//         for (let i = 1; i <= N; i++) {
//             s *= i
//         }
//         return s
//     }
// }
// const res = factorial(10)
// console.log(res);

// arrow
// const factorial = (N) => {
//     let s = 1
//     if (N == 0) {
//         return 0
//     } else if (N < 0) {
//         return 1
//     } else {
//         for (let i = 1; i <= N; i++) {
//             s *= i
//         }
//         return s
//     }
// }
// const res = factorial(10)
// console.log(res);

// 17-masala
// const getSum3 = function (N) {
//     let s = 0
//     for (let i = 1; i <= N; i++) {
//         if (i % 3 == 0) {
//             s += i
//         }
//     }
//     return s
// }
// const res = getSum3(15)
// console.log(res);

// arrow
// const getSum3 = (N) => {
//     let s = 0
//     for (let i = 1; i <= N; i++) {
//         if (i % 3 == 0) {
//             s += i
//         }
//     }
//     return s
// }
// const res = getSum3(15)
// console.log(res);

// 18-masala
// const sumOddEven = function(N) {
//     let toqSum = 0
//     let juftSum = 0
//     for (let i = 1; i <= N; i++) {
//         if (i % 2 == 0) {
//             juftSum += i
//         }
//         if (i % 2 !== 0) {
//             toqSum += i
//         }
//     }
//     let res = console.log(juftSum, toqSum);
//     return res
// }
// const res = sumOddEven(10)


// arrow
// const sumOddEven = (N) => {
//     let toqSum = 0
//     let juftSum = 0
//     for (let i = 1; i <= N; i++) {
//         if (i % 2 == 0) {
//             toqSum += i
//         }

//         if (i % 2 !== 0) {
//            juftSum += i
//         }
//     }

//     let res = console.log(juftSum, toqSum);
// }
// sumOddEven(10)

// 21-masala
// const isLeapYear = function (Y) {
//     if ((Y % 4 == 0 && Y % 100 !== 0) || Y % 400 == 0) {
//         return true
//     } else {
//         return false
//     }
// }
// const res = isLeapYear(2000)
// console.log(res);
