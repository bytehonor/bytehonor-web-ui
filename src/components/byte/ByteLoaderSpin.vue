<template>
  <div class="size-6">
    <div class="loader"></div>
  </div>
</template>

<script lang="ts">
export default {
  name: "ByteLoaderSpin",
};
</script>

<style scoped>
.loader {
  border: 2px solid #f3f3f3;
  border-radius: 50%;
  border-top: 2px solid #3498db;
  width: 24px;
  height: 24px;
  animation: spin 0.36s linear infinite;
}
 
@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
</style>
