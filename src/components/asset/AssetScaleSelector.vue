<template>
  <div class="flex justify-center">
    <ByteChooser :options="options" @change="onChange" />
  </div>
</template>

<script lang="ts">
import type { PropType } from "vue";
import ByteChooser from "../element/ByteChooser.vue";
export default {
  name: "AssetScaleSelector",
  components: { ByteChooser },
  emits: ['change'],
  props: {
    options: {
      type: Array as PropType<any[]>,
      default: function () {
        return [
          { key: "1d", label: "日线" },
          { key: "1w", label: "周线" },
        ];
      },
    },
  },
  data() {
    return {};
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
