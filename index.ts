import fs from "node:fs/promises"

const file = './input.txt'

async function Elfos(input: string) {
    try {
        const data = await fs.readFile(input, { encoding: "utf8" })
        const file = data.trim().split(/\r?\n/);

        const freq: Record<string, number> = {};

        let result = 1;

        for (let value of file) {
            freq[value] = (freq[value] || 0) + 1
        }

        const transform = Object.entries(freq).sort((valueA, valueB) => valueB[1] - valueA[1]).map(value => Number(value[0]))

        result = transform[0] * transform[1] * transform[2];

        return result

    } catch (error) {
        console.log(error)
    }
}


Elfos(file).then(result => console.log(result))
