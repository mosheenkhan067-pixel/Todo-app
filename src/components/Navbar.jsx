import { useContext } from "react"
import TodoContext from "../context/TodoContext"

const Navbar = () => {

    const { theme, dispatch} = useContext(TodoContext)
    return (
        <nav className={theme ? "bg-black py-2 px-8 flex items-center justify-between" : "flex items-center justify-between bg-blue-900 py-2 px-8"}>
            <h1 className="text-white font-bold ">React Todo App</h1>
            <button onClick={()=>dispatch({type:"SWITCH_THEME"})} className="bg-blue-500 py-1 px-2 rounded-md text-sm font-bold text-white cursor-pointer hover:bg-blue-800">Switch Theme</button>
        </nav>
    )
}

export default Navbar