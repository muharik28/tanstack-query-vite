import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

interface Post {
    id: number
    userId: number
    title: string
    body: string
}

async function fetchPosts(): Promise<Post[]> {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5')
    return response.json() as Promise<Post[]>
}

// Simulate an API call
async function updatePostTitle(postData: Post): Promise<Post> {
    const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${postData.id}`, {
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json; charset=UTF-8',
        },
        body: JSON.stringify(postData),
    })

    if (!response.ok) {
        throw new Error('Failed to update post')
    }

    return response.json() as Promise<Post>
}

function OptimisticQueryExample() {
    const queryClient = useQueryClient()

    const {
        data: posts,
        isLoading,
        isFetching,
    } = useQuery({
        queryKey: ['posts'],
        queryFn: fetchPosts,
    })

    const { mutate, isPending, isError, error } = useMutation({
        mutationFn: updatePostTitle,
        onMutate: async (updatedPost) => {
            await queryClient.cancelQueries({ queryKey: ['posts'] })
            const previousPosts = queryClient.getQueryData(['posts'])
            queryClient.setQueryData(['posts'], (oldPosts: Post[] | undefined) => {
                if (!oldPosts) {
                    return [updatedPost]
                }

                return oldPosts.map((post: Post) => post.id === updatedPost.id ? { ...post, title: updatedPost.title } : post)
            })

            return { previousPosts }
        },
        onError: (_err, _updatedPost, context) => {
            queryClient.setQueryData(['posts'], context?.previousPosts)
        },
        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: ['posts'] })
        }
    })

    function handleUpdatePost(post: Post) {
        mutate({
            id: post.id,
            userId: post.userId,
            title: post.title + " (Updated Optimistically)",
            body: post.body,
        })
    }

    return (
        <div className='section'>
            <h2>Optimistic Updates</h2>
            <p>This example updates the UI immediately before the server reponds.</p>

            {isLoading && <p>Loading...</p>}
            {isFetching && <p>Background fetching...</p>}
            {isPending && <p>Updating post...</p>}
            {isError && <p>Something went wrong: {error.message}</p>}

            {posts && posts.map((post: Post) => (
                <div key={post.id} className='card'>
                    <h4>{post.title}</h4>
                    <button onClick={() => handleUpdatePost(post)}>Update Title</button>
                </div>
            ))}
        </div>
    )
}

export default OptimisticQueryExample