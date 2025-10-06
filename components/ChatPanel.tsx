
import React, { useRef, useEffect } from 'react';
import { Message, Sender } from '../types';
import { MessageBox } from './MessageBox';
import { MessageInput } from './MessageInput';
import { ThinkingIndicator } from './ThinkingIndicator';

interface ChatPanelProps {
  messages: Message[];
  onSendMessage: (text: string) => void;
  isLoading: boolean;
}

export const ChatPanel: React.FC<ChatPanelProps> = ({
  messages,
  onSendMessage,
  isLoading,
}) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  return (
    <div className="chat-panel">
      <div className="messages-container">
        {messages.map((msg) => (
          <MessageBox
            key={msg.id}
            message={msg}
            isOwnMessage={msg.sender === Sender.USER}
          />
        ))}
        {isLoading && <ThinkingIndicator />}
        <div ref={messagesEndRef} />
      </div>
      <div className="input-area">
        <MessageInput
          onSendMessage={onSendMessage}
          disabled={isLoading}
        />
      </div>
    </div>
  );
};
