<template>
    <div class="cart-container">
      <h1>购物车</h1>
      <div v-if="cartItems.length === 0" class="empty-cart">
        <p>您的购物车是空的</p>
        <button @click="goToProducts">浏览商品</button>
      </div>
      <div v-else class="cart-items">
        <div class="cart-item" v-for="item in cartItems" :key="item.id">
          <img :src="item.image" :alt="item.name" class="cart-item-image" />
          <div class="cart-item-details">
            <h3>{{ item.name }}</h3>
            <p>价格: ¥{{ item.price }}</p>
            <p>数量: {{ item.quantity }}</p>
            <button @click="removeFromCart(item)">删除</button>
          </div>
        </div>
        <div class="cart-summary">
          <p>总价: ¥{{ total }}</p>
          <button @click="proceedToCheckout">结算</button>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    computed: {
      cartItems() {
        return this.$store.state.cartItems;
      },
      total() {
        return this.cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
      }
    },
    methods: {
      goToProducts() {
        this.$router.push('/products');
      },
      removeFromCart(item) {
        this.$store.commit('removeFromCart', item);
      },
      proceedToCheckout() {
        this.$router.push('/checkout');
      }
    }
  };
  </script>
  
  <style scoped>
  .cart-container {
    max-width: 800px;
    margin: 0 auto;
    padding: 20px;
  }
  
  .empty-cart {
    text-align: center;
    padding: 40px;
  }
  
  .empty-cart button {
    margin-top: 20px;
    padding: 10px 20px;
    background-color: #4CAF50;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
  }
  
  .cart-items {
    background-color: white;
    border-radius: 8px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    overflow: hidden;
  }
  
  .cart-item {
    display: flex;
    padding: 15px;
    border-bottom: 1px solid #eee;
  }
  
  .cart-item-image {
    width: 80px;
    height: 80px;
    object-fit: cover;
    border-radius: 4px;
    margin-right: 15px;
  }
  
  .cart-item-details {
    flex: 1;
  }
  
  .cart-item-details button {
    margin-top: 10px;
    padding: 5px 10px;
    background-color: #dc3545;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
  }
  
  .cart-summary {
    padding: 20px;
    background-color: #f8f9fa;
    text-align: right;
  }
  
  .cart-summary p {
    font-size: 1.2em;
    margin-bottom: 15px;
  }
  
  .cart-summary button {
    padding: 10px 20px;
    background-color: #4CAF50;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
  }
  </style>