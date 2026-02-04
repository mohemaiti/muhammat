<template>
  <div ref="chart" class="eharst">文章访问量</div>
</template>

<script>
export default {
    mounted() {
        const chart = this.$echarts.init(this.$refs.chart)
            const option = {
  title: {
    text: '文章访问量',
    left: '40',
    textStyle: {
      fontSize: 18,
      fontWeight: 'bold'
    }
  },
  tooltip: {
    trigger: 'axis',
    axisPointer: {
      type: 'shadow'
    }
  },
  // 修改工具箱样式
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
        name: '文章访问量'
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
    },
    // 使用之前成功的tooltip配置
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
  legend: {
    data: ['奇趣事', '会生活', '爱旅行', '趣美味'],
    left: '40',
    top: 50,
    itemWidth: 14,
    itemHeight: 14,
    itemStyle: {
      borderRadius: 0
    }
  },
  grid: {
    left: '3%',
    right: '4%',
    bottom: '3%',
    top: '120px',
    containLabel: true,
    borderWidth: 1,
    borderColor: '#f5f5f5'
  },
  xAxis: {
    type: 'category',
    data: ['1月', '2月', '3月', '4月'],
    axisLine: {
      lineStyle: {
        color: '#ccc',
        width: 1
      }
    },
    axisTick: {
      show: false,
      alignWithLabel: true
    },
    axisLabel: {
      margin: 20
    },
    boundaryGap: true
  },
  yAxis: {
    type: 'value',
    nameLocation: 'end',
    nameGap: 20,
    nameRotate: 0,
    max: 1000,
    axisLine: {
      show: true,
      lineStyle: {
        color: '#ccc',
        width: 1
      },
      onZero: false
    },
    axisTick: {
      show: false
    },
    splitLine: {
      lineStyle: {
        color: '#f5f5f5',
        width: 1
      },
      show: true
    }
  },
  series: [
    {
      name: '奇趣事',
      type: 'bar',
      barWidth: '5%',
      barGap: '60%',
      barCategoryGap: '60%',
      data: [320, 450, 580, 720],
      itemStyle: {
        color: '#7DBFFF',
        borderRadius: [5, 5, 0, 0]
      }
    },
    {
      name: '会生活',
      type: 'bar',
      barWidth: '5%',
      data: [280, 380, 480, 620],
      itemStyle: {
        color: '#5482FA',
        borderRadius: [5, 5, 0, 0]
      }
    },
    {
      name: '爱旅行',
      type: 'bar',
      barWidth: '5%',
      data: [300, 420, 520, 680],
      itemStyle: {
        color: '#586EE6',
        borderRadius: [5, 5, 0, 0]
      }
    },
    {
      name: '趣美味',
      type: 'bar',
      barWidth: '5%',
      data: [350, 500, 600, 780],
      itemStyle: {
        color: '#68DEB3',
        borderRadius: [5, 5, 0, 0]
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
  height: 420px;
}

</style>
