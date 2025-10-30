import React from 'react';

const PostItem = ({ post }) => {
  return (
    <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
      <h4 className="font-semibold text-gray-800 mb-2 capitalize">{post.title}</h4>
      <p className="text-gray-600 text-sm">{post.body}</p>
    </div>
  );
};

export default PostItem;
