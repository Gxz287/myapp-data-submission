import React from 'react';

const indexData = [
  {
    label: '碳排放效率指数',
    value: 28,
    max: 30,
    color: 'rgba(255, 120, 120, 0.8)',
    circle: 'rgba(255, 120, 120, 0.3)',
  },
  {
    label: '能源结构指数',
    value: 16,
    max: 20,
    color: 'rgba(180, 220, 80, 0.8)',
    circle: 'rgba(180, 220, 80, 0.3)',
  },
  {
    label: '碳汇能力指数',
    value: 16,
    max: 20,
    color: 'rgba(220, 180, 120, 0.8)',
    circle: 'rgba(220, 180, 120, 0.3)',
  },
  {
    label: '低碳发展指数',
    value: 12,
    max: 15,
    color: 'rgba(120, 180, 220, 0.8)',
    circle: 'rgba(120, 180, 220, 0.3)',
  },
  {
    label: '政策驱动指数',
    value: 10,
    max: 15,
    color: 'rgba(160, 120, 220, 0.8)',
    circle: 'rgba(160, 120, 220, 0.3)',
  },
];

const totalScore = indexData.reduce((sum, item) => sum + item.value, 0);

const CarbonEfficiencyLevelEvaluation = () => {
  return (
    <div style={{ background: '#18244a', padding: 32, borderRadius: 16, color: '#fff', width: 420 }}>
      <div style={{ fontSize: 24, fontWeight: 'bold', color: '#2ffcff', marginBottom: 32, textAlign: 'right' }}>
        累积总分：<span style={{ fontSize: 28 }}>{totalScore}</span>
      </div>
      {indexData.map((item, idx) => {
        const percent = item.value / item.max;
        const ceilValue = Math.ceil(item.value);
        return (
          <div key={item.label} style={{ marginBottom: 48 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <div style={{ width: 24, height: 24, borderRadius: '50%', background: item.circle, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', color: '#fff', fontSize: 16, marginRight: 8 }}>{idx + 1}.</div>
                <div style={{ color: item.color, fontWeight: 500, fontSize: 18 }}>{item.label}</div>
              </div>
              <div style={{ color: '#2ffcff', fontWeight: 'bold', fontSize: 20 }}>{ceilValue}</div>
            </div>
            <div style={{ position: 'relative', width: '100%', height: 60 }}>
              <div style={{
                position: 'absolute',
                left: `calc(${percent * 100}% - 20px)`,
                top: 0,
                background: '#2ffcff',
                color: '#18244a',
                borderRadius: '50%',
                width: 40,
                height: 40,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 'bold',
                fontSize: 20,
                border: '4px solid #fff',
                boxShadow: '0 2px 8px rgba(0,0,0,0.12)',
                zIndex: 2,
                transition: 'left 0.5s',
              }}>{Math.round(item.value)}</div>
              <div style={{
                position: 'absolute',
                top: 40,
                left: 0,
                width: '100%',
                height: 12,
                background: '#23305c',
                borderRadius: 8,
                overflow: 'hidden',
              }}>
                <div style={{
                  height: 12,
                  width: `${percent * 100}%`,
                  background: item.color,
                  borderRadius: 8,
                  transition: 'width 0.5s',
                }} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default CarbonEfficiencyLevelEvaluation;
