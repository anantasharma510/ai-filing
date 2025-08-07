import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import '../(main)/globals.css';
import SessionProvider from '@/components/providers/SessionProvider';
import ProtectedRoute from '@/components/auth/ProtectedRoute';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Admin Dashboard - Fling',
  description: 'Admin dashboard for managing users and system settings',
};

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en'>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <SessionProvider>
          <ProtectedRoute>{children}</ProtectedRoute>
        </SessionProvider>
      </body>
    </html>
  );
}
