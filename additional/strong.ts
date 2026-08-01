let n1 = 145;
let tem = n1;
let s1 = 0;

while (tem > 0) {
    let digit = tem % 10;

    let fact = 1;
    for (let i = 1; i <= digit; i++)
        fact *= i;

    s1 += fact;
    tem = Math.floor(tem / 10);
}

if (s1 == n1)
    console.log("Strong Number");
else
    console.log("Not Strong");