import { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import GoogleProvider from 'next-auth/providers/google';
import bcrypt from 'bcryptjs';
import User from '@/models/User';
import { connect } from '@/lib/mongodb';

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      id: 'credentials',
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'text' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        await connect();
        try {
          const user = await User.findOne({ email: credentials.email }).select(
            '+password'
          );
          if (user && user.password) {
            const isPasswordCorrect = await bcrypt.compare(
              credentials.password,
              user.password
            );
            if (isPasswordCorrect) {
              return {
                id: user._id.toString(),
                email: user.email,
                name: user.name,
                image: user.profilePicture,
                role: user.role,
                coins: user.coins,
                isVerified: user.isVerified,
                plan: user.plan,
                isBlocked: user.isBlocked,
              };
            }
          }
          return null;
        } catch (err) {
          console.error('Auth error:', err);
          return null;
        }
      },
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID ?? '',
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? '',
      authorization: {
        params: {
          prompt: 'consent',
          access_type: 'offline',
          response_type: 'code',
        },
      },
    }),
  ],
  pages: {
    signIn: '/auth/login',
    error: '/auth/login',
  },
  session: {
    strategy: 'jwt',
  },
  secret: process.env.NEXTAUTH_SECRET,
  callbacks: {
    async signIn({ user, account, profile }) {
      if (account?.provider === 'google') {
        await connect();
        try {
          // Check if user exists in database
          const existingUser = await User.findOne({ email: user.email });

          if (existingUser) {
            // Update user data if needed
            const updateData: Record<string, unknown> = {
              name: user.name,
              profilePicture: user.image,
              lastLogin: new Date(),
              googleId: account.providerAccountId, // Add googleId for existing users
            };

            // Add missing required fields if they don't exist
            if (!existingUser.gender) {
              updateData.gender = 'male';
            }
            if (!existingUser.interestedIn) {
              updateData.interestedIn = 'both';
            }
            if (!existingUser.birthday) {
              updateData.birthday = new Date('1990-01-01');
            }
            if (!existingUser.plan) {
              updateData.plan = {
                type: 'free',
                startDate: new Date(),
                endDate: null, // Free plan has no end date
                isActive: true,
              };
            }
            if (existingUser.isBlocked === undefined) {
              updateData.isBlocked = false;
            }

            await User.findByIdAndUpdate(existingUser._id, updateData);
          } else {
            // Create new user if doesn't exist
            await User.create({
              email: user.email,
              name: user.name,
              profilePicture: user.image,
              googleId: account.providerAccountId, // Add googleId for new users
              role: 'user',
              coins: 100, // Default coins for new users
              isVerified: true,
              gender: 'male', // Default gender
              interestedIn: 'both', // Default interest
              birthday: new Date('1990-01-01'), // Default birthday
              plan: {
                type: 'free',
                startDate: new Date(),
                endDate: null, // Free plan has no end date
                isActive: true,
              },
              isBlocked: false,
              dailyReward: {
                lastCollected: null,
                consecutiveDays: 0,
                canCollect: true,
              },
            });
          }
          return true;
        } catch (error) {
          console.error('Google sign-in error:', error);
          return false;
        }
      }
      return true;
    },
    async jwt({ token, user, account, trigger }) {
      // Handle session update trigger
      if (trigger === 'update') {
        // Fetch fresh user data from database
        await connect();
        try {
          const dbUser = await User.findOne({ email: token.email });
          if (dbUser) {
            (token as Record<string, unknown>).name = dbUser.name;
            (token as Record<string, unknown>).role = dbUser.role;
            (token as Record<string, unknown>).coins = dbUser.coins;
            (token as Record<string, unknown>).isVerified = dbUser.isVerified;
            (token as Record<string, unknown>).plan = dbUser.plan;
            (token as Record<string, unknown>).isBlocked = dbUser.isBlocked;
            (token as Record<string, unknown>).gender = dbUser.gender;
            (token as Record<string, unknown>).interestedIn =
              dbUser.interestedIn;
            (token as Record<string, unknown>).preferredCharacterType =
              dbUser.preferredCharacterType;
          }
        } catch (error) {
          console.error('Error updating JWT token:', error);
        }
      }

      if (user) {
        (token as Record<string, unknown>).name = (
          user as Record<string, unknown>
        ).name;
        (token as Record<string, unknown>).role = (
          user as Record<string, unknown>
        ).role;
        (token as Record<string, unknown>).coins = (
          user as Record<string, unknown>
        ).coins;
        (token as Record<string, unknown>).isVerified = (
          user as Record<string, unknown>
        ).isVerified;
        (token as Record<string, unknown>).plan = (
          user as Record<string, unknown>
        ).plan;
        (token as Record<string, unknown>).isBlocked = (
          user as Record<string, unknown>
        ).isBlocked;
        (token as Record<string, unknown>).gender = (
          user as Record<string, unknown>
        ).gender;
        (token as Record<string, unknown>).interestedIn = (
          user as Record<string, unknown>
        ).interestedIn;
        (token as Record<string, unknown>).preferredCharacterType = (
          user as Record<string, unknown>
        ).preferredCharacterType;
      }

      // For Google sign-in, fetch user data from database
      if (account?.provider === 'google' && token.email) {
        await connect();

        try {
          const dbUser = await User.findOne({ email: token.email });
          if (dbUser) {
            (token as Record<string, unknown>).name = dbUser.name;
            (token as Record<string, unknown>).role = dbUser.role;
            (token as Record<string, unknown>).coins = dbUser.coins;
            (token as Record<string, unknown>).isVerified = dbUser.isVerified;
            (token as Record<string, unknown>).plan = dbUser.plan;
            (token as Record<string, unknown>).isBlocked = dbUser.isBlocked;
            (token as Record<string, unknown>).gender = dbUser.gender;
            (token as Record<string, unknown>).interestedIn =
              dbUser.interestedIn;
            (token as Record<string, unknown>).preferredCharacterType =
              dbUser.preferredCharacterType;
          }
        } catch (error) {
          console.error('Error fetching user data:', error);
        }
      }

      return token;
    },
    async session({ session, token }) {
      if (token) {
        (session.user as Record<string, unknown>).name = (
          token as Record<string, unknown>
        ).name;
        (session.user as Record<string, unknown>).role = (
          token as Record<string, unknown>
        ).role;
        (session.user as Record<string, unknown>).coins = (
          token as Record<string, unknown>
        ).coins;
        (session.user as Record<string, unknown>).isVerified = (
          token as Record<string, unknown>
        ).isVerified;
        (session.user as Record<string, unknown>).plan = (
          token as Record<string, unknown>
        ).plan;
        (session.user as Record<string, unknown>).isBlocked = (
          token as Record<string, unknown>
        ).isBlocked;
        (session.user as Record<string, unknown>).gender = (
          token as Record<string, unknown>
        ).gender;
        (session.user as Record<string, unknown>).interestedIn = (
          token as Record<string, unknown>
        ).interestedIn;
        (session.user as Record<string, unknown>).preferredCharacterType = (
          token as Record<string, unknown>
        ).preferredCharacterType;
      }
      return session;
    },
  },
};
