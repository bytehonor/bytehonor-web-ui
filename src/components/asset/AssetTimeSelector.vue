<template>
  <div>
    <ByteSelector placeholder="请选择时间" :options="times" @change="onOptionChange" />
  </div>
</template>

<script lang="ts">
import type { PropType } from "vue";
import ByteSelector from "../element/ByteSelector.vue";
export default {
  name: "AssetTimeSelector",
  emits: ['change'],
  components: { ByteSelector },
  props: {
    times: {
      type: Array as PropType<any[]>,
      default: function () {
        return [];
      },
    },
  },
  data() {
    return {
    };
  },
  created() {
  },
  methods: {
    onOptionChange(key) {
      this.$emit("change", key);
    },
  },
};
</script>

<style scoped></style>
