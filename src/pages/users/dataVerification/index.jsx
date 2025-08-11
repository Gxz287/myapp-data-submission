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


  return (
    <div >
      <Title />
      <div style={{ display: 'flex', gap: 10,justifyContent: 'space-between',background: '#fff' }}>
        <StatisticPanel />
        <Calendar />
      </div>
      <div className='table-container'>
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
          dataSource={dataSource}
          pagination={{ total: dataSource.length, pageSize: 10, current: 1, showSizeChanger: true, showQuickJumper: true, showTotal: t => `共${t}条` }}
          size="middle"
        />
      </div>
    </div>
  );
};

export default Layout;
