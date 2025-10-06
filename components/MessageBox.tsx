
import React from 'react';
import { Message } from '../types';

interface MessageBoxProps {
  message: Message;
  isOwnMessage: boolean;
}

export const MessageBox: React.FC<MessageBoxProps> = ({ message, isOwnMessage }) => {
  const containerClasses = isOwnMessage
    ? 'message-container self-user'
    : 'message-container self-ai';

  return (
    <div className={containerClasses}>
      <div className="message-bubble">
        <p>{message.text}</p>
      </div>
    </div>
  );
};
