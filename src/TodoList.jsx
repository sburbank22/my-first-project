import { useState, useCallback } from "react";

let nextId = 0;

const styles = {
  container: {
    maxWidth: 400,
    margin: "40px auto",
    padding: 24,
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    backgroundColor: "#fafafa",
    borderRadius: 8,
  },
  title: {
    margin: "0 0 20px",
    fontSize: 24,
    fontWeight: 600,
    color: "#333",
  },
  inputRow: {
    display: "flex",
    gap: 8,
    marginBottom: 20,
  },
  input: {
    flex: 1,
    padding: "10px 12px",
    fontSize: 14,
    border: "1px solid #ddd",
    borderRadius: 6,
    outline: "none",
  },
  addButton: {
    padding: "10px 16px",
    fontSize: 14,
    fontWeight: 500,
    color: "#fff",
    backgroundColor: "#4a90d9",
    border: "none",
    borderRadius: 6,
    cursor: "pointer",
  },
  list: {
    listStyle: "none",
    padding: 0,
    margin: 0,
  },
  listItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px 14px",
    marginBottom: 8,
    fontSize: 14,
    backgroundColor: "#fff",
    borderRadius: 6,
    border: "1px solid #eee",
  },
  deleteButton: {
    padding: "6px 12px",
    fontSize: 12,
    color: "#666",
    backgroundColor: "#f0f0f0",
    border: "none",
    borderRadius: 4,
    cursor: "pointer",
  },
};

export default function TodoList() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState("");

  const addTodo = useCallback(() => {
    const trimmedText = inputValue.trim();
    if (!trimmedText) return;

    setTodos((prevTodos) => [
      ...prevTodos,
      { id: nextId++, text: trimmedText },
    ]);
    setInputValue("");
  }, [inputValue]);

  const deleteTodo = useCallback((id) => {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  }, []);

  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === "Enter") addTodo();
    },
    [addTodo]
  );

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Todo List</h1>
      <div style={styles.inputRow}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Add a todo..."
          style={styles.input}
        />
        <button onClick={addTodo} style={styles.addButton}>
          Add
        </button>
      </div>
      <ul style={styles.list}>
        {todos.map((todo) => (
          <li key={todo.id} style={styles.listItem}>
            <span>{todo.text}</span>
            <button
              onClick={() => deleteTodo(todo.id)}
              style={styles.deleteButton}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
