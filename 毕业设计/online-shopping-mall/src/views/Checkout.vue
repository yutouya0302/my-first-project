<template>
  <div class="checkout-container">
    <h2>确认购物车内容</h2>
    <form @submit.prevent="handleSubmit">
      <div class="form-group">
        <label for="address">收货地址:</label>
        <input type="text" id="address" v-model="address" required />
      </div>
      <div class="form-group">
        <label for="paymentMethod">请选择支付方式:</label>
        <select id="paymentMethod" v-model="paymentMethod" required>
          <option value="credit-card">信用卡</option>
          <option value="paypal">PayPal</option>
          <option value="alipay">支付宝</option>
        </select>
      </div>
      <div class="order-summary">
        <h2>订单列表</h2>
        <div class="cart-item" v-for="item in cartItems" :key="item.id">
          <img :src="item.image" :alt="item.name" class="cart-item-image" />
          <div class="cart-item-details">
            <h3>{{ item.name }}</h3>
            <p>价格: ¥{{ item.price }}</p>
            <p>数量: {{ item.quantity }}</p>
          </div>
        </div>
        <p>总价: ¥{{ total }}</p>
      </div>
      <button type="submit">提交订单</button>
    </form>
  </div>
</template>

<script>
import axios from "axios";

export default {
  name: "CheckoutPage",
  data() {
    return {
      address: "",
      paymentMethod: "credit-card",
    };
  },
  computed: {
    cartItems() {
      return this.$store.state.cartItems;
    },
    total() {
      return this.cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    },
  },
  methods: {
    async handleSubmit() {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          alert("Please login first");
          this.$router.push("/login");
          return;
        }

        await axios.post(
          "http://localhost:5000/api/orders",
          {
            address: this.address,
            paymentMethod: this.paymentMethod,
            items: this.cartItems.map((item) => ({
              productId: item.id,
              quantity: item.quantity,
              price: item.price,
            })),
            totalPrice: this.total,
          },
          {
            headers: {
              Authorization: token,
            },
          }
        );

        alert("Order placed successfully!");
        this.$router.push("/products");
      } catch (error) {
        console.error("Error placing order:", error);
        alert("Failed to place order. Please try again.");
      }
    },
  },
};
</script>

<style scoped>
.checkout-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
}

.form-group {
  margin-bottom: 20px;
}

label {
  display: block;
  margin-bottom: 5px;
}

input,
select {
  width: 100%;
  padding: 10px;
  box-sizing: border-box;
  border: 1px solid #ddd;
  border-radius: 4px;
}

.order-summary {
  background-color: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  margin: 20px 0;
}

.cart-item {
  display: flex;
  padding: 15px 0;
  border-bottom: 1px solid #eee;
}

.cart-item-image {
  width: 60px;
  height: 60px;
  object-fit: cover;
  border-radius: 4px;
  margin-right: 15px;
}

.cart-item-details h3 {
  margin: 0 0 5px 0;
}

button {
  width: 100%;
  padding: 12px;
  background-color: #4CAF50;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;
}

button:hover {
  background-color: #45a049;
}
</style>