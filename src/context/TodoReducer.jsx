export const TodoReducer = (state, action) => {
    switch (action.type) {

        case "SWITCH_THEME":
            return {
                ...state,
                theme: !state.theme
            }

        case "REMOVE_ALL":
            return {
                ...state,
                todos: []
            }

        case "REMOVE":
            return {
                ...state,


                todos: state.todos.filter(todo => todo.id !== action.payload)
            }

        case "ADD":
            return {
                ...state,


                todos: [action.payload, ...state.todos]
            }

        case "EDIT":
            return {
                ...state,


                edit: { todo: action.payload, isEdit: true }
            }

        case "UPDATE":
            return {
                ...state,
                todos: state.todos.map(todo => todo.id === action.payload.id ? action.payload : todo),
                edit: { todo: {}, isEdit: false }
            }

    }

}