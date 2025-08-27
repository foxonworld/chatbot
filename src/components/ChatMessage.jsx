import React from 'react'
import ChatbotIcon from './ChatbotIcon'

const ChatMessage = ({ chat }) => {
  const messageClass = `message ${chat.role === 'model' ? 'chatbot-message' : 'user-message'}`;
  const isImage = typeof chat.text === 'string' && chat.text.includes('image.pollinations.ai/prompt/');
  return (
    <div className={messageClass}>
      {chat.role === 'model' && <ChatbotIcon />}
      {isImage ? (
        <img src={chat.text} alt="Generated image" className="message-image" style={{maxWidth: '85%', borderRadius: '8px'}} />
      ) : (
        <p className="message-text">{chat.text}</p>
      )}
    </div>
  )
}

export default ChatMessage