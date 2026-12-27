<template>
  <div class="checkbox-option-item" @click="onClick" :id="option.key"
    :class="actived ? 'bg-sky-100 text-sky-400' : ''">
    <span class="px-1"><i class="el-icon-plus"></i></span> {{ option.label }}
  </div>
</template>

<script lang="ts">
export default {
  name: "ByteCheckboxOption",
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
    whiches: {
      type: Array,
      default: function () {
        return [];
      },
    },
  },
  computed: {
    actived: function () {
      if (this.whiches.length < 1) {
        return false;
      }
      return this.whiches.indexOf(this.option.key) > -1;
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
