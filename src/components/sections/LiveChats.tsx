import { MessageSquare, Clock, User, MoreVertical, Send } from 'lucide-react';
import { useState } from 'react';

export default function LiveChats() {
  const [selectedChat, setSelectedChat] = useState(0);
  const [message, setMessage] = useState('');

  const chats = [
    {
      id: 1,
      customer: 'John Smith',
      status: 'active',
      waitTime: '2m 15s',
      lastMessage: 'I need help with my recent order',
      unread: 2,
      priority: 'high'
    },
    {
      id: 2,
      customer: 'Emma Wilson',
      status: 'active',
      waitTime: '1m 30s',
      lastMessage: 'The payment failed, can you help?',
      unread: 1,
      priority: 'medium'
    },
    {
      id: 3,
      customer: 'Michael Brown',
      status: 'waiting',
      waitTime: '5m 45s',
      lastMessage: 'Hello, is anyone there?',
      unread: 3,
      priority: 'low'
    },
    {
      id: 4,
      customer: 'Sarah Davis',
      status: 'active',
      waitTime: '30s',
      lastMessage: 'Thank you for your help!',
      unread: 0,
      priority: 'medium'
    },
    {
      id: 5,
      customer: 'David Johnson',
      status: 'waiting',
      waitTime: '8m 12s',
      lastMessage: 'I have a question about billing',
      unread: 2,
      priority: 'high'
    }
  ];

  const messages = [
    { sender: 'customer', text: 'Hi, I need help with my recent order #12345', time: '10:30 AM' },
    { sender: 'agent', text: 'Hello John! I\'d be happy to help you with your order. Let me look that up for you.', time: '10:31 AM' },
    { sender: 'customer', text: 'Thank you! The order was placed yesterday but I haven\'t received any confirmation email.', time: '10:32 AM' },
    { sender: 'agent', text: 'I can see your order here. It looks like there was an issue with the email delivery. Let me resend that confirmation to you right now.', time: '10:33 AM' },
    { sender: 'customer', text: 'That would be great, thank you!', time: '10:34 AM' }
  ];

  return (
    <div className="h-full flex">
      {/* Chat List */}
      <div className="w-1/3 bg-surface border-r border-border">
        <div className="p-4 border-b border-border">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-text">Live Chats</h2>
            <span className="bg-primary text-white px-2 py-1 rounded-full text-xs font-medium">
              {chats.filter(chat => chat.status === 'active').length} Active
            </span>
          </div>
          
          <div className="flex space-x-2">
            <button 
              className="px-3 py-1 bg-primary text-white rounded-lg text-sm font-medium"
              data-name="all-chats-filter"
              data-description="Show all chat conversations"
            >
              All ({chats.length})
            </button>
            <button 
              className="px-3 py-1 bg-accent text-text rounded-lg text-sm font-medium"
              data-name="waiting-chats-filter"
              data-description="Show only waiting chat conversations"
            >
              Waiting ({chats.filter(chat => chat.status === 'waiting').length})
            </button>
          </div>
        </div>

        <div className="overflow-y-auto">
          {chats.map((chat, index) => (
            <div
              key={chat.id}
              onClick={() => setSelectedChat(index)}
              className={`p-4 border-b border-border cursor-pointer hover:bg-accent transition-colors ${
                selectedChat === index ? 'bg-accent border-l-4 border-l-primary' : ''
              }`}
              data-name={`chat-item-${chat.id}`}
              data-description={`Select chat conversation with ${chat.customer}`}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                    <User className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-medium text-text">{chat.customer}</h3>
                    <div className="flex items-center space-x-2">
                      <span className={`w-2 h-2 rounded-full ${
                        chat.status === 'active' ? 'bg-green-500' : 'bg-yellow-500'
                      }`}></span>
                      <span className="text-xs text-textSecondary capitalize">{chat.status}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center space-x-1 mb-1">
                    <Clock className="w-3 h-3 text-textSecondary" />
                    <span className="text-xs text-textSecondary">{chat.waitTime}</span>
                  </div>
                  {chat.unread > 0 && (
                    <span className="bg-error text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      {chat.unread}
                    </span>
                  )}
                </div>
              </div>
              <p className="text-sm text-textSecondary truncate">{chat.lastMessage}</p>
              <div className="flex items-center justify-between mt-2">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  chat.priority === 'high' ? 'bg-red-100 text-red-800' :
                  chat.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-green-100 text-green-800'
                }`}>
                  {chat.priority} priority
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Chat Window */}
      <div className="flex-1 flex flex-col">
        <div className="p-4 border-b border-border bg-surface">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <User className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-medium text-text">{chats[selectedChat]?.customer}</h3>
                <div className="flex items-center space-x-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  <span className="text-sm text-textSecondary">Online • Typing...</span>
                </div>
              </div>
            </div>
            <button 
              className="p-2 text-textSecondary hover:text-text hover:bg-accent rounded-lg"
              data-name="chat-options-button"
              data-description="Access chat options and settings"
            >
              <MoreVertical className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`flex ${msg.sender === 'agent' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                msg.sender === 'agent' 
                  ? 'bg-primary text-white' 
                  : 'bg-surface border border-border text-text'
              }`}>
                <p className="text-sm">{msg.text}</p>
                <p className={`text-xs mt-1 ${
                  msg.sender === 'agent' ? 'text-white/70' : 'text-textSecondary'
                }`}>
                  {msg.time}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 border-t border-border bg-surface">
          <div className="flex space-x-2">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type your message..."
              className="flex-1 px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              data-name="chat-message-input"
              data-description="Type a message to send to the customer"
            />
            <button 
              className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors flex items-center space-x-2"
              data-name="send-message-button"
              data-description="Send the typed message to the customer"
            >
              <Send className="w-4 h-4" />
              <span>Send</span>
            </button>
          </div>
          
          <div className="flex items-center space-x-4 mt-2">
            <button 
              className="text-sm text-textSecondary hover:text-text"
              data-name="escalate-chat-button"
              data-description="Escalate this chat to a supervisor"
            >
              Escalate
            </button>
            <button 
              className="text-sm text-textSecondary hover:text-text"
              data-name="transfer-chat-button"
              data-description="Transfer this chat to another agent"
            >
              Transfer
            </button>
            <button 
              className="text-sm text-textSecondary hover:text-text"
              data-name="end-chat-button"
              data-description="End this chat conversation"
            >
              End Chat
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
