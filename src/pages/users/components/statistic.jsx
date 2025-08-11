import React from 'react';
import { Popover } from 'antd';
import { InfoCircleOutlined } from '@ant-design/icons';
import './statistic.less';

export default function StatisticPanel() {
  const popContent1 = <div>未填报数据说明...</div>;
  const popContent2 = <div>被驳回数据说明...</div>;

  return (
    <div className="stat-panel">
      <div className="stat-icon-bg">
        {/* 可替换为你需要的icon */}
        <img src={require('../img/u22763.png')} alt="" style={{width: '48px',height: '48px'}}/>
      </div>
      <div className="stat-content">
        <div className="stat-title">南昌市</div>
        <div className="stat-row">
          未填报数据
          <Popover content={popContent1}><InfoCircleOutlined className="stat-popover" /></Popover>
          ：<span className="stat-num">1</span>个年度，
          <span className="stat-num">12</span>个月度，
          <span className="stat-num">4</span>个季度数据。
        </div>
        <div className="stat-row">
          被驳回数据
          <Popover content={popContent2}><InfoCircleOutlined className="stat-popover" /></Popover>
          ：<span className="stat-num">1</span>个年度，
          <span className="stat-num">12</span>个月度，
          <span className="stat-num">4</span>个季度数据。
        </div>
      </div>
    </div>
  );
}
