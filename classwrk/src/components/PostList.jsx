import React from 'react';
import PostItem from './Postitem.jsx';

const PostList = ({ posts }) => {
  return (
    <div className="mt-4 space-y-3 bg-gray-50 p-4 rounded-lg">
      <h3 className="font-semibold text-gray-700 mb-3">Posts ({posts.length})</h3>
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {posts.map(post => (
          <PostItem key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
};

export default PostList;
    