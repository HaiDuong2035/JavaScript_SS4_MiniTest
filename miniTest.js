//Bai 1
let n = 20;

if (n % 2 === 0) {
    console.log(`So ${n} la so chan`);
} else {
    console.log(`So ${n} la so le`);
}

if (n < 0) {
    console.log(`So ${n} la so am`);
} else if (n > 0) {
    console.log(`So ${n} la so duong`);
} else {
    console.log(`So ${n} la so 0`);
}

if (n > 0) {
    for (let i = 1; i <= n; i++) {
        console.log(i);
    }
} else {
    console.log(`Gia tri ${n} khong hop le de tao day so`);
}

//Bai 2
let total = 0;
for (let i = 1; i <= 50; i++) {
    if (i % 3 === 0 && i % 5 ===0) {
        console.log("FizzBuzz");
    } else if (i % 5 === 0) {
        console.log("Buzz");
    } else if (i % 3 === 0) {
        console.log("Fizz");
        total += i;
    } else {
        console.log(i);
    }
}
console.log(`Tong Fizz = ${total}`);


