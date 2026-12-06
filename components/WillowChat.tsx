import React, { useState, useEffect, useRef, Fragment } from 'react';
import { X, Send, MessageCircle, Leaf, Maximize2, Minimize2 } from 'lucide-react';
import { willowKnowledge } from '../willowKnowledge';

const URL_REGEX = /(https?:\/\/[^\s\)\"\']+)/g;

function MessageText({ text, isUser }: { text: string; isUser: boolean }) {
  const parts = text.split(URL_REGEX);
  return (
    <p className="text-sm whitespace-pre-wrap break-words">
      {parts.map((part, i) =>
        URL_REGEX.test(part) ? (
          <a
            key={i}
            href={part}
            target="_blank"
            rel="noopener noreferrer"
            className={`underline break-all ${isUser ? 'text-emerald-200 hover:text-white' : 'text-emerald-700 hover:text-emerald-900'}`}
          >
            {part}
          </a>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        )
      )}
    </p>
  );
}

interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

const WillowChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Focus input when chat opens
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  // Initialize with welcome message
  useEffect(() => {
    if (messages.length === 0) {
      setMessages([{
        role: 'assistant',
        content: "Hello! I'm Willow 🌿\n\nI'm your guide to Parkinson's Park and the wider Aireborough area. Here's what I can help you with:\n\n🌳 Parkinson's Park\nHistory, ecology, geology, events, how to visit, volunteering, and the Friends Group (FOPP)\n\n🏘️ Aireborough History\nStories and history from Guiseley, Yeadon, Rawdon, Carlton, Hawksworth, and Esholt — including the textile industry, local landmarks, notable people, and community life across the centuries\n\n📖 Local Heritage\nThe Aireborough Historical Society, Roman roads, Viking place names, industrial heritage, and more\n\nWhat would you like to know?",
        timestamp: new Date()
      }]);
    }
  }, []);

  const sendMessage = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      role: 'user',
      content: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

      if (!apiKey) {
        throw new Error('Gemini API key not configured. Please check your .env file.');
      }

      // Build conversation history for context
      const conversationHistory = messages
        .slice(-6) // Keep last 6 messages for context (3 exchanges)
        .map(msg => ({
          role: msg.role === 'user' ? 'user' : 'model',
          parts: [{ text: msg.content }]
        }));

      // Add current user message
      conversationHistory.push({
        role: 'user',
        parts: [{ text: input }]
      });

      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            contents: conversationHistory,
            systemInstruction: {
              parts: [{ text: willowKnowledge }]
            },
            generationConfig: {
              temperature: 0.7,
              topK: 40,
              topP: 0.95,
              maxOutputTokens: 2048,
            },
            safetySettings: [
              {
                category: 'HARM_CATEGORY_HARASSMENT',
                threshold: 'BLOCK_MEDIUM_AND_ABOVE'
              },
              {
                category: 'HARM_CATEGORY_HATE_SPEECH',
                threshold: 'BLOCK_MEDIUM_AND_ABOVE'
              },
              {
                category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
                threshold: 'BLOCK_MEDIUM_AND_ABOVE'
              },
              {
                category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
                threshold: 'BLOCK_MEDIUM_AND_ABOVE'
              }
            ]
          })
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error?.message || 'Failed to get response from Willow');
      }

      const data = await response.json();
      // Newer models may split a reply into several parts (and include thought parts); keep only the answer text
      const parts: { text?: string; thought?: boolean }[] = data.candidates?.[0]?.content?.parts ?? [];
      const replyText = parts.filter(p => p.text && !p.thought).map(p => p.text).join('').trim();
      if (!replyText) {
        throw new Error('Willow did not return an answer.');
      }
      const assistantMessage: Message = {
        role: 'assistant',
        content: replyText,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Error calling Gemini API:', error);
      const errorMessage: Message = {
        role: 'assistant',
        content: `I apologize, but I'm having trouble connecting right now. ${error instanceof Error ? error.message : 'Please try again later.'} If the problem persists, please contact parkinsonspark@gmail.com.`,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <>
      {/* Chat Toggle Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 bg-emerald-700 hover:bg-emerald-800 text-white rounded-full p-4 shadow-lg transition-all hover:scale-110 z-40 flex items-center gap-2"
          aria-label="Chat with Willow"
        >
          <MessageCircle className="w-6 h-6" />
          <span className="font-semibold pr-2">Chat with Willow</span>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className={`fixed bg-white rounded-2xl shadow-2xl flex flex-col z-40 border border-stone-200 transition-all duration-300 ${
          isExpanded
            ? 'bottom-4 right-4 w-[min(720px,95vw)] h-[85vh]'
            : 'bottom-6 right-6 w-96 h-[600px]'
        }`}>
          {/* Header */}
          <div className="bg-emerald-700 text-white p-4 rounded-t-2xl flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-emerald-600 p-2 rounded-full">
                <Leaf className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold">Willow</h3>
                <p className="text-xs text-emerald-100">Park Guide Assistant</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsExpanded(e => !e)}
                className="text-white hover:text-emerald-100 transition-colors"
                aria-label={isExpanded ? 'Collapse chat' : 'Expand chat'}
                title={isExpanded ? 'Collapse' : 'Expand'}
              >
                {isExpanded ? <Minimize2 className="w-5 h-5" /> : <Maximize2 className="w-5 h-5" />}
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white hover:text-emerald-100 transition-colors"
                aria-label="Close chat"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-2 ${
                    message.role === 'user'
                      ? 'bg-emerald-700 text-white'
                      : 'bg-stone-100 text-stone-900'
                  }`}
                >
                  <MessageText text={message.content} isUser={message.role === 'user'} />
                  <p
                    className={`text-xs mt-1 ${
                      message.role === 'user' ? 'text-emerald-100' : 'text-stone-500'
                    }`}
                  >
                    {message.timestamp.toLocaleTimeString('en-GB', {
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </p>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-stone-100 text-stone-900 rounded-2xl px-4 py-2">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-stone-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                    <div className="w-2 h-2 bg-stone-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                    <div className="w-2 h-2 bg-stone-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-stone-200">
            <div className="flex gap-2">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me about the park..."
                className="flex-1 px-4 py-2 border border-stone-300 rounded-full outline-none focus:border-emerald-700 transition-colors"
                disabled={isLoading}
              />
              <button
                onClick={sendMessage}
                disabled={!input.trim() || isLoading}
                className="bg-emerald-700 hover:bg-emerald-800 disabled:bg-stone-300 disabled:cursor-not-allowed text-white p-2 rounded-full transition-colors"
                aria-label="Send message"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
            <p className="text-xs text-stone-500 mt-2 text-center">
              Powered by Google Gemini
            </p>
          </div>
        </div>
      )}
    </>
  );
};

export default WillowChat;
