
import { useContext, useEffect, useState } from "react"
import TodoContext from "../context/TodoContext"

const Form = () => {

    const { edit, dispatch } = useContext(TodoContext)

    const [input, setInput] = useState("")

    const handleSubmit = (e) => {
        e.preventDefault()

        if (!input.trim()) return

        if (!edit?.isEdit) {
            dispatch({
                type: "ADD",
                payload: {
                    id: crypto.randomUUID(),
                    text: input
                }
            })
        } else {
            dispatch({
                type: "UPDATE",
                payload: {
                    id: edit.todo.id,
                    text: input
                }
            })
        }

        setInput("")
    }

    useEffect(() => {
        if (edit?.isEdit && edit?.todo) {
            setInput(edit.todo.text)
        } else {
            setInput("")
        }
    }, [edit])

    return (
        <form
            onSubmit={handleSubmit}
            className="p-4 border border-gray-400 shadow-sm"
        >
            <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                type="text"
                placeholder="Enter Todo"
                className="p-2 border border-gray-500 w-full"
            />

            <button
                type="submit"
                className="w-full bg-green-500 hover:bg-green-600 cursor-pointer p-2 my-4"
            >
                Save
            </button>
        </form>
    )
}

export default Form
