import React, { useState, useEffect } from 'react';
import { ChevronDown, ChevronUp, User, Mail, Phone } from 'lucide-react';
import PostList from './PostList';

const UserCard = ({ user }) => {
  const [showPosts, setShowPosts] = useState(false);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (showPosts && posts.length === 0) {
      setLoading(true);
      fetch(`https://jsonplaceholder.typicode.com/users/${user.id}/posts`)
        .then(response => response.json())
        .then(data => {
          setPosts(data);
          setLoading(false);
        })
        .catch(error => {
          console.error('Error fetching posts:', error);
          setLoading(false);
        });
    }
  }, [showPosts, user.id, posts.length]);

  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-3">
            <User className="w-5 h-5 text-indigo-600" />
            <h3 className="text-xl font-bold text-gray-800">{user.name}</h3>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2 text-gray-600">
              <Mail className="w-4 h-4" />
              <span>{user.email}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <Phone className="w-4 h-4" />
              <span>{user.phone}</span>
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={() => setShowPosts(!showPosts)}
        className="mt-4 w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
      >
        {showPosts ? (
          <>
            Hide Posts <ChevronUp className="w-4 h-4" />
          </>
        ) : (
          <>
            Show Posts <ChevronDown className="w-4 h-4" />
          </>
        )}
      </button>

      {showPosts && (
        loading ? (
          <div className="mt-4 text-center py-8 text-gray-500">
            Loading posts...
          </div>
        ) : (
          <PostList posts={posts} />
        )
      )}
    </div>
  );
};

export default UserCard;
