<template>
  <div class="flex justify-center">
    <ByteChooser :options="options" @change="onChange" />
  </div>
</template>

<script lang="ts">
import ByteChooser from "../element/ByteChooser.vue";
export default {
  name: "AssetKindSelector",
  components: { ByteChooser },
  emits: ['change'],
  props: {
  },
  data() {
    return {
      options: [
        { key: "", label: "全部" },
        { key: "index", label: "指数" },
        { key: "industry", label: "板块" },
        { key: "share", label: "股票" },
      ]
    };
  },
  created() {
  },
  methods: {
    onChange(key) {
      this.$emit("change", key);
    },
  },
};
</script>
<style scoped></style>
