const bar = {
  series: [{
    name: '用电量',
    type: "bar",
    barWidth: '30%',
    stack: '总量',
    data: [11, 13, 21, 32, 23]
  },
  {
    name: '用水量',
    type: "bar",
    stack: '总量',
    barWidth: '30%',
    data: [31, 13, 11, 32, 23]
  },
  {
    name: '用气量',
    // barWidth: '30%',
    type: "line",
    stack: '总量',
    data: [31, 13, 11, 32, 23]
  },
  {
    name: '用电',
    type: "line",
    stack: '',
    yAxisIndex: 1,
    data: [31, 13, 11, 32, 23],
  }
  ],
  xAxis: [2017, 2018, 2019, 2020, 2021], // 横坐标名称
}

export default {
  bar,
}
