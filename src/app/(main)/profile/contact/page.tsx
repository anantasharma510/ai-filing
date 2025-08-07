'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useSession } from 'next-auth/react';
import Link from 'next/link';
import {
  ArrowLeft,
  Send,
  Mail,
  Phone,
  MapPin,
  Clock,
  MessageSquare,
} from 'lucide-react';

const Contact = () => {
  const { data: session } = useSession();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: session?.user?.name || '',
    email: session?.user?.email || '',
    subject: '',
    message: '',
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
      // TODO: Implement actual contact form submission API call
      console.log('Submitting contact form:', formData);

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Show success message or redirect
      console.log('Contact form submitted successfully');

      // Reset form
      setFormData({
        name: session?.user?.name || '',
        email: session?.user?.email || '',
        subject: '',
        message: '',
      });
    } catch (error) {
      console.error('Error submitting contact form:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className='min-h-screen bg-prprimary p-4 lg:p-6'>
      <div className='max-w-4xl mx-auto space-y-6 lg:space-y-8'>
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
              Contact Us
            </h1>
            <p className='text-white/60 text-sm lg:text-base'>
              Get in touch with our support team
            </p>
          </div>
        </div>

        <div className='grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8'>
          {/* Contact Information */}
          <div className='space-y-6'>
            <div className='bg-prshade/30 border border-prshade/50 rounded-2xl p-6 lg:p-8'>
              <h2 className='text-white text-xl font-semibold mb-6'>
                Get in Touch
              </h2>

              <div className='space-y-4'>
                <div className='flex items-start space-x-3'>
                  <div className='w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center flex-shrink-0'>
                    <Mail size={20} className='text-purple-400' />
                  </div>
                  <div>
                    <h3 className='text-white font-medium'>Email Support</h3>
                    <p className='text-white/60 text-sm'>support@fling.com</p>
                    <p className='text-white/40 text-xs'>
                      We&apos;ll respond within 24 hours
                    </p>
                  </div>
                </div>

                <div className='flex items-start space-x-3'>
                  <div className='w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center flex-shrink-0'>
                    <Phone size={20} className='text-purple-400' />
                  </div>
                  <div>
                    <h3 className='text-white font-medium'>Phone Support</h3>
                    <p className='text-white/60 text-sm'>+1 (555) 123-4567</p>
                    <p className='text-white/40 text-xs'>
                      Mon-Fri, 9AM-6PM EST
                    </p>
                  </div>
                </div>

                <div className='flex items-start space-x-3'>
                  <div className='w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center flex-shrink-0'>
                    <MapPin size={20} className='text-purple-400' />
                  </div>
                  <div>
                    <h3 className='text-white font-medium'>Office</h3>
                    <p className='text-white/60 text-sm'>
                      123 AI Street, Tech City
                    </p>
                    <p className='text-white/40 text-xs'>
                      San Francisco, CA 94105
                    </p>
                  </div>
                </div>

                <div className='flex items-start space-x-3'>
                  <div className='w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center flex-shrink-0'>
                    <Clock size={20} className='text-purple-400' />
                  </div>
                  <div>
                    <h3 className='text-white font-medium'>Business Hours</h3>
                    <p className='text-white/60 text-sm'>Monday - Friday</p>
                    <p className='text-white/40 text-xs'>
                      9:00 AM - 6:00 PM EST
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* FAQ Section */}
            <div className='bg-prshade/30 border border-prshade/50 rounded-2xl p-6 lg:p-8'>
              <h2 className='text-white text-xl font-semibold mb-4'>
                Frequently Asked Questions
              </h2>

              <div className='space-y-3'>
                <div className='p-3 bg-prshade/20 rounded-lg'>
                  <h3 className='text-white font-medium text-sm'>
                    How do I reset my password?
                  </h3>
                  <p className='text-white/60 text-xs mt-1'>
                    Use the &quot;Forgot Password&quot; link on the login page.
                  </p>
                </div>

                <div className='p-3 bg-prshade/20 rounded-lg'>
                  <h3 className='text-white font-medium text-sm'>
                    How do I create a character?
                  </h3>
                  <p className='text-white/60 text-xs mt-1'>
                    Go to &quot;Create Creator&quot; and follow the step-by-step
                    process.
                  </p>
                </div>

                <div className='p-3 bg-prshade/20 rounded-lg'>
                  <h3 className='text-white font-medium text-sm'>
                    How do I get more coins?
                  </h3>
                  <p className='text-white/60 text-xs mt-1'>
                    Collect daily rewards or upgrade to premium for bonus coins.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className='bg-prshade/30 border border-prshade/50 rounded-2xl p-6 lg:p-8'>
            <h2 className='text-white text-xl font-semibold mb-6 flex items-center space-x-2'>
              <MessageSquare size={20} className='text-purple-400' />
              <span>Send us a Message</span>
            </h2>

            <form onSubmit={handleSubmit} className='space-y-4'>
              <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
                <div className='space-y-2'>
                  <label className='text-white text-sm font-medium'>Name</label>
                  <Input
                    type='text'
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    className='bg-prshade/50 border-prshade text-white placeholder:text-white/50 focus:ring-2 focus:ring-purple-400/50 focus:ring-offset-2 focus:ring-offset-prprimary'
                    placeholder='Your full name'
                    required
                  />
                </div>

                <div className='space-y-2'>
                  <label className='text-white text-sm font-medium'>
                    Email
                  </label>
                  <Input
                    type='email'
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className='bg-prshade/50 border-prshade text-white placeholder:text-white/50 focus:ring-2 focus:ring-purple-400/50 focus:ring-offset-2 focus:ring-offset-prprimary'
                    placeholder='your@email.com'
                    required
                  />
                </div>
              </div>

              <div className='space-y-2'>
                <label className='text-white text-sm font-medium'>
                  Subject
                </label>
                <Input
                  type='text'
                  value={formData.subject}
                  onChange={(e) => handleInputChange('subject', e.target.value)}
                  className='bg-prshade/50 border-prshade text-white placeholder:text-white/50 focus:ring-2 focus:ring-purple-400/50 focus:ring-offset-2 focus:ring-offset-prprimary'
                  placeholder='What can we help you with?'
                  required
                />
              </div>

              <div className='space-y-2'>
                <label className='text-white text-sm font-medium'>
                  Message
                </label>
                <Textarea
                  value={formData.message}
                  onChange={(e) => handleInputChange('message', e.target.value)}
                  className='bg-prshade/50 border-prshade text-white placeholder:text-white/50 focus:ring-2 focus:ring-purple-400/50 focus:ring-offset-2 focus:ring-offset-prprimary min-h-[120px]'
                  placeholder='Tell us more about your inquiry...'
                  required
                />
              </div>

              <Button
                type='submit'
                disabled={
                  isLoading ||
                  !formData.name ||
                  !formData.email ||
                  !formData.subject ||
                  !formData.message
                }
                className='w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white border-0 focus:ring-2 focus:ring-purple-400/50 focus:ring-offset-2 focus:ring-offset-prprimary disabled:opacity-50 disabled:cursor-not-allowed'
              >
                {isLoading ? (
                  <div className='flex items-center space-x-2'>
                    <div className='w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin'></div>
                    <span>Sending...</span>
                  </div>
                ) : (
                  <div className='flex items-center space-x-2'>
                    <Send size={16} />
                    <span>Send Message</span>
                  </div>
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
