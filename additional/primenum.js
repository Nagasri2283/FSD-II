"use strict";
let num = 20;
let prime = true;
if (num <= 1) {
    prime = false;
}
for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i == 0) {
        prime = false;
        break;
    }
}
if (prime)
    console.log(num + " is Prime");
else
    console.log(num + " is Not Prime");
