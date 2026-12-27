<template>
  <div class="px-2 pb-1 font-medium border-b-2" @click="onClick" :id="option.key"
    :class="actived ? 'text-sky-500 border-sky-400' : 'text-sky-400 border-slate-300'">
    {{ option.label }}
  </div>
</template>

<script lang="ts">
export default {
  name: "ByteChooserOption",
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
