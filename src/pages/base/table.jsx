import React from 'react';
import { Table } from 'antd';

const tableData = [
  { key: '1', year: 2018, nbs: '47.192500', model: '47.246955', deviation: '0.12%' },
  { key: '2', year: 2019, nbs: '48.748800', model: '48.671761', deviation: '-0.16%' },
  { key: '3', year: 2020, nbs: '49.831400', model: '50.152637', deviation: '0.64%' },
  { key: '4', year: 2021, nbs: '52.589600', model: '52.310218', deviation: '-0.53%' },
  { key: '5', year: 2022, nbs: '54.095600', model: '54.292626', deviation: '0.36%' },
  { key: '6', year: 2023, nbs: '57.200000', model: '57.120216', deviation: '-0.14%' },
];

const averageAbsoluteDeviation = '0.33%';

const AntdTable = () => {
  const columns = [
    {
      title: '年份',
      dataIndex: 'year',
      key: 'year',
      align: 'center',
    },
    {
      title: (
        <>
          国家统计局发布数据
          <br />
          (亿吨标准煤)
        </>
      ),
      dataIndex: 'nbs',
      key: 'nbs',
      align: 'center',
    },
    {
      title: (
        <>
          模型测算数据
          <br />
          (亿吨标准煤)
        </>
      ),
      dataIndex: 'model',
      key: 'model',
      align: 'center',
    },
    {
      title: (
        <>
          偏差率
          <br />
          (%)
        </>
      ),
      dataIndex: 'deviation',
      key: 'deviation',
      align: 'center',
    },
    {
      title: (
        <>
          平均绝对偏差率
          <br />
          (%)
        </>
      ),
      key: 'average',
      align: 'center',
      render: (text, record, index) => {
        if (index === 0) {
          return {
            children: (
              <div style={{
                backgroundColor: '#4db6ac',
                color: 'white',
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.2em'
              }}>
                {averageAbsoluteDeviation}
              </div>
            ),
            props: {
              rowSpan: tableData.length,
              style: { padding: 0 }
            },
          }; 
        }
        return {
          props: {
            rowSpan: 0,
          },
        };
      },
    },
  ];

  return (
    <div style={{ padding: '20px' }}>
      <Table
        columns={columns}
        dataSource={tableData}
        bordered
        pagination={false}
        rowClassName={(record, index) => index % 2 === 0 ? 'table-row-light' : 'table-row-dark'}
      />
      <style>{`
        .ant-table-thead > tr > th {
          background-color: #f0f2f5;
          font-weight: bold;
        }
        .table-row-light > td {
          background-color: #e0f2f1 !important;
        }
        .table-row-dark > td {
          background-color: #fff !important;
        }
        .ant-table-cell-with-append {
          padding: 0px !important
        }
      `}</style>
    </div>
  );
};

export default AntdTable;
