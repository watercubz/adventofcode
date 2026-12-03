import fs from "node:fs/promises";
const file = './input.txt';
async function Elfos(input) {
    try {
        const dataTxt = await fs.readFile(input, { encoding: "utf8" });
        const file = dataTxt.trim().split(/\r?\n/);
        const freq = {};
        let result = 1;
        for (let [, value] of file) {
            freq[value] = (freq[value] || 0) + 1;
        }
        const sortFreq = Object.entries(freq).sort((keyA, keyB) => keyB[1] - keyA[1]).map(value => value[0]);
        const transform = sortFreq.map((n) => Number(n));
        result = transform[0] * transform[1] * transform[2];
        return result;
    }
    catch (error) {
        console.log(error);
    }
}
Elfos(file).then(result => console.log(result));
