import Link from 'next/link';
import React from 'react'

export async function getPost() {
    const data = await fetch("https://jsonplaceholder.typicode.com/posts");
    return data.json();
}

export default async function Posts() {
    const posts = await getPost();
    return (
        <div>
            <p>Posts : {posts.length}</p>
            <div className='grid grid-cols-4 gap-4'>
                {
                    posts.map((post) =>
                        <div key={post.id} className='border border-gray-300 m-2 p-3'>
                            <h2 className='font-bold'>{post.title}</h2>
                            <p>{post.body}</p>
                            <Link href={`/posts/${post.id}`}>Details</Link>
                        </div>
                    )
                }
            </div>
        </div>

    )
}
