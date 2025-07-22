import getSinglePost from '@/app/lib/getSinglePost';
import React from 'react';

const postPage = async({ params }) => {
  const { id } = params;
  const post = await getSinglePost(id);
  return (
    <div className='mt-6 p-8 border'>
      <h2>{post.title}</h2>
      <hr />
      <p>{post.body}</p>
    </div>
  );
};

export default postPage;