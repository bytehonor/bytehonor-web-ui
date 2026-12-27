<template>
  <div>
    <transition name="el-fade-in-linear">
      <div v-show="show">
        <slot></slot>
      </div>
    </transition>
  </div>
</template>

<script lang="ts">
export default {
  name: "ByteLayoutFade",
  props: {
    show: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
    };
  },
  created() {
  },
  methods: {
  },
};
</script>

<style scoped>
.sheet-fade-hide {
  /* z-index: -1; */
  overflow: hidden;
}
</style>