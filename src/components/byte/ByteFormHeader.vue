<template>
  <div>
    <div class="grid grid-cols-3 pb-4">
      <div></div>
      <div class="flex">
        <ByteAvatar :src="item.logo" :alt="item.name" :size="ready ? 'small' : ''" />
      </div>
      <div>
        <div class="px-4 py-2 text-sky-400 text-right" @click="onClickMenu" v-if="item.menu">
          <span class="text-xs font-semibold"> 排行榜 </span>
          <span class="text-xs"><i class="el-icon-menu"></i></span>
        </div>
      </div>
    </div>

    <!-- <div class="pt-4 font-semibold text-base text-sky-500">
      {{ item.name }}
    </div> -->
  </div>
</template>

<script lang="ts">
import ByteAvatar from "./ByteAvatar.vue";
export default {
  name: "ByteFormHeader",
  emits: ['menu'],
  components: { ByteAvatar },
  props: {
    item: {
      type: Object,
      default: function () {
        return {
          logo: "",
          name: "",
          menu: false,
        };
      },
    },
    ready: {
      type: Boolean,
      default: false,
    }
  },
  computed: {
  },
  data() {
    return {
    };
  },
  created() {
  },
  methods: {
    onClickMenu() {
      this.$emit("menu");
    }
  },
};
</script>

<style scoped></style>
