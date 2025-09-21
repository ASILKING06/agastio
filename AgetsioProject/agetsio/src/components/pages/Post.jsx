import React, { useState } from 'react';

const Post = () => {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="p-6">
      <button onClick={() => setShowModal(true)} className="bg-silver text-black px-4 py-2 rounded">
        Create Reel
      </button>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center">
          <div className="bg-white text-black p-6 rounded w-96">
            <h3 className="text-lg font-bold mb-2">Upload Reel</h3>
            <input type="file" accept="video/*" className="mb-4" />
            <textarea placeholder="Write something..." className="w-full p-2 border mb-4" />
            <button onClick={() => setShowModal(false)} className="bg-gray-800 text-white px-4 py-2 rounded">
              Post
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Post;
