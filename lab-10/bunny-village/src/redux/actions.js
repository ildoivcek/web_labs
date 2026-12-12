export const ADD_TO_CART = 'ADD_TO_CART';
export const REMOVE_FROM_CART = 'REMOVE_FROM_CART';
export const INCREMENT_QUANTITY = 'INCREMENT_QUANTITY';
export const DECREMENT_QUANTITY = 'DECREMENT_QUANTITY';
export const SET_QUANTITY = 'SET_QUANTITY';

export const addToCart = (item) => ({
  type: ADD_TO_CART,
  payload: item,
});

export const removeFromCart = (cartItemId) => ({
  type: REMOVE_FROM_CART,
  payload: cartItemId,
});

export const incrementQuantity = (cartItemId) => ({
  type: INCREMENT_QUANTITY,
  payload: cartItemId,
});

export const decrementQuantity = (cartItemId) => ({
  type: DECREMENT_QUANTITY,
  payload: cartItemId,
});

export const setQuantity = (cartItemId, quantity) => ({
  type: SET_QUANTITY,
  payload: { cartItemId, quantity },
});