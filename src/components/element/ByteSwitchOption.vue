<template>
  <div class="px-2 py-0.5 font-medium border " @click="onClick" :id="option.key"
    :class="classes">
    {{ option.label }}
  </div>
</template>

<script lang="ts">
export default {
  name: "ByteSwitchOption",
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
    classes: function () {
      let css = "";
      let actived = this.which == this.option.key;
      let open = "open" == this.which;
      if (actived) {
        css = open ? "text-slate-50 bg-sky-400 border-sky-400" : "text-slate-50 bg-slate-300 border-slate-300";
      } else {
        css = "text-slate-400 border-slate-200";
      }
      return css;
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
