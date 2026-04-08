import { ISharedPreferences } from '@/services/shared_preferences';

export interface IHighestScoreClient {
  set(newScore: number): Promise<void>;
  get(): Promise<number>;
}

export class HighestScoreClient implements IHighestScoreClient {
  _sharedPreferences: ISharedPreferences;


  constructor(sharedPreferences: ISharedPreferences) {
    this._sharedPreferences = sharedPreferences;
  }


  async set(newScore: number) {
    try {
      const currentScore = await this._sharedPreferences.getItem("highscore");

      // TODO - logica deveria ir para usecase
      if (currentScore === null || parseInt(currentScore) < newScore) {
        await this._sharedPreferences.setItem("highscore", newScore.toString());
      }
    } catch (error) {
      console.error('Error setting high score:', error);
    }
  }

  async get(): Promise<number> {
    try {
      const score = await this._sharedPreferences.getItem("highscore");
      return score !== null ? parseInt(score) : 0;
    } catch (error) {
      console.error('Error getting high score:', error);
      return 0;
    }
  }
}