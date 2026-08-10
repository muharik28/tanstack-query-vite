import { useState } from 'react'
import { useMutation } from '@tanstack/react-query'

interface Post {
    id: number
    userId: number
    title: string
    body: string
}

// Simulate an API call
async function createPost(postData: Omit<Post, 'id'>): Promise<Post> {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json; charset=UTF-8',
        },
        body: JSON.stringify(postData),
    })
    return response.json() as Promise<Post>
}

function MutationExample() {
    const [title, setTitle] = useState('')
    const [body, setBody] = useState('')

    const {
        mutate,
        data: postData,
        isPending,
        isError,
        error
    } = useMutation({
        mutationFn: createPost
    })

    return (
        <div className="section">
            <h1>2. Mutations</h1>
            <p>Mutations are used to create, update, or delete data.</p>

            <input
                type="text"
                placeholder="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />
            <textarea
                placeholder="Body"
                value={body}
                onChange={(e) => setBody(e.target.value)}
            />

            <button onClick={() => mutate({ title, body, userId: 1 })}>Create Post</button>

            {isPending && <p>Creating post...</p>}
            {isError && <p>Error: {error.message}</p>}
            {postData && (
                <div className="card">
                    <h4>{postData.title}</h4>
                    <p>{postData.body}</p>
                </div>
            )}
        </div>
    )
}

export default MutationExample