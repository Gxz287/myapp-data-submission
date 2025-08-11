import { Timeline, Card } from 'antd';

const data = [
  {
    title: '数据校验',
    description: (
      <>
        <div>校验结果：校验通过</div>
        <div style={{ marginTop: 8 }}>
          结果说明：结果说明结果说明结果说明结果说明结果说明结果说明结果说明结果说明结果说明结果说明结果说明结果说明结果说明结果说明结果说明结果说明结果说明结果说明结果说明结果说明结果说明结果说明结果说明结果说明结果说明结果说明结果说明结果说明结果说明结果说明结果说明结果说明
        </div>
      </>
    ),
    user: '王小龙',
    time: '2024-7-18 15:44:39',
  },
  {
    title: '审核通过',
    user: '王小龙',
    time: '2024-7-18 15:44:39',
  },
  {
    title: '审核驳回',
    description: (
      <div>
        说明：XXXX指标、XXXX指标、XXXX指标、XXXX指标、XXXX指标、XXXX指标、XXXX指标、XXXX指标、XXXX指标有问题，需重新数据校验或数据后再提交。（示例）
      </div>
    ),
    user: '王小龙',
    time: '2024-7-18 15:44:39',
  },
  {
    title: '编辑南昌市2023年地市数据',
    user: '王小龙',
    time: '2024-7-18 15:44:39',
  },
  {
    title: '撤回数据审核',
    user: '王小龙',
    time: '2024-7-18 15:44:39',
  },
  {
    title: '提交数据审核',
    user: '王小龙',
    time: '2024-7-18 15:44:39',
  },
  {
    title: '暂存南昌市2023年地市数据',
    user: '王小龙',
    time: '2024-7-18 15:44:39',
  },
];

export default function OperationRecord() {
  return (
    <div style={{ background: '#fafbfc', minHeight: '100vh', padding: '32px 0' }}>
      <Timeline mode="left" style={{ marginLeft: 40 }}>
        {data.map((item, idx) => (
          <Timeline.Item key={idx}>
            <Card style={{ width: 700, marginBottom: 16, boxShadow: '0 2px 8px #f0f1f2' }} bodyStyle={{ padding: 16 }}>
              <div style={{ fontWeight: 500, fontSize: 16, marginBottom: 8 }}>{item.title}</div>
              {item.description && <div style={{ color: '#555', fontSize: 14, marginBottom: 8 }}>{item.description}</div>}
              <div style={{ textAlign: 'right', color: '#888', fontSize: 13 }}>
                {item.user}，{item.time}
              </div>
            </Card>
          </Timeline.Item>
        ))}
      </Timeline>
    </div>
  );
}
