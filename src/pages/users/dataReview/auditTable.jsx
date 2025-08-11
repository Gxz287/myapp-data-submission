import { Table } from 'antd';

export default function AuditTable() {
    // 审批记录数据
    const approvalData = [
      { key: 1, action: '审批通过', user: '王小虎', time: '2024-7-24 09:02:55', desc: '--' },
      { key: 2, action: '提交审批', user: '王小龙', time: '2024-7-23 09:02:55', desc: '数据提报' },
      { key: 3, action: '审批驳回', user: '王小虎', time: '2024-7-23 09:02:55', desc: 'xxx指标数据不对，请核实数据并修改后重新提交' },
      { key: 4, action: '提交审批', user: '王小龙', time: '2024-7-22 09:02:55', desc: '数据提报' },
    ];
    const approvalColumns = [
      { title: '操作', dataIndex: 'action', key: 'action', align: 'center' },
      { title: '操作人', dataIndex: 'user', key: 'user', align: 'center' },
      { title: '操作时间', dataIndex: 'time', key: 'time', align: 'center' },
      { title: '说明', dataIndex: 'desc', key: 'desc', align: 'center' },
    ];
  return       <Table
  style={{ marginBottom: 32 }}
  bordered
  pagination={false}
  columns={approvalColumns}
  dataSource={approvalData}
/>;
}
