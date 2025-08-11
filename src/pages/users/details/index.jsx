import Title from '../components/title';
import './index.less';
import { Steps } from 'antd';
import DataFilling from './dataFilling';
import DataSubmission from './dataSubmission';
import SubmissionCompleted from './submissionCompleted';
import { useState } from 'react';
const Details = () => {
  const [current, setCurrent] = useState(0);
  const [uploadedFiles, setUploadedFiles] = useState([]);
  return (
    <div>
      <Title />
      {/* 添加antd进度条 */}
      <Steps current={current} style={{ marginBottom: 32 }}>
        <Steps.Step title="上传数据" />
        <Steps.Step title="数据提交" />
        <Steps.Step title="完成" />
      </Steps>
      { current === 0 && <DataFilling current={current} setCurrent={setCurrent} uploadedFiles={uploadedFiles} setUploadedFiles={setUploadedFiles} />}
      { current === 1 && <DataSubmission current={current} setCurrent={setCurrent} uploadedFiles={uploadedFiles} />}
      { current === 2 && <SubmissionCompleted current={current} setCurrent={setCurrent} />}
    </div>
  );
};

export default Details;
