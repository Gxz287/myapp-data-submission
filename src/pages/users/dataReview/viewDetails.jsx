import { Tabs } from 'antd';
import { useState } from 'react';
import DataSubmission from '../details/dataSubmission';
import VerificationResults from './verificationResults';
import AuditTable from './auditTable';
export default function ViewDetails() {
  const [activeTab, setActiveTab] = useState('energy');
  const tabItems = [
    { key: 'energy', label: '填报数据信息' },
    { key: 'balance', label: '审批记录' },
    { key: 'verificationResults', label: '核验结果' },
  ];
  return <div> <Tabs
  items={tabItems}
  activeKey={activeTab}
  onChange={setActiveTab}
  type="line"
  style={{ marginBottom: 16 }}
/>
<div style={{ background: '#fff', padding: 24, maxWidth: '100%', margin: '32px auto', borderRadius: 8 }}>
  {activeTab === 'energy' ? <DataSubmission /> : activeTab === 'balance' ? <AuditTable /> : <VerificationResults />}
</div>
</div>;
}
