import * as Devalue from 'devalue';

export const runeStorage = <T>(
  initValue: T,
  key: string,
): {
  current: T;
  update: (f: (old: T) => T) => void;
} => {
  let val = $state(initValue);
  let inited = $state(false);

  $effect(() => {
    if (inited) {
      try {
        localStorage.setItem(key, Devalue.stringify(val));
      } catch (e) {
        console.error(e);
      }
    } else {
      try {
        const s = localStorage.getItem(key);
        if (s) val = Devalue.parse(s) as T;
      } catch (e) {
        console.error(e);
      } finally {
        inited = true;
      }
    }
  });

  return {
    get current(): T {
      return val;
    },
    set current(newVal) {
      val = newVal;
    },
    update(f) {
      val = f(val);
    },
  };
};
