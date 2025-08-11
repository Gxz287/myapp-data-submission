import { Result, Button, Card } from 'antd';
import { CheckCircleFilled } from '@ant-design/icons';

export default function SubmissionCompleted({ current, setCurrent }) {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', background: '#fff' }}>
      <Result
        icon={<CheckCircleFilled style={{ color: '#52c41a', fontSize: 80 }} />}
        title={<span style={{ fontSize: 32, fontWeight: 600 }}>提交成功</span>}
        subTitle={<span style={{ color: '#999', fontSize: 16 }}>等待审核</span>}
        extra={null}
        style={{ background: 'transparent', padding: 0 }}
      />
      <Card style={{ width: 500, margin: '24px 0', background: '#fcfcfc', textAlign: 'center' }} bordered={false}>
        <div style={{ fontSize: 18, marginBottom: 12 }}>所属城市：南昌市</div>
        <div style={{ fontSize: 18 }}>数据周期：2025</div>
      </Card>
      <div style={{ marginTop: 16 }}>
        <Button type="primary" style={{ marginRight: 16 }} onClick={() => setCurrent(0)}>继续添加</Button>
        <Button onClick={() => setCurrent(0)}>返回列表</Button>
      </div>
    </div>
  );
}
