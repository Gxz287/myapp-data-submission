import { InfoCircleOutlined } from '@ant-design/icons';
import React from 'react';
import './title.css';

export default function Title() {
  return (
    <div className="custom-title-bar">
      <InfoCircleOutlined className="custom-title-icon" />
      <div className="custom-title-texts">
        <div className="custom-title-main">地市数据填报交换</div>
      </div>
    </div>
  );
}
