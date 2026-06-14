const router = require("express").Router();
const { v4 } = require("uuid");
const checkAuth = require("../middleware/checkAuth");

let todos = [];

router.get("/todos", checkAuth, (req, res) => {
    return res.json(todos);
});

router.get("/todos/:id",checkAuth, (req, res) => {
    const { id } = req.params;
    const todo = todos.find((todo) => todo.id === id);
    return res.json(todo);
});

router.post("/todos",checkAuth, (req, res) => {
    const { title } = req.body;
    const todo = {
        id: v4(),
        title,
        completed: false
    }
    todos.push(todo);
    return res.json(todo);
});

router.put("/todos/:id",checkAuth, (req, res) => {
    const { id } = req.params;

    const index = todos.findIndex((todo) => todo.id === id);

    if (index === -1) {
        return res.status(404).json({ message: "Todo not found" });
    }

    todos[index].completed = !todos[index].completed;

    return res.json(todos[index]);
});

router.delete("/todos/:id",checkAuth, (req, res) => {
    const { id } = req.params;

    const index = todos.findIndex((todo) => todo.id === id);

    if (index === -1) {
        return res.status(404).json({ message: "Todo not found" });
    }

    const deletedTodo = todos.splice(index, 1);

    return res.json({
        message: "Todo deleted successfully",
        todo: deletedTodo[0]
    });
});

module.exports = router;