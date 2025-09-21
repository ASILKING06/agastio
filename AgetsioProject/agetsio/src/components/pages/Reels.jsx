import React from 'react';

const reelsData = [
  {
    id: 1,
    username: 'creative_user',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    likes: 120,
    comments: 15,
    isFollowing: false,
  },
];

const Reels = () => {
  return (
    <div className="p-6 space-y-6">
      <h2 className="text-2xl font-bold">Reels Feed</h2>
      {reelsData.map((reel) => (
        <div key={reel.id} className="bg-gray-800 p-4 rounded shadow">
          <video controls className="w-full mb-2 rounded">
            <source src={reel.videoUrl} type="video/mp4" />
          </video>
          <div className="flex justify-between items-center text-sm">
            <span>@{reel.username}</span>
            <div className="space-x-4">
              <span>❤️ {reel.likes}</span>
              <span>💬 {reel.comments}</span>
              <button className="bg-silver text-black px-2 py-1 rounded">
                {reel.isFollowing ? 'Following' : 'Follow'}
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Reels;
