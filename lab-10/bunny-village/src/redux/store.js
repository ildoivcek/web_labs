import { legacy_createStore as createStore } from 'redux';
import cartReducer from './reducers';

const loadState = () => {
  try {
    const serializedState = localStorage.getItem('bunny_cart');
    if (serializedState === null) return undefined;
    return JSON.parse(serializedState);
  } catch (err) {
    return undefined;
  }
};

const saveState = (state) => {
  try {
    const serializedState = JSON.stringify(state);
    localStorage.setItem('bunny_cart', serializedState);
  } catch (err) {
    console.error('Could not save state', err);
  }
};

const preloadedState = loadState();
const store = createStore(cartReducer, preloadedState);

store.subscribe(() => {
  saveState(store.getState());
});

export default store;