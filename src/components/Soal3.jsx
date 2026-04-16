import React, { useEffect, useState } from 'react'

export const Soal3 = () => {
    const [users, setUsers] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await fetch("https://jsonplaceholder.typicode.com/users")
                const data = await res.json()
                setUsers(data)
            } catch (err) {
                setError("something went wrong")
            } finally {
                setLoading(false)
            }
        }
        fetchData()
    }, [])
  return (
    <div className='flex flex-wrap h-screen justify-center items-center gap-5'>
            {!loading && !error && users.map((user, index) => (
                <div key={index} className='bg-gray-200/50 w-72 h-44 rounded-lg border border-gray-300'>
                    <h1>{user.name}</h1>
                    <h1>{user.email}</h1>
                </div>
            ))}
    </div>
  )
}
