<script setup>
import { ref, watch, nextTick } from 'vue';
import { safeUrl } from '../lib/site.js';
const props = defineProps({
  item: Object
});
const emit = defineEmits(['close']);
const dialog = ref(null);
watch(() => props.item, async item => {
  await nextTick();
  if (item && !dialog.value.open) dialog.value.showModal();else if (!item && dialog.value.open) dialog.value.close();
});
</script>
<template>
  <!-- POPUP FOTO BESAR -->
  <dialog ref="dialog" class="media-dialog" @close="emit('close')" @click.self="emit('close')">
    <div v-if="item">
      <button class="icon-button close" @click="emit('close')" aria-label="Tutup">×</button>
      <img :src="safeUrl(item.image,{media:true}) || '/demo/blue.svg'" :alt="item.title"/>
      <div class="dialog-copy">
        <small>{{ item.date || item.category }}</small>
        <h2>{{ item.title }}</h2>
        <p v-if="item.note">{{ item.note }}</p>
      </div>
    </div>
  </dialog>
</template>
