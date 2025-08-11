import Title from '../../components/title';
import DataSubmission from '../../details/dataSubmission';
import { Form, Radio, Input, Button } from 'antd';
import AuditTable from '../auditTable';

export default function ToExamine() {


  const [form] = Form.useForm();

  return <div>
    <Title />
    <DataSubmission  />
    {/* 审批记录 */}
    <div style={{ background: '#fff', marginTop: 32, padding: 24 }}>
      <div style={{ fontWeight: 600, fontSize: 16, marginBottom: 16 }}>审批记录</div>
      <AuditTable />
      {/* 审核表单 */}
      <div style={{ fontWeight: 600, fontSize: 16, marginBottom: 16 }}>审核</div>
      <Form
        form={form}
        layout="vertical"
        style={{ maxWidth: 500 }}
        initialValues={{ result: '通过', desc: '' }}
        onFinish={values => { /* 可在此处理提交 */ }}
      >
        <Form.Item
          label={<span><span style={{ color: 'red' }}>*</span>审核结果：</span>}
          name="result"
          rules={[{ required: true, message: '请选择审核结果' }]}
        >
          <Radio.Group>
            <Radio value="通过">通过</Radio>
            <Radio value="驳回">驳回</Radio>
          </Radio.Group>
        </Form.Item>
        <Form.Item
          label="审核说明："
          name="desc"
          rules={[
            { required: false },
            { max: 100, message: '最多100字' }
          ]}
        >
          <Input.TextArea
            maxLength={100}
            placeholder="请输入审核的备注说明（100字内）"
            style={{ height: 80, resize: 'none' }}
            showCount
          />
        </Form.Item>
        <Form.Item>
          <Button style={{ marginRight: 16 }} onClick={() => form.resetFields()}>取消</Button>
          <Button type="primary" htmlType="submit">提交</Button>
        </Form.Item>
      </Form>
    </div>
  </div>
}
