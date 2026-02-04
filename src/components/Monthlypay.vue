<template>
  <div ref="chart" class="eharst">月薪</div>
</template>

<script>
export default {
    name: 'MonthlyPay',

    mounted() {
        const chart = this.$echarts.init(this.$refs.chart)
        const option = {
  title: [
    {
      text: '月新增文章数',
      left: '20',
      textStyle: {
        fontSize: 18,
        fontWeight: 'bold'
      }
    }
  ],
  xAxis: {
    type: 'category',
    boundaryGap: ['10%', '10%'],
    data: ['2019.01.13', '2019.02.13', '2019.03.13', '2019.04.13', '2019.05.13', '2019.06.13', '2019.07.13'],
    axisLine: {
      show: true,
      lineStyle: {
        color: '#ccc'
      }
    },
    axisTick: {
      show: false,
      alignWithLabel: true
    },
    axisLabel: {
      margin: 20,
      color: '#666'
    }
  },
  toolbox: {
    show: true,
    right: 20,
    orient: 'horizontal',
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
        name: '月新增文章数'
      }
    },
    iconStyle: {
      borderColor: '#000',
      color: 'none'
    },
    emphasis: {
      iconStyle: {
        borderColor: '#1890ff',
        color: 'none'
      }
    },
    tooltip: {
      show: true,
      backgroundColor: '#fff',
      borderColor: 'transparent',
      textStyle: {
        color: '#131523',
        fontSize: 12
      },
      padding: [8, 12],
      extraCssText: 'border-radius: 6px; box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);',
      // 强制使用中文标题
      formatter: function(params) {
        // 根据不同的功能返回对应的中文标题
        const titleMap = {
          dataView: '数据视图',
          line: '折线图',
          bar: '柱状图',
          restore: '还原',
          saveAsImage: '保存图片'
        }

        // 如果是magicType功能，需要特殊处理
        if (params && params.featureName === 'magicType') {
          // 这里可以根据当前图表类型返回对应的标题
          return '切换为' + (params.seriesType === 'line' ? '柱状图' : '折线图')
        }

        // 其他功能直接返回对应标题
        return titleMap[params.featureName] || params.title || params.name
      }
    }
  },
  yAxis: {
    type: 'value',
    axisLine: {
      show: true,
      lineStyle: {
        color: '#ccc'
      }
    },
    splitLine: {
      show: true,
      lineStyle: {
        type: 'solid',
        color: '#e5e5e5'
      }
    }
  },
  grid: {
    left: '3%',
    right: '4%',
    bottom: '8%',
    top: 80,
    containLabel: true
  },
  tooltip: {
    trigger: 'axis',
    backgroundColor: '#ffffff',
    borderColor: '#d9d9d9',
    borderWidth: 1,
    padding: [12, 16],
    textStyle: {
      color: '#333',
      fontSize: 14,
      fontWeight: 'normal'
    },
    axisPointer: {
      type: 'none'
    },
    extraCssText: 'box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15); border-radius: 6px;'
  },
  series: [
    {
      name: '月新增文章数',
      data: [820, 932, 901, 934, 1290, 1330, 1320],
      type: 'line',
      smooth: true,
      symbol: 'circle',
      symbolSize: 8,
      lineStyle: {
        width: 3,
        color: '#36C5B3'
      },
      itemStyle: {
        color: '#ffffff',
        borderColor: '#36C5B3',
        borderWidth: 2
      },
      emphasis: {
        itemStyle: {
          color: '#ffffff',
          borderColor: '#1890ff',
          borderWidth: 3
        },
        symbolSize: 12
      },
      areaStyle: {
        // 单色垂直渐变透明
        color: {
          type: 'linear',
          x: 0,
          y: 0,
          x2: 0,
          y2: 1,
          colorStops: [
            { offset: 0, color: 'rgba(54, 197, 179, 0.4)' }, // 顶部颜色（较浓）
            { offset: 1, color: 'rgba(54, 197, 179, 0)' } // 底部颜色（完全透明）
          ]
        }
      }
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
