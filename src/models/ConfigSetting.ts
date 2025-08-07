import mongoose, { Schema, Document } from 'mongoose';

export interface IConfigSetting extends Document {
  // Subscription pricing
  monthlyPrice: number;
  yearlyPrice: number;

  // Coin rewards for subscriptions
  monthlyCoins: number;
  yearlyCoins: number;

  // Character creation costs
  realisticCharacterCost: number;
  animeCharacterCost: number;

  // Chat costs
  unlockSingleChatImageCost: number;
  perChatCost: number;

  // Daily reward settings
  dailyRewardDay1To3: number;
  dailyRewardDay4To6: number;
  dailyRewardDay7Plus: number;

  // Metadata
  createdAt: Date;
  updatedAt: Date;
}

const configSettingSchema = new Schema<IConfigSetting>(
  {
    // Subscription pricing
    monthlyPrice: {
      type: Number,
      required: true,
      default: 9.99,
      min: 0,
    },
    yearlyPrice: {
      type: Number,
      required: true,
      default: 99.99,
      min: 0,
    },

    // Coin rewards for subscriptions
    monthlyCoins: {
      type: Number,
      required: true,
      default: 1000,
      min: 0,
    },
    yearlyCoins: {
      type: Number,
      required: true,
      default: 12000,
      min: 0,
    },

    // Character creation costs
    realisticCharacterCost: {
      type: Number,
      required: true,
      default: 100,
      min: 0,
    },
    animeCharacterCost: {
      type: Number,
      required: true,
      default: 150,
      min: 0,
    },

    // Chat costs
    unlockSingleChatImageCost: {
      type: Number,
      required: true,
      default: 50,
      min: 0,
    },
    perChatCost: {
      type: Number,
      required: true,
      default: 10,
      min: 0,
    },

    // Daily reward settings
    dailyRewardDay1To3: {
      type: Number,
      required: true,
      default: 5,
      min: 0,
    },
    dailyRewardDay4To6: {
      type: Number,
      required: true,
      default: 10,
      min: 0,
    },
    dailyRewardDay7Plus: {
      type: Number,
      required: true,
      default: 15,
      min: 0,
    },
  },
  {
    timestamps: true,
  }
);

const ConfigSetting =
  mongoose.models.ConfigSetting ||
  mongoose.model<IConfigSetting>('ConfigSetting', configSettingSchema);

export default ConfigSetting;
