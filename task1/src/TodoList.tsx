import { useState } from "react";
function TodoList() {
    const [task, setTask] = useState('');
    const [todos, setTodos] = useState<string[]>([]);

    const handleAdd = () => {
        const trimmedTask= task.trim();

        if (!trimmedTask) return;

        setTodos([...todos, trimmedTask]);
        setTask('');
    };

    const handleDelete = (indexToDelete: number) => {
        setTodos(todos.filter((_, index) => index !== indexToDelete));
    };

    return(
        <div>
            <h1> Todo List</h1>

            <input
            type="text"
            placeholder="Enter Task"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            />

            <button onClick={handleAdd}>Add</button>

            <ul>
                {todos.map((todo, index) => (
                    <li key={index}>
                        <span>{todo}</span>
                        <button onClick={() => handleDelete(index)}>Delete</button>
                    </li>
                ))}
            </ul>
        </div>
    );
    }
    export default TodoList;
