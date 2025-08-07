'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useSession } from 'next-auth/react';
import Link from 'next/link';
import { ArrowLeft, Send, MessageSquare, Star } from 'lucide-react';

const Feedback = () => {
  const { data: session } = useSession();
  const [isLoading, setIsLoading] = useState(false);
  const [rating, setRating] = useState(0);
  const [formData, setFormData] = useState({
    subject: '',
    message: '',
    email: session?.user?.email || '',
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // TODO: Implement actual feedback submission API call
      console.log('Submitting feedback:', { ...formData, rating });

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Show success message or redirect
      console.log('Feedback submitted successfully');

      // Reset form
      setFormData({
        subject: '',
        message: '',
        email: session?.user?.email || '',
      });
      setRating(0);
    } catch (error) {
      console.error('Error submitting feedback:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className='min-h-screen bg-prprimary p-4 lg:p-6'>
      <div className='max-w-2xl mx-auto space-y-6 lg:space-y-8'>
        {/* Header */}
        <div className='flex items-center space-x-4'>
          <Link href='/profile'>
            <Button
              size='icon'
              className='text-white hover:bg-white/20 w-10 h-10 rounded-lg border border-white/20 hover:border-white/40 transition-all duration-200 bg-transparent border-0 focus:ring-2 focus:ring-white/50 focus:ring-offset-2 focus:ring-offset-prprimary'
            >
              <ArrowLeft size={20} />
            </Button>
          </Link>
          <div>
            <h1 className='text-white text-2xl lg:text-3xl font-bold'>
              Send Feedback
            </h1>
            <p className='text-white/60 text-sm lg:text-base'>
              Help us improve by sharing your thoughts
            </p>
          </div>
        </div>

        {/* Feedback Form */}
        <div className='bg-prshade/30 border border-prshade/50 rounded-2xl p-6 lg:p-8'>
          <form onSubmit={handleSubmit} className='space-y-6'>
            {/* Rating Section */}
            <div className='space-y-3'>
              <label className='text-white text-sm font-medium flex items-center space-x-2'>
                <Star size={16} />
                <span>How would you rate your experience?</span>
              </label>
              <div className='flex space-x-2'>
                {[1, 2, 3, 4, 5].map((star) => (
                  <Button
                    key={star}
                    type='button'
                    onClick={() => setRating(star)}
                    className={`w-12 h-12 rounded-full border-2 transition-all duration-200 ${
                      star <= rating
                        ? 'bg-yellow-500 border-yellow-500 text-white'
                        : 'bg-transparent border-white/30 text-white/50 hover:border-yellow-500/50 hover:text-yellow-500/50'
                    } border-0 focus:ring-2 focus:ring-yellow-400/50 focus:ring-offset-2 focus:ring-offset-prprimary`}
                  >
                    <Star
                      size={20}
                      className={star <= rating ? 'fill-current' : ''}
                    />
                  </Button>
                ))}
              </div>
              {rating > 0 && (
                <p className='text-white/60 text-sm'>
                  {rating === 1 && 'Very Poor'}
                  {rating === 2 && 'Poor'}
                  {rating === 3 && 'Average'}
                  {rating === 4 && 'Good'}
                  {rating === 5 && 'Excellent'}
                </p>
              )}
            </div>

            {/* Subject */}
            <div className='space-y-2'>
              <label className='text-white text-sm font-medium'>Subject</label>
              <Input
                type='text'
                value={formData.subject}
                onChange={(e) => handleInputChange('subject', e.target.value)}
                className='bg-prshade/50 border-prshade text-white placeholder:text-white/50 focus:ring-2 focus:ring-purple-400/50 focus:ring-offset-2 focus:ring-offset-prprimary'
                placeholder='Brief description of your feedback'
                required
              />
            </div>

            {/* Email */}
            <div className='space-y-2'>
              <label className='text-white text-sm font-medium'>
                Email (Optional)
              </label>
              <Input
                type='email'
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                className='bg-prshade/50 border-prshade text-white placeholder:text-white/50 focus:ring-2 focus:ring-purple-400/50 focus:ring-offset-2 focus:ring-offset-prprimary'
                placeholder='Your email for follow-up'
              />
            </div>

            {/* Message */}
            <div className='space-y-2'>
              <label className='text-white text-sm font-medium flex items-center space-x-2'>
                <MessageSquare size={16} />
                <span>Message</span>
              </label>
              <Textarea
                value={formData.message}
                onChange={(e) => handleInputChange('message', e.target.value)}
                className='bg-prshade/50 border-prshade text-white placeholder:text-white/50 focus:ring-2 focus:ring-purple-400/50 focus:ring-offset-2 focus:ring-offset-prprimary min-h-[120px]'
                placeholder='Tell us about your experience, suggestions, or any issues you encountered...'
                required
              />
            </div>

            {/* Action Buttons */}
            <div className='flex space-x-4 pt-4'>
              <Link href='/profile' className='flex-1'>
                <Button
                  type='button'
                  variant='outline'
                  className='w-full border-prshade text-white hover:bg-prshade/20 bg-transparent focus:ring-2 focus:ring-purple-400/50 focus:ring-offset-2 focus:ring-offset-prprimary'
                >
                  Cancel
                </Button>
              </Link>
              <Button
                type='submit'
                disabled={isLoading || !formData.subject || !formData.message}
                className='flex-1 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white border-0 focus:ring-2 focus:ring-purple-400/50 focus:ring-offset-2 focus:ring-offset-prprimary disabled:opacity-50 disabled:cursor-not-allowed'
              >
                {isLoading ? (
                  <div className='flex items-center space-x-2'>
                    <div className='w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin'></div>
                    <span>Sending...</span>
                  </div>
                ) : (
                  <div className='flex items-center space-x-2'>
                    <Send size={16} />
                    <span>Send Feedback</span>
                  </div>
                )}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Feedback;
