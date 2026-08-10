import { useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'

interface Post {
    id: number
    userId: number
    title: string
    body: string
}

function PostList() {
    const { data, isLoading, isFetching } = useQuery({
        queryKey: ['posts'],
        queryFn: async () => {
            const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5')
            return response.json()
        },
        staleTime: 1000 * 60, // 1 minutes
        gcTime: 1000 * 5, // 5 seconds
        // refetchOnWindowFocus: true,
        // refetchOnReconnect: true,
        //  refetchInterval: 1000 * 5, // auto fetch API 5 seconds, usually used for dashboard or live data
    })

    return (
        <div>
            {isLoading && <p>Loading...</p>}
            {isFetching && <p>Fetching...</p>}

            {data && data.map((post: Post) => (
                <div key={post.id} className="card">
                    <p>{post.title}</p>
                </div>
            ))}
        </div>
    )
}

function CachingExample() {
    const [show, setShow] = useState(true)
    const queryClient = useQueryClient()

    function invalidatePosts() {
        queryClient.invalidateQueries({ queryKey: ['posts'] })
    }

    return (
        <div className="section">
            <h1>3. Caching</h1>
            <p>Toggle this component off and on to show that TanStack Query keeps data in cache.</p>
            <button onClick={invalidatePosts}>
                Invalidate Posts
            </button>
            <button onClick={() => setShow(!show)}>
                {show ? 'Hide Posts' : 'Show Posts'}
            </button>
            {show && <PostList />}
        </div>
    )
}

export default CachingExample