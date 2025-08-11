import { Tabs } from 'antd';
import { useState } from 'react';
import OperationRecord from '../components/operationRecord';
import DataSubmission from './dataSubmission';

export default function ViewDataFilling() {
  const [activeTab, setActiveTab] = useState('energy');
  const tabItems = [
    { key: 'energy', label: '填报数据信息' },
    { key: 'balance', label: '操作记录' },
  ];
  return <div>
    <Tabs
      items={tabItems}
      activeKey={activeTab}
      onChange={setActiveTab}
      type="line"
      style={{ marginBottom: 16 }}
    />
    <div style={{ background: '#fff', padding: 24, maxWidth: '100%', margin: '32px auto', borderRadius: 8 }}>
      {activeTab === 'energy' ? <DataSubmission /> : <OperationRecord />}
    </div>
  </div>;
}
