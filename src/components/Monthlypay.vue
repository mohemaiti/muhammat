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
    feature: {
      dataView: { readOnly: false },
      magicType: { type: ['line', 'bar'] },
      restore: {},
      saveAsImage: {}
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
        color: '#fff',
        borderColor: '#36C5B3',
        borderWidth: 2
      },
      areaStyle: {
        color: {
          type: 'linear',
          x: 0,
          y: 0,
          x2: 1,
          y2: 0,
          colorStops: [
            { offset: 0, color: 'rgba(102, 221, 204, 0.8)' },
            { offset: 0.5, color: 'rgba(54, 197, 179, 0.6)' },
            { offset: 1, color: 'rgba(0, 123, 167, 0.8)' }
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
