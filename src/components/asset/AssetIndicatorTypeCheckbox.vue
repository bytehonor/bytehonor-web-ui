<template>
  <div>
    <ByteCheckbox :options="options" :subject="subject" :css="css" @change="emitChange" />
  </div>
</template>

<script lang="ts">
import type { PropType } from "vue";
import ByteCheckbox from "../byte/ByteCheckbox.vue";
export default {
  name: "AssetIndicatorTypeCheckbox",
  components: { ByteCheckbox },
  emits: ['change'],
  props: {
    options: { // 初始化选中的
      type: Array as PropType<any[]>,
      default: function () {
        return [];
      },
    },
  },
  data() {
    return {
      subject: "指标",
      css: "grid-cols-3 h-24",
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
