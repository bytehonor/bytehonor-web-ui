<template>
  <div class="flex flex-wrap text-sm h-7">
    <div class="px-2" v-for="option in options" :key="option.key">
      <ByteChooserOption :which="which" :option="option" @click="onClickOption" />
    </div>
  </div>
</template>

<script lang="ts">
import type { PropType } from "vue";
import ByteChooserOption from "./ByteChooserOption.vue";
export default {
  name: "ByteChooser",
  emits: ['change'],
  components: { ByteChooserOption },
  props: {
    options: {
      type: Array as PropType<any[]>,
      default: function () {
        return [];
      },
    },
  },
  watch: {
    options: function () {
      this.init();
    }
  },
  data() {
    return {
      which: "",
    };
  },
  created() {
    this.init();
  },
  methods: {
    init() {
      let option = this.options[0];
      if (option) {
        this.which = option.key;
      }
      // console.log("which", this.which);
      this.onChange();
    },
    onChange() {
      this.$emit("change", this.which);
    },
    onClickOption(option) {
      // console.log("option", option);
      this.which = option.key || "";
      this.onChange();
    }
  },
};
</script>
<style scoped></style>
