<template>
  <div>
    <ByteCheckbox :values="values" :options="options" :subject="subject" :css="css" @change="emitChange" />
  </div>
</template>

<script lang="ts">
import type { PropType } from "vue";
import ByteCheckbox from "../element/ByteCheckbox.vue";
export default {
  name: "AssetScaleCheckbox",
  components: { ByteCheckbox },
  emits: ['change'],
  props: {
    values: { // 初始化选中的
      type: Array as PropType<any[]>,
      default: function () {
        return [];
      },
    },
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
    return {
      subject: "周期",
      css: "grid-cols-4 h-8",
    };
  },
  created() {
  },
  methods: {
    emitChange(keys) {
      // console.log("keys", keys);
      this.$emit("change", keys);
    },
  },
};
</script>
<style scoped></style>
