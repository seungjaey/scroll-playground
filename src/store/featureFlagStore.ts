import { create } from 'zustand/react';

type State = {
  [featureKey: string]: boolean;
};

type Actions = {
  toggle: (featureKey: string) => void;
};

type Store = {
  state: State;
  actions: Actions;
};

const store = create();
