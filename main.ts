import fs from "fs";
const lines = fs.readFileSync("/input/" + fs.readdirSync("/input")[0], "utf8").split("\n");
lines.at(-1) || lines.pop();
fs.writeFileSync("/output/" + fs.readdirSync("/input")[0].replace(".in", ".out"), lines.map(line => [...line].reverse().join("") + "\n").join(""));
