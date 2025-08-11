import { icons } from "antd/es/image/PreviewGroup";

/**
 * 环形图
 * @param {array} data [{name:xx, value:xx}]
 * @param {string} title 图表名称
 * @param {string} allName 总数量，总用电量等
 * @param {string} unit 数学单位
 * @returns options对象
 */
export const DoughnutChart = (data, title, allName, unit = '') => {
  if (!data) return
  let num = data.reduce((n, i) => {
    return (n += i.value);
  }, 0)
  return {
    color: ['#45C2E0', '#ff9000', '#FFC851', '#5A5476', '#1869A0', '#FF9393'],
    tooltip: {
      trigger: 'item'
    },
    graphic: {
      type: 'text',
      left: 'center',
      top: 'center',
      style: {
        text:
          allName +
          '\n\n' + num
        ,
        textAlign: 'center',
        fill: '#333',
        width: 30,
        height: 30,
        fontSize: 14
      }
    },
    legend: {
      orient: 'vertical',
      top: '40%',
      right: '5%',
      icon: 'circle',
      textStyle: {
        align: 'left',
        verticalAlign: 'middle',
        rich: {
          name: {
            color: 'rgba(0,0,0,0.5)',
            fontSize: 12,
          },
          value: {
            color: 'rgba(0,0,0,0.5)',
            fontSize: 12,
          },
          rate: {
            color: 'rgba(0,0,0,0.9)',
            fontSize: 12,
          },
        },
      },
      formatter: (name) => {
        if (data.length) {
          const item = data.filter((item) => item.name === name)[0];
          return `{name|${name}}`;
        }
      },
    },
    series: [
      {
        name: title,
        type: 'pie',
        radius: ['40%', '70%'],
        avoidLabelOverlap: false,
        label: {
          normal: {
            show: true,
            formatter: '{d}%',
            position: 'inside',
          },
        },
        itemStyle: {
          borderWidth: 2, //设置border的宽度有多大
          borderColor: '#fff',
        },
        labelLine: {
          show: false
        },
        data: data
      }
    ]
  };
}

/**
 * 南丁格尔玫瑰图
 * @param {array} data [{name:xx, value:xx}]
 * @param {string} title 图表名称
 * @returns
 */
export const NightingaleChart = (data, title) => {
  data.sort((a, b) => b.value - a.value);
  return {
    // title: {
    //   text: 'Nightingale Chart',
    //   subtext: 'Fake Data',
    //   left: 'center'
    // },
    tooltip: {
      trigger: 'item',
      formatter: '{a} <br/>{b} : {c} ({d}%)'
    },
    series: [
      {
        name: title,
        type: 'pie',
        radius: [20, 140],
        center: ['25%', '50%'],
        roseType: 'radius',
        itemStyle: {
          borderRadius: 5
        },
        label: {
          show: false
        },
        labelLine: {
          show: false,
          showAbove: true,
          length: 1
        },
        label: {
          normal: {
            show: true,
            formatter: '{d}%',
            position: 'inside',
          },
        },
        // emphasis: {
        //   label: {
        //     show: true
        //   }
        // },
        data: data,
      },
    ]
  }
}

export const StackedLineChart = (data) => {
  if (!data) return
  let name = []
  data.series.forEach(element => {
    name.push(element.name)
  });
  return {
    tooltip: {
      trigger: 'axis'
    },
    legend: {
      data: name,
      icon: 'rect',
      itemHeight: 6,
      itemWidth: 15,
      left: '10%',
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      boundaryGap: ['20%', '20%'],
      data: data.xAxis
    },
    yAxis: [
      {
        name: '交易额（亿元）',
        type: 'value',
        min: 0,
        max: 100,
        axisLabel: {            // 坐标轴标签样式设置
          textStyle: { fontSize: 14 },
          formatter: '{value} 件',     // 给坐标轴标签加单位
        },
        nameTextStyle: { fontSize: 14 },
      }, {
        name: "增长率(%)",
        type: "value",
        min: 0,
        max: 100,
        position: "right",
        formatter: "{value}%",
        axisLabel: {
          textStyle: { fontSize: 16 },
          formatter: '{value} %',     // 给坐标轴标签加单位
        },
        nameTextStyle: { fontSize: 16 },
        itemStyle: {
          color: "#ffd07a"
        },
      }
    ],
    series: data.series
  }
}
