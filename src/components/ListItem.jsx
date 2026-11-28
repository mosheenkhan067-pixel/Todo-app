import { useContext } from "react"
import TodoContext from "../context/TodoContext"

const Listitem = ({ todo, }) => {

    const { dispatch } = useContext(TodoContext)

    return (
        <li className="my-2 p-4 border border-gray-500 shadow-xl flex items-center justify-between">
            <div >
                <p className="text-sm text-gray-400">{todo.id}</p>
                <h1 className="text-xl font-bold">{todo.text}</h1>
            </div>
            <div>
                <button onClick={()=>dispatch({type:"EDIT",payload:todo})} className="p-2 bg-yellow-500 hover:bg-yellow-600 mx-1 text-white font-bold text-sm">Edit</button>
                <button onClick={()=>dispatch({type :"REMOVE",payload : todo.id})} className="p-2 bg-red-500 hover:bg-red-600 mx-1 text-white font-bold text-sm">Delete</button>
            </div>
        </li>
    )
}
export default Listitem