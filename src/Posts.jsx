import React, { useEffect, useState } from 'react'

function Posts() {

    const [posts, setPosts] = useState([]);

    useEffect(()=>{
        fetch('https://instagram-clone-bhl6.onrender.com/posts')
        .then((data) => data.json())
        .then((data => setPosts(data)))
        .catch(err => console.log(err))
    }, []);


  return (
    <div className='d-flex justify-content-center' >
        {posts.length > 0 ? (
            <div>
               {posts.map((post)=>(
                <div className='my-4' key={post.id}>
                     <div className='d-flex align-items-center gap-2'>
                        <img className='dp rounded-circle' src={post.user.profile_pic} alt="Profile pic" />
                        <h5>{post.user.username}</h5>
                     </div>
                     <img className='image' src={post.image} alt="Post" />
                     <div className='post-icons'>
                        <i className="bi bi-heart"></i>
                        <i className="bi bi-chat"></i>
                        <i className="bi bi-send"></i>
                     </div>
                     <div>
                        <b>{post.likes} Likes</b>
                     </div>
                     <p>{post.caption}</p>
                </div>
               ))}
            </div>
        ):(
            <div>
                Loading Posts
            </div>    
        )}
    </div>
  )
}

export default Posts;