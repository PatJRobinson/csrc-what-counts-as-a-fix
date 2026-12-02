<script setup>
const base = import.meta.env.BASE_URL

defineProps({
  camera: { type: String, required: true },
  caption: { type: String, required: true },
})
</script>

<template>
  <figure class="robot-scene">
    <div class="robot-crop">
      <img
        :src="`${base}${camera}-v2.png`"
        :alt="`Hand-drawn reconstruction of the competition robot with its ${camera}`"
      >
      <span class="arena-ball ball-one" aria-hidden="true"></span>
      <span class="arena-ball ball-two" aria-hidden="true"></span>
      <span class="arena-ball ball-three" aria-hidden="true"></span>
    </div>
    <figcaption>{{ caption }}</figcaption>
  </figure>
</template>
