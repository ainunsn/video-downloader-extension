import { useEffect, useState } from 'react';

const options = [
  {
    id: 'video',
    title: 'Video',
  },
  {
    id: 'audio',
    title: 'Audio',
  },
];

export default function App() {
  const [url, setUrl] = useState('hello');
  const [format, setFormat] = useState('video');
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [message, setMessage] = useState('');

  useEffect(() => {
    // Query the active Chrome tab
    if (typeof chrome !== 'undefined' && chrome.tabs) {
      chrome.tabs.query({ active: true, currentWindow: true }, (tabs: any) => {
        const currentUrl = tabs[0]?.url || '';
        setUrl(currentUrl);
      });
    }
  }, []);

  const handleDownload = async () => {
    setStatus('loading');
    setMessage('Downloading to your Downloads folder...');

    // try {
    //   const response = await fetch('http://localhost:4000/download', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify({ url, format }),
    //   });

    //   const data = await response.json();

    //   if (!response.ok) {
    //     throw new Error(data.error || 'Server error');
    //   }

    //   setStatus('success');
    //   setMessage(data.message);
    // } catch (err: any) {
    //   setStatus('error');
    //   setMessage(err.message || 'Ensure local server is running on port 4000.');
    // }
  };

  const isYouTubeVideo = url.includes('youtube.com/watch');

  if (isYouTubeVideo) {
    return (
      <div className="flex h-screen justify-center items-center text-white p-2">
        <div className="w-1/4 bg-black rounded-md p-2">
          <p className="text-center">Navigate to a YouTube video page to download.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen justify-center items-center text-white p-2">
      <div className="w-1/4 bg-black rounded-md p-8">
        <h2 className="text-xl font-bold mb-4">Choose Format</h2>
        <div className="space-y-3">
          {options.map((option) => {
            const active = format === option.id;

            return (
              <label
                key={option.id}
                className={`
                group flex cursor-pointer items-center gap-4
                rounded-2xl border-2 p-4
                transition-all duration-200
                ${active ? ' bg-gray-50 shadow-md shadow-gray-100' : 'border-gray-200 bg-white hover:border-black hover:bg-gray-50'}
              `}
              >
                <input type="radio" name="plan" value={option.id} checked={active} onChange={() => setFormat(option.id)} className="sr-only" />

                <span
                  className={`
                  flex h-5 w-5 shrink-0 items-center
                  justify-center rounded-full border-2
                  transition-all
                  ${active ? 'border-black' : 'border-gray-300 group-hover:border-black'}
                `}
                >
                  {active && <span className="h-2.5 w-2.5 rounded-full bg-black" />}
                </span>

                <span className="min-w-0 flex-1">
                  <span className="block font-semibold text-gray-900">{option.title}</span>
                </span>
              </label>
            );
          })}
        </div>

        <button disabled={status === 'loading'} onClick={handleDownload} className="bg-red-500 rounded-sm w-full mt-4 p-3 cursor-pointer hover:bg-red-600 disabled:bg-red-300 disabled:cursor-default">
          Download
        </button>
      </div>
    </div>
  );
}
