import React, { useRef, useState } from 'react';

const Selfie = () => {
  const videoRef = useRef(null);
  const [streaming, setStreaming] = useState(false);

  const startCamera = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ video: true });
    videoRef.current.srcObject = stream;
    setStreaming(true);
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Selfie & Effects</h2>
      {!streaming ? (
        <button onClick={startCamera} className="bg-silver text-black px-4 py-2 rounded">
          Start Camera
        </button>
      ) : (
        <video ref={videoRef} autoPlay className="w-full rounded shadow" />
      )}
      <p className="mt-4 text-sm">Snapchat-style effects will be added soon with AI integration.</p>
    </div>
  );
};

export default Selfie;
