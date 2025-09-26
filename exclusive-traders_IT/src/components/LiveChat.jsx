import { useState } from 'react';

const LiveChat = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;
    
    const newMessage = { text: `You: ${inputMessage}`, isUser: true };
    setMessages([...messages, newMessage]);
    setInputMessage('');
    
    // Simulate bot response
    setTimeout(() => {
      const botMessage = { text: "Support: Thanks for your message! For detailed inquiries, please use our quote form.", isUser: false };
      setMessages(prev => [...prev, botMessage]);
    }, 1000);
  };

  return (
    <>
      <div 
        id="live-chat" 
        className="fixed bottom-5 right-5 bg-secondary text-dark py-4 px-5 rounded-full cursor-pointer shadow-neon z-50 transition-colors duration-300 hover:bg-accent"
        onClick={() => setIsChatOpen(!isChatOpen)}
      >
        <i className="fas fa-comment-dots mr-2"></i> Live Chat
      </div>
      
      {isChatOpen && (
        <div id="chat-window" className="fixed bottom-20 right-5 w-80 bg-white/5 rounded-xl p-4 shadow-neon backdrop-blur-sm z-50">
          <div id="chat-messages" className="max-h-48 overflow-y-auto mb-4">
            <p className="mb-2">Welcome to Exclusive Traders Support! How can we assist you?</p>
            {messages.map((message, index) => (
              <p key={index} className={`mb-2 ${message.isUser ? 'text-secondary' : ''}`}>{message.text}</p>
            ))}
          </div>
          <div className="flex gap-2">
            <input 
              type="text" 
              id="chat-input" 
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Type your message..." 
              className="flex-1 p-2 rounded-md border-none"
            />
            <button 
              id="chat-send" 
              onClick={handleSendMessage}
              className="bg-secondary text-dark py-2 px-4 rounded-md border-none cursor-pointer"
            >
              Send
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default LiveChat;