<template>
  <div>
    <div class="help-title">
      使用帮助
    </div>
    <div class="help-container-amber">
      <div class="help-list">
        <div v-for="(tip, index) in tips" :key="index">{{ tip }}</div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
export default {
  name: "ByteHelp",
  props: {
    color: {
      type: String,
      default: "help-container-amber",
    },
    tips: {
      type: Array,
      default: function () {
        return [];
      },
    },
  },
  data() {
    return {
    };
  },
  created() {
  },
  methods: {
  },
};
</script>

<style scoped></style>
