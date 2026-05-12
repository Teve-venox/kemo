<script setup lang="ts">
import { ref } from "vue";
import GreetingCard from './components/GreetingCard.vue';
import GreenCard from './components/GreenCard.vue';
import PupleCard from './components/PupleCard.vue';
import LifeCycleHooks from './components/LifeCycleHooks.vue';

const students = ref(['victor','prince','teve','gallery','kami']);
const btn = ref(true);
const name = ref('');
const email = ref('');
const inkoko = ref<'PupleCard' | 'GreenCard'>('PupleCard');

const amagi = { PupleCard, GreenCard };
const sod = () => btn.value = !btn.value;
const green = () => inkoko.value = 'GreenCard';
const puple = () => inkoko.value = 'PupleCard';
</script>

<template>
  <div class="app-shell">
    <header class="site-header">
      <h1 class="site-brand">Vue CRUD App</h1>
      <nav class="site-nav">
        <router-link to="/">Home</router-link>
        <router-link to="/about">About</router-link>
        <router-link to="/users">Users</router-link>
      </nav>
    </header>

    <section class="page-section">
      <GreetingCard one="hello from vue!" />
      <LifeCycleHooks />

      <div class="card-box">
        <ul>
          <li v-for="s in students" :key="s">{{ s }}</li>
        </ul>
      </div>

      <div :class="{ active: btn }">Toggle state active</div>
      <button class="btn add-btn" @click="sod">Toggle</button>

      <div class="card-box">
        <input v-model="name" placeholder="Name" class="input-field" />
        <input v-model="email" placeholder="Email" class="input-field" />
        <p>{{ name }} - {{ email }}</p>
        <div class="form-actions">
          <button class="btn update-btn" @click="puple">Purple</button>
          <button class="btn add-btn" @click="green">Green</button>
        </div>
      </div>
    </section>

    <router-view />
  </div>
</template>

<style scoped>
.active {
  background: #1e40af;
  padding: 10px;
  border-radius: 8px;
  color: #f8fafc;
}

.form-actions {
  margin-top: 12px;
  display: flex;
  gap: 10px;
}
</style>