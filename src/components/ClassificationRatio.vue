<template>
  <div ref="chart" class="eharst"></div>
</template>

<script>
export default {
    mounted() {
        const chart = this.$echarts.init(this.$refs.chart)
        const option = {
          title: {
            text: '文章分类统计',
            left: 'center',
            top: 28,
            textStyle: {
              fontSize: 16,
              fontWeight: 'bold'
            }
          },
          toolbox: {
            show: true,
            top: 45,
            left: 'center',
            feature: {
              dataView: { readOnly: false },
              restore: {},
              saveAsImage: {}
            }
          },
          tooltip: {
            trigger: 'item'
          },
            legend: {
              top: '90px',
              left: 'center',
              orient: 'horizontal',
                type: 'plain',
              pageButtonItemGap: 5,
              pageButtonGap: 10,
              pageButtonPosition: 'end',
              pageFormatter: '{current}/{total}',
              pageTextStyle: {
                fontSize: 12
              },
              itemWidth: 12,
              itemHeight: 12,
              itemGap: 10,
              width: '350px',
              textStyle: {
                fontSize: 12,
                color: '#666'
              }
            },
          color: ['#5470c6', '#91cc75', '#fac858', '#ee6666'],
          series: [
            {
              name: '文章数量',
              type: 'pie',
              radius: ['30%', '40%'],
              center: ['50%', '55%'],

              data: [
                { value: 100, name: '奇趣事' },
                { value: 80, name: '会生活' },
                { value: 60, name: '爱旅行' },
                { value: 40, name: '趣美味' }
              ]
            }
          ]

    }
    chart.setOption(option)
}

}
</script>

<style lang="less" scoped>

.eharst {
  width: 100%;
  height: 400px;
}

</style>
