import { useState } from 'react'

function Todo() {

    const [todos, setTodos] = useState([]);
    const [task, setTask] = useState('');


    const addTodo = () => {
        if (task.trim() !== ''){
        const item = {
                id: todos.length+1,
                newTask: task,
                completed: false
            }
            setTodos([...todos, item]);
            setTask('');
        }
    }

    const deleteTodos = (index) => {
        setTodos(todos.filter((todo) => todo.id !== index));
    }

    const toggleComplete = (id) => {
        setTodos(todos.map((todo) => 
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        ));
    }

    return (

    <div className='todo-page'>
        <div className='todo-container'>
             <div className='todo'>
                <h1>To-Do-List</h1>
                <div className='todoContainer'>
                    <input type='text' placeholder='Add your task' value={task} onKeyDown={(e) => e.key === 'Enter' && addTodo()} onChange={(e) => setTask(e.target.value)}/>
                    <button type='button' onClick={() => addTodo()}>Add</button>
                </div>
                <div className='todoList'>
                    <ul>
                        {todos.map((todo) => (
                            <li key={todo.id}><input type="checkbox" checked={todo.completed} onChange={() => toggleComplete(todo.id)} /> <span style={{textDecoration: todo.completed ? 'line-through' : 'none'}}>{todo.newTask}</span><button>Edit</button><button type='button' onClick={() => deleteTodos(todo.id)}>Delete</button></li>
                        ))}
                    </ul>
                </div>
             </div>
        </div>
    </div>
    );
}

export default Todo;