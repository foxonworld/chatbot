import React, { useRef, useState } from 'react';
import ChatbotIcon from "./components/ChatbotIcon";
import ChatForm from "./components/ChatForm";
import ChatMessage from "./components/ChatMessage";

const App = () => {

  const [chatHistory, setChatHistory] = useState([]);
  
  const generateBotResponse = async (history) => {
    const updateHistory=(text)=>{
      setChatHistory(prev => [...prev.filter(msg => msg.text !== "Thingking..."),{role: "model", text}])
    
    }
    // Format lichsu chat api 
    history = history.map(({ role, text }) => ({ role, parts: [{ text }] }));
  
    const requestOptions = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contents: history })


    }

    try {
      const response = await fetch(import.meta.env.VITE_API_URL, requestOptions);
      const data = await response.json();

      
      if (!response.ok) throw new Error(data.error?.message || "Something went wrong!");
      
      const apiResponseText = data.candidates[0].content.parts[0].text
  .replace(/\*\*(.*?)\*\*/g, "$1")
  .trim();

updateHistory(apiResponseText);

      
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="container">
      <div className="chatbot-popup">
        {/* HEARDER CHATBOT */}
        <div className="chatbot-header">
          <div className="header-info">
            <ChatbotIcon />
            <h2 className="logo-text">Chatbot</h2>
          </div>
          <button className="material-symbols-outlined">
            keyboard_double_arrow_down
          </button>
        </div>
        {/* BODY CHATBOT */}
        <div className="chatbot-body">
          <div className="message chatbot-message">
            <ChatbotIcon />
            <p className="message-text">Hello, how can I help you today?</p>
          </div>
          {/* render lich su chat */}
          {chatHistory.map((chat, index) => (
            <ChatMessage key={index} chat={chat} />
          ))}
        </div>
        {/* FOOTER CHATBOT */}
        <div className="chatbot-footer">
          <ChatForm 
            chatHistory={chatHistory} 
            setChatHistory={setChatHistory} 
            generateBotReponse={generateBotResponse}
          />
        </div>
      </div>
    </div>
  );
};

export default App;
