<template>
  <div class="flex justify-center items-center font-semibold" :class="classes">
    <slot>标题</slot>
  </div>
</template>

<script lang="ts">
const TEXT_LARGE = "h-14 text-xl";
const TEXT_MEDIUM = "h-12 text-lg";
const TEXT_NORMAL = "h-12 text-base";

export default {
  name: "ByteTitle",
  props: {
    size: {
      type: String,
      default: "medium",
    }
  },
  computed: {
    classes: function () {
      if ("medium" == this.size) {
        return TEXT_MEDIUM;
      }
      if ("large" == this.size) {
        return TEXT_LARGE;
      }
      if ("normal" == this.size) {
        return TEXT_NORMAL;
      }
      return TEXT_MEDIUM;
    },
  },
};
</script>