import React, { useRef } from 'react';

const ChatForm = ({chatHistory, setChatHistory,generateBotReponse }) => {
    const inputRef = useRef();

    const handleFormSubmit = (e) => {
        e.preventDefault();
        const userMessage = inputRef.current.value.trim();
        if (!userMessage) return;
        inputRef.current.value = "";

        // cu phap /image de tao anh
        if (userMessage.toLowerCase().startsWith("/image")) {
            const prompt = userMessage.replace(/^\/image\s*/i, "").trim();

            if (!prompt) {
                setChatHistory((history) => [
                    ...history,
                    { role: "user", text: userMessage },
                    { role: "model", text: " /image mô tả hình ảnh" }
                ]);
                return;
            }

            const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}`;
            setChatHistory((history) => [
                ...history,
                { role: "user", text: userMessage },
                { role: "model", text: url }
            ]);
            return;
        }

        setChatHistory((history) => [...history, { role:"user", text: userMessage }]);

        setTimeout(()  =>  setChatHistory((history) => [...history, { role:"model", text: "Thingking..." }]), 600);

        generateBotReponse([...chatHistory, { role:"user", text: userMessage }]);
       
    };

    const handleInsertImageCommand = () => {
        if (inputRef.current) {
          inputRef.current.value = "/image ";
          inputRef.current.focus();
        }
        
        setChatHistory((history) => [
          ...history,
          { role: "model", text: "I’m ready to generate an AI image for you, please enter your image description." }
        ]);
      };
    return (
        <form action="#" className="chatbot-form" onSubmit={handleFormSubmit}>
         <button className="imgbutton"
        type="button"
        onClick={handleInsertImageCommand}
        title="“Click to generate an image from your description.”"
      >
        IMG
      </button>
            <input 
                ref={inputRef}
                type="text"
                placeholder="Type your message here..."
                className="message-input" 
                required
            />
            <button className="material-symbols-outlined">
                send
            </button>
          
        </form>
    );
};

export default ChatForm;

