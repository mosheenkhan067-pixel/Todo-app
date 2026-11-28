
import { createContext, useReducer, useState } from "react";
import { TodoReducer } from "./TodoReducer";

const TodoContext = createContext()


export const TodoProvider = ({ children }) => {

    const initialState = {
        todos: [],
        edit: { todos: {}, isEdit: false },
        theme: false
    }

    const [state,dispatch] = useReducer(TodoReducer,initialState)

    return (
        <TodoContext.Provider value={{ ...state,dispatch }}>
            {children}
        </TodoContext.Provider>
    )
}
export default TodoContext



// const [edit, setEdit] = useState({
//     todo: {},
//     isEdit: false
// })

// const [theme, setTheme] = useState(false)


// // const changeTheme = () => {
// //     setTheme(!theme)
// // }



// // const removeTodo = (id) => {
// //     setTodos(todos.filter(todo => todo.id !== id))
// // }

// // const addTodo = (todo) => {
// //     setTodos([todo, ...todos])

// // }

// // const editTodo = (todo) => {
// //     setEdit({
// //         todo: todo,
// //         isEdit: true
// //     })
// // }

// const updateTodo = (updated) => {
//     setTodos.map((todo) => {
//         if (todo.id === updated.id) {
//             return updated
//         } else {
//             return todo
//         }
//     })

//     setEdit({ todo: {}, isEdit: false })

// }


// const [todos, setTodos] = useState([{ id: 1, text: "I am from Context!" }])

// const clearAllTodo = () => {

//     setTodos([])

// }

//     return (
//         <TodoContext.Provider value={{...initialState}}>
//             {children}
//         </TodoContext.Provider>
//     )
// }
// export default TodoContext










// export default TodoContext