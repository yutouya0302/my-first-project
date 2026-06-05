<template>
  <div id="app">
    <nav class="navbar">
      <div class="navbar-container">
        <h1 class="navbar-title">线上商城</h1>
        <ul class="navbar-links">
          <li><router-link to="/products">商品列表</router-link></li>
          <li><router-link to="/shoppingCcart">购物车</router-link></li>
          <li v-if="!isAuthenticated"><router-link to="/userlogin">登录</router-link></li>
          <li v-if="!isAuthenticated"><router-link to="/register">用户注册</router-link></li>
          <li v-if="isAuthenticated" @click="logout">Logout</li>
        </ul>
      </div>
    </nav>
    <div class="main-content">
      <router-view />
    </div>
  </div>
</template>

<script>
export default {
  name: 'App',
  computed: {
    isAuthenticated() {
      return localStorage.getItem('token') !== null;
    }
  },
  methods: {
    logout() {
      localStorage.removeItem('token');
      localStorage.removeItem('userId');
      this.$router.push('/login');
    }
  }
};
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
}

.navbar {
  background-color: #4CAF50;
  color: white;
  padding: 10px 0;
  position: sticky;
  top: 0;
  z-index: 1000;
}

.navbar-container {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
}

.navbar-title {
  font-size: 24px;
  margin: 0;
}

.navbar-links {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
}

.navbar-links li {
  margin-left: 20px;
}

.navbar-links li a,
.navbar-links li {
  color: white;
  text-decoration: none;
  cursor: pointer;
  font-size: 16px;
}

.navbar-links li a:hover,
.navbar-links li:hover {
  text-decoration: underline;
}

.main-content {
  padding: 20px;
  min-height: 80vh;
}
</style>