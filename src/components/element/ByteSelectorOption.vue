<template>
  <div class="selector-option-item" @click="onClick" :id="option.key" :class="actived ? 'bg-sky-100 text-sky-400' : ''">
    <span class="px-2"><i class="el-icon-check"></i></span> {{ option.label }}
  </div>
</template>

<script lang="ts">
export default {
  name: "ByteSelectorOption",
  emits: ['click'],
  components: {
  },
  props: {
    option: {
      type: Object,
      default: function () {
        return {};
      },
    },
    which: {
      type: String,
      default: "",
    },
  },
  computed: {
    actived: function () {
      return this.which == this.option.key;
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
      this.$emit("click", this.option);
    },
  },
};
</script>
<style scoped></style>
