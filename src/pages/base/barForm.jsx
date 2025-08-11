import React from "react";
import { Form, Input, Button, Row, Col } from "antd";

const formItems = [
  { label: "endog.L1", name: "endogL1", adjust: "adj_endogL1" },
  { label: "endog.L2", name: "endogL2", adjust: "adj_endogL2" },
  { label: "endog.L3", name: "endogL3", adjust: "adj_endogL3" },
  { label: "exog0.L0", name: "exog0L0", adjust: "adj_exog0L0" },
  { label: "exog0.L1", name: "exog0L1", adjust: "adj_exog0L1" },
  { label: "exog0.L2", name: "exog0L2", adjust: "adj_exog0L2" },
  { label: "exog0.L3", name: "exog0L3", adjust: "adj_exog0L3" },
  { label: "sup1.L0", name: "sup1L0", adjust: "adj_sup1L0" },
  { label: "trend", name: "trend", adjust: "adj_trend" },
  { label: "trend", name: "trend", adjust: "adj_trend" },
  { label: "trend", name: "trend", adjust: "adj_trend" },
  { label: "trend", name: "trend", adjust: "adj_trend" },
  { label: "trend", name: "trend", adjust: "adj_trend" },
  { label: "trend", name: "trend", adjust: "adj_trend" },
  { label: "trend", name: "trend", adjust: "adj_trend" },
];

const BarForm = () => {
  const [form] = Form.useForm();

  const onFinish = (values) => {
    console.log(values,'1111');
  };

  // 按两个一组分组
  const groupedItems = [];
  for (let i = 0; i < formItems.length; i += 2) {
    groupedItems.push([formItems[i], formItems[i + 1]]);
  }

  return (
    <div
      style={{
        background: "#181c4a",
        minHeight: "100vh",
        padding: "40px",
        color: "#fff",
      }}
    >
      <Form
        form={form}
        onFinish={onFinish}
        layout="vertical"
        style={{ maxWidth: 1200, margin: "0 auto" }}
      >
        {groupedItems.map((pair, idx) => (
          <Row key={idx} gutter={32} style={{ marginBottom: 24 }}>
            {pair.map((item, colIdx) =>
              item ? (
                <Col span={12} key={item.name}>
                  <Row align="middle">
                    <Col span={8} style={{ color: "#fff" }}>
                      {item.label}
                    </Col>
                    <Col span={10}>
                      <Form.Item name={item.name} noStyle>
                        <Input style={{ background: "#2a2f6a", color: "#fff" }} />
                      </Form.Item>
                    </Col>
                    <Col span={6} style={{ display: "flex", alignItems: "center" }}>
                      <span style={{ marginRight: 4, color: "#fff" }}>调整比例</span>
                      <Form.Item name={item.adjust} noStyle>
                        <Input
                          style={{
                            width: 50,
                            background: "#2a2f6a",
                            color: "#fff",
                            marginRight: 4,
                          }}
                        />
                      </Form.Item>   
                      <span>%</span>
                    </Col>
                  </Row>
                </Col>
              ) : (
                <Col span={12} key={colIdx}></Col>
              )
            )}
          </Row>
        ))}
        <Row justify="end" style={{ marginTop: 32 }}>
          <Button style={{ marginRight: 16 }} ghost>
            取消
          </Button>
          <Button type="primary" htmlType="submit">
            提交
          </Button>
        </Row>
      </Form>
    </div>
  );
};

export default BarForm;
