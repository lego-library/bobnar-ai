
import React, { useState, useEffect, useCallback } from 'react';
import { Message, Sender } from './types';
import { getMessages, setMessages } from './state';
import { TrashIcon, PlusIcon, KebabIcon } from './components/Icons';

const EditorApp: React.FC = () => {
  const [editedMessages, setEditedMessages] = useState<Message[]>(getMessages);
  const [isDirty, setIsDirty] = useState(false);

  const handleStorageChange = useCallback(() => {
    setEditedMessages(getMessages());
    setIsDirty(false);
  }, []);

  useEffect(() => {
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [handleStorageChange]);

  const updateMessages = (newMessages: Message[]) => {
    setEditedMessages(newMessages);
    setIsDirty(true);
  };
  
  const handleMessageChange = (index: number, newText: string) => {
    const updatedMessages = [...editedMessages];
    updatedMessages[index].text = newText;
    updateMessages(updatedMessages);
  };
  
  const handleSenderChange = (index: number, newSender: Sender) => {
    const updatedMessages = [...editedMessages];
    updatedMessages[index].sender = newSender;
    updateMessages(updatedMessages);
  };

  const handleDeleteMessage = (index: number) => {
    const updatedMessages = editedMessages.filter((_, i) => i !== index);
    updateMessages(updatedMessages);
  };

  const handleAddMessage = () => {
    const newMessage: Message = {
      id: Date.now().toString(),
      text: 'New message...',
      sender: Sender.USER,
    };
    updateMessages([...editedMessages, newMessage]);
  };
  
  const handlePublish = () => {
    setMessages(editedMessages);
    setIsDirty(false);
  };
  
  const handleReset = () => {
    setEditedMessages(getMessages());
    setIsDirty(false);
  };

  return (
    <div className="editor-app-container">
      <header className="editor-header">
        <div className="header-content">
          <KebabIcon />
          <div>
            <h1>Kebab AI</h1>
            <p>Conversation Editor</p>
          </div>
        </div>
      </header>
      
      <main className="editor-main">
        {editedMessages.map((msg, index) => (
          <div key={msg.id} className="message-editor-item animate-fade-in">
            <div className="message-editor-item-header">
              <select 
                  value={msg.sender}
                  onChange={(e) => handleSenderChange(index, e.target.value as Sender)}
              >
                  <option value={Sender.USER}>User</option>
                  <option value={Sender.AI}>AI</option>
              </select>
              <button
                onClick={() => handleDeleteMessage(index)}
                className="delete-btn"
                aria-label="Delete message"
              >
                <TrashIcon />
              </button>
            </div>
            <textarea
              value={msg.text}
              onChange={(e) => handleMessageChange(index, e.target.value)}
              rows={3}
            />
          </div>
        ))}
        <button
          onClick={handleAddMessage}
          className="add-message-btn"
        >
          <PlusIcon />
          <span>Add Message</span>
        </button>
      </main>

      <footer className="editor-footer">
        <span className={`dirty-indicator ${isDirty ? 'visible' : ''}`}>Unpublished changes</span>
        <button
          onClick={handleReset}
          disabled={!isDirty}
          className="reset-btn"
        >
          Reset
        </button>
        <button
          onClick={handlePublish}
          disabled={!isDirty}
          className="publish-btn"
        >
          Publish Changes
        </button>
      </footer>
    </div>
  );
};

export default EditorApp;
