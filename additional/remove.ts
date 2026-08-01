let st = "programming";

let result = "";

for (let ch of st) {
    if (!result.includes(ch))
        result += ch;
}

console.log(result);