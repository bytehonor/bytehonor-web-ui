<template>
  <div class="p-2 font-medium rounded-sm truncate border" @click="onClick" :id="option.key"
    :class="actived ? 'border-sky-400 text-sky-400' : 'border-slate-300 text-gray-500'">
    <i class="el-icon-check"></i> <span class="pl-2">{{ option.label }}</span>
  </div>
</template>

<script lang="ts">
export default {
  name: "ByteButtonOption",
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
