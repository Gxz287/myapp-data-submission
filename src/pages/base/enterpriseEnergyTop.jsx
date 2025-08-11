import React from "react";
import { Select } from "antd";

const data = [
  {
    rank: 1,
    name: "XXXXXX有限公司",
    value: 532.45,
    color: "#f7b6b6",
    barColor: "#4fd3d7",
    circle: ["#f7b6b6", "#e6b6b6"],
    nameColor: "#f7b6b6",
  },
  {
    rank: 2,
    name: "XXXXXX有限公司",
    value: 222.45,
    color: "#a6e6a6",
    barColor: "#4fd3d7",
    circle: ["#a6e6a6", "#d2f7b6"],
    nameColor: "#7ed957",
  },
  {
    rank: 3,
    name: "XXXXXX有限公司",
    value: 312.45,
    color: "#f7e6b6",
    barColor: "#4fd3d7",
    circle: ["#f7e6b6", "#e6d3b6"],
    nameColor: "#e6b96e",
  },
  {
    rank: 4,
    name: "XXXXXX有限公司",
    value: 132.45,
    color: "#b6d3f7",
    barColor: "#4fd3d7",
    circle: ["#b6d3f7", "#b6c6f7"],
    nameColor: "#3a7bd5",
  },
  {
    rank: 5,
    name: "XXXXXX有限公司",
    value: 232.45,
    color: "#b6e6f7",
    barColor: "#a6e6f7",
    circle: ["#b6e6f7", "#b6d3f7"],
    nameColor: "#3a7bd5",
  },
];

const maxValue = Math.max(...data.map((d) => d.value));

const EnterpriseEnergyTop = () => {
  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 20,
        border: "1px dashed #bbb",
        padding: 32,
        width: 600,
        margin: "40px auto",
        boxSizing: "border-box",
        fontFamily: 'PingFang SC, Arial',
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontWeight: 700, fontSize: 22, marginBottom: 8 }}>
            企业综合能耗排名TOP5
          </div>
          <div style={{ color: "#222", fontSize: 15, marginBottom: 8 }}>单位：亿吨标准煤</div>
        </div>
        <div style={{ display: "flex", alignItems: "center" }}>
          <span style={{ fontSize: 16, marginRight: 8 }}>行业</span>
          <Select defaultValue="全国" style={{ width: 90 }} options={[{ value: "全国", label: "全国" }]} />
        </div>
      </div>
      <div style={{ marginTop: 24 }}>
        {data.map((item, idx) => (
          <div key={item.rank} style={{ marginBottom: 18 }}>
            <div style={{ display: "flex", alignItems: "center", marginBottom: 2 }}>
              {/* 彩色圆圈 */}
              <div style={{ position: "relative", width: 36, height: 36, marginRight: 8 }}>
                <span
                  style={{
                    position: "absolute",
                    left: 0,
                    top: 0,
                    width: 24,
                    height: 24,
                    borderRadius: "50%",
                    background: item.circle[0],
                    opacity: 0.7,
                    zIndex: 2,
                  }}
                ></span>
                <span
                  style={{
                    position: "absolute",
                    left: 12,
                    top: 8,
                    width: 24,
                    height: 24,
                    borderRadius: "50%",
                    background: item.circle[1],
                    opacity: 0.7,
                    zIndex: 1,
                  }}
                ></span>
              </div>
              {/* 排名+公司名+能耗 */}
              <span style={{ fontWeight: 600, fontSize: 20, color: item.nameColor, width: 32, textAlign: "right", marginRight: 8 }}>
                {item.rank}.
              </span>
              <span style={{ fontWeight: 600, fontSize: 18, color: item.nameColor, minWidth: 140, marginRight: 8 }}>
                {item.name}
              </span>
              <span style={{ fontWeight: 700, fontSize: 20, color: "#222", marginLeft: "auto" }}>{item.value}</span>
            </div>
            {/* 进度条 */}
            <div
              style={{
                height: 14,
                background: "#eaf7fa",
                borderRadius: 8,
                width: 360,
                marginLeft: 44,
                marginTop: 2,
                marginBottom: 2,
                position: "relative",
              }}
            >
              <div
                style={{
                  height: 14,
                  borderRadius: 8,
                  background: item.barColor,
                  width: `${(item.value / maxValue) * 100}%`,
                  transition: "width 0.5s",
                }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EnterpriseEnergyTop;
