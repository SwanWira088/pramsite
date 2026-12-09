<script setup>
import { ref } from 'vue';
import { signIn } from '../lib/cloud.js';
const email = ref(''),
  password = ref(''),
  busy = ref(false),
  error = ref('');
async function submit() {
  busy.value = true;
  error.value = '';
  try {
    await signIn(email.value, password.value);
    password.value = '';
  } catch (e) {
    error.value = e.message;
  } finally {
    busy.value = false;
  }
}
</script>
<template>
  <!-- FORM LOGIN PEMILIK, BUKAN PASSWORD HARDCODE -->
  <form class="glass form-panel login" @submit.prevent="submit">
    <h2>Masuk dulu.</h2>
    <label>
      Email
      <input v-model="email" type="email" required autocomplete="username"/>
    </label>
    <label>
      Password
      <input v-model="password" type="password" required autocomplete="current-password"/>
    </label>
    <p v-if="error" class="error" role="alert">{{error}}</p>
    <button class="primary" :disabled="busy">{{busy?'Bentar…':'Masuk'}}</button>
  </form>
</template>
