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
    left: 'center',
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
  toolbox: {
    show: true,
    feature: {
      dataView: { readOnly: false },
      magicType: { type: ['line', 'bar'] },
      restore: {},
      saveAsImage: {}
    }
  },
  legend: {
    data: ['奇趣事', '会生活', '爱旅行', '趣美味'],
    top: 60,
    itemWidth: 14, // 设置图例标记宽度
    itemHeight: 14, // 设置图例标记高度
    itemStyle: {
      borderRadius: 0 // 设置直角
    }
  },
  grid: {
    left: '3%',
    right: '4%',
    bottom: '3%',
    top: '150px',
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
    name: '访问量',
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
        color: '#5885E8',
        borderRadius: [5, 5, 0, 0]
      }
    },
    {
      name: '会生活',
      type: 'bar',
      barWidth: '5%',
      data: [280, 380, 480, 620],
      itemStyle: {
        color: '#12CFD5',
        borderRadius: [5, 5, 0, 0]
      }
    },
    {
      name: '爱旅行',
      type: 'bar',
      barWidth: '5%',
      data: [300, 420, 520, 680],
      itemStyle: {
        color: '#00CE68',
        borderRadius: [5, 5, 0, 0]
      }
    },
    {
      name: '趣美味',
      type: 'bar',
      barWidth: '5%',
      data: [350, 500, 600, 780],
      itemStyle: {
        color: '#FF9565',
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
