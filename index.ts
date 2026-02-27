import { Fagylaltfajta, type Jegkrem } from "./Jegkrem.js";
import rl from "node:readline/promises";
import fs from "fs";

const readline = rl.createInterface({
    input: process.stdin,
    output: process.stdout
});

const init = async function () {
    const path = "./jegkrem.json";
    const arr = await readJSON(path);
    const ujJegrem = await newJegrem();
    appendUjJegrem(arr, ujJegrem, path);
};

const newJegrem = async function () {
    const ar = Number(await readline.question("Mennyi az ára?"));

    const jegkrem: Jegkrem = {
        fajta: Fagylaltfajta.Csokolade,
        ar: ar,
        mennyiseg: 1
    };

    return jegkrem;
};

const readJSON = async function (path: string) {
    try {
        const resp = fs.readFileSync(path);
        const data = resp.toString();
        const arr = JSON.parse(data);
        return arr;
    } catch (err: any) {
        throw new Error(err);
    };
};

const appendUjJegrem = function(arr: object[], jegrem: Jegkrem, path: string) {
    try {
        arr.push(jegrem);
        fs.writeFileSync(path, JSON.stringify(arr));
    } catch (err:any) {
        throw new Error(err);
    };
};

init();