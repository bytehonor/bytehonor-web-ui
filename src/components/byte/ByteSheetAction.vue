<template>
  <div>
    <transition name="el-zoom-in-bottom">
      <div class="sheet-wrapper" v-if="show">
        <div class="sheet-dialog" ref="box" @click.stop="">
          <div class="font-medium">
            <slot>请选择</slot>
          </div>

          <div class="sheet-items">
            <div v-for="(item, index) in items" :key="index" @click="onClick(item)" class="sheet-item">
              <div>{{ item.name }}</div>
              <div class="sheet-line"></div>
            </div>
          </div>
          <div class="sheet-cancel" @click="onDismiss">取消</div>
        </div>
      </div>
    </transition>
  </div>


</template>

<script lang="ts">
import type { PropType } from "vue";
export default {
  name: "ByteSheetAction",
  emits: ['update:show', 'select'],
  props: {
    cancelable: {
      type: Boolean,
      default: true,
    },
    show: {
      type: Boolean,
      default: false,
    },
    items: {
      type: Array as PropType<any[]>,
    },
  },
  data() {
    return {
      title: "标题"
    };
  },
  methods: {
    onDismiss() {
      this.$emit("update:show", false);
    },
    onClick(item) {
      this.onDismiss();
      this.$emit("select", item);
    }
  },
};
</script>

<style scoped>
.sheet-wrapper {
  background: #000000ff;
  opacity: 0.8;
  width: 100%;
  height: 100%;
  z-index: 1000;
  position: fixed;
  top: 0;
  left: 0;
  display: flex;
  justify-content: bottom;
}

.sheet-dialog {
  position: fixed;
  bottom: 0;
  background-color: #fff;
  margin: auto;
  overflow: hidden;
  padding: 10px 0px;
  width: 100%;
}

.sheet-items {
  padding: 10px 0px;
}

.sheet-item {
  height: 2.2rem;
  line-height: 2.2rem;
}

.sheet-line {
  background: #f2f2f2;
  height: 1px;
}

.sheet-cancel {
  color: red;
  height: 2rem;
  line-height: 2rem;
}
</style>