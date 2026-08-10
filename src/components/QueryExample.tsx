import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'

interface Post {
    userId: number
    id: number
    title: string
    body: string
}

// Simulate an API call
async function fetchPosts(): Promise<Post[]> {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5')
    return response.json() as Promise<Post[]>
}

function QueryExample() {
    const [isLoadingData, setIsLoadingData] = useState(false)
    const {
        data: posts,
        isLoading,
        error,
        refetch
    } = useQuery({
        queryKey: ['posts'],
        queryFn: fetchPosts,
        enabled: isLoadingData,
    })
    return (
        <div className="section">
            <h1>1. Intro and Setup</h1>
            <p>This is our first query without TanStack Query.</p>

            {isLoading && <p>Loading...</p>}
            {error && <p>Error: {error.message}</p>}

            <button onClick={() => setIsLoadingData(true)}>
                Load Data
            </button>
            <button onClick={() => refetch()}>
                Refetch Data
            </button>

            {posts && posts.map((post) => (
                <div key={post.id} className="card">
                    <h4>{post.title}</h4>
                    <p>{post.body}</p>
                </div>
            ))}
        </div>
    )
}

export default QueryExample