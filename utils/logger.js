import fs from "fs";
import path from "path";

const logFile = path.join("logs.txt");

export const logAction = (message) => {
  const time = new Date().toLocaleString();
  fs.appendFileSync(logFile, `[${time}] ${message}\n`);
};
