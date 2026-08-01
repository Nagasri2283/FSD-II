"use strict";
let n2 = 1234;
let s2 = 0;
while (n2 > 0) {
    s2 += n2 % 10;
    n2 = Math.floor(n2 / 10);
}
console.log(s2);
