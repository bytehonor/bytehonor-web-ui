<template>
  <div class="flex justify-center items-center font-semibold">
    <span class="text-sm text-sky-400 p-2" @click="onClick">
      <i class="el-icon-back"></i>
    </span>
  </div>
</template>

<script lang="ts">
export default {
  name: "ByteButtonBack",
  emits: ['click'],
  props: {

  },
  data() {
    return {
    }
  },
  computed: {

  },
  created() {
  },
  methods: {
    onClick() {
      this.$emit("click");
    },
  }
}
</script>