<template>
  <div>
    <table class="w-full">
      <thead>
        <tr class="h-5">
          <th class="text-xs text-gray-400"> 总市值 </th>
          <th class="text-xs text-gray-400"> 收盘价 </th>
          <th class="text-xs text-gray-400"> 市盈率(静) </th>
          <th class="text-xs text-gray-400"> 市盈率(TTM) </th>
          <th class="text-xs text-gray-400"> 市净率 </th>
        </tr>
      </thead>
      <tbody>
        <tr class="h-5">
          <td class="text-xs">{{ item.total_market_value }}</td>
          <td class="text-xs">{{ item.price }}元</td>
          <td class="text-xs">{{ item.pe_jing }}</td>
          <td class="text-xs">{{ item.pe_ttm }}</td>
          <td class="text-xs">{{ item.pb }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script lang="ts">
export default {
  name: "AssetFinanceHeader",
  components: {
  },
  props: {
    item: {
      type: Object,
      default: function() {
        return {
          total_market_value: "",
          price: "",
          pe_jing: "",
          pe_ttm: "",
          pb: ""
        }
      }
    },
  },
  data() {
    return {
      show: false,
    };
  },
  created() {
  },
  methods: {
    toShareLine() {
      // https://wap.eastmoney.com/quote/stock/1.603366.html
      window.location.href = this.item.preview;
    },
  },
};
</script>
<style scoped></style>
