<template>
  <div class="h-full rounded-sm" :class="textColor">
    <div class="h-full flex flex-col justify-between">
      <div class="text-2xl font-medium pt-1"> {{ item.price }} </div>
      <div class="text-lg font-medium">
        <div class="flex justify-around items-end">
          <div> {{ item.gain }} </div>
          <div> {{ item.percent }}% </div>
        </div>
      </div>
    </div>

  </div>
</template>

<script lang="ts">
export default {
  name: "AssetInstantContrast",
  components: {
  },
  props: {
    item: {
      type: Object,
      default: function () {
        return {};
      }
    },
  },
  computed: {
    textColor() {
      let type = this.item.type || 0;
      if (type > 0) {
        return "profit-text-bg";
      }
      if (type < 0) {
        return "loss-text-bg";
      }
      return "non-text-bg";
    }
    // sideClass() {
    //   let side = this.side;
    //   if (side == "buy") {
    //     return "buy-text-bg";
    //   }
    //   if (side == "sell") {
    //     return "sell-text-bg";
    //   }
    //   return "non-text-bg";
    // }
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
