<template>
  <div class="menu-grid-item" @click="onClick">
    <slot></slot>
  </div>
</template>

<script lang="ts">
export default {
  name: "ByteMenuContainer",
  emits: ['click'],
  props: {
    classes: {
      type: String,
      default: "",
    },
  },
  methods: {
    onClick() {
      this.$emit("click");
    }
  },
};
</script>