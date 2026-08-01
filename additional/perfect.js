"use strict";
let n = 28;
let su = 0;
for (let i = 1; i < n; i++) {
    if (n % i == 0)
        su += i;
}
if (su == n)
    console.log("Perfect Number");
else
    console.log("Not Perfect");
