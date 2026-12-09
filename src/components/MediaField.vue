<script setup>
import { ref } from 'vue';
import { cloudEnabled, uploadMedia } from '../lib/cloud.js';
const props = defineProps({
  modelValue: String,
  label: String,
  kind: {
    type: String,
    default: 'image'
  }
});
const emit = defineEmits(['update:modelValue', 'busy']);
const busy = ref(false),
  error = ref('');
async function upload(e) {
  const file = e.target.files?.[0];
  if (!file) return;
  busy.value = true;
  emit('busy', 1);
  error.value = '';
  try {
    emit('update:modelValue', await uploadMedia(file));
  } catch (err) {
    error.value = err.message;
  } finally {
    busy.value = false;
    emit('busy', -1);
    e.target.value = '';
  }
}
</script>
<template>
  <!-- INPUT LINK MEDIA + UPLOAD CLOUD -->
  <label>
    {{label}}
    <input
      :value="modelValue"
      @input="emit('update:modelValue',$event.target.value)"
      placeholder="https://… atau /demo/…"
    />
  </label>
  <label v-if="cloudEnabled" class="upload-label">
    {{busy?'Lagi upload…':'Upload file publik (maks. 10 MB)'}}
    <input
      type="file"
      :accept="kind==='audio'?'audio/mpeg,audio/wav,audio/ogg,audio/mp4':'image/jpeg,image/png,image/webp,image/gif'"
      :disabled="busy"
      @change="upload"
    />
  </label>
  <p v-if="error" class="error">{{error}}</p>
</template>
