import React, { useState } from 'react'

const Soal2 = () => {
    const [input, setInput] = useState("")
    const [todos, setTodos] = useState([])
  return (
    <div className='flex flex-col h-screen justify-center items-center'>
        <div className='flex flex-col gap-5'>
            <ul className='flex flex-col gap-5 justify-center items-center'>
                {todos.map((todo, index) => (
                <li key={index}>{todo} 
                <button 
                 onClick={() => setTodos(todos.filter((_,i) => i !== index))}
                 className='border-2 rounded-lg bg-red-400 py-2 px-5 hover:bg-red-500 ml-10'>delete</button>
                </li>
                ))}
            </ul>
            <div className='flex gap-5'>
                <input 
                 type='text'
                 value={input}
                 onChange={(e) => setInput(e.target.value)}
                 className='border-2 rounded-lg outline-none p-2'/>
                <button 
                 onClick={() => {
                  setTodos([...todos, input])
                  setInput('')
                  }}
                 className='border-2 rounded-lg bg-blue-400 py-2 px-5 hover:bg-blue-500'>Add</button>
                 
            </div>
        </div>
    </div>
  )
}

export default Soal2