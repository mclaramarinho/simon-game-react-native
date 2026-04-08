import { HighestScoreClient, IHighestScoreClient } from "@/app/game/data/local/highest_score_client";
import { ISetHighscoreUseCase, SetHighscoreUseCase } from "@/app/game/domain/use_cases/set_highscore_use_case";
import { ISharedPreferences, SharedPreferences } from "../../services/shared_preferences";

const sharedPreferences = new SharedPreferences() as ISharedPreferences;

/** 
  * SINGLETON OPTION
  * singleton: ISingleton;
  * 
  * CREATOR OPTION
  * createSomeDependency(): ISomeDependency,
*/
export type TDependencies = {
  // LOCAL CLIENTS
  highestScoreClient: IHighestScoreClient;


  // USE CASES
  setHighScoreUseCase: ISetHighscoreUseCase;
}

/**
 * SINGLETON OPTION
 * singleton: new SingletonDep(...),
 * 
 * CREATOR OPTION
 * createSomeDependency: () => new SomeDependency(...),
*/
const localClients = {
  highestScoreClient: new HighestScoreClient(sharedPreferences),
}

const useCases = {
  setHighScoreUseCase: new SetHighscoreUseCase(localClients.highestScoreClient)
}

export const dependencies: TDependencies = {
  ...localClients,
  ...useCases
};