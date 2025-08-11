import { Form, Select, DatePicker, Upload, Button, message } from 'antd';
import { UploadOutlined, DownloadOutlined } from '@ant-design/icons';
import { useState } from 'react';

// 用于编辑模式下回显已有文件数据
const initializeFileList = (existingData) => {
  if (!existingData) return [];
  
  // 如果是数组格式的已有数据
  if (Array.isArray(existingData)) {
    return existingData.map((item, index) => ({
      uid: item.id || `existing-${index}`,
      name: item.name,
      status: 'done',
      response: item,
      url: item.url, // 如果有文件访问地址
    }));
  }
  
  // 如果是单个对象格式
  return [{
    uid: existingData.id || 'existing-0',
    name: existingData.name,
    status: 'done',
    response: existingData,
    url: existingData.url,
  }];
};

export default function DataFilling({
  current,
  setCurrent,
  uploadedFiles,
  setUploadedFiles,
  existingImportData, // 编辑模式下的已有数据
}) {
  const [form] = Form.useForm();
  const [importFileList, setImportFileList] = useState(() => {
    // 初始化时如果有已有数据，则回显
    return initializeFileList(existingImportData);
  });

  // 处理证明材料上传
  const handleUploadChange = (info) => {
    setUploadedFiles(info.fileList);
    if (info.file.status === 'done') {
      message.success(`${info.file.name} 文件上传成功`);
    } else if (info.file.status === 'error') {
      message.error(`${info.file.name} 文件上传失败`);
    }
  };

  // 处理指标数据导入上传
  const handleImportUploadChange = (info) => {
    let fileList = [...info.fileList];

    // 处理上传成功的文件
    fileList = fileList.map((file) => {
      if (file.response && file.status === 'done') {
        // 后端返回 {name:"111",id:'111'} 格式
        const response = file.response;
        return {
          ...file,
          uid: response.id || file.uid, // 使用后端返回的id作为uid
          name: response.name || file.name, // 使用后端返回的name
          url: response.url, // 如果后端返回了文件访问地址
          response: response, // 保存完整的后端响应
        };
      }
      return file;
    });

    setImportFileList(fileList);

    if (info.file.status === 'done') {
      message.success(`${info.file.name} 文件上传成功`);
    } else if (info.file.status === 'error') {
      message.error(`${info.file.name} 文件上传失败`);
    }
  };


  return (
    <>
      <div style={{ maxWidth: 600, margin: '32px auto' }}></div>
      <div
        style={{
          background: '#fff',
          padding: 24,
          maxWidth: 600,
          margin: '32px auto',
          borderRadius: 8,
        }}
      >
        <Form
          form={form}
          layout="vertical"
          initialValues={{ city: '南昌市', periodType: '年度' }}
        >
          <Form.Item
            label="所属地市"
            name="city"
            rules={[{ required: true, message: '请选择地市' }]}
          >
            <Select>
              <Select.Option value="南昌市">南昌市</Select.Option>
              <Select.Option value="抚州市">抚州市</Select.Option>
              <Select.Option value="九江市">九江市</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item
            label="周期类型"
            name="periodType"
            rules={[{ required: true, message: '请选择周期类型' }]}
          >
            <Select>
              <Select.Option value="年度">年度</Select.Option>
              <Select.Option value="月度">月度</Select.Option>
              <Select.Option value="季度">季度</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item
            label="数据周期"
            name="period"
            rules={[{ required: true, message: '请选择数据周期' }]}
          >
            <DatePicker picker="year" style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item
            label="证明材料"
            name="upload"
            valuePropName="fileList"
            getValueFromEvent={(e) => (Array.isArray(e) ? e : e && e.fileList)}
          >
            <Upload
              name="file"
              action="/upload.do"
              onChange={handleUploadChange}
              multiple
              fileList={uploadedFiles}
            >
              <Button icon={<UploadOutlined />}>上传文件</Button>
            </Upload>
          </Form.Item>
          <Form.Item label="模板下载">
            <Button icon={<DownloadOutlined />}>下载模板文件</Button>
          </Form.Item>
          <Form.Item
            label="指标数据导入"
            name="import"
            valuePropName="fileList"
            getValueFromEvent={(e) => (Array.isArray(e) ? e : e && e.fileList)}
          >
            <Upload
              name="file"
              action="/upload.do"
              onChange={handleImportUploadChange}
              fileList={importFileList}
              multiple
            >
              <Button icon={<UploadOutlined />}>上传文件</Button>
            </Upload>
          </Form.Item>
          <Form.Item>
            <div
              style={{ display: 'flex', justifyContent: 'flex-end', gap: 16 }}
            >
              <Button onClick={() => setCurrent(current - 1)}>上一步</Button>
              <Button
                type="primary"
                htmlType="submit"
                onClick={() => setCurrent(current + 1)}
              >
                下一步
              </Button>
            </div>
          </Form.Item>
        </Form>
      </div>
    </>
  );
}
