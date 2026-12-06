import { onMount } from 'svelte';
import * as Devalue from 'devalue';

export const runeStorage = <T>(
  key: string,
  initValue: T,
): [
  get: () => T,
  set: (newValue: T) => void,
  update: (f: (old: T) => T) => void,
] => {
  let val = $state(initValue);
  let inited = $state(false);

  onMount(() => {
    try {
      const s = localStorage.getItem(key);
      if (s) {
        val = Devalue.parse(s) as T;
      }
    } catch (e) {
      console.error(e);
    }

    inited = true;
  });

  $effect(() => {
    if (!inited) return;

    try {
      localStorage.setItem(key, Devalue.stringify(val));
    } catch (e) {
      console.error(e);
    }
  });

  const get = () => val;
  const set = (nVal: T) => {
    val = nVal;
  };
  const update = (f: (old: T) => T) => {
    val = f(val);
  };

  return [get, set, update];
};
