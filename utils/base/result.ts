export class Result {
  static ok<T>(value: T) {
    return new Ok<T>(value);
  }

  static err(error: Error) {
    return new Err(error);
  }
}

export class Ok<T> {
  _value : T | null = null;

  constructor(value: T | null) {
    this._value = value;
  }

  public get value() : T | null {
    return this._value;
  }
}

export class Err {
  _error: Error | null = null;

  constructor(error: Error) {
    this._error = error;
  }

  
  public get error() : Error {
    return this._error ?? new Error();
  }
}