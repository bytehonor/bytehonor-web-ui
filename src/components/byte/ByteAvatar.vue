<template>
  <!-- 外层flex则居中 -->
  <div class="mx-auto">
    <img :src="src" loading="lazy" :class="inner" class="rounded-full shadow-lg" :alt="alt" @click="onClick" />
  </div>
</template>

<script lang="ts">
// const SIZE_LARGE_W = "w-32";
// const SIZE_MEDIUM_W = "w-24";
// const SIZE_SMALL_W = "w-16";
// const SIZE_MINI_W = "w-12";

const SIZE_LARGE = "w-32 h-32";
const SIZE_MEDIUM = "w-24 h-24";
const SIZE_SMALL = "w-16 h-16";
const SIZE_MINI = "w-12 h-12";
const SIZE_MICRO = "w-6 h-6";

export default {
  name: "ByteAvatar",
  emits: ['click'],
  props: {
    src: {
      type: String,
      default: "https://res.digitcdn.com/v1/vue/img/loading_v1.gif",
    },
    alt: {
      type: String,
      default: "图片",
    },
    size: {
      type: String,
      default: "medium",
    }
  },
  computed: {
    // outter: function () {
    //   if ("medium" == this.size) {
    //     return SIZE_MEDIUM_W;
    //   }
    //   if ("large" == this.size) {
    //     return SIZE_LARGE_W;
    //   }
    //   if ("small" == this.size) {
    //     return SIZE_SMALL_W;
    //   }
    //   if ("mini" == this.size) {
    //     return SIZE_MINI_W;
    //   }
    //   return SIZE_MEDIUM_W;
    // },
    inner: function () {
      if ("medium" == this.size) {
        return SIZE_MEDIUM;
      }
      if ("large" == this.size) {
        return SIZE_LARGE;
      }
      if ("small" == this.size) {
        return SIZE_SMALL;
      }
      if ("mini" == this.size) {
        return SIZE_MINI;
      }
      if ("micro" == this.size) {
        return SIZE_MICRO;
      }
      return SIZE_MEDIUM;
    },
  },
  data() {
    return {
    };
  },
  created() {
  },
  methods: {
    onClick() {
      this.$emit("click");
    }
  },
};
</script>