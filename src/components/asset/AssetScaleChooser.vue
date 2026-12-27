<template>
  <div class="flex justify-center">
    <ByteChooser :options="options" @change="onChange" />
  </div>
</template>

<script lang="ts">
import type { PropType } from "vue";
import ByteChooser from "../element/ByteChooser.vue";
export default {
  name: "AssetScaleChooser",
  components: { ByteChooser },
  emits: ['change'],
  props: {
    scales: {
      type: Array as PropType<any[]>,
      default: function () {
        return [];
      }
    }
  },
  computed: {
    options: function () {
      let options = [
        { key: "4h", label: "4小时" },
        { key: "1d", label: "1日线" },
        { key: "1w", label: "1周线" },
      ];
      let copy = [];
      if (this.scales.length > 0) {
        for (let option of options) {
          if (this.scales.indexOf(option.key) > -1) {
            copy.push(option);
          }
        }
      }
      return copy;
    }
  },
  data() {
    return {
      scale: "",
    };
  },
  created() {
  },
  methods: {
    onChange(key) {
      // console.log("scale chhoser", key);
      if (this.scale !== key) {
        this.scale = key;
        this.$emit("change", key);
      }
    },
  },
};
</script>
<style scoped></style>
