import ConfigSetting, { IConfigSetting } from '@/models/ConfigSetting';
import { connect } from '@/lib/mongodb';

// Get or create the singleton config instance
export async function getConfigSettings(): Promise<IConfigSetting> {
  await connect();
  let config = await ConfigSetting.findOne();
  if (!config) {
    config = await ConfigSetting.create({});
  }
  return config;
}

// Update config settings
export async function updateConfigSettings(
  updates: Partial<IConfigSetting>
): Promise<IConfigSetting> {
  await connect();
  const config = await getConfigSettings();

  console.log('ConfigSettings - Current config before update:', config);
  console.log('ConfigSettings - Updates to apply:', updates);

  Object.assign(config, updates);

  console.log('ConfigSettings - Config after Object.assign:', config);

  const savedConfig = await config.save();

  console.log('ConfigSettings - Saved config:', savedConfig);

  return savedConfig;
}

// Get specific setting values
export async function getPricingSettings() {
  const config = await getConfigSettings();
  return {
    monthlyPrice: config.monthlyPrice,
    yearlyPrice: config.yearlyPrice,
    monthlyCoins: config.monthlyCoins,
    yearlyCoins: config.yearlyCoins,
  };
}

export async function getCharacterCosts() {
  const config = await getConfigSettings();
  return {
    realisticCharacterCost: config.realisticCharacterCost,
    animeCharacterCost: config.animeCharacterCost,
  };
}

export async function getChatCosts() {
  const config = await getConfigSettings();
  return {
    unlockSingleChatImageCost: config.unlockSingleChatImageCost,
    perChatCost: config.perChatCost,
  };
}

export async function getDailyRewardSettings() {
  const config = await getConfigSettings();
  return {
    dailyRewardDay1To3: config.dailyRewardDay1To3,
    dailyRewardDay4To6: config.dailyRewardDay4To6,
    dailyRewardDay7Plus: config.dailyRewardDay7Plus,
  };
}
