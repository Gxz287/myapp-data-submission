import './index.less';
import Title from '../components/title';
import { Card, Row, Col, Statistic, Select, DatePicker, Table, Divider } from 'antd';
import { useState } from 'react';
import { TrophyFilled, TrophyTwoTone, TrophyOutlined } from '@ant-design/icons';

const { Option } = Select;

const cityOptions = [
  { value: '南昌市', label: '南昌市' },
  { value: '九江市', label: '九江市' },
  { value: '抚州市', label: '抚州市' },
];

const statData = [
  {
    title: '未填报数据',
    value: 14,
    detail: '年度: 2，季度: 2，月度: 10',
  },
  {
    title: '待核验数据',
    value: 146,
    detail: '年度: 23，季度: 23，月度: 100',
  },
  {
    title: '核验通过数据',
    value: 146,
    detail: '年度: 23，季度: 23，月度: 100',
  },
  {
    title: '核验未通过数据',
    value: 146,
    detail: '年度: 23，季度: 23，月度: 100',
  },
];

// 新表格列
const columns = [
  {
    title: '年度',
    dataIndex: 'year',
    align: 'center',
    width: 100,
    render: (text, row, index) => {
      return {
        children: text,
        props: { rowSpan: row._yearRowSpan },
      };
    },
  },
  {
    title: '年度填报情况',
    dataIndex: 'yearReport',
    align: 'center',
    width: 120,
    render: (text, row, index) => {
      return {
        children: text,
        props: { rowSpan: row._yearReportRowSpan },
      };
    },
  },
  {
    title: '季度',
    dataIndex: 'quarter',
    align: 'center',
    width: 100,
    render: (text, row, index) => {
      // 每季度第一个月显示季度名并合并3行
      if (index % 3 === 0) {
        return {
          children: text,
          props: { rowSpan: 3 },
        };
      }
      // 其他行不显示
      return {
        children: '',
        props: { rowSpan: 0 },
      };
    },
  },
  {
    title: '月份',
    dataIndex: 'month',
    align: 'center',
    width: 80,
  },
  {
    title: '季度填报情况',
    dataIndex: 'quarterReport',
    align: 'center',
    width: 180,
    render: (text, row, index) => {
      // 每季度第一个月显示季度填报情况并合并3行
      if (index % 3 === 0) {
        return {
          children: text,
          props: { rowSpan: 3 },
        };
      }
      // 其他行不显示
      return {
        children: '',
        props: { rowSpan: 0 },
      };
    },
  },
  {
    title: '月度填报情况',
    dataIndex: 'monthReport',
    align: 'center',
    width: 180,
  },
];

// 生成月度数据和季度合并内容
const monthStatus = [
  '已填报，未核验',
  '已填报，核验未通过',
  '已填报，核验已通过',
  '未填报',
  '未填报',
  '未填报',
  '未填报',
  '未填报',
  '未填报',
  '未填报',
  '未填报',
  '未填报',
];

function getQuarterReport(months) {
  // 如果3个月都一样，返回该内容，否则合并显示
  if (months.every(m => m === months[0])) return months[0];
  return months.join(' / ');
}

const years = [
  { year: '2025年', yearReport: '已填报 已核验' },
  { year: '2024年', yearReport: '已填报 未核验' },
];
const dataSource = years.flatMap((y, yIdx) =>
  Array.from({ length: 12 }, (_, i) => {
    const quarterIdx = Math.floor(i / 3);
    const quarterNames = ['1季度', '2季度', '3季度', '4季度'];
    const qMonths = monthStatus.slice(quarterIdx * 3, quarterIdx * 3 + 3);
    return {
      key: y.year + '-' + i,
      year: i === 0 ? y.year : '',
      yearReport: i === 0 ? y.yearReport : '',
      quarter: i % 3 === 0 ? quarterNames[quarterIdx] : '',
      month: `${i + 1}月`,
      quarterReport: i % 3 === 0 ? getQuarterReport(qMonths) : '',
      monthReport: monthStatus[i],
      // 用于rowSpan
      _yearRowSpan: i === 0 ? 12 : 0,
      _yearReportRowSpan: i === 0 ? 12 : 0,
    };
  })
);

