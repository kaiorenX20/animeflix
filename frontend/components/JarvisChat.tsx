import React, { useState } from 'react';

const JarvisChat: React.FC = () => {
  const [message, setMessage] = useState('');
  const [reply, setReply] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch(
        process.env.NEXT_PUBLIC_JARVIS_API_URL ||
          'http://localhost:3001/api/jarvis',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ message }),
        }
      );

      const data = await response.json();
      setReply(data.reply);
    } catch (error) {
      setReply(
        'My apologies, sir, but I seem to be experiencing some technical difficulties.'
      );
    }

    setIsLoading(false);
    setMessage('');
  };

  return (
    <div className="fixed bottom-4 right-4 w-96 rounded-lg bg-gray-800 p-4 text-white shadow-lg">
      <h2 className="mb-4 text-xl font-bold">Jarvis</h2>
      <div className="mb-4 h-64 overflow-y-auto rounded bg-gray-700 p-2">
        {reply && (
          <p>
            <strong>Jarvis:</strong> {reply}
          </p>
        )}
      </div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full rounded bg-gray-700 p-2"
          placeholder="Ask Jarvis..."
          disabled={isLoading}
        />
        <button
          type="submit"
          className="mt-2 w-full rounded bg-blue-600 p-2 hover:bg-blue-700"
          disabled={isLoading}
        >
          {isLoading ? 'Thinking...' : 'Send'}
        </button>
      </form>
    </div>
  );
};

export default JarvisChat;
