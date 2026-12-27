<template>
  <div>
    <div class="text-lg font-semibold">
      {{ item.symbol_name }}
    </div>
    <div class="text-sm pb-1 font-medium text-slate-500">
      <span v-show="full">股票代码</span> {{ item.symbol }}
    </div>
  </div>
</template>

<script lang="ts">
export default {
  name: "AssetSymbolHeader",
  components: {
  },
  props: {
    item: {
      type: Object,
      default: function () {
        return {};
      },
    },
    full: {
      type: Boolean,
      default: true,
    }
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
