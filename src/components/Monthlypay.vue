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
            left: 'center',
            textStyle: {
              fontSize: 18,
              fontWeight: 'bold'
            }
          },
          {
            text: '新增文章',
            left: 'center',
            top: 40,
            textStyle: {
              fontSize: 12,
              color: '#131523'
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
          top: 10,
          feature: {
            dataView: { readOnly: false },
            magicType: { type: ['line', 'bar'] },
            restore: {},
            saveAsImage: {}
          }
        },
        yAxis: {
          type: 'value',
          name: '月新增文章数',
          nameTextStyle: {
            color: '#A1A7C4',
            fontSize: 14,
            padding: [0, 0, 10, 10]
          },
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
              color: '#FF8C00'
            },
            itemStyle: {
              color: '#fff',
              borderColor: '#FF8C00',
              borderWidth: 2
            },
            areaStyle: {
              color: '#FF8C00'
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
