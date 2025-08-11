import React, { useState } from 'react';
import { Radio, DatePicker, Tooltip } from 'antd';
import { CheckCircleFilled, CloseCircleFilled, InfoCircleOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import './calendar.css';

const monthBaseData = [
  { label: '1月', status: 'info', tip: '未填报' },
  { label: '2月', status: 'success', tip: '已填报' },
  { label: '3月', status: 'success', tip: '已填报' },
  { label: '4月', status: 'error', tip: '被驳回' },
  { label: '5月', status: 'error', tip: '被驳回' },
  { label: '6月', status: 'success', tip: '已填报' },
  { label: '7月', status: 'success', tip: '已填报' },
  { label: '8月', status: 'info', tip: '未填报' },
  { label: '9月', status: 'info', tip: '未填报' },
  { label: '10月', status: 'info', tip: '未填报' },
  { label: '11月', status: 'info', tip: '未填报' },
  { label: '12月', status: 'info', tip: '未填报' },
];
const quarterBaseData = [
  { label: '1季度', status: 'info', tip: '未填报' },
  { label: '2季度', status: 'success', tip: '已填报' },
  { label: '3季度', status: 'error', tip: '被驳回' },
  { label: '4季度', status: 'info', tip: '未填报' },
];

export function Calendar() {
  const [mode, setMode] = useState('month');
  const [year, setYear] = useState(dayjs().year());
  const [activeIdx, setActiveIdx] = useState(null);

  const now = dayjs();
  const currentYear = now.year();
  const currentMonth = now.month(); // 0-based
  const currentQuarter = Math.floor(currentMonth / 3); // 0-based

  // 年模式禁用逻辑
  const yearStatus = year > currentYear ? 'disabled' : 'info';

  // 季度禁用逻辑
  const getQuarterStatus = (idx) => {
    if (year > currentYear) return 'disabled';
    if (year === currentYear && idx > currentQuarter) return 'disabled';
    return quarterBaseData[idx].status;
  };

  // 月禁用逻辑
  const getMonthStatus = (idx) => {
    if (year > currentYear) return 'disabled';
    if (year === currentYear && idx > currentMonth) return 'disabled';
    return monthBaseData[idx].status;
  };

  const handleCellClick = (idx, disabled) => {
    if (!disabled) setActiveIdx(idx);
  };

  // 渲染内容
  let gridData = [];
  let gridClass = 'calendar-grid';
  if (mode === 'year') {
    gridData = [{ label: `${year}年`, status: yearStatus, tip: '未填报' }];
    gridClass = 'calendar-grid-year';
  } else if (mode === 'quarter') {
    gridData = quarterBaseData.map((q, idx) => ({ ...q, status: getQuarterStatus(idx) }));
    gridClass = 'calendar-grid-quarter';
  } else {
    gridData = monthBaseData.map((m, idx) => ({ ...m, status: getMonthStatus(idx) }));
    gridClass = 'calendar-grid';
  }

  return (
    <div className="calendar-container">
      <div className="calendar-toolbar">
        <div>数据填报日历</div>
        <div style={{display: 'flex', alignItems: 'center'}}>
        <Radio.Group value={mode} onChange={e => { setMode(e.target.value); setActiveIdx(null); }}>
          <Radio.Button value="year">年</Radio.Button>
          <Radio.Button value="quarter">季</Radio.Button>
          <Radio.Button value="month">月</Radio.Button>
        </Radio.Group>
        <DatePicker
          picker="year"
          value={dayjs(`${year}`, 'YYYY')}
          onChange={(_, dateString) => { setYear(Number(dateString)); setActiveIdx(null); }}
          allowClear={false}
          style={{ marginLeft: 16 }}
          inputReadOnly
        />
        </div>
      </div>
      {/* 日历表格 */}
      <div className={gridClass}>
        {gridData.map((item, idx) => {
          const disabled = item.status === 'disabled';
          return (
            <div
              key={idx}
              className={`calendar-cell status-${item.status} ${activeIdx === idx && !disabled ? 'active' : ''}`}
              onClick={() => handleCellClick(idx, disabled)}
              style={{ cursor: disabled ? 'not-allowed' : 'pointer', width: mode === 'year' ? '100%' : undefined }}
            >
              <span>{item.label}</span>
              {item.status === 'success' && <Tooltip title={item.tip}><CheckCircleFilled style={{ color: '#52c41a', fontSize: 20 }} /></Tooltip>}
              {item.status === 'error' && <Tooltip title={item.tip}><CloseCircleFilled style={{ color: '#faad14', fontSize: 20 }} /></Tooltip>}
              {item.status === 'info' && <Tooltip title={item.tip}><InfoCircleOutlined style={{ color: '#bfbfbf', fontSize: 20 }} /></Tooltip>}
              {item.status === 'disabled' && <span style={{ color: '#ccc' }}></span>}
            </div>
          );
        })}
      </div>
      {/* 状态说明 */}
      <div className="calendar-legend">
        <span><InfoCircleOutlined style={{ color: '#bfbfbf' }} /> 未填报</span>
        <span><CheckCircleFilled style={{ color: '#52c41a' }} /> 已填报</span>
        <span><CloseCircleFilled style={{ color: '#faad14' }} /> 被驳回</span>
      </div>
    </div>
  );
}
