import { useEffect, useState } from 'react';

const options = [
  {
    id: 'mp4',
    title: 'Video',
  },
  {
    id: 'mp3',
    title: 'Audio',
  },
];

export default function App() {
  const [url, setUrl] = useState('https://x.com/kysanagisa/status/2123423383170044171');
  const [format, setFormat] = useState('mp4');
  const [status, setStatus] = useState(null);
  const [isDownloading, setIsDownloading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('http://localhost:4000/api/status');
        const result = await response.json();
        setStatus(result.data);
        if (!result.data) {
          setIsDownloading(false);
        }
      } catch (error) {
        console.error('Fetch error:', error);
      }
    };

    // Fetch immediately when component mounts
    fetchData();

    // Fetch every 30 seconds
    const interval = setInterval(fetchData, 1000);

    // Cleanup when component unmounts
    return () => clearInterval(interval);
  }, [isDownloading]);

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
    setIsDownloading(true);
    try {
      const response = await fetch(`http://localhost:4000/api/download?type=${format}&url=${url}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Server error');
      }
    } catch (err: any) {
      console.log(err);
    }
  };

  const validDomain = ['youtube.com/watch', 'tiktok.com', 'x.com', 'instagram.com/reels'];

  const isValidUrl = validDomain.some((domain) => url.includes(domain));

  if (!isValidUrl) {
    return (
      <div
        className=" text-white"
        style={{
          width: '350px',
        }}
      >
        <div className="w-1/4 bg-black p-2">
          <p className="text-center">Navigate to a YouTube video page to download.</p>
        </div>
      </div>
    );
  }

  return (
    <div
      className="text-white"
      style={{
        width: '350px',
      }}
    >
      <div className="bg-black p-8">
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

        {status !== null && <p className="pt-2">Download on progress {status}</p>}

        <button disabled={status !== null} onClick={handleDownload} className="bg-red-500 rounded-sm w-full mt-4 p-3 cursor-pointer hover:bg-red-600 disabled:bg-red-300 disabled:cursor-default">
          Download
        </button>
      </div>
    </div>
  );
}
