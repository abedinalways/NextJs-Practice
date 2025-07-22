import React from 'react';
import getPosts from '../lib/getPosts';
import Link from 'next/link';

const AllPosts = async() => {
  const posts =await getPosts();
  return (
    <div>
      <h1>All Posts are Here::</h1>
      <div>
        {posts.map((post, index) => (
          <div key={index}>
            <h2 className="border border-amber-200 p-4 mb-3 mx-10 rounded-2xl">
              <Link href={`/posts/${post.id}`} alt="">
                {post.title}
              </Link>
            </h2>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllPosts;