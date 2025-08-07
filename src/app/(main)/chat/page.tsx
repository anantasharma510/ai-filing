'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Send,
  ArrowLeft,
  MoreVertical,
  MessageCircle,
  Sparkles,
  Trash2,
  Image as ImageIcon,
  Video,
  Coins,
  Eye,
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { toast } from 'sonner';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'character';
  timestamp: Date;
  image?: string;
  isImageRequest?: boolean;
}

interface ChatSession {
  id: string;
  characterId: string;
  characterName: string;
  characterImage: string;
  characterType: 'realistic' | 'fantasy';
  lastMessage: string;
  lastMessageTime: Date | string;
  unreadCount: number;
  messages: Message[];
  unblurredImages?: string[];
}

interface RoleplaySession {
  id: string;
  characterId: string;
  characterName: string;
  characterImage: string;
  characterType: 'realistic' | 'fantasy';
  lastMessage: string;
  lastMessageTime: Date | string;
  unreadCount: number;
  messages: Message[];
  unblurredImages?: string[];
}

type ChatMode = 'chat' | 'roleplay';

export default function ChatPage() {
  const [chatSessions, setChatSessions] = useState<ChatSession[]>([]);
  const [roleplaySessions, setRoleplaySessions] = useState<RoleplaySession[]>(
    []
  );
  const [currentChatId, setCurrentChatId] = useState<string>('');
  const [currentRoleplayId, setCurrentRoleplayId] = useState<string>('');
  const [newMessage, setNewMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [loading, setLoading] = useState(true);
  const [activeMode, setActiveMode] = useState<ChatMode>('chat');
  const [imageCost, setImageCost] = useState(50);
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);
  const [unblurredImages, setUnblurredImages] = useState<Set<string>>(
    new Set()
  );
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const currentChat = chatSessions.find((chat) => chat.id === currentChatId);
  const currentRoleplay = roleplaySessions.find(
    (roleplay) => roleplay.id === currentRoleplayId
  );
  const currentMessages =
    activeMode === 'chat'
      ? currentChat?.messages || []
      : currentRoleplay?.messages || [];
  const currentSession = activeMode === 'chat' ? currentChat : currentRoleplay;

  // Fetch image cost from config and load unblurred images
  useEffect(() => {
    const fetchImageCost = async () => {
      try {
        const response = await fetch('/api/config-settings/chat-costs');
        if (response.ok) {
          const data = await response.json();
          setImageCost(data.unlockSingleChatImageCost || 50);
        }
      } catch (error) {
        console.error('Error fetching image cost:', error);
        setImageCost(50); // Default fallback
      }
    };

    const loadUnblurredImages = () => {
      if (currentSession) {
        const sessionData =
          activeMode === 'chat' ? currentChat : currentRoleplay;
        if (sessionData?.unblurredImages) {
          setUnblurredImages(new Set(sessionData.unblurredImages));
        }
      }
    };

    fetchImageCost();
    loadUnblurredImages();
  }, [currentSession, activeMode, currentChat, currentRoleplay]);

  console.log(loading);

  // Fetch chats and roleplays from database
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch chats
        const chatResponse = await fetch('/api/chat/user-chats');
        if (chatResponse.ok) {
          const chatData = await chatResponse.json();
          const chatsWithDates = chatData.chats.map(
            (chat: {
              lastMessageTime: string;
              messages: { timestamp: string }[];
            }) => ({
              ...chat,
              lastMessageTime: new Date(chat.lastMessageTime),
              messages: chat.messages.map((message: { timestamp: string }) => ({
                ...message,
                timestamp: new Date(message.timestamp),
              })),
            })
          );
          setChatSessions(chatsWithDates);
          if (chatsWithDates.length > 0 && !currentChatId) {
            setCurrentChatId(chatsWithDates[0].id);
          }
        }

        // Fetch roleplays
        const roleplayResponse = await fetch('/api/roleplay/user-roleplays');
        if (roleplayResponse.ok) {
          const roleplayData = await roleplayResponse.json();
          const roleplaysWithDates = roleplayData.roleplays.map(
            (roleplay: {
              lastMessageTime: string;
              messages: { timestamp: string }[];
            }) => ({
              ...roleplay,
              lastMessageTime: new Date(roleplay.lastMessageTime),
              messages: roleplay.messages.map(
                (message: { timestamp: string }) => ({
                  ...message,
                  timestamp: new Date(message.timestamp),
                })
              ),
            })
          );
          setRoleplaySessions(roleplaysWithDates);
          if (roleplaysWithDates.length > 0 && !currentRoleplayId) {
            setCurrentRoleplayId(roleplaysWithDates[0].id);
          }
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [currentMessages]);

  const handleUnblurImage = async (imageUrl: string) => {
    try {
      // Update local state
      setUnblurredImages((prev) => new Set([...prev, imageUrl]));

      // Save to database
      const endpoint =
        activeMode === 'chat'
          ? '/api/chat/update-unblurred'
          : '/api/roleplay/update-unblurred';

      const body =
        activeMode === 'chat'
          ? { chatId: currentChatId, imageUrl }
          : { roleplayId: currentRoleplayId, imageUrl };

      await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
      });

      toast.success('Image unblurred!');
    } catch (error) {
      console.error('Error saving unblurred image:', error);
      toast.error('Failed to save unblurred state');
    }
  };

  const handleAskPicture = async () => {
    if (!currentSession) return;

    setIsGeneratingImage(true);

    try {
      const endpoint =
        activeMode === 'chat'
          ? '/api/chat/request-image'
          : '/api/roleplay/request-image';

      const body =
        activeMode === 'chat'
          ? { chatId: currentChatId }
          : { roleplayId: currentRoleplayId };

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
      });

      if (response.ok) {
        const data = await response.json();
        const imageMessage = {
          ...data.message,
          timestamp: new Date(data.message.timestamp),
        };

        // Update messages in the current session
        if (activeMode === 'chat') {
          setChatSessions((prev) =>
            prev.map((chat) =>
              chat.id === currentChatId
                ? {
                    ...chat,
                    messages: [...chat.messages, imageMessage],
                    lastMessage: data.chat.lastMessage,
                    lastMessageTime: new Date(data.chat.lastMessageTime),
                  }
                : chat
            )
          );
        } else {
          setRoleplaySessions((prev) =>
            prev.map((roleplay) =>
              roleplay.id === currentRoleplayId
                ? {
                    ...roleplay,
                    messages: [...roleplay.messages, imageMessage],
                    lastMessage: data.chat.lastMessage,
                    lastMessageTime: new Date(data.chat.lastMessageTime),
                  }
                : roleplay
            )
          );
        }
      } else {
        console.error('Failed to request image');
      }
    } catch (error) {
      console.error('Error generating image:', error);
    } finally {
      setIsGeneratingImage(false);
    }
  };

  const handleSendMessage = async () => {
    if (!newMessage.trim() || !currentSession) return;

    const messageText = newMessage;
    setNewMessage('');
    setIsTyping(true);

    try {
      const endpoint =
        activeMode === 'chat'
          ? '/api/chat/send-message'
          : '/api/roleplay/send-message';
      const body =
        activeMode === 'chat'
          ? { chatId: currentChatId, message: messageText }
          : { roleplayId: currentRoleplayId, message: messageText };

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
      });

      if (response.ok) {
        const data = await response.json();
        const updatedMessages = data[
          activeMode === 'chat' ? 'chat' : 'roleplay'
        ].messages.map((message: { timestamp: string }) => ({
          ...message,
          timestamp: new Date(message.timestamp),
        }));

        if (activeMode === 'chat') {
          setChatSessions((prev) =>
            prev.map((chat) =>
              chat.id === currentChatId
                ? {
                    ...chat,
                    messages: updatedMessages,
                    lastMessage: data.chat.lastMessage,
                    lastMessageTime: new Date(data.chat.lastMessageTime),
                    unreadCount: data.chat.unreadCount,
                  }
                : chat
            )
          );
        } else {
          setRoleplaySessions((prev) =>
            prev.map((roleplay) =>
              roleplay.id === currentRoleplayId
                ? {
                    ...roleplay,
                    messages: updatedMessages,
                    lastMessage: data.roleplay.lastMessage,
                    lastMessageTime: new Date(data.roleplay.lastMessageTime),
                    unreadCount: data.roleplay.unreadCount,
                  }
                : roleplay
            )
          );
        }
      } else {
        const errorData = await response.json();
        toast.error(errorData.error || 'Failed to send message');
        setNewMessage(messageText);
      }
    } catch (error) {
      console.error('Error sending message:', error);
      toast.error('Failed to send message');
      setNewMessage(messageText);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleChatSelect = (chatId: string) => {
    if (activeMode === 'chat') {
      setCurrentChatId(chatId);
      setChatSessions((prev) =>
        prev.map((chat) =>
          chat.id === chatId ? { ...chat, unreadCount: 0 } : chat
        )
      );
    } else {
      setCurrentRoleplayId(chatId);
      setRoleplaySessions((prev) =>
        prev.map((roleplay) =>
          roleplay.id === chatId ? { ...roleplay, unreadCount: 0 } : roleplay
        )
      );
    }
  };

  const handleModeChange = (mode: ChatMode) => {
    setActiveMode(mode);
    // Select first session of the new mode
    if (mode === 'chat' && chatSessions.length > 0) {
      setCurrentChatId(chatSessions[0].id);
    } else if (mode === 'roleplay' && roleplaySessions.length > 0) {
      setCurrentRoleplayId(roleplaySessions[0].id);
    }
  };

  const formatTime = (date: Date | string) => {
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    const now = new Date();
    const diffInHours = (now.getTime() - dateObj.getTime()) / (1000 * 60 * 60);

    if (diffInHours < 1) {
      return (
        Math.floor((now.getTime() - dateObj.getTime()) / (1000 * 60)) + 'm'
      );
    } else if (diffInHours < 24) {
      return Math.floor(diffInHours) + 'h';
    } else {
      return Math.floor(diffInHours / 24) + 'd';
    }
  };

  const [showSidebar, setShowSidebar] = useState(false);

  const sessions = activeMode === 'chat' ? chatSessions : roleplaySessions;

  // Delete chat functionality
  const handleDeleteChat = async () => {
    if (!currentSession) return;

    try {
      const endpoint =
        activeMode === 'chat' ? '/api/chat/delete' : '/api/roleplay/delete';
      const body =
        activeMode === 'chat'
          ? { chatId: currentChatId }
          : { roleplayId: currentRoleplayId };

      const response = await fetch(endpoint, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
      });

      if (response.ok) {
        // Remove the current session from the list
        if (activeMode === 'chat') {
          setChatSessions((prev) =>
            prev.filter((chat) => chat.id !== currentChatId)
          );
          // Select the first remaining chat or clear selection
          const remainingChats = chatSessions.filter(
            (chat) => chat.id !== currentChatId
          );
          setCurrentChatId(
            remainingChats.length > 0 ? remainingChats[0].id : ''
          );
        } else {
          setRoleplaySessions((prev) =>
            prev.filter((roleplay) => roleplay.id !== currentRoleplayId)
          );
          // Select the first remaining roleplay or clear selection
          const remainingRoleplays = roleplaySessions.filter(
            (roleplay) => roleplay.id !== currentRoleplayId
          );
          setCurrentRoleplayId(
            remainingRoleplays.length > 0 ? remainingRoleplays[0].id : ''
          );
        }

        toast.success('Chat deleted successfully');
      } else {
        const errorData = await response.json();
        toast.error(errorData.error || 'Failed to delete chat');
      }
    } catch (error) {
      console.error('Error deleting chat:', error);
      toast.error('Failed to delete chat');
    }
  };

  return (
    <div className='h-screen pt-20 flex relative'>
      {/* Background Image with Overlay */}
      <div
        className='absolute inset-0 bg-cover bg-center bg-no-repeat'
        style={{
          backgroundImage: 'url(/homepage1.png)',
        }}
      />
      <div className='absolute inset-0 bg-black/60' />

      {/* Content Container */}
      <div className='relative z-10 flex w-full h-full'>
        {/* Mobile Overlay */}
        {showSidebar && (
          <div
            className='fixed inset-0 bg-black/50 z-10 lg:hidden'
            onClick={() => setShowSidebar(false)}
          />
        )}

        {/* Sidebar - Chat/Roleplay Sessions */}
        <div
          className={`${
            showSidebar ? 'translate-x-0' : '-translate-x-full'
          } lg:translate-x-0 transition-transform duration-300 ease-in-out lg:transition-none fixed lg:relative z-20 lg:z-auto w-80 lg:w-80 h-full bg-prshade/90 backdrop-blur-sm border-r border-prshade/30 flex flex-col`}
        >
          {/* Sidebar Header */}
          <div className='p-4 border-b border-prshade/30'>
            <div className='flex items-center justify-between mb-4'>
              <h2 className='text-white font-bold text-lg'>Conversations</h2>
              <div className='flex items-center space-x-2'>
                <Button
                  size='icon'
                  className='text-white hover:bg-prprimary/20 w-8 h-8 bg-transparent border-0 lg:hidden'
                  onClick={() => setShowSidebar(false)}
                >
                  <ArrowLeft size={16} />
                </Button>
              </div>
            </div>

            {/* Mode Tabs */}
            <div className='flex bg-prprimary/20 rounded-lg p-1'>
              <button
                onClick={() => handleModeChange('chat')}
                className={`flex-1 flex items-center justify-center space-x-2 py-2 px-3 rounded-md text-sm font-medium transition-all duration-200 ${
                  activeMode === 'chat'
                    ? 'bg-purple-500 text-white shadow-sm'
                    : 'text-white/70 hover:text-white hover:bg-prprimary/30'
                }`}
              >
                <MessageCircle size={16} />
                <span>Chat</span>
              </button>
              <button
                onClick={() => handleModeChange('roleplay')}
                className={`flex-1 flex items-center justify-center space-x-2 py-2 px-3 rounded-md text-sm font-medium transition-all duration-200 ${
                  activeMode === 'roleplay'
                    ? 'bg-orange-500 text-white shadow-sm'
                    : 'text-white/70 hover:text-white hover:bg-prprimary/30'
                }`}
              >
                <Sparkles size={16} />
                <span>Roleplay</span>
              </button>
            </div>
          </div>

          {/* Sessions List */}
          <div className='flex-1 overflow-hidden'>
            <ScrollArea className='h-full'>
              <div className='p-2 pb-4'>
                {sessions.length > 0 ? (
                  sessions.map((session) => (
                    <div
                      key={session.id}
                      onClick={() => {
                        handleChatSelect(session.id);
                        setShowSidebar(false);
                      }}
                      className={`p-3 rounded-lg cursor-pointer transition-all duration-200 mb-2 ${
                        (activeMode === 'chat'
                          ? currentChatId
                          : currentRoleplayId) === session.id
                          ? activeMode === 'chat'
                            ? 'bg-purple-500/20 border border-purple-400/30'
                            : 'bg-orange-500/20 border border-orange-400/30'
                          : 'hover:bg-prprimary/20'
                      }`}
                    >
                      <div className='flex items-center space-x-3'>
                        <div className='relative flex-shrink-0'>
                          <Image
                            src={session.characterImage}
                            alt={session.characterName}
                            width={48}
                            height={48}
                            className='rounded-full object-cover'
                          />
                          {session.unreadCount > 0 && (
                            <div className='absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center'>
                              {session.unreadCount}
                            </div>
                          )}
                        </div>
                        <div className='flex-1 min-w-0'>
                          <div className='flex items-center justify-between'>
                            <h3 className='text-white font-semibold text-sm truncate'>
                              {session.characterName}
                            </h3>
                            <span className='text-white/50 text-xs flex-shrink-0 ml-2'>
                              {formatTime(session.lastMessageTime)}
                            </span>
                          </div>
                          <p className='text-white/70 text-xs truncate mt-1'>
                            {session.lastMessage}
                          </p>
                          <div className='flex items-center mt-1'>
                            <div
                              className={`w-2 h-2 rounded-full flex-shrink-0 ${
                                session.characterType === 'fantasy'
                                  ? 'bg-purple-400'
                                  : 'bg-blue-400'
                              }`}
                            />
                            <span className='text-white/50 text-xs ml-1 capitalize truncate'>
                              {session.characterType}
                            </span>
                            <span className='text-white/50 text-xs ml-2 flex-shrink-0'>
                              {activeMode === 'roleplay' ? '🎭' : '💬'}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  /* Empty State */
                  <div className='flex flex-col items-center justify-center py-8 text-center px-4'>
                    <div
                      className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 ${
                        activeMode === 'chat'
                          ? 'bg-gradient-to-r from-purple-400/20 to-purple-600/20'
                          : 'bg-gradient-to-r from-orange-400/20 to-orange-600/20'
                      }`}
                    >
                      {activeMode === 'roleplay' ? (
                        <Sparkles className='w-8 h-8 text-orange-400' />
                      ) : (
                        <MessageCircle className='w-8 h-8 text-purple-400' />
                      )}
                    </div>
                    <h3 className='text-white font-semibold text-lg mb-2'>
                      No {activeMode === 'roleplay' ? 'roleplay' : ''}{' '}
                      conversations yet
                    </h3>
                    <p className='text-white/70 text-sm mb-4'>
                      {activeMode === 'roleplay'
                        ? 'Start roleplaying with characters to see your roleplay sessions here'
                        : 'Start chatting with characters to see your conversations here'}
                    </p>
                    <Link
                      href={
                        activeMode === 'roleplay'
                          ? '/roleplay'
                          : '/my-characters'
                      }
                    >
                      <Button
                        className={`px-4 py-2 rounded-lg text-sm ${
                          activeMode === 'roleplay'
                            ? 'bg-gradient-to-r from-orange-400 to-orange-600 hover:from-orange-500 hover:to-orange-700'
                            : 'bg-gradient-to-r from-purple-400 to-purple-600 hover:from-purple-500 hover:to-purple-700'
                        } text-white`}
                      >
                        Browse Characters
                      </Button>
                    </Link>
                  </div>
                )}
              </div>
            </ScrollArea>
          </div>
        </div>

        {/* Main Chat Area */}
        <div className='flex-1 flex flex-col'>
          {/* Chat Header */}
          <div className='bg-prshade/80 backdrop-blur-sm border-b border-prshade/20 px-4 py-3 flex items-center justify-between'>
            <div className='flex items-center space-x-3'>
              <Button
                size='icon'
                className='text-white hover:bg-prprimary/20 w-8 h-8 bg-transparent border-0 lg:hidden'
                onClick={() => setShowSidebar(true)}
              >
                {activeMode === 'roleplay' ? (
                  <Sparkles size={18} />
                ) : (
                  <MessageCircle size={18} />
                )}
              </Button>
              <Link href='/'>
                <Button
                  size='icon'
                  className='text-white hover:bg-prprimary/20 w-8 h-8 bg-transparent border-0'
                >
                  <ArrowLeft size={18} />
                </Button>
              </Link>
              {currentSession && (
                <>
                  <Image
                    src={currentSession.characterImage}
                    alt={currentSession.characterName}
                    width={40}
                    height={40}
                    className='rounded-full object-cover'
                  />
                  <div>
                    <h2 className='text-white font-semibold text-base'>
                      {currentSession.characterName}
                    </h2>
                    <p className='text-white/60 text-sm'>
                      {isTyping
                        ? 'Typing...'
                        : activeMode === 'roleplay'
                        ? 'Roleplaying'
                        : 'Online'}
                    </p>
                  </div>
                </>
              )}
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  size='icon'
                  className='text-white hover:bg-prprimary/20 w-8 h-8 bg-transparent border-0'
                >
                  <MoreVertical size={18} />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align='end'
                className='bg-prshade/95 backdrop-blur-sm border border-prshade/30'
              >
                <DropdownMenuItem
                  onClick={handleDeleteChat}
                  className='text-red-400 hover:text-red-300 hover:bg-red-500/20 cursor-pointer focus:bg-red-500/20 focus:text-red-300'
                >
                  <Trash2 size={16} className='mr-2' />
                  Delete Chat
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Messages Area */}
          <div className='flex-1 overflow-y-auto p-3 lg:p-4'>
            {currentSession ? (
              <div className='space-y-3 lg:space-y-4'>
                {currentMessages.length > 0 ? (
                  <>
                    {currentMessages.map((message) => (
                      <div
                        key={message.id}
                        className={`flex ${
                          message.sender === 'user'
                            ? 'justify-end'
                            : 'justify-start'
                        }`}
                      >
                        <div
                          className={`max-w-[280px] sm:max-w-xs lg:max-w-md px-3 lg:px-4 py-2 lg:py-3 rounded-2xl backdrop-blur-sm ${
                            message.sender === 'user'
                              ? activeMode === 'roleplay'
                                ? 'bg-gradient-to-r from-orange-400/90 to-orange-600/90 text-white'
                                : 'bg-gradient-to-r from-purple-400/90 to-purple-600/90 text-white'
                              : 'bg-prshade/80 text-white border border-prshade/30'
                          }`}
                        >
                          {message.image ? (
                            <div className='relative'>
                              <Image
                                src={message.image}
                                alt={message.text}
                                width={200}
                                height={200}
                                className='rounded-lg object-cover w-full'
                                style={{
                                  filter: unblurredImages.has(message.image)
                                    ? 'none'
                                    : 'blur(8px)',
                                }}
                              />
                              {!unblurredImages.has(message.image) && (
                                <div className='absolute inset-0 flex items-center justify-center'>
                                  <div className='bg-black/50 backdrop-blur-sm rounded-lg p-3 text-center'>
                                    <div className='flex items-center justify-center space-x-2 mb-2'>
                                      <Coins className='w-4 h-4 text-yellow-400' />
                                      <span className='text-white text-sm font-medium'>
                                        {imageCost} coins
                                      </span>
                                    </div>
                                    <Button
                                      onClick={() =>
                                        handleUnblurImage(message.image!)
                                      }
                                      className='bg-gradient-to-r from-purple-400 to-purple-600 hover:from-purple-500 hover:to-purple-700 text-white px-3 py-1 text-xs rounded-lg'
                                    >
                                      <Eye className='w-3 h-3 mr-1' />
                                      Unlock Image
                                    </Button>
                                  </div>
                                </div>
                              )}
                            </div>
                          ) : (
                            <p className='text-xs lg:text-sm'>{message.text}</p>
                          )}
                          <p
                            className={`text-[10px] lg:text-xs mt-1 ${
                              message.sender === 'user'
                                ? 'text-white/70'
                                : 'text-white/50'
                            }`}
                          >
                            {message.timestamp.toLocaleTimeString([], {
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                          </p>
                        </div>
                      </div>
                    ))}

                    {/* Typing Indicator */}
                    {isTyping && (
                      <div className='flex justify-start'>
                        <div className='bg-prshade/80 backdrop-blur-sm text-white border border-prshade/30 px-3 lg:px-4 py-2 lg:py-3 rounded-2xl'>
                          <div className='flex space-x-1'>
                            <div className='w-1.5 h-1.5 lg:w-2 lg:h-2 bg-white/60 rounded-full animate-bounce'></div>
                            <div
                              className='w-1.5 h-1.5 lg:w-2 lg:h-2 bg-white/60 rounded-full animate-bounce'
                              style={{ animationDelay: '0.1s' }}
                            ></div>
                            <div
                              className='w-1.5 h-1.5 lg:w-2 lg:h-2 bg-white/60 rounded-full animate-bounce'
                              style={{ animationDelay: '0.2s' }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    )}
                  </>
                ) : (
                  /* Empty State for Messages */
                  <div className='flex flex-col items-center justify-center h-full text-center'>
                    <div className='bg-prshade/60 backdrop-blur-sm rounded-2xl p-6 lg:p-8 border border-prshade/30 max-w-md'>
                      <div
                        className={`w-16 h-16 lg:w-20 lg:h-20 rounded-full flex items-center justify-center mx-auto mb-4 ${
                          activeMode === 'chat'
                            ? 'bg-gradient-to-r from-purple-400/20 to-purple-600/20'
                            : 'bg-gradient-to-r from-orange-400/20 to-orange-600/20'
                        }`}
                      >
                        {activeMode === 'roleplay' ? (
                          <Sparkles className='w-8 h-8 lg:w-10 lg:h-10 text-orange-400' />
                        ) : (
                          <MessageCircle className='w-8 h-8 lg:w-10 lg:h-10 text-purple-400' />
                        )}
                      </div>
                      <h3 className='text-white font-semibold text-lg lg:text-xl mb-2'>
                        Start{' '}
                        {activeMode === 'roleplay'
                          ? 'roleplaying'
                          : 'a conversation'}
                      </h3>
                      <p className='text-white/70 text-sm lg:text-base'>
                        {activeMode === 'roleplay'
                          ? `${
                              activeMode === 'roleplay' ? 'Roleplay' : 'Chat'
                            } with ${
                              currentSession.characterName
                            } to begin your ${
                              activeMode === 'roleplay'
                                ? 'roleplay session'
                                : 'conversation'
                            }. Your messages will appear here.`
                          : `Chat with ${currentSession.characterName} to begin your conversation. Your messages will appear here.`}
                      </p>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />

                {/* Floating Action Buttons */}
                {currentMessages.length > 0 && (
                  <div className='flex justify-center mt-4 space-x-3'>
                    <Button
                      onClick={handleAskPicture}
                      disabled={isGeneratingImage}
                      className='bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 text-white rounded-lg px-4 py-2 flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-200 space-x-2'
                      title='Ask for picture'
                    >
                      {isGeneratingImage ? (
                        <div className='w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin' />
                      ) : (
                        <ImageIcon size={16} />
                      )}
                      <span className='text-sm font-medium'>
                        {isGeneratingImage ? 'Sending...' : 'Ask Picture'}
                      </span>
                    </Button>
                    <Button
                      onClick={() =>
                        toast.info('Ask Video feature coming soon!')
                      }
                      className='bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 text-white rounded-lg px-4 py-2 flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-200 space-x-2'
                      title='Ask for video'
                    >
                      <Video size={16} />
                      <span className='text-sm font-medium'>Ask Video</span>
                    </Button>
                  </div>
                )}
              </div>
            ) : (
              /* Empty State when no session is selected */
              <div className='flex flex-col items-center justify-center h-full text-center'>
                <div className='bg-prshade/60 backdrop-blur-sm rounded-2xl p-6 lg:p-8 border border-prshade/30 max-w-md'>
                  <div
                    className={`w-16 h-16 lg:w-20 lg:h-20 rounded-full flex items-center justify-center mx-auto mb-4 ${
                      activeMode === 'chat'
                        ? 'bg-gradient-to-r from-purple-400/20 to-purple-600/20'
                        : 'bg-gradient-to-r from-orange-400/20 to-orange-600/20'
                    }`}
                  >
                    {activeMode === 'roleplay' ? (
                      <Sparkles className='w-8 h-8 lg:w-10 lg:h-10 text-orange-400' />
                    ) : (
                      <MessageCircle className='w-8 h-8 lg:w-10 lg:h-10 text-purple-400' />
                    )}
                  </div>
                  <h3 className='text-white font-semibold text-lg lg:text-xl mb-2'>
                    Select a{' '}
                    {activeMode === 'roleplay'
                      ? 'roleplay session'
                      : 'conversation'}
                  </h3>
                  <p className='text-white/70 text-sm lg:text-base'>
                    Choose a{' '}
                    {activeMode === 'roleplay'
                      ? 'roleplay session'
                      : 'conversation'}{' '}
                    from the sidebar to start{' '}
                    {activeMode === 'roleplay' ? 'roleplaying' : 'chatting'}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Message Input */}
          {currentSession && (
            <div className='bg-prshade/80 backdrop-blur-sm border-t border-prshade/20 p-3 lg:p-4'>
              <div className='flex space-x-2 lg:space-x-3'>
                <div className='flex-1 relative'>
                  <textarea
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder={
                      activeMode === 'roleplay'
                        ? 'Type your roleplay message...'
                        : 'Type your message...'
                    }
                    className='w-full bg-prprimary/80 backdrop-blur-sm border border-prshade/30 rounded-xl px-3 lg:px-4 py-2 lg:py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500/50 resize-none text-xs lg:text-sm'
                    rows={1}
                    style={{ minHeight: '40px', maxHeight: '120px' }}
                  />
                </div>

                <Button
                  onClick={handleSendMessage}
                  disabled={!newMessage.trim() || isTyping}
                  className={`${
                    activeMode === 'roleplay'
                      ? 'bg-gradient-to-r from-orange-400 to-orange-600 hover:from-orange-500 hover:to-orange-700'
                      : 'bg-gradient-to-r from-purple-400 to-purple-600 hover:from-purple-500 hover:to-purple-700'
                  } text-white px-3 lg:px-4 py-2 lg:py-3 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed w-10 h-10 lg:w-12 lg:h-12 flex items-center justify-center`}
                >
                  <Send size={16} className='lg:hidden' />
                  <Send size={20} className='hidden lg:block' />
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
