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
  // 工具箱配置
  toolbox: {
    show: true,
    bottom: 1,
    left: 'center',
    orient: 'horizontal',
    // 关键：添加tooltip配置
    tooltip: {
      show: true,
      position: 'top',
      backgroundColor: '#fff',
      borderColor: '#d9d9d9',
      borderWidth: 1,
      textStyle: {
        color: '#333',
        fontSize: 12
      },
      padding: [6, 10],
      extraCssText: 'box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15); border-radius: 4px;',
      formatter: function(params) {
        const titleMap = {
          dataView: '数据视图',
          magicType: '切换图表类型',
          restore: '还原',
          saveAsImage: '保存图片'
        }
        return titleMap[params.featureName] || params.title || ''
      }
    },
    feature: {
      dataView: {
        show: true,
        readOnly: false,
        title: '数据视图'
      },
      magicType: {
        show: true,
        type: ['line', 'bar'],
        title: {
          line: '折线图',
          bar: '柱状图'
        }
      },
      restore: {
        show: false,
        title: '还原'
      },
      saveAsImage: {
        show: true,
        pixelRatio: 2,
        title: '保存图片',
        name: '类别数量占比'
      }
    },
    // 设置线性图标样式
    iconStyle: {
      borderColor: '#000',
      color: 'none'
    },
    emphasis: {
      iconStyle: {
        borderColor: '#1890ff',
        color: 'none'
      }
    }
  },
  // 图表的tooltip配置
  tooltip: {
    show: true,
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
    formatter: function (params) {
      // 只处理饼图的数据提示
      if (params.seriesType === 'pie') {
        return `${params.name}: ${params.value} (${params.percent}%)`
      }
      return null // 其他情况不显示提示
    }
  },
  // 在工具箱上方添加分界线
  graphic: {
    type: 'line',
    left: 'center',
    top: 'auto', // 自动计算位置
    bottom: 50, // 在工具箱上方
    shape: {
      x1: -100, // 线段的起点x偏移
      y1: 0,
      x2: 100, // 线段的终点x偏移
      y2: 0
    },
    style: {
      stroke: '#e5e5e5', // 线条颜色
      lineWidth: 1 // 线条宽度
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
