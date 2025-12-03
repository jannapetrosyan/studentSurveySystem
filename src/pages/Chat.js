import React, { useState, useEffect, useRef } from 'react';
import { Send, Phone, Video, MoreVertical, Search, Users, MessageCircle, Smile } from 'lucide-react';
import './Chat.css';
import { useLanguage } from '../contexts/LanguageContext';

const Chat = () => {
  const {t} = useLanguage();
  const [selectedChat, setSelectedChat] = useState(1);
  const [message, setMessage] = useState('');
  const [chats, setChats] = useState([]);
  const [messages, setMessages] = useState([]);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    const mockChats = [
      {
        id: 1,
        name: t('chat.botName'),
        lastMessage: t('chat.last_message1'),
        time: "1 min ago",
        unread: 2,
        online: true,
        avatar: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=50&h=50&fit=crop&crop=face",
        type: "bot"
      },
      {
        id: 2,
        name: t('chat.universityAdmin'),
        lastMessage: t('chat.last_message2'),
        time: "5 min ago",
        unread: 1,
        online: true,
        avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=50&h=50&fit=crop&crop=face",
        type: "university"
      },
      {
        id: 3,
        name: t('chat.librarySupport'),
        lastMessage:  t('chat.last_message3'),
        time: "3 hours ago",
        unread: 1,
        online: true,
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face",
        type: "support"
      }
    ];

    const mockMessages = {
      1: [
        { id: 1, sender: t('chat.botName'), message: t('chat.bot_msg1'), time: "10:30 AM", isOwn: false },
        { id: 2, sender: "You", message: t('chat.bot_msg2'), time: "10:32 AM", isOwn: true },
        { id: 3, sender: t('chat.botName'), message: t('chat.bot_msg3'), time: "10:33 AM", isOwn: false },
        { id: 4, sender: "You", message: t('chat.bot_msg4'), time: "10:35 AM", isOwn: true },
        { id: 5, sender: t('chat.botName'), message: t('chat.bot_msg5'), time: "10:36 AM", isOwn: false }
      ],
      2: [
        { id: 1, sender: t('chat.universityAdmin'), message: t('chat.uni_msg1'), time: "9:15 AM", isOwn: false },
        { id: 2, sender: "You", message:  t('chat.uni_msg2'), time: "9:20 AM", isOwn: true },
        { id: 3, sender: t('chat.universityAdmin'), message: t('chat.uni_msg3'), time: "9:22 AM", isOwn: false },
        { id: 4, sender: "You", message: t('chat.uni_msg4'), time: "9:25 AM", isOwn: true },
        { id: 5, sender: t('chat.universityAdmin'), message: t('chat.uni_msg5'), time: "9:27 AM", isOwn: false }
      ],
      3: [
        { id: 1, sender: t('chat.librarySupport'), message: t('chat.lib_msg1'), time: "8:30 AM", isOwn: false },
        { id: 2, sender: "You", message: t('chat.lib_msg2'), time: "8:35 AM", isOwn: true },
        { id: 3, sender:t('chat.librarySupport'), message: t('chat.lib_msg3'), time: "8:37 AM", isOwn: false },
        { id: 4, sender: "You", message: t('chat.lib_msg4'), time: "8:40 AM", isOwn: true },
        { id: 5, sender:t('chat.librarySupport'), message:t('chat.lib_msg5'), time: "8:42 AM", isOwn: false }
      ]
    };

    setChats(mockChats);
    setMessages(mockMessages[selectedChat] || []);
  }, [selectedChat]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSendMessage = () => {
    if (message.trim()) {
      const newMessage = {
        id: Date.now(),
        sender: "You",
        message: message.trim(),
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isOwn: true
      };

      setMessages(prev => [...prev, newMessage]);
      setMessage('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const selectedChatData = chats.find(chat => chat.id === selectedChat);

  return (
    <div className="chat">
      <div className="chat-container">
        <div className="chat-sidebar">
          <div className="sidebar-header">
            <h2>{t('chat.messages')}</h2>
            <div className="header-actions">
              <button className="action-btn">
                <Search size={20} />
              </button>
              <button className="action-btn">
                <MoreVertical size={20} />
              </button>
            </div>
          </div>

          <div className="chat-list">
            {chats.map(chat => (
              <div
                key={chat.id}
                className={`chat-item ${selectedChat === chat.id ? 'active' : ''}`}
                onClick={() => setSelectedChat(chat.id)}
              >
                <div className="chat-avatar">
                  <img src={chat.avatar} alt={chat.name} />
                  {chat.online && <div className="online-indicator"></div>}
                </div>
                <div className="chat-info">
                  <div className="chat-name">
                    {chat.name}
                    {chat.type === 'bot' && <span className="chat-badge bot">🤖</span>}
                    {chat.type === 'university' && <span className="chat-badge university">🏛️</span>}
                    {chat.type === 'support' && <span className="chat-badge support">📚</span>}
                  </div>
                  <div className="chat-preview">{chat.lastMessage}</div>
                </div>
                <div className="chat-meta">
                  <div className="chat-time">{chat.time}</div>
                  {chat.unread > 0 && (
                    <div className="unread-badge">{chat.unread}</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="chat-main">
          {selectedChatData ? (
            <>
              <div className="chat-header">
                <div className="chat-user">
                  <div className="chat-avatar">
                    <img src={selectedChatData.avatar} alt={selectedChatData.name} />
                    {selectedChatData.online && <div className="online-indicator"></div>}
                  </div>
                  <div className="user-info">
                    <h3>{selectedChatData.name}</h3>
                    <span className="user-status">
                      {selectedChatData.online ? 'Online' : 'Offline'}
                    </span>
                  </div>
                </div>
                <div className="chat-actions">
                  <button className="action-btn">
                    <Phone size={20} />
                  </button>
                  <button className="action-btn">
                    <Video size={20} />
                  </button>
                  <button className="action-btn">
                    <MoreVertical size={20} />
                  </button>
                </div>
              </div>

              <div className="messages-container">
                <div className="messages">
                  {messages.map(msg => (
                    <div key={msg.id} className={`message ${msg.isOwn ? 'own' : 'other'}`}>
                      <div className="message-content">
                        <div className="message-text">{msg.message}</div>
                        <div className="message-time">{msg.time}</div>
                      </div>
                    </div>
                  ))}
                  <div ref={messagesEndRef} />
                </div>
              </div>

              <div className="message-input">
                <button className="input-btn">
                  <Smile size={20} />
                </button>
                <input
                  type="text"
                  placeholder="Type a message..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className="message-field"
                />
                <button 
                  onClick={handleSendMessage}
                  className="send-btn"
                  disabled={!message.trim()}
                >
                  <Send size={20} />
                </button>
              </div>
            </>
          ) : (
            <div className="no-chat-selected">
              <MessageCircle size={64} />
              <h3>{t('chat.chatUnavailable')}</h3>
              <p>{t('chat.chatUnavailableDesc')}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Chat;
