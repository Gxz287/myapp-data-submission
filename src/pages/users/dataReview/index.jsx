import React, { useState } from 'react';
import { Calendar } from '../components/calendar';
import Title from '../components/title';
import StatisticPanel from '../components/statistic';
import './index.less';
import { Select, Input, Button, Table, DatePicker, Tabs } from 'antd';
import { history } from 'umi';
const { Option } = Select;
const { TabPane } = Tabs;

const quarterOptions = [
  { value: 1, label: '1季度' },
  { value: 2, label: '2季度' },
  { value: 3, label: '3季度' },
  { value: 4, label: '4季度' },
];

const Layout = () => {
  const [dataSource, setDataSource] = useState([
    {
      city: '南昌市',
      periodType: '年度',
      period: '2024',
      maintainer: '张三',
      maintainTime: '2024-01-01',
      status: '待审核',
      approveDesc: '审核说明',
      verifyDesc: '核验说明',
    },
    {
      city: '抚州市',
      periodType: '年度',
      period: '2024',
      maintainer: '张三',
      maintainTime: '2024-01-01',
      status: '待审核',
      approveDesc: '审核说明',
      verifyDesc: '核验说明',
    },  {
      city: '抚州市',
      periodType: '年度',
      period: '2024',
      maintainer: '张三',
      maintainTime: '2024-01-01',
      status: '已审核',
      approveDesc: '审核说明',
      verifyDesc: '核验说明',
    },
    {
      city: '九江市',
      periodType: '年度',
      period: '2024',
      maintainer: '张三',
      maintainTime: '2024-01-01',
      status: '待审核',
      approveDesc: '审核说明',
      verifyDesc: '核验说明',
    },
  ]);
  const [periodType, setPeriodType] = useState('不限');
  const [startYear, setStartYear] = useState();
  const [endYear, setEndYear] = useState();
  const [startMonth, setStartMonth] = useState();
  const [endMonth, setEndMonth] = useState();
  const [startQuarter, setStartQuarter] = useState();
  const [endQuarter, setEndQuarter] = useState();
  const [activeTab, setActiveTab] = useState('待审核');

  // 根据tab过滤数据
  const filteredData = dataSource.filter(item => {
    if (activeTab === '待审核') return item.status === '待审核';
    if (activeTab === '已审核') return item.status !== '待审核';
    return true;
  });

  // 渲染日期选择器
  let periodPicker = null;
  if (periodType === '年度') {
    periodPicker = (
      <>
        <DatePicker
          picker="year"
          placeholder="开始年份"
          style={{ width: 110, marginRight: 4 }}
          value={startYear}
          onChange={setStartYear}
        />
        <span style={{ margin: '0 4px' }}>-</span>
        <DatePicker
          picker="year"
          placeholder="结束年份"
          style={{ width: 110 }}
          value={endYear}
          onChange={setEndYear}
        />
      </>
    );
  } else if (periodType === '月度') {
    periodPicker = (
      <>
        <DatePicker
          picker="month"
          placeholder="开始年月"
          style={{ width: 130, marginRight: 4 }}
          value={startMonth}
          onChange={setStartMonth}
        />
        <span style={{ margin: '0 4px' }}>-</span>
        <DatePicker
          picker="month"
          placeholder="结束年月"
          style={{ width: 130 }}
          value={endMonth}
          onChange={setEndMonth}
        />
      </>
    );
  } else if (periodType === '季度') {
    periodPicker = (
      <>
        <DatePicker
          picker="year"
          placeholder="开始年份"
          style={{ width: 110, marginRight: 4 }}
          value={startYear}
          onChange={setStartYear}
        />
        <span style={{ margin: '0 4px' }}>-</span>
        <DatePicker
          picker="year"
          placeholder="结束年份"
          style={{ width: 110, marginRight: 4 }}
          value={endYear}
          onChange={setEndYear}
        />
      </>
    );
  }

  return (
    <div >
      <Title />
      <div style={{ display: 'flex', gap: 10,justifyContent: 'space-between',background: '#fff' }}>
        <StatisticPanel />
        <Calendar />
      </div>
      <div className='table-container'>
        {/* 查询表单 */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
          <span>周期类型</span>
          <Select value={periodType} style={{ width: 100 }} onChange={setPeriodType}>
            <Option value="不限">不限</Option>
            <Option value="年度">年度</Option>
            <Option value="月度">月度</Option>
            <Option value="季度">季度</Option>
          </Select>
          {periodPicker}
          <span>状态</span>
          <Select placeholder="请选择" style={{ width: 120 }} allowClear>
            <Option value="">全部</Option>
            <Option value="暂存">暂存</Option>
            <Option value="待审核">待审核</Option>
            <Option value="待核验">待核验</Option>
            <Option value="已驳回">已驳回</Option>
            <Option value="核验通过">核验通过</Option>
            <Option value="核验未通过">核验未通过</Option>
          </Select>
          <Input placeholder="请输入" style={{ width: 160 }} />
          <Button type="primary">查询</Button>
          <Button>重置</Button>
          <div style={{ flex: 1 }} />
        </div>
        {/* Tabs切换 */}
        <Tabs activeKey={activeTab} onChange={setActiveTab} style={{ marginBottom: 16 }}>
          <TabPane tab="待审核" key="待审核" />
          <TabPane tab="已审核" key="已审核" />
        </Tabs>
        {/* 数据表格 */}
        <Table
          rowSelection={{}}
          columns={[
            { title: '地市', dataIndex: 'city', key: 'city' },
            { title: '周期类型', dataIndex: 'periodType', key: 'periodType' },
            { title: '数据周期', dataIndex: 'period', key: 'period' },
            { title: '最新维护人', dataIndex: 'maintainer', key: 'maintainer' },
            { title: '最新维护时间', dataIndex: 'maintainTime', key: 'maintainTime' },
            { title: '状态', dataIndex: 'status', key: 'status' },
            { title: '审批说明', dataIndex: 'approveDesc', key: 'approveDesc', ellipsis: true },
            { title: '核验说明', dataIndex: 'verifyDesc', key: 'verifyDesc', ellipsis: true },
            {
              title: '操作',
              key: 'action',
              render: (_, record) => (
                <>
                <span style={{ color: '#7265e6', cursor: 'pointer' }}>
                  <span onClick={() => {history.push('/users/viewDataFilling')}}>查看</span> {record.status === '待审核' ? (<span>撤回</span>) : (<><span>编辑</span><span>删除</span></>)}
                </span>
                </>
              ),
            },
          ]}
          dataSource={filteredData}
          pagination={{ total: filteredData.length, pageSize: 10, current: 1, showSizeChanger: true, showQuickJumper: true, showTotal: t => `共${t}条` }}
          size="middle"
        />
      </div>
    </div>
  );
};

export default Layout;
