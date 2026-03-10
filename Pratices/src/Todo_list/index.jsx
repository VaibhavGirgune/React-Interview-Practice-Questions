import React, { useState,useEffect } from 'react';

function TodoList() {
   const [todos, setTodos] = useState(() => 
  JSON.parse(localStorage.getItem("todos")) || []
);
    const [input, setInput] = useState('');
    const [editIndex, setEditIndex] = useState(null);

    useEffect(() => {
        localStorage.setItem("todos", JSON.stringify(todos));
    }, [todos]);

    const addTodo = () => {
        if(input.trim() === "") return;
        const newtodo = ([...todos, input]);
        setTodos(newtodo)
        setInput('');
    }

    const deleteTodo = (index) => {
        const list = todos.filter((item, i) => i !== index);
        setTodos(list);
        alert("Successfully deleted")
    }

    const editTodo = (index) => {
        setInput(todos[index]);
        setEditIndex(index);
    }

    const updateTodo = () => {
        const list = todos.map((item, i) => {
            if (i === editIndex) {
                return input;
            }
            return item;
        });
        setTodos(list);
        setInput('');
        setEditIndex(null);
        alert("Successfully edited list")
    }

    const styles = {
        container: {
            maxWidth: '500px',
            margin: '50px auto',
            padding: '30px',
            backgroundColor: '#ffffff',
            borderRadius: '12px',
            boxShadow: '0 8px 30px rgba(0,0,0,0.08)',
            fontFamily: '"Segoe UI", Roboto, Helvetica, Arial, sans-serif'
        },
        title: {
            textAlign: 'center',
            color: '#2c3e50',
            fontSize: '28px',
            fontWeight: '600',
            marginBottom: '24px',
            marginTop: '0'
        },
        inputContainer: {
            display: 'flex',
            gap: '12px',
            marginBottom: '30px'
        },
        input: {
            flex: 1,
            padding: '12px 16px',
            fontSize: '16px',
            border: '1px solid #e0e0e0',
            borderRadius: '8px',
            outline: 'none',
            color: '#333',
            backgroundColor: '#fff'
        },
        btnAdd: {
            padding: '12px 24px',
            fontSize: '16px',
            fontWeight: '600',
            color: '#fff',
            backgroundColor: '#4CAF50',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer'
        },
        btnUpdate: {
            padding: '12px 24px',
            fontSize: '16px',
            fontWeight: '600',
            color: '#fff',
            backgroundColor: '#ff9800',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer'
        },
        list: {
            listStyleType: 'none',
            padding: 0,
            margin: 0
        },
        item: {
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '16px',
            backgroundColor: '#f8f9fa',
            borderRadius: '8px',
            marginBottom: '12px',
            border: '1px solid #eef0f2'
        },
        text: {
            fontSize: '16px',
            color: '#495057',
            wordBreak: 'break-word',
            marginRight: '15px'
        },
        actions: {
            display: 'flex',
            gap: '8px'
        },
        btnEdit: {
            padding: '8px 16px',
            fontSize: '14px',
            fontWeight: '600',
            color: '#007bff',
            backgroundColor: 'transparent',
            border: '1px solid #007bff',
            borderRadius: '6px',
            cursor: 'pointer'
        },
        btnDelete: {
            padding: '8px 16px',
            fontSize: '14px',
            fontWeight: '600',
            color: '#dc3545',
            backgroundColor: 'transparent',
            border: '1px solid #dc3545',
            borderRadius: '6px',
            cursor: 'pointer'
        }
    };

    return (
        <div style={styles.container}>
            <h1 style={styles.title}>Todo List</h1>
            
            <div style={styles.inputContainer}>
                <input 
                    type="text" 
                    style={styles.input}
                    placeholder="Add Todays Todos" 
                    value={input} 
                    onChange={(e) => setInput(e.target.value)}
                />
                {editIndex !== null ?
                    <button style={styles.btnUpdate} onClick={updateTodo}>Update</button> :
                    <button style={styles.btnAdd} onClick={addTodo}>Add</button>
                }
            </div>

            <ul style={styles.list}>
                {todos.map((value, index) => (
                    <li style={styles.item} key={index}>
                        <span style={styles.text}>
                            {value}
                        </span>
                        <div style={styles.actions}>
                            <button style={styles.btnDelete} onClick={() => deleteTodo(index)}>Delete</button>
                            <button style={styles.btnEdit} onClick={() => editTodo(index)}>Edit</button>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default TodoList;