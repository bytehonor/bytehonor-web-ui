<template>
  <div class="w-full pb-8" :id="id">
    <div class="shadow-lg shadow-sky-100 rounded-sm">
      <ByteLayoutCollapse :show="!ready">
        <div class="text-base font-medium" @click="onFormReady">
          {{ title.length > 1 ? title : config.name }}
        </div>
        <div class="h-10 flex justify-center items-center" @click="onFormReady">
          <span class="text-lg font-bold px-4" :class="config.color">
            <i :class="config.icon"></i>
          </span>
        </div>
      </ByteLayoutCollapse>

      <ByteLayoutCollapse :show="ready">
        <div class="form-px-inner">
          <div class="text-base font-medium">
            {{ config.name || "操作" }}
          </div>
          <slot></slot>
          <ByteButton @click="onFormClick" :dark="true" v-show="easy">
            {{ config.name || "操作" }}
          </ByteButton>
          <ByteButtonConfirm @click="onFormClick" :dark="true" :type="config.level" v-show="!easy">
            {{ config.name || "操作" }}
          </ByteButtonConfirm>
          <ByteButton @click="onFormReady"> 取消 </ByteButton>
        </div>
      </ByteLayoutCollapse>
    </div>
  </div>
</template>

<script lang="ts">
import ByteButton from "./ByteButton.vue";
import ByteButtonConfirm from "./ByteButtonConfirm.vue";
import ByteLayoutCollapse from "./ByteLayoutCollapse.vue";
export default {
  name: "ByteFormContainer",
  components: { ByteButton, ByteButtonConfirm, ByteLayoutCollapse },
  emits: ['state', 'click'],
  props: {
    title: {
      type: String,
      default: "",
    },
    category: {
      type: String,
      default: "query", // query create remove offline
    },
  },
  computed: {
    easy: function () {
      return this.category === '' || 'query' === this.category;
    },
    config: function () {
      let config = {
        name: "搜索",
        level: "primary",
        icon: "el-icon-s-promotion",
        color: "text-primary-clickable",
      }
      if ("create" == this.category) {
        config.name = "创建";
        config.icon = "el-icon-plus";
      }
      if ("subscribe" == this.category) {
        config.name = "订阅";
        config.icon = "el-icon-s-promotion";
      }
      if ("copy" == this.category) {
        config.name = "拷贝";
        config.icon = "el-icon-s-order";
      }
      if ("remove" == this.category) {
        config.name = "删除";
        config.level = "danger";
        config.icon = "el-icon-delete-solid";
        config.color = "text-danger-clickable";
      }
      if ("offline" == this.category) {
        config.name = "下架";
        config.level = "danger";
        config.icon = "el-icon-delete-solid";
        config.color = "text-danger-clickable";
      }
      return config;
    },
  },
  data() {
    return {
      ready: false,
      id: "",
    };
  },
  created() {
    this.id = "form-" + (Math.floor(Math.random() * 10000) + 1);
  },
  methods: {
    onFormReady() {
      this.ready = !this.ready;
      this.$emit("state", this.ready);
    },
    onFormClick() {
      this.ready = !this.ready;
      this.$emit("click");
    }
  },
};
</script>
<style scoped></style>
