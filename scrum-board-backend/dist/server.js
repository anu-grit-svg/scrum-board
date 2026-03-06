"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const db_1 = require("./db");
const app = (0, express_1.default)();
const PORT = 3000;
app.use((0, cors_1.default)());
app.use(express_1.default.json());
// ---------- helpers ----------
function nextId(items, prefix) {
    const max = items.reduce((acc, item) => {
        const n = Number(item.id.replace(prefix, ""));
        return Number.isFinite(n) ? Math.max(acc, n) : acc;
    }, 0);
    return `${prefix}${max + 1}`;
}
// ---------- routes ----------
app.get("/", (req, res) => {
    res.send("Scrum Board API is running 🚀");
});
app.get("/members", (req, res) => {
    const db = (0, db_1.readDB)();
    res.json(db.members);
});
app.get("/assignments", (req, res) => {
    const db = (0, db_1.readDB)();
    res.json(db.assignments);
});
app.post("/members", (req, res) => {
    const db = (0, db_1.readDB)();
    const { name, category } = req.body;
    if (!name || !category) {
        return res.status(400).json({ message: "Name and category required" });
    }
    const newMember = {
        id: nextId(db.members, "m"),
        name,
        category
    };
    db.members.push(newMember);
    (0, db_1.writeDB)(db);
    res.status(201).json(newMember);
});
app.post("/assignments", (req, res) => {
    const db = (0, db_1.readDB)();
    const { title, description, category } = req.body;
    if (!title || !description || !category) {
        return res
            .status(400)
            .json({ message: "title, description, category required" });
    }
    const newAssignment = {
        id: nextId(db.assignments, "a"),
        title,
        description,
        category,
        status: "new",
        assignedTo: null,
        timestamp: new Date().toISOString(),
        startedAt: null,
        completedAt: null
    };
    db.assignments.push(newAssignment);
    (0, db_1.writeDB)(db);
    res.status(201).json(newAssignment);
});
app.patch("/assign/:taskId", (req, res) => {
    const db = (0, db_1.readDB)();
    const { taskId } = req.params;
    const { memberId } = req.body;
    const task = db.assignments.find(a => a.id === taskId);
    const member = db.members.find(m => m.id === memberId);
    if (!task) {
        return res.status(404).json({ message: "Task not found" });
    }
    if (!member) {
        return res.status(404).json({ message: "Member not found" });
    }
    if (task.category !== member.category) {
        return res.status(400).json({ message: "Category mismatch" });
    }
    task.status = "doing";
    task.assignedTo = memberId;
    if (!task.startedAt) {
        task.startedAt = new Date().toISOString();
    }
    (0, db_1.writeDB)(db);
    res.json(task);
});
app.patch("/done/:taskId", (req, res) => {
    const db = (0, db_1.readDB)();
    const { taskId } = req.params;
    const task = db.assignments.find(a => a.id === taskId);
    if (!task) {
        return res.status(404).json({ message: "Task not found" });
    }
    task.status = "done";
    task.completedAt = new Date().toISOString();
    (0, db_1.writeDB)(db);
    res.json(task);
});
app.delete("/assignments/:taskId", (req, res) => {
    const db = (0, db_1.readDB)();
    const { taskId } = req.params;
    const index = db.assignments.findIndex(a => a.id === taskId);
    if (index === -1) {
        return res.status(404).json({ message: "Task not found" });
    }
    const [deleted] = db.assignments.splice(index, 1);
    (0, db_1.writeDB)(db);
    res.json(deleted);
});
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
