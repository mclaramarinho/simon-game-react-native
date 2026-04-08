import { Result } from "./result";

export interface IUseCaseBaseAsync<T extends any[] = []> {
  execute(...args: T): Promise<Result>;
}

export interface IUseCaseBase<T extends any[] = []> {
  execute(...args: T): Result;
}