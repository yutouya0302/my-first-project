import { createRouter, createWebHistory } from 'vue-router';
import UserLogin from '../views/UserLogin.vue';
import Register from '../views/Register.vue';
import ProductList from '../views/ProductList.vue';
import ShoppingCart from '../views/ShoppingCart.vue';
import Checkout from '../views/Checkout.vue';

const routes = [
  { path: '/', redirect: '/login' },
  { path: '/userlogin', name: 'UserLogin', component: UserLogin },
  { path: '/register', name: 'Register', component: Register },
  { path: '/products', name: 'Products', component: ProductList },
  { path: '/shoppingCcart', name: 'ShoppingCart', component: ShoppingCart },
  { path: '/checkout', name: 'Checkout', component: Checkout }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;