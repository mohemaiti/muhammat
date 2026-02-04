<template>
  <div ref="chart" class="eharst"></div>
</template>

<script>
export default {
    mounted() {
        const chart = this.$echarts.init(this.$refs.chart)
        const option = {
  title: {
    text: '类别数量占比',
    left: '10',
    top: 10,
    textStyle: {
      fontSize: 16,
      fontWeight: '500'
    }
  },
  legend: {
    type: 'plain',
    orient: 'vertical',
    left: 'center',
    top: '205',
    align: 'left',
    itemGap: 15,
    itemWidth: 16,
    itemHeight: 16,
    symbolKeepAspect: false,
    textStyle: {
      fontSize: 14
    },
    formatter: function (name) {
      const dataItem = option.series[0].data.find((item) => item.name === name)
      if (dataItem) {
        const total = option.series[0].data.reduce(
          (sum, item) => sum + item.value,
          0
        )
        const percent = ((dataItem.value / total) * 100).toFixed(0)
        return `${name}                          ${percent}%`
      }
      return name
    }
  },
  // 添加饼图的tooltip配置，显示白色背景提示
  tooltip: {
    trigger: 'item',
    backgroundColor: '#fff',
    borderColor: '#d9d9d9',
    borderWidth: 1,
    textStyle: {
      color: '#333',
      fontSize: 14
    },
    padding: [12, 16],
    extraCssText: 'box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15); border-radius: 6px;',
    formatter: '{b}: {c} ({d}%)'
  },
  toolbox: {
    show: true,
    bottom: 10,
    left: 'center',
    itemSize: 18,
    feature: {
      dataView: { readOnly: false },
      magicType: { type: ['line', 'bar'] },
      restore: {},
      saveAsImage: {}
    }
  },
  series: [
    {
      name: '类别数量占比',
      type: 'pie',
      center: ['50%', '30%'],
      radius: ['30%', '45%'],
      avoidLabelOverlap: false,
      itemStyle: {
        borderColor: '#fff',
        borderWidth: 2
      },
      label: {
        show: false,
        position: 'center',
        formatter: '{b}\n{d}%'
      },
      emphasis: {
        // 关闭中间黑色大的提示
        label: {
          show: false
        },
        scale: true,
        scaleSize: 10
      },
      labelLine: {
        show: false
      },
      data: [
        { value: 40, name: '奇趣事' },
        { value: 30, name: '会生活' },
        { value: 20, name: '爱旅行' },
        { value: 10, name: '美食味' }
      ],
      color: ['#7DBFFF', '#5482FA', '#586EE6', '#68DEB3']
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
