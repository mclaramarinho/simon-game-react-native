import { Result } from "@/utils/base/result";
import { IUseCaseBaseAsync } from "@/utils/base/use_case_base";
import { IHighestScoreClient } from "../../data/local/highest_score_client";

export interface ISetHighscoreUseCase extends IUseCaseBaseAsync<[newScore: number]> { 
  execute(newScore: number): Promise<Result>;
}

export class SetHighscoreUseCase implements ISetHighscoreUseCase {
  _highest_score_local_client?: IHighestScoreClient;


  constructor(highest_score_local_client: IHighestScoreClient) {
    this._highest_score_local_client = highest_score_local_client;
  }

  async execute(newScore: number): Promise<Result> {
    try {
      if (!this._highest_score_local_client) 
        return Result.err(Error("_highest_score_local_client is undefined."));

      const currentHighScore = await this._highest_score_local_client?.get();

      if (currentHighScore < newScore) {
        await this._highest_score_local_client.set(newScore);
      }

      return Result.ok<null>(null);
    } catch (error) {
      return Result.err(error as Error);
    }
  }
}