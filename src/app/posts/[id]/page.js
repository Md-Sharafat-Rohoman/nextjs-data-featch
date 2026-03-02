import React from 'react'

export async function getSinglePost(id){
    const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
    return res.json();
}



export default async function SinglePost({params}) {
    const postParams = await params;
    const id = postParams.id;

    const post = await getSinglePost(id);
    console.log(post)
    
  return (
    <div className='border border-gray-300 p-4 max-w-2xl mx-auto rounded-lg'>
        <p className='font-bold'>{post.title}</p>
        <p className=''>{post.body}</p>
    </div>
  )
}
