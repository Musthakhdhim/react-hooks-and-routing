import React, { useReducer, useState } from 'react'


const ACTIONS = {
    ADD_TODO: 'add-todo',
    TOGGLE_TODO: 'toggle-todo',
    DELETE_TODO:'delete-todo'
}

function reducer(todos, action) {
    switch (action.type) {
        case ACTIONS.ADD_TODO:
            return [...todos, newTodo(action.payload.name)]

        case ACTIONS.TOGGLE_TODO:
            return todos.map(todo=>{
                if(todo.id===action.payload.id){
                    return {...todo, completed:!todo.completed}
                }
                return todo
            })

        case ACTIONS.DELETE_TODO:
            return todos.filter(todo=>(
                todo.id!==action.payload.id
            ))

        default:
            return "greate"
    }
}
function newTodo(name) {
    return { id: Date.now(), name: name, completed: false }
}

const UseReducerSecond = () => {

    const [todos, dispatch] = useReducer(reducer, [])
    const [name, setName] = useState('')

    function handleSubmit(e) {
        e.preventDefault()
        dispatch({ type: ACTIONS.ADD_TODO, payload: { name: name } })
        setName('')
    }

    console.log(todos);

    return (
        <>
            <form onSubmit={handleSubmit}>
                <input type="text" value={name} onChange={e => setName(e.target.value)} />
            </form>
            {todos.map(todo => (
                <ToDo key={todo.id} todo={todo} dispatch={dispatch}/>
            ))}
        </>
    )
}

export default UseReducerSecond


export const ToDo = ({ todo,dispatch }) => {
    return (
        <div>
            <span style={{ color: todo.completed ? "grey" : "red" }}>{todo.name}</span>
            <button onClick={()=>dispatch({type:ACTIONS.TOGGLE_TODO, payload:{id:todo.id}})}>Toggle</button>
            <button onClick={()=>dispatch({type:ACTIONS.DELETE_TODO, payload:{id:todo.id}})}>Delete</button>
        </div>
    )
}