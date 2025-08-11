import { Form, Radio, Input } from 'antd';

export default function VerificationResults() {
  const [form] = Form.useForm();

  return (
    <div style={{ background: '#fff', margin: 32, padding: 24 }}>
      <Form
        form={form}
        layout="horizontal"
        labelCol={{ flex: '120px' }}
        wrapperCol={{ span: 20 }}
        style={{ maxWidth: 1200 }}
        initialValues={{ result: '核验通过', desc: '' }}
        onFinish={values => { /* 可在此处理提交 */ }}
      >
        <Form.Item
          label={<span><span style={{ color: 'red' }}>*</span>核验结果</span>}
          name="result"
          rules={[{ required: true, message: '请选择核验结果' }]}
        >
          <Radio.Group>
            <Radio value="核验通过">核验通过</Radio>
          </Radio.Group>
        </Form.Item>
        <Form.Item
          label="结果说明"
          name="desc"
          rules={[
            { required: false },
            { max: 500, message: '最多500字' }
          ]}
        >
          <Input.TextArea
            rows={4}
            maxLength={500}
            style={{ minWidth: 800 }}
          />
        </Form.Item>
      </Form>
    </div>
  );
}
