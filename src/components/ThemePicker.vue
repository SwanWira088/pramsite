<script setup>
import { editions, useTimeTheme } from '../composables/useTimeTheme.js';
const { edition, choice, clock, setChoice } = useTimeTheme();
</script>
<template>
  <!-- PILIH SUASANA: otomatis atau coba edisi lain secara manual. -->
  <label class="theme-picker" :title="edition.hours">
    <span aria-hidden="true">{{ edition.icon }}</span>
    <span class="theme-clock">{{ clock }}</span>
    <select aria-label="Tema SWAN" :value="choice" @change="setChoice($event.target.value)">
      <option value="auto">Auto</option>
      <option v-for="item in editions" :key="item.id" :value="item.id">{{ item.label }}</option>
    </select>
  </label>
</template>
