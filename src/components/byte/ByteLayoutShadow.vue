<template>
  <div class="w-full pb-8">
    <div class="shadow-xl rounded-sm" :class="classes">
      <slot></slot>
    </div>
  </div>
</template>

<script lang="ts">
export default {
  name: "ByteLayoutShadow",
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