// 地市核验通过数据排名 mock 数据
const cityRankData = [
  { city: '南昌市', year: 1, quarter: 4, month: 12, total: 17 },
  { city: '景德镇市', year: 2, quarter: 8, month: 24, total: 34 },
  { city: '萍乡市', year: 0, quarter: 1, month: 10, total: 11 },
  { city: '九江市', year: 0, quarter: 2, month: 10, total: 12 },
  { city: '新余市', year: 1, quarter: 3, month: 10, total: 14 },
  { city: '鹰潭市', year: 2, quarter: 3, month: 10, total: 15 },
  { city: '赣州市', year: 3, quarter: 1, month: 10, total: 14 },
  { city: '吉安市', year: 1, quarter: 4, month: 11, total: 16 },
  { city: '宜春市', year: 2, quarter: 5, month: 11, total: 18 },
  { city: '抚州市', year: 3, quarter: 11, month: 21, total: 34 },
  { city: '上饶市', year: 4, quarter: 1, month: 12, total: 17 },
];
const cityRankColumns = [
  {
    title: '城市',
    dataIndex: 'city',
    key: 'city',
    align: 'left',
    render: (text) => (
      <span><span style={{ display: 'inline-block', width: 8, height: 8, background: '#222', borderRadius: '50%', marginRight: 8, verticalAlign: 'middle' }} />{text}</span>
    ),
  },
  {
    title: '年度数据（核验通过）',
    dataIndex: 'year',
    key: 'year',
    align: 'center',
  },
  {
    title: '季度数据（核验通过）',
    dataIndex: 'quarter',
    key: 'quarter',
    align: 'center',
  },
  {
    title: '月度数据（核验通过）',
    dataIndex: 'month',
    key: 'month',
    align: 'center',
  },
  {
    title: '总数（核验通过）',
    dataIndex: 'total',
    key: 'total',
    align: 'center',
    render: (text) => <b>{text}</b>,
  },
  {
    title: '排名',
    dataIndex: 'rank',
    key: 'rank',
    align: 'center',
    render: (_, row, idx) => {
      if (idx === 0) return <span><TrophyFilled style={{ color: '#faad14', fontSize: 20, verticalAlign: 'middle' }} /> 1</span>;
      if (idx === 1) return <span><TrophyTwoTone twoToneColor="#faad14" style={{ fontSize: 20, verticalAlign: 'middle' }} /> 2</span>;
      if (idx === 2) return <span><TrophyOutlined style={{ color: '#b08d57', fontSize: 20, verticalAlign: 'middle' }} /> 3</span>;
      return <span>{idx + 1}</span>;
    },
  },
];

export default function StatisticalAnalysis() {
  const [city, setCity] = useState('南昌市');
  const [startYear, setStartYear] = useState();
  const [endYear, setEndYear] = useState();

  return (
    <div style={{ background: '#f5f5f5', minHeight: '100vh', paddingBottom: 32 }}>
      <Title title="统计分析" />
      {/* 统计卡片区 */}
      <div style={{ background: '#fff', padding: 24, margin: '16px 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <span style={{ fontWeight: 600, fontSize: 16 }}>各地市填报及核验统计</span>
          <div style={{ display: 'flex', gap: 8 }}>
            <Select value={city} style={{ width: 120 }} onChange={setCity}>
              {cityOptions.map(opt => <Option key={opt.value} value={opt.value}>{opt.label}</Option>)}
            </Select>
            <DatePicker picker="year" placeholder="开始年份" style={{ width: 120 }} value={startYear} onChange={setStartYear} />
            <span>至</span>
            <DatePicker picker="year" placeholder="结束年份" style={{ width: 120 }} value={endYear} onChange={setEndYear} />
          </div>
        </div>
        <Row gutter={16}>
          {statData.map((item, idx) => (
            <Col span={6} key={item.title}>
              <Card bordered={false} style={{ minHeight: 120 }}>
                <Statistic title={item.title} value={item.value} valueStyle={{ fontSize: 32 }} />
                <div style={{ color: '#999', marginTop: 8 }}>{item.detail}</div>
              </Card>
            </Col>
          ))}
        </Row>
      </div>
      {/* 详细表格区 */}
      <div style={{ background: '#fff', marginTop: 24, padding: 24 }}>
        <span style={{ fontWeight: 600, fontSize: 16 }}>地市填报及核验详细表 - {city}</span>
        <Divider style={{ margin: '16px 0' }} />
        <Table
          bordered
          columns={columns}
          dataSource={dataSource}
          scroll={{ x: 900, y: 400 }}
          pagination={false}
          style={{ marginTop: 16 }}
        />
      </div>
      {/* 各地市核验通过数据排名 */}
      <div style={{ background: '#f8fcff', marginTop: 32, padding: 24, borderRadius: 8 }}>
        <div style={{ fontWeight: 600, fontSize: 18, marginBottom: 16 }}>各地市核验通过数据排名</div>
        <Table
          bordered={false}
          columns={cityRankColumns}
          dataSource={cityRankData.map((item, idx) => ({ ...item, key: idx }))}
          pagination={false}
          rowClassName={(_, idx) => (idx % 2 === 0 ? 'table-row-light' : 'table-row-dark')}
          style={{ background: '#f8fcff' }}
        />
      </div>
    </div>
  );
}
