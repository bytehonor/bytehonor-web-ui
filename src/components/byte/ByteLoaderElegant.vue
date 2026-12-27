<template>
  <div id="ByteLoaderElegant">
    <div class="z-0">
      <ByteLayoutCollapse :show="ready">
        <slot></slot>
      </ByteLayoutCollapse>
    </div>

    <ByteLayoutFade :show="loading || !loaded">
      <div class="fixed inset-x-0 top-16 h-dvh z-10">
        <div class="h-28 flex justify-center items-center">
          <ByteLoaderSpin />
        </div>
      </div>
    </ByteLayoutFade>
  </div>
</template>

<script lang="ts">
import ByteLayoutCollapse from "./ByteLayoutCollapse.vue";
import ByteLayoutFade from "./ByteLayoutFade.vue";
import ByteLoaderSpin from "./ByteLoaderSpin.vue";
export default {
  name: "ByteLoaderElegant",
  components: { ByteLayoutCollapse, ByteLayoutFade, ByteLoaderSpin },
  props: {
    loading: {
      type: Boolean,
      default: true,
    },
  },
  watch: {
    loading: {
      handler() {
        this.onChange();
      },
      immediate: true,
    }
  },
  data() {
    return {
      ready: false,
      loaded: false,
      timer: null,
    };
  },
  created() {
  },
  unmounted() {
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
  },
  methods: {
    onChange() {
      if (this.timer) {
        clearTimeout(this.timer);
        this.timer = null;
      }
      if (this.loading) {
        this.loaded = false;
        // console.log("onChange1 loading", this.loading, "loaded", this.loaded);
        return;
      }
      this.timer = setTimeout(this.done, 90);
    },
    done() {
      this.timer = null;
      if (this.loading) {
        return;
      }
      // 必须用两个状态控制
      this.loaded = true;
      this.ready = true;
      // console.log("onChange2 loading", this.loading, "loaded", this.loaded);
    }
  },
};
</script>
<style scoped></style>
