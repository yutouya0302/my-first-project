import { createStore } from 'vuex';

export default createStore({
  state: {
    cartItems: []
  },
  mutations: {
    addToCart(state, product) {
      const existingItem = state.cartItems.find(item => item.id === product.id);
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.cartItems.push({ ...product, quantity: 1 });
      }
    },
    removeFromCart(state, product) {
      const index = state.cartItems.findIndex(item => item.id === product.id);
      if (index !== -1) {
        state.cartItems.splice(index, 1);
      }
    }
  }
});