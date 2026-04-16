import React, { useState } from 'react'

export const Soal1 = () => {

    const [count, setCount] = useState(0)
    const [prevCount, setPrevCount] = useState(0)

  return (
      <div className="flex flex-col h-screen justify-center items-center gap-5">
      <span>{count}</span>
      <div className="flex gap-5">
        <button
         className="border-2 rounded-xl px-5 py-2"
         onClick={() => {
          setCount(count +1)
          setPrevCount(count)
          }}>increment</button>
        <button 
         className="border-2 rounded-xl px-5 py-2"
         onClick={() => {
          setPrevCount(count)
          setCount(count -1)}}>decrement</button>
      </div>
      <div className="flex gap-5">
        <button
         className="border-2 rounded-xl px-5 py-2"
        onClick={() => setCount(0)}
        >reset</button>
        <button
         className="border-2 rounded-xl px-5 py-2"
        onClick={() => setCount(prevCount)}
        >undo</button>
      </div>
    </div>
  )
}
