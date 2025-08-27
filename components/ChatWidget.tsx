import React, { useState, useEffect, useRef, useCallback } from 'react';
import { GoogleGenAI, Chat } from '@google/genai';
import { marked } from 'marked';
import DOMPurify from 'dompurify';
import { useTranslation } from '../context/i18n';
import { ChatBubbleIcon } from './icons/ChatBubbleIcon';
import { CloseIcon } from './icons/CloseIcon';
import { SendIcon } from './icons/SendIcon';
import { BotIcon } from './icons/BotIcon';
import { mockProducts } from '../data/products';

interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}

export const ChatWidget: React.FC = () => {
    const { t, getLocalized } = useTranslation();
    const [isOpen, setIsOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [input, setInput] = useState('');
    const chatSessionRef = useRef<Chat | null>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    useEffect(() => {
        if (isOpen) {
            const productNames = mockProducts.filter(p => !p.isArchived).map(p => getLocalized(p.name)).join(', ');
            const systemInstruction = `You are a friendly and intelligent shopping assistant for 'BBKshop', an online fashion store. Your goal is to provide a delightful and helpful chat experience.
- Your tone should be conversational, warm, and encouraging.
- You have access to the following product list: ${productNames}. Use this list to answer questions about available products.
- You can answer questions about product details (price, description, stock), suggest items, give fashion advice, and help users navigate the site.
- If asked about something you don't know, be honest and say you don't have that information.
- Keep your answers concise and easy to read. Use markdown for formatting like lists or bold text when it improves readability.
- Do not invent products that are not on the list.
- The user is already on the website, so you don't need to provide links unless asked.
- Start the conversation with a friendly greeting if the message history is empty.`;
            
            try {
                if (!chatSessionRef.current) {
                    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });
                    const chat = ai.chats.create({
                        model: 'gemini-2.5-flash',
                        config: { systemInstruction },
                    });
                    chatSessionRef.current = chat;
                    setMessages([{ role: 'model', content: t('chatWidget.greeting') }]);
                }
            } catch (e) {
                console.error("Failed to initialize Gemini Chat", e);
                setMessages([{ role: 'model', content: t('chatWidget.error.initialization') }]);
            }
        }
    }, [isOpen, t, getLocalized]);
    
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isLoading]);

    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
            const scrollHeight = textareaRef.current.scrollHeight;
            textareaRef.current.style.height = `${scrollHeight}px`;
        }
    }, [input]);

    const handleSendMessage = useCallback(async () => {
        if (!input.trim() || isLoading || !chatSessionRef.current) return;
        
        const text = input;
        setInput('');
        setIsLoading(true);

        const userMessage: ChatMessage = { role: 'user', content: text };
        setMessages(prev => [...prev, userMessage]);

        try {
            const stream = await chatSessionRef.current.sendMessageStream({ message: text });
            
            let firstChunk = true;
            for await (const chunk of stream) {
                const chunkText = chunk.text;
                if (firstChunk) {
                    setMessages(prev => [...prev, { role: 'model', content: chunkText }]);
                    firstChunk = false;
                } else {
                    setMessages(prev => {
                        const newMessages = [...prev];
                        const lastMessage = newMessages[newMessages.length - 1];
                        if (lastMessage.role === 'model') {
                            lastMessage.content += chunkText;
                        }
                        return newMessages;
                    });
                }
            }
        } catch (error) {
            console.error("Error sending message:", error);
            setMessages(prev => [...prev, { role: 'model', content: t('voice.apiError') }]);
        } finally {
            setIsLoading(false);
        }
    }, [input, isLoading, t]);
    
    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
        }
    };
    
    const renderMessageContent = (content: string) => {
        const rawMarkup = marked.parse(content);
        // Ensure rawMarkup is a string before passing to sanitize
        const sanitizedMarkup = DOMPurify.sanitize(String(rawMarkup));
        return { __html: sanitizedMarkup };
    };

    return (
        <>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="fixed bottom-6 right-6 bg-orange-500 text-white w-16 h-16 rounded-full shadow-lg flex items-center justify-center transform hover:scale-110 transition-transform z-40"
                aria-label={t('chatWidget.title')}
            >
                {isOpen ? <CloseIcon className="w-8 h-8"/> : <ChatBubbleIcon className="w-8 h-8"/>}
            </button>
            
            {isOpen && (
                <div className="fixed bottom-24 right-6 w-full max-w-sm h-[70vh] max-h-[500px] bg-white rounded-2xl shadow-2xl flex flex-col z-40 transition-opacity duration-300 animate-fade-in">
                    <header className="bg-orange-500 text-white p-4 rounded-t-2xl flex justify-between items-center">
                        <h3 className="text-lg font-bold">{t('chatWidget.title')}</h3>
                        <button onClick={() => setIsOpen(false)} aria-label={t('product.close')}>
                            <CloseIcon className="w-6 h-6"/>
                        </button>
                    </header>

                    <main className="flex-1 p-4 overflow-y-auto bg-gray-50 space-y-4">
                        {messages.map((msg, index) => (
                            <div key={index} className={`flex items-end gap-2 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                {msg.role === 'model' && <BotIcon className="w-8 h-8 p-1.5 rounded-full bg-gray-200 text-gray-600 self-start flex-shrink-0" />}
                                <div className={`max-w-[80%] rounded-2xl p-3 text-sm prose ${msg.role === 'user' ? 'bg-orange-500 text-white rounded-br-none' : 'bg-gray-200 text-gray-800 rounded-bl-none'}`}
                                     dangerouslySetInnerHTML={renderMessageContent(msg.content)}
                                />
                            </div>
                        ))}
                        {isLoading && (
                             <div className="flex items-end gap-2 justify-start">
                                <BotIcon className="w-8 h-8 p-1.5 rounded-full bg-gray-200 text-gray-600 self-start flex-shrink-0" />
                                <div className="bg-gray-200 text-gray-800 rounded-2xl rounded-bl-none p-3 text-sm">
                                    <div className="flex items-center gap-1">
                                        <span className="w-2 h-2 bg-gray-400 rounded-full animate-pulse"></span>
                                        <span className="w-2 h-2 bg-gray-400 rounded-full animate-pulse [animation-delay:0.2s]"></span>
                                        <span className="w-2 h-2 bg-gray-400 rounded-full animate-pulse [animation-delay:0.4s]"></span>
                                    </div>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </main>

                    <footer className="p-3 border-t border-gray-200 bg-white rounded-b-2xl">
                        <div className="flex items-start gap-2">
                            <textarea
                                ref={textareaRef}
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={handleKeyDown}
                                placeholder={t('chatWidget.placeholder')}
                                rows={1}
                                className="flex-1 w-full bg-transparent p-2 text-sm focus:outline-none resize-none"
                                disabled={isLoading}
                            />
                            <button 
                                onClick={handleSendMessage} 
                                disabled={isLoading || !input.trim()}
                                className="p-2 text-orange-500 rounded-full hover:bg-orange-100 disabled:text-gray-400 disabled:hover:bg-transparent transition-colors"
                                aria-label={t('chatWidget.send')}
                            >
                                <SendIcon className="w-6 h-6"/>
                            </button>
                        </div>
                    </footer>
                </div>
            )}
        </>
    );
};
