import { List, Image, Button, Tree, Tabs, Table, Input, Descriptions, Tag, Tooltip } from 'antd';
import { EyeOutlined, FileOutlined } from '@ant-design/icons';
import { useState } from 'react';

const notFilled = require('../img/notFilledIn.svg');
const completed = require('../img/completed.svg');
const partiallyFilledIn = require('../img/partiallyFilledIn.svg');

const industryTreeData = [
  {
    title: '总计',
    key: 'total',
    children: [
      { title: '煤炭开采和洗选业', key: 'coal' },
      { title: '黑色金属矿采选业', key: 'black_metal' },
      { title: '有色金属矿采选业', key: 'nonferrous_metal' },
      { title: '烟草制品业', key: 'tobacco' },
      { title: '纺织业', key: 'textile' },
      // ... 省略部分行业
    ],
  },
];

const tabItems = [
  { key: 'energy', label: '分行业分品类能源消费量' },
  { key: 'consumption', label: '能源消费总量' },
  { key: 'product', label: '工业产品产量' },
  { key: 'regional', label: '地区生产总值' },
  { key: 'valueAdded', label: '分行业增加值' },
  { key: 'balance', label: '能源平衡表' },
  { key: 'electricity', label: '行业用电量' },
  { key: 'generation', label: '发电量' },
];

const tableColumns = [
  { title: '行业名称', dataIndex: 'industry', width: 120 },
  { title: '数据项', dataIndex: 'item', width: 120 },
  { title: '能源消费量数据', dataIndex: 'value', width: 180, render: (text, record, idx) => <Input placeholder="请输入" /> },
  { title: '', dataIndex: 'unit', width: 60, render: () => '万吨' },
];

const tableData = [
  { key: '1', industry: '总计', item: '原煤', value: '', unit: '万吨' },
  { key: '2', industry: '总计', item: '洗精煤', value: '', unit: '万吨' },
  { key: '3', industry: '总计', item: '其他洗煤', value: '', unit: '万吨' },
  { key: '4', industry: '总计', item: '焦炭', value: '', unit: '万吨' },
  { key: '5', industry: '总计', item: '原油', value: '', unit: '万吨' },
  { key: '6', industry: '总计', item: '汽油', value: '', unit: '万吨' },
  { key: '7', industry: '总计', item: '煤油', value: '', unit: '万吨' },
  { key: '8', industry: '总计', item: '柴油', value: '', unit: '万吨' },
  { key: '9', industry: '总计', item: '燃料油', value: '', unit: '万吨' },
];

const city = '南昌市';
const periodType = '年度';
const period = '2025';

export default function DataSubmission({ current, setCurrent, uploadedFiles = [] }) {
  const [activeTab, setActiveTab] = useState('energy');
  const [selectedKeys, setSelectedKeys] = useState(['total']);
  const showTree = activeTab === 'energy' || activeTab === 'balance';
  return (
    <div style={{ background: '#fff', padding: 24, maxWidth: '100%', margin: '32px auto', borderRadius: 8 }}>
      {/* 展示区 */}
      <Descriptions column={4} size="small" style={{ marginBottom: 16 }}>
        <Descriptions.Item label="所属地市">{city}</Descriptions.Item>
        <Descriptions.Item label="周期类型">{periodType}</Descriptions.Item>
        <Descriptions.Item label="数据周期">{period}</Descriptions.Item>
        <Descriptions.Item label="证明材料">
          {uploadedFiles.length === 0 ? '无' : uploadedFiles.map(file => (
            <span key={file.uid} style={{ display: 'inline-block', marginRight: 12 }}>
              <FileOutlined style={{ marginRight: 4 }} />{file.name}
              <Tooltip title="查看"><EyeOutlined style={{ marginLeft: 8, cursor: 'pointer' }} /></Tooltip>
            </span>
          ))}
        </Descriptions.Item>
        <Descriptions.Item label="指标数据">
          <span style={{ display: 'inline-block', marginRight: 12 }}  >
            <span style={{
              display: 'inline-block',
              width: 16,
              height: 16,
              marginRight: 8,
              background: '#d9d9d9',
              borderRadius: '50%',
              textAlign: 'center',
            }}><img src={notFilled} alt="notFilled" style={{ width: 16, height: 16, marginRight: 8 }} /></span>表示全部未填</span>
          <span style={{
            display: 'inline-block',
            width: 16,
            height: 16,
            marginRight: 8,
            background: '#ffe7ba',
            borderRadius: '50%',
            textAlign: 'center',
          }}><img src={partiallyFilledIn} alt="partiallyFilledIn" style={{ width: 16, height: 16, marginRight: 8 }} /></span> <span>表示部分已填</span>
          <span style={{
            display: 'inline-block',
            width: 16,
            height: 16,
            marginRight: 8,
            background: '#52c41a',
            borderRadius: '50%',
            textAlign: 'center',
          }}><img src={completed} alt="completed" style={{ width: 16, height: 16, marginRight: 8 }} /></span> <span>表示全部已填</span>
        </Descriptions.Item>
      </Descriptions>
      {/* Tabs在最上方 */}
      <Tabs
        items={tabItems.map(tab => ({ key: tab.key, label: tab.label }))}
        activeKey={activeTab}
        onChange={setActiveTab}
        type="line"
        style={{ marginBottom: 16 }}
      />
      {/* Tabs下方内容区：部分tab有Tree+Table，部分tab只有Table */}
      {showTree ? (
        <div style={{ display: 'flex', gap: 16 }}>
          {/* 左侧行业树 */}
          <div style={{ width: 260, background: '#fafafa', border: '1px solid #eee', borderRadius: 6, padding: 12, overflow: 'auto', height: 420 }}>
            <Tree
              treeData={industryTreeData}
              defaultExpandAll
              selectedKeys={selectedKeys}
              onSelect={keys => setSelectedKeys(keys)}
            />
          </div>
          {/* 右侧表格内容区 */}
          <div style={{ flex: 1, minWidth: 600 }}>
            <Table
              columns={tableColumns}
              dataSource={tableData}
              bordered
              pagination={false}
              size="small"
              style={{ background: '#fff' }}
              scroll={{ y: 340 }}
            />
          </div>
        </div>
      ) : (
        <div style={{ minWidth: 600 }}>
          <Table
            columns={tableColumns}
            dataSource={tableData}
            bordered
            pagination={false}
            size="small"
            style={{ background: '#fff' }}
            scroll={{ y: 340 }}
          />
        </div>
      )}
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 16 }}>
        <Button onClick={() => setCurrent(current - 1)}>上一步</Button>
        <Button type="primary">提交</Button>
      </div>
    </div>
  );
}
