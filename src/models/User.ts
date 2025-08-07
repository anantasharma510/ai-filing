import mongoose from 'mongoose';

interface IUser extends mongoose.Document {
  name: string;
  email: string;
  password?: string;
  googleId?: string;
  profilePicture: string;
  role: 'admin' | 'user';
  coins: number;
  isVerified: boolean;
  lastLogin?: Date;
  gender: 'male' | 'female' | 'nonbinary';
  interestedIn: 'male' | 'female' | 'both';
  birthday: Date;
  preferredCharacterType: 'fantasy' | 'realistic';
  plan: {
    type: 'free' | 'monthly' | 'yearly';
    startDate?: Date;
    endDate?: Date;
    isActive: boolean;
  };
  isBlocked: boolean;
  dailyReward: {
    lastCollected: Date;
    consecutiveDays: number;
    canCollect: boolean;
  };
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new mongoose.Schema<IUser>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: function (this: IUser): boolean {
        return !this.googleId;
      },
      select: false, // Don't include password in queries by default
    },
    googleId: {
      type: String,
      unique: true,
      sparse: true,
    },
    profilePicture: {
      type: String,
      default: '',
    },
    role: {
      type: String,
      enum: ['admin', 'user'],
      default: 'user',
    },
    coins: {
      type: Number,
      default: 100,
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    lastLogin: {
      type: Date,
      default: null,
    },
    gender: {
      type: String,
      enum: ['male', 'female', 'nonbinary'],
      required: true,
    },
    interestedIn: {
      type: String,
      enum: ['male', 'female', 'both'],
      required: true,
    },
    birthday: {
      type: Date,
      required: true,
    },
    preferredCharacterType: {
      type: String,
      enum: ['fantasy', 'realistic'],
      default: 'realistic',
    },
    plan: {
      type: {
        type: String,
        enum: ['free', 'monthly', 'yearly'],
        default: 'free',
      },
      startDate: {
        type: Date,
        default: null,
      },
      endDate: {
        type: Date,
        default: null,
      },
      isActive: {
        type: Boolean,
        default: true,
      },
    },
    isBlocked: {
      type: Boolean,
      default: false,
    },
    dailyReward: {
      lastCollected: {
        type: Date,
        default: null,
      },
      consecutiveDays: {
        type: Number,
        default: 0,
      },
      canCollect: {
        type: Boolean,
        default: true,
      },
    },
  },
  {
    timestamps: true,
  }
);

// Method to calculate daily reward amount based on consecutive days
userSchema.methods.getDailyRewardAmount = async function (): Promise<number> {
  const { consecutiveDays } = this.dailyReward;

  // Import config settings
  const { getDailyRewardSettings } = await import('@/lib/configSettings');
  const settings = await getDailyRewardSettings();

  // Day 1-3: configurable coins (consecutiveDays 0-2)
  if (consecutiveDays >= 0 && consecutiveDays <= 2) {
    return settings.dailyRewardDay1To3;
  }
  // Day 4-6: configurable coins (consecutiveDays 3-5)
  else if (consecutiveDays >= 3 && consecutiveDays <= 5) {
    return settings.dailyRewardDay4To6;
  }
  // Day 7 onwards: configurable coins (consecutiveDays 6+)
  else if (consecutiveDays >= 6) {
    return settings.dailyRewardDay7Plus;
  }

  return settings.dailyRewardDay1To3; // Default fallback
};

// Method to check if user can collect daily reward (24-hour tracking)
userSchema.methods.canCollectDailyReward = function (): boolean {
  if (!this.dailyReward.lastCollected) return true;

  const now = new Date();
  const lastCollected = new Date(this.dailyReward.lastCollected);

  // Calculate time difference in milliseconds
  const timeDifference = now.getTime() - lastCollected.getTime();
  const hoursDifference = timeDifference / (1000 * 60 * 60);

  // Check if 24 hours have passed
  if (hoursDifference >= 24) {
    // Check if it's consecutive (within 48 hours of last collection)
    const isConsecutive = hoursDifference <= 48;

    if (!isConsecutive) {
      // Reset consecutive days if more than 48 hours have passed
      this.dailyReward.consecutiveDays = 0;
    }

    return true;
  }

  return false;
};

// Method to collect daily reward
userSchema.methods.collectDailyReward = function (): {
  success: boolean;
  coins: number;
  consecutiveDays: number;
  message: string;
} {
  if (!this.canCollectDailyReward()) {
    const lastCollected = this.dailyReward.lastCollected;
    const now = new Date();
    const timeDifference = now.getTime() - lastCollected.getTime();
    const hoursRemaining = 24 - timeDifference / (1000 * 60 * 60);

    return {
      success: false,
      coins: 0,
      consecutiveDays: this.dailyReward.consecutiveDays,
      message: `You can collect again in ${Math.ceil(hoursRemaining)} hours`,
    };
  }

  const rewardAmount = this.getDailyRewardAmount();
  this.coins += rewardAmount;
  this.dailyReward.consecutiveDays += 1;
  this.dailyReward.lastCollected = new Date();
  this.dailyReward.canCollect = false;

  return {
    success: true,
    coins: rewardAmount,
    consecutiveDays: this.dailyReward.consecutiveDays,
    message: `Collected ${rewardAmount} coins! Day ${this.dailyReward.consecutiveDays}`,
  };
};

// Prevent re-compilation during development
const User = mongoose.models.User || mongoose.model<IUser>('User', userSchema);

export default User;
export type { IUser };
