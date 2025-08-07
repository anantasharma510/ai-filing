'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Send,
  ArrowLeft,
  MoreVertical,
  MessageCircle,
  Plus,
  Sparkles,
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { toast } from 'sonner';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'character';
  timestamp: Date;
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
}

export default function RoleplayChatPage() {
  const [roleplaySessions, setRoleplaySessions] = useState<RoleplaySession[]>(
    []
  );
  const [currentRoleplayId, setCurrentRoleplayId] = useState<string>('');
  const [newMessage, setNewMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [loading, setLoading] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const currentRoleplay = roleplaySessions.find(
    (roleplay) => roleplay.id === currentRoleplayId
  );
  const currentMessages = currentRoleplay?.messages || [];

  console.log(loading);

  // Fetch roleplays from database
  useEffect(() => {
    const fetchRoleplays = async () => {
      try {
        const response = await fetch('/api/roleplay/user-roleplays');
        if (response.ok) {
          const data = await response.json();
          // Convert date strings to Date objects
          const roleplaysWithDates = data.roleplays.map(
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
          // Set first roleplay as current if available
          if (roleplaysWithDates.length > 0 && !currentRoleplayId) {
            setCurrentRoleplayId(roleplaysWithDates[0].id);
          }
        } else {
          console.error('Failed to fetch roleplays');
        }
      } catch (error) {
        console.error('Error fetching roleplays:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchRoleplays();
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [currentMessages]);

  const handleSendMessage = async () => {
    if (!newMessage.trim() || !currentRoleplay) return;

    const messageText = newMessage;
    setNewMessage('');
    setIsTyping(true);

    try {
      const response = await fetch('/api/roleplay/send-message', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          roleplayId: currentRoleplayId,
          message: messageText,
        }),
      });

      if (response.ok) {
        const data = await response.json();

        // Update the current roleplay's messages
        setRoleplaySessions((prev) =>
          prev.map((roleplay) =>
            roleplay.id === currentRoleplayId
              ? {
                  ...roleplay,
                  messages: data.roleplay.messages.map(
                    (message: { timestamp: string }) => ({
                      ...message,
                      timestamp: new Date(message.timestamp),
                    })
                  ),
                  lastMessage: data.roleplay.lastMessage,
                  lastMessageTime: new Date(data.roleplay.lastMessageTime),
                  unreadCount: data.roleplay.unreadCount,
                }
              : roleplay
          )
        );
      } else {
        const errorData = await response.json();
        toast.error(errorData.error || 'Failed to send message');
        // Revert the message input
        setNewMessage(messageText);
      }
    } catch (error) {
      console.error('Error sending message:', error);
      toast.error('Failed to send message');
      // Revert the message input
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

  const handleRoleplaySelect = (roleplayId: string) => {
    setCurrentRoleplayId(roleplayId);
    // Mark messages as read
    setRoleplaySessions((prev) =>
      prev.map((roleplay) =>
        roleplay.id === roleplayId ? { ...roleplay, unreadCount: 0 } : roleplay
      )
    );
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

        {/* Sidebar - Roleplay Sessions */}
        <div
          className={`${
            showSidebar ? 'translate-x-0' : '-translate-x-full'
          } lg:translate-x-0 transition-transform duration-300 ease-in-out lg:transition-none fixed lg:relative z-20 lg:z-auto w-80 lg:w-80 h-full bg-prshade/90 backdrop-blur-sm border-r border-prshade/30 flex flex-col`}
        >
          {/* Sidebar Header */}
          <div className='p-4 border-b border-prshade/30'>
            <div className='flex items-center justify-between mb-4'>
              <h2 className='text-white font-bold text-lg'>Roleplay</h2>
              <div className='flex items-center space-x-2'>
                <Button
                  size='icon'
                  className='text-white hover:bg-prprimary/20 w-8 h-8 bg-transparent border-0 lg:hidden'
                  onClick={() => setShowSidebar(false)}
                >
                  <ArrowLeft size={16} />
                </Button>
                <Button
                  size='icon'
                  className='text-white hover:bg-prprimary/20 w-8 h-8 bg-transparent border-0'
                >
                  <Plus size={16} />
                </Button>
              </div>
            </div>
          </div>

          {/* Roleplay Sessions List */}
          <ScrollArea className='flex-1'>
            <div className='p-2'>
              {roleplaySessions.length > 0 ? (
                roleplaySessions.map((roleplay) => (
                  <div
                    key={roleplay.id}
                    onClick={() => {
                      handleRoleplaySelect(roleplay.id);
                      setShowSidebar(false); // Close sidebar on mobile when selecting roleplay
                    }}
                    className={`p-3 rounded-lg cursor-pointer transition-all duration-200 mb-2 ${
                      currentRoleplayId === roleplay.id
                        ? 'bg-orange-500/20 border border-orange-400/30'
                        : 'hover:bg-prprimary/20'
                    }`}
                  >
                    <div className='flex items-center space-x-3'>
                      <div className='relative'>
                        <Image
                          src={roleplay.characterImage}
                          alt={roleplay.characterName}
                          width={48}
                          height={48}
                          className='rounded-full object-cover'
                        />
                        {roleplay.unreadCount > 0 && (
                          <div className='absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center'>
                            {roleplay.unreadCount}
                          </div>
                        )}
                      </div>
                      <div className='flex-1 min-w-0'>
                        <div className='flex items-center justify-between'>
                          <h3 className='text-white font-semibold text-sm truncate'>
                            {roleplay.characterName}
                          </h3>
                          <span className='text-white/50 text-xs'>
                            {formatTime(roleplay.lastMessageTime)}
                          </span>
                        </div>
                        <p className='text-white/70 text-xs truncate mt-1'>
                          {roleplay.lastMessage}
                        </p>
                        <div className='flex items-center mt-1'>
                          <div
                            className={`w-2 h-2 rounded-full ${
                              roleplay.characterType === 'fantasy'
                                ? 'bg-purple-400'
                                : 'bg-blue-400'
                            }`}
                          />
                          <span className='text-white/50 text-xs ml-1 capitalize'>
                            {roleplay.characterType}
                          </span>
                          <span className='text-white/50 text-xs ml-2'>🎭</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                /* Empty State for Roleplay Sessions */
                <div className='flex flex-col items-center justify-center h-full text-center p-6'>
                  <div className='w-16 h-16 bg-gradient-to-r from-orange-400/20 to-orange-600/20 rounded-full flex items-center justify-center mb-4'>
                    <Sparkles className='w-8 h-8 text-orange-400' />
                  </div>
                  <h3 className='text-white font-semibold text-lg mb-2'>
                    No roleplay sessions yet
                  </h3>
                  <p className='text-white/70 text-sm mb-4'>
                    Start roleplaying with characters to see your roleplay
                    sessions here
                  </p>
                  <Link href='/roleplay'>
                    <Button className='bg-gradient-to-r from-orange-400 to-orange-600 hover:from-orange-500 hover:to-orange-700 text-white px-4 py-2 rounded-lg text-sm'>
                      Browse Characters
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          </ScrollArea>
        </div>

        {/* Main Roleplay Area */}
        <div className='flex-1 flex flex-col'>
          {/* Roleplay Header */}
          <div className='bg-prshade/80 backdrop-blur-sm border-b border-prshade/20 px-4 py-3 flex items-center justify-between'>
            <div className='flex items-center space-x-3'>
              <Button
                size='icon'
                className='text-white hover:bg-prprimary/20 w-8 h-8 bg-transparent border-0 lg:hidden'
                onClick={() => setShowSidebar(true)}
              >
                <Sparkles size={18} />
              </Button>
              <Link href='/'>
                <Button
                  size='icon'
                  className='text-white hover:bg-prprimary/20 w-8 h-8 bg-transparent border-0'
                >
                  <ArrowLeft size={18} />
                </Button>
              </Link>
              {currentRoleplay && (
                <>
                  <Image
                    src={currentRoleplay.characterImage}
                    alt={currentRoleplay.characterName}
                    width={40}
                    height={40}
                    className='rounded-full object-cover'
                  />
                  <div>
                    <h2 className='text-white font-semibold text-base'>
                      {currentRoleplay.characterName}
                    </h2>
                    <p className='text-white/60 text-sm'>
                      {isTyping ? 'Typing...' : 'Roleplaying'}
                    </p>
                  </div>
                </>
              )}
            </div>
            <Button
              size='icon'
              className='text-white hover:bg-prprimary/20 w-8 h-8 bg-transparent border-0'
            >
              <MoreVertical size={18} />
            </Button>
          </div>

          {/* Messages Area */}
          <div className='flex-1 overflow-y-auto p-3 lg:p-4'>
            {currentRoleplay ? (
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
                              ? 'bg-gradient-to-r from-orange-400/90 to-orange-600/90 text-white'
                              : 'bg-prshade/80 text-white border border-prshade/30'
                          }`}
                        >
                          <p className='text-xs lg:text-sm'>{message.text}</p>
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
                      <div className='w-16 h-16 lg:w-20 lg:h-20 bg-gradient-to-r from-orange-400/20 to-orange-600/20 rounded-full flex items-center justify-center mx-auto mb-4'>
                        <Sparkles className='w-8 h-8 lg:w-10 lg:h-10 text-orange-400' />
                      </div>
                      <h3 className='text-white font-semibold text-lg lg:text-xl mb-2'>
                        Start roleplaying
                      </h3>
                      <p className='text-white/70 text-sm lg:text-base'>
                        Roleplay with {currentRoleplay.characterName} to begin
                        your roleplay session. Your messages will appear here.
                      </p>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>
            ) : (
              /* Empty State when no roleplay is selected */
              <div className='flex flex-col items-center justify-center h-full text-center'>
                <div className='bg-prshade/60 backdrop-blur-sm rounded-2xl p-6 lg:p-8 border border-prshade/30 max-w-md'>
                  <div className='w-16 h-16 lg:w-20 lg:h-20 bg-gradient-to-r from-orange-400/20 to-orange-600/20 rounded-full flex items-center justify-center mx-auto mb-4'>
                    <Sparkles className='w-8 h-8 lg:w-10 lg:h-10 text-orange-400' />
                  </div>
                  <h3 className='text-white font-semibold text-lg lg:text-xl mb-2'>
                    Select a roleplay session
                  </h3>
                  <p className='text-white/70 text-sm lg:text-base'>
                    Choose a roleplay session from the sidebar to start
                    roleplaying
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Message Input */}
          {currentRoleplay && (
            <div className='bg-prshade/80 backdrop-blur-sm border-t border-prshade/20 p-3 lg:p-4'>
              <div className='flex space-x-2 lg:space-x-3'>
                <div className='flex-1 relative'>
                  <textarea
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder='Type your roleplay message...'
                    className='w-full bg-prprimary/80 backdrop-blur-sm border border-prshade/30 rounded-xl px-3 lg:px-4 py-2 lg:py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-orange-500/50 resize-none text-xs lg:text-sm'
                    rows={1}
                    style={{ minHeight: '40px', maxHeight: '120px' }}
                  />
                </div>
                <Button
                  onClick={handleSendMessage}
                  disabled={!newMessage.trim() || isTyping}
                  className='bg-gradient-to-r from-orange-400 to-orange-600 hover:from-orange-500 hover:to-orange-700 text-white px-3 lg:px-4 py-2 lg:py-3 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed w-10 h-10 lg:w-12 lg:h-12 flex items-center justify-center'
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
