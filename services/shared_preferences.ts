import AsyncStorage from "@react-native-async-storage/async-storage";

export interface ISharedPreferences {
  getItem(key: string): Promise<string | null>;
  setItem(key: string, value: string): Promise<void>;
}

export class SharedPreferences implements ISharedPreferences {
  async getItem(key: string): Promise<string | null> {
    try {
      return await AsyncStorage.getItem(key);
    } catch (error) {
      console.error('Error getting high score:', error);
      throw new Error(`Error getting value for ${key}`);
    }
  }
  async setItem(key: string, value: string): Promise<void> {
    try {
      await AsyncStorage.setItem("highscore", value);
    } catch (error) {
      console.error(`Error setting ${key} to ${value}`, error);
    }
  }
}