
import React, { useState, useCallback, useEffect } from 'react';
import { ChatPanel } from './components/ChatPanel';
import { Sender, Message } from './types';
import { KebabIcon } from './components/Icons';
import { GoogleGenAI } from "@google/genai";
import type { Content } from "@google/genai";
import { getMessages, setMessages } from './state';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const convertMessagesToGeminiHistory = (messages: Message[]): Content[] => {
  // If the first message is the initial greeting, don't include it in history for the AI.
  const history = messages[0]?.id === 'init' ? messages.slice(1) : messages;
  return history.map(msg => ({
    role: msg.sender === Sender.USER ? 'user' : 'model',
    parts: [{ text: msg.text }],
  }));
};

const App: React.FC = () => {
  const [messages, setLocalMessages] = useState<Message[]>(getMessages());
  const [isLoading, setIsLoading] = useState<boolean>(false);

  useEffect(() => {
    const handleStorageChange = () => {
      setLocalMessages(getMessages());
    };
    window.addEventListener('storage', handleStorageChange);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);


  const handleSendMessage = useCallback(async (text: string) => {
    if (text.trim() === '' || isLoading) return;

    const currentMessages = getMessages();

    const userMessage: Message = {
      id: Date.now().toString() + Sender.USER,
      text,
      sender: Sender.USER,
    };

    const updatedMessages = [...currentMessages, userMessage];
    setMessages(updatedMessages); // This writes to storage & notifies other tabs
    setIsLoading(true);

    try {
      const contents = convertMessagesToGeminiHistory(updatedMessages);

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: contents,
      });
      
      const aiMessage: Message = {
        id: Date.now().toString() + Sender.AI,
        text: response.text,
        sender: Sender.AI,
      };

      const finalMessages = [...updatedMessages, aiMessage];
      setMessages(finalMessages);

    } catch (error) {
      console.error("Error generating content:", error);
      let errorMessageText = "Sorry, I couldn't get a response. Please try again.";
      if (error instanceof Error && error.message.toLowerCase().includes('api key')) {
          errorMessageText = "There seems to be an issue with the API key. Please check if it's valid in your .env file and has the correct permissions.";
      }
      
      const errorMessage: Message = {
        id: Date.now().toString() + Sender.AI,
        text: errorMessageText,
        sender: Sender.AI,
      };
      
      const finalMessages = [...updatedMessages, errorMessage];
      setMessages(finalMessages);
    } finally {
      setIsLoading(false);
    }
  }, [isLoading]);

  const handleFooterDoubleClick = () => {
    alert('Conversation Data:\n\n' + JSON.stringify(messages, null, 2));
  };

  return (
    <div id="app-container">
      <header id="app-header">
        <div className="header-content">
            <KebabIcon />
            <div>
                <h1>Kebab AI</h1>
                <p>Chat View</p>
            </div>
        </div>
      </header>
      <main id="app-main">
        <div className="chat-wrapper">
          <ChatPanel
            messages={messages}
            onSendMessage={handleSendMessage}
            isLoading={isLoading}
          />
        </div>
      </main>
       <footer
        id="app-footer"
        onDoubleClick={handleFooterDoubleClick}
        title="Double-click to view conversation data"
      >
        Powered by Gemini
      </footer>
    </div>
  );
};

export default App;
