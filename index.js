"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var Jegkrem_js_1 = require("./Jegkrem.js");
var promises_1 = require("node:readline/promises");
var readline = promises_1.default.createInterface({
    input: process.stdin,
    output: process.stdout
});
var ar = Number(readline.question("Mennyi az ára?"));
var jegkrem = {
    fajta: Jegkrem_js_1.Fagylaltfajta.Csokolade,
    ar: ar,
    mennyiseg: 1
};
