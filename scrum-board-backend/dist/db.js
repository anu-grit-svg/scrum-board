"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.readDB = readDB;
exports.writeDB = writeDB;
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const DB_PATH = path_1.default.join(__dirname, "data.json");
function readDB() {
    const raw = fs_1.default.readFileSync(DB_PATH, "utf-8");
    return JSON.parse(raw);
}
function writeDB(db) {
    fs_1.default.writeFileSync(DB_PATH, JSON.stringify(db, null, 2), "utf-8");
}
