import React, { useState, useEffect } from 'react'
import axios from 'axios'

const Feed = () => {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    axios.get("http://localhost:3000/posts")
      .then((response) => {
        console.log(response.data);
        setPosts(response.data);
      })
      .catch((error) => {
        console.error("Error fetching posts:", error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <section className='feed'>
      {loading ? (
        <div className='feed-empty'>Loading posts...</div>
      ) : posts.length > 0 ? (
        posts.map((post) => (
          <div key={post._id} className='post'>
            <img src={post.image} alt={post.caption} />
            <div className='post-content'>
              <p>{post.caption}</p>
              <div className='post-meta'>
                <span>❤️ Like</span>
                <span>💬 Comment</span>
                <span>↗️ Share</span>
              </div>
            </div>
          </div>
        ))
      ) : (
        <h1 className='feed-empty'>📸 No posts yet. Be the first to post!</h1>
      )}
    </section>
  );
};

export default Feed;