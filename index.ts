import { Fagylaltfajta, type Jegkrem } from "./Jegkrem.js";
import rl from "node:readline/promises";

const readline = rl.createInterface({
    input : process.stdin,
    output : process.stdout
});

const ar = readline.question("Mennyi az ára?");

const jegkrem: Jegkrem = {}