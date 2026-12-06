interface Ok<T> {
  readonly success: true;
  value: T;
}

interface Err<E> {
  readonly success: false;
  error: E;
}

type Result<T, E> = Ok<T> | Err<E>;

const Ok = <T>(value: T): Ok<T> => {
  return { success: true, value };
};

const Err = <E>(error: E): Err<E> => {
  return { success: false, error };
};

export { Ok, Err, type Result };
