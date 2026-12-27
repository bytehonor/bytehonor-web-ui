<template>
  <div class="flex items-center h-7">
    <div v-for="option in options" :key="option.key">
      <ByteSwitchOption :which="which" :option="option" @click="onClickOption" />
    </div>
  </div>
</template>

<script lang="ts">
import ByteSwitchOption from "./ByteSwitchOption.vue";
export default {
  name: "ByteSwitch",
  emits: ['change'],
  components: { ByteSwitchOption },
  props: {
    value: {
      type: Boolean,
      default: false,
    }
  },
  watch: {
    value: function () {
      this.init();
    }
  },
  data() {
    return {
      which: "",
      options: [
        { key: "close", label: "关" },
        { key: "open", label: "开" }
      ]
    };
  },
  created() {
    this.init();
  },
  methods: {
    init() {
      let index = this.value ? 1 : 0;
      let option = this.options[index];
      this.which = option.key;
      // console.log("which", this.which);
      this.onChange();
    },
    onChange() {
      let res = "open" === this.which
      this.$emit("change", res);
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
