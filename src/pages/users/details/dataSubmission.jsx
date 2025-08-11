import {
  List,
  Image,
  Button,
  Tree,
  Tabs,
  Table,
  Input,
  Descriptions,
  Tag,
  Tooltip,
  Modal,
  message,
} from 'antd';
import { EyeOutlined, FileOutlined } from '@ant-design/icons';
import { useState, useEffect, useCallback } from 'react';
import data from './data.json';

const notFilled = require('../img/notFilledIn.svg');
const completed = require('../img/completed.svg');
const partiallyFilledIn = require('../img/partiallyFilledIn.svg');

function getIndustryStatus(industryKey, tableData) {
  const rows = tableData.filter((row) => row.industryKey === industryKey);
  if (rows.length === 0) return 'notFilled';
  const filledCount = rows.filter(
    (row) => row.value && String(row.value).trim() !== '',
  ).length;
  if (filledCount === 0) return 'notFilled';
  if (filledCount === rows.length) return 'completed';
  return 'partiallyFilledIn';
}

function getTreeNodeStatus(nodeKey, tabData, editedDataCache, activeTab) {
  // 获取该节点对应的数据数组
  const arr = tabData[nodeKey] || [];
  if (!Array.isArray(arr) || arr.length === 0) return 'notFilled';

  // 检查是否有缓存的编辑数据
  const cacheKey = getCacheKey(activeTab, nodeKey);
  const originalData = arr.map((item, idx) => ({
    key: idx,
    value: item && item.data ? item.data : '',
  }));
  const finalData = loadEditedData(cacheKey, originalData, editedDataCache);

  const filledCount = finalData.filter(
    (item) => item.value && String(item.value).trim() !== '',
  ).length;
  if (filledCount === 0) return 'notFilled';
  if (filledCount === finalData.length) return 'completed';
  return 'partiallyFilledIn';
}

function getTabStatus(
  tab,
  currentTableData,
  currentActiveTab,
  editedDataCache = {},
) {
  // 对于非树形的当前活动tab，直接使用当前表格数据
  if (
    currentActiveTab &&
    tab.key === currentActiveTab &&
    currentTableData &&
    tab.key !== 'energy' &&
    tab.key !== 'balance'
  ) {
    if (currentTableData.length === 0) return 'notFilled';

    const filledCount = currentTableData.filter((item) => {
      return item.value && String(item.value).trim() !== '';
    }).length;

    if (filledCount === 0) return 'notFilled';
    if (filledCount === currentTableData.length) return 'completed';
    return 'partiallyFilledIn';
  }

  // 对于非活动tab，需要检查缓存的编辑数据
  const dataSource =
    tab.dataSource === 'data1' ? data.data.data1 : data.data.data2;
  const tabData = dataSource[tab.dataKey];

  if (!tabData) return 'notFilled';

  let allItems = [];
  let totalCount = 0;
  let filledCount = 0;

  if (tab.key === 'energy' || tab.key === 'balance') {
    // 树形tab，需要检查所有树节点的缓存数据
    if (!Array.isArray(tabData)) {
      Object.keys(tabData).forEach((nodeKey) => {
        const nodeItems = tabData[nodeKey] || [];
        if (!Array.isArray(nodeItems)) return;
        const cacheKey = getCacheKey(tab.key, nodeKey);
        const originalData = nodeItems.map((item, idx) => ({
          key: idx,
          value: item && item.data ? item.data : '',
        }));
        const finalData = loadEditedData(
          cacheKey,
          originalData,
          editedDataCache,
        );

        totalCount += finalData.length;
        filledCount += finalData.filter(
          (item) => item.value && String(item.value).trim() !== '',
        ).length;
      });
    }
  } else {
    // 普通tab，检查整个tab的缓存数据
    const cacheKey = getCacheKey(tab.key);

    // 先构建原始数据
    let originalData = [];
    if (Array.isArray(tabData)) {
      originalData = tabData.map((item, idx) => ({
        key: idx,
        value: item.data || item.value,
      }));
    } else {
      // data1结构的普通tab
      let itemIndex = 0;
      Object.values(tabData).forEach((arr) => {
        if (Array.isArray(arr)) {
          arr.forEach((item) => {
            originalData.push({
              key: itemIndex++,
              value: item.data || item.value,
            });
          });
        }
      });
    }

    // 加载缓存数据
    const finalData = loadEditedData(cacheKey, originalData, editedDataCache);

    totalCount = finalData.length;
    filledCount = finalData.filter(
      (item) => item.value && String(item.value).trim() !== '',
    ).length;
  }

  if (totalCount === 0) return 'notFilled';
  if (filledCount === 0) return 'notFilled';
  if (filledCount === totalCount) return 'completed';
  return 'partiallyFilledIn';
}

function decorateTreeData(treeData, tableData) {
  return treeData.map((node) => {
    const status = getIndustryStatus(node.key, tableData);
    let icon;
    if (status === 'completed')
      icon = (
        <img
          src={completed}
          alt="completed"
          style={{
            width: 16,
            height: 16,
            marginRight: 6,
            verticalAlign: 'middle',
          }}
        />
      );
    else if (status === 'partiallyFilledIn')
      icon = (
        <img
          src={partiallyFilledIn}
          alt="partiallyFilledIn"
          style={{
            width: 16,
            height: 16,
            marginRight: 6,
            verticalAlign: 'middle',
          }}
        />
      );
    else
      icon = (
        <img
          src={notFilled}
          alt="notFilled"
          style={{
            width: 16,
            height: 16,
            marginRight: 6,
            verticalAlign: 'middle',
          }}
        />
      );
    return {
      ...node,
      title: (
        <span>
          {icon}
          {node.title}
        </span>
      ),
      children: node.children
        ? decorateTreeData(node.children, tableData)
        : undefined,
    };
  });
}

const industryTreeDataRaw = [
  {
    title: '总计',
    key: 'total',
    children: [
      { title: '煤炭开采和洗选业', key: 'coal' },
      { title: '黑色金属矿采选业', key: 'black_metal' },
      { title: '有色金属矿采选业', key: 'nonferrous_metal' },
      { title: '烟草制品业', key: 'tobacco' },
      { title: '纺织业', key: 'textile' },
      // ... 省略部分行业
    ],
  },
];

const tabItems = [
  {
    key: 'energy',
    label: '分行业分品类能源消费量',
    dataKey: '分行业分品类能源消费量',
    dataSource: 'data1',
  },
  {
    key: 'consumption',
    label: '能源消费总量',
    dataKey: '能源消费总量',
    dataSource: 'data2',
  },
  {
    key: 'product',
    label: '工业产品产量',
    dataKey: '工业产品产量',
    dataSource: 'data2',
  },
  {
    key: 'regional',
    label: '地区生产总值',
    dataKey: '地区生产总值',
    dataSource: 'data2',
  },
  {
    key: 'valueAdded',
    label: '分行业增加值',
    dataKey: '分行业增加值',
    dataSource: 'data2',
  },
  {
    key: 'balance',
    label: '能源平衡表',
    dataKey: '能源平衡表',
    dataSource: 'data1',
  },
  {
    key: 'electricity',
    label: '行业用电量',
    dataKey: '行业用电量',
    dataSource: 'data2',
  },
  {
    key: 'generation',
    label: '发电量',
    dataKey: '发电量',
    dataSource: 'data2',
  },
];

function convertToTableData(raw, tabKey) {
  const tabData = raw[tabKey];
  if (!tabData) return [];
  if (Array.isArray(tabData)) {
    // data2结构
    return tabData.map((item, idx) => ({
      key: idx,
      industry: item.induName || '',
      item: item.dataItem,
      value: item.data,
      unit: '',
    }));
  } else {
    // data1结构
    let result = [];
    Object.entries(tabData).forEach(([industry, arr], idx) => {
      arr.forEach((item, i) => {
        result.push({
          key: `${idx}-${i}`,
          industry: industry.trim(),
          item: item.dataItem.replace(/\n.*$/, ''),
          value: item.data,
          unit: '',
        });
      });
    });
    return result;
  }
}

const city = '南昌市';
const periodType = '年度';
const period = '2025';

// 生成缓存键
function getCacheKey(tabKey, treeNodeKey = null) {
  return treeNodeKey ? `${tabKey}_${treeNodeKey}` : tabKey;
}

// 保存编辑数据到缓存
function saveEditedData(
  cacheKey,
  tableData,
  editedDataCache,
  setEditedDataCache,
) {
  const newCache = { ...editedDataCache };
  newCache[cacheKey] = [...tableData];
  setEditedDataCache(newCache);
}

// 从缓存加载编辑数据
function loadEditedData(cacheKey, originalData, editedDataCache) {
  const cachedData = editedDataCache[cacheKey];
  if (!cachedData) return originalData;

  // 合并缓存数据和原始数据
  return originalData.map((originalItem) => {
    const cachedItem = cachedData.find(
      (cached) => cached.key === originalItem.key,
    );
    return cachedItem
      ? { ...originalItem, value: cachedItem.value }
      : originalItem;
  });
}

// 数据收集服务：收集所有tabs的完整数据
function collectAllTabsData(
  tabItems,
  editedDataCache,
  currentTableData,
  activeTab,
  selectedKeys,
) {
  const collectedData = [];

  tabItems.forEach((tab) => {
    const tabData = {
      tabKey: tab.key,
      tabLabel: tab.label,
      indicatorType: tab.dataKey,
      data: [],
    };

    // 获取原始数据源
    const dataSource =
      tab.dataSource === 'data1' ? data.data.data1 : data.data.data2;
    const rawTabData = dataSource[tab.dataKey];

    if (!rawTabData) {
      collectedData.push(tabData);
      return;
    }

    // 处理不同类型的tab
    if (tab.key === 'energy' || tab.key === 'balance') {
      // 树形tab：需要收集所有树节点的数据
      if (!Array.isArray(rawTabData)) {
        Object.keys(rawTabData).forEach((nodeKey) => {
          const nodeItems = rawTabData[nodeKey] || [];
          if (Array.isArray(nodeItems)) {
            // 获取缓存数据
            const cacheKey = getCacheKey(tab.key, nodeKey);
            const originalData = nodeItems.map((item, idx) => ({
              key: idx,
              value: item && item.data ? item.data : '',
              originalItem: item,
            }));

            // 如果是当前活动的tab和选中的节点，优先使用当前表格数据
            let finalData;
            if (
              tab.key === activeTab &&
              selectedKeys.length > 0 &&
              selectedKeys[0] === nodeKey &&
              currentTableData
            ) {
              finalData = currentTableData.map((item) => ({
                key: item.key,
                value: item.value,
                originalItem:
                  originalData.find((orig) => orig.key === item.key)
                    ?.originalItem || {},
              }));
            } else {
              finalData = loadEditedData(
                cacheKey,
                originalData,
                editedDataCache,
              );
            }

            // 转换为提交格式
            finalData.forEach((dataItem) => {
              if (dataItem.originalItem) {
                tabData.data.push({
                  id: dataItem.originalItem.id || null,
                  indicatorType: tab.dataKey,
                  induName: dataItem.originalItem.induName || nodeKey,
                  induCode: dataItem.originalItem.induCode || null,
                  dataItem: dataItem.originalItem.dataItem || '',
                  data: dataItem.value || dataItem.originalItem.data || '',
                  dataId: dataItem.originalItem.dataId || null,
                });
              }
            });
          }
        });
      }
    } else {
      // 普通tab：收集整个tab的数据
      const cacheKey = getCacheKey(tab.key);
      let originalData = [];

      if (Array.isArray(rawTabData)) {
        // data2结构
        originalData = rawTabData.map((item, idx) => ({
          key: idx,
          value: item.data || item.value || '',
          originalItem: item,
        }));
      } else {
        // data1结构
        let itemIndex = 0;
        Object.values(rawTabData).forEach((arr) => {
          if (Array.isArray(arr)) {
            arr.forEach((item) => {
              originalData.push({
                key: itemIndex++,
                value: item.data || item.value || '',
                originalItem: item,
              });
            });
          }
        });
      }

      // 如果是当前活动的tab，优先使用当前表格数据
      let finalData;
      if (
        tab.key === activeTab &&
        currentTableData &&
        currentTableData.length > 0
      ) {
        finalData = currentTableData.map((item) => ({
          key: item.key,
          value: item.value,
          originalItem:
            originalData.find((orig) => orig.key === item.key)?.originalItem ||
            {},
        }));
      } else {
        finalData = loadEditedData(cacheKey, originalData, editedDataCache);
      }

      // 转换为提交格式
      finalData.forEach((dataItem) => {
        if (dataItem.originalItem) {
          tabData.data.push({
            id: dataItem.originalItem.id || null,
            indicatorType: tab.dataKey,
            induName:
              dataItem.originalItem.induName ||
              dataItem.originalItem.industry ||
              '',
            induCode: dataItem.originalItem.induCode || null,
            dataItem:
              dataItem.originalItem.dataItem ||
              dataItem.originalItem.item ||
              '',
            data: dataItem.value || dataItem.originalItem.data || '',
            dataId: dataItem.originalItem.dataId || null,
          });
        }
      });
    }

    collectedData.push(tabData);
  });

  return collectedData;
}

// 合并所有tabs的数据为单一数组（按照设计文档要求）
function mergeAllTabsData(collectedData) {
  const mergedData = [];

  collectedData.forEach((tabData) => {
    mergedData.push(...tabData.data);
  });

  return mergedData;
}

// 数据验证服务：验证提交数据的完整性和有效性
function validateSubmissionData(collectedData) {
  const validationResult = {
    isValid: true,
    errors: [],
    warnings: [],
  };

  collectedData.forEach((tabData) => {
    const tabErrors = [];
    const tabWarnings = [];

    // 检查是否有数据
    if (!tabData.data || tabData.data.length === 0) {
      tabWarnings.push(`${tabData.tabLabel} 没有任何数据`);
    } else {
      // 检查必填字段
      const emptyFields = [];
      const invalidFields = [];

      tabData.data.forEach((item, index) => {
        // 检查数据项名称是否存在
        if (!item.dataItem || item.dataItem.trim() === '') {
          emptyFields.push(`第${index + 1}行：数据项名称为空`);
        }

        // 检查数据值
        if (!item.data || String(item.data).trim() === '') {
          emptyFields.push(
            `第${index + 1}行：${item.dataItem || '未知项'} 的数据值为空`,
          );
        } else {
          // 检查数据值是否为有效数字（如果需要）
          const dataValue = String(item.data).trim();
          if (dataValue && isNaN(Number(dataValue)) && dataValue !== '0') {
            // 允许一些非数字的特殊值，但记录为警告
            tabWarnings.push(
              `第${index + 1}行：${
                item.dataItem || '未知项'
              } 的数据值 "${dataValue}" 不是数字`,
            );
          }
        }

        // 检查行业名称
        if (!item.induName || item.induName.trim() === '') {
          emptyFields.push(`第${index + 1}行：行业名称为空`);
        }
      });

      if (emptyFields.length > 0) {
        tabErrors.push(...emptyFields);
      }

      if (invalidFields.length > 0) {
        tabErrors.push(...invalidFields);
      }
    }

    // 添加tab级别的错误和警告
    if (tabErrors.length > 0) {
      validationResult.errors.push({
        tabKey: tabData.tabKey,
        tabLabel: tabData.tabLabel,
        message: `${tabData.tabLabel} 存在 ${tabErrors.length} 个错误`,
        missingFields: tabErrors,
      });
      validationResult.isValid = false;
    }

    if (tabWarnings.length > 0) {
      validationResult.warnings.push({
        tabKey: tabData.tabKey,
        tabLabel: tabData.tabLabel,
        message: `${tabData.tabLabel} 存在 ${tabWarnings.length} 个警告`,
        warnings: tabWarnings,
      });
    }
  });

  return validationResult;
}

// 计算提交数据摘要
function calculateSubmissionSummary(collectedData) {
  const summary = {
    totalTabs: collectedData.length,
    filledTabs: 0,
    totalFields: 0,
    filledFields: 0,
    emptyTabs: [],
  };

  collectedData.forEach((tabData) => {
    const tabHasData = tabData.data && tabData.data.length > 0;
    const filledFieldsInTab = tabHasData
      ? tabData.data.filter(
          (item) => item.data && String(item.data).trim() !== '',
        ).length
      : 0;

    summary.totalFields += tabData.data ? tabData.data.length : 0;
    summary.filledFields += filledFieldsInTab;

    if (filledFieldsInTab > 0) {
      summary.filledTabs++;
    } else {
      summary.emptyTabs.push(tabData.tabLabel);
    }
  });

  return summary;
}

// 提交确认对话框组件
function SubmissionConfirmModal({
  visible,
  summary,
  validationResult,
  onConfirm,
  onCancel,
  loading,
}) {
  // 如果 summary 为空，提供默认值
  const safeSummary = summary || {
    totalTabs: 0,
    filledTabs: 0,
    totalFields: 0,
    filledFields: 0,
    emptyTabs: [],
  };

  return (
    <Modal
      title="确认提交数据"
      open={visible}
      onOk={onConfirm}
      onCancel={onCancel}
      confirmLoading={loading}
      okText="确认提交"
      cancelText="取消"
      width={600}
    >
      <div style={{ marginBottom: 16 }}>
        <h4>数据提交摘要</h4>
        <Descriptions column={2} size="small" bordered>
          <Descriptions.Item label="总标签页数">
            {safeSummary.totalTabs}
          </Descriptions.Item>
          <Descriptions.Item label="已填写标签页">
            {safeSummary.filledTabs}
          </Descriptions.Item>
          <Descriptions.Item label="总字段数">
            {safeSummary.totalFields}
          </Descriptions.Item>
          <Descriptions.Item label="已填写字段">
            {safeSummary.filledFields}
          </Descriptions.Item>
          <Descriptions.Item label="填写完成率" span={2}>
            {safeSummary.totalFields > 0
              ? `${(
                  (safeSummary.filledFields / safeSummary.totalFields) *
                  100
                ).toFixed(1)}%`
              : '0%'}
          </Descriptions.Item>
        </Descriptions>
      </div>

      {safeSummary.emptyTabs && safeSummary.emptyTabs.length > 0 && (
        <div style={{ marginBottom: 16 }}>
          <h4 style={{ color: '#faad14' }}>未填写的标签页</h4>
          <ul style={{ margin: 0, paddingLeft: 20 }}>
            {safeSummary.emptyTabs.map((tabLabel) => (
              <li key={tabLabel} style={{ color: '#faad14' }}>
                {tabLabel}
              </li>
            ))}
          </ul>
        </div>
      )}

      {validationResult &&
        validationResult.warnings &&
        validationResult.warnings.length > 0 && (
          <div style={{ marginBottom: 16 }}>
            <h4 style={{ color: '#faad14' }}>警告信息</h4>
            {validationResult.warnings.map((warning, index) => (
              <div key={index} style={{ marginBottom: 8 }}>
                <div style={{ fontWeight: 'bold', color: '#faad14' }}>
                  {warning.tabLabel}
                </div>
                <div style={{ color: '#666', fontSize: '12px' }}>
                  {warning.message}
                </div>
              </div>
            ))}
          </div>
        )}

      <div
        style={{
          padding: '12px 16px',
          backgroundColor: '#f6ffed',
          border: '1px solid #b7eb8f',
          borderRadius: '6px',
          marginTop: 16,
        }}
      >
        <div style={{ color: '#52c41a', fontWeight: 'bold', marginBottom: 4 }}>
          确认提交后，数据将发送至审核系统
        </div>
        <div style={{ color: '#666', fontSize: '12px' }}>
          请确认以上信息无误后点击"确认提交"按钮
        </div>
      </div>
    </Modal>
  );
}

// API服务：提交数据到后端进行审核
async function submitDataForReview(payload) {
  try {
    // 模拟API调用 - 在实际项目中替换为真实的API端点
    const response = await fetch('/api/data-submission/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json();

    return {
      success: true,
      message: result.message || '数据提交成功',
      submissionId: result.submissionId || null,
      data: result,
    };
  } catch (error) {
    console.error('数据提交失败:', error);

    // 根据错误类型返回不同的错误信息
    if (error.name === 'TypeError' && error.message.includes('fetch')) {
      return {
        success: false,
        message: '网络连接失败，请检查网络连接后重试',
        error: error,
      };
    } else if (error.message.includes('HTTP error')) {
      return {
        success: false,
        message: '服务器响应错误，请稍后重试',
        error: error,
      };
    } else {
      return {
        success: false,
        message: error.message || '提交失败，请重试',
        error: error,
      };
    }
  }
}

// 模拟API调用（用于开发测试）
async function mockSubmitDataForReview(payload) {
  // 模拟网络延迟
  await new Promise((resolve) => setTimeout(resolve, 2000));

  // 模拟成功响应
  if (Math.random() > 0.1) {
    // 90% 成功率
    return {
      success: true,
      message: '数据提交成功，已进入审核流程',
      submissionId: 'SUB_' + Date.now(),
      data: {
        submissionTime: new Date().toISOString(),
        totalRecords: payload.data.length,
        status: 'pending_review',
      },
    };
  } else {
    // 模拟失败响应
    return {
      success: false,
      message: '服务器暂时不可用，请稍后重试',
      error: new Error('Server temporarily unavailable'),
    };
  }
}

export default function DataSubmission({
  current,
  setCurrent,
  uploadedFiles = [],
}) {
  const [activeTab, setActiveTab] = useState(tabItems[0].key);
  const [selectedKeys, setSelectedKeys] = useState([]);
  const [tableData, setTableData] = useState([]);
  const [treeData, setTreeData] = useState([]);
  const [editedDataCache, setEditedDataCache] = useState({});

  // 提交相关状态
  const [submissionState, setSubmissionState] = useState({
    isSubmitting: false,
    showConfirmModal: false,
    validationErrors: [],
    submissionSummary: null,
    validationResult: null,
  });

  // 调试函数：监控数据同步状态
  const debugDataSync = useCallback(() => {
    const currentCacheKey = showTree
      ? getCacheKey(activeTab, selectedKeys[0])
      : getCacheKey(activeTab);

    console.log('=== 数据同步调试信息 ===');
    console.log('当前Tab:', activeTab);
    console.log('选中节点:', selectedKeys);
    console.log('缓存键:', currentCacheKey);
    console.log('当前表格数据:', tableData);
    console.log('缓存中的数据:', editedDataCache[currentCacheKey]);
    console.log('所有缓存:', editedDataCache);
    console.log('========================');
  }, [activeTab, selectedKeys, tableData, editedDataCache, showTree]);

  // 防抖处理的提交函数
  const handleSubmitForReview = useCallback(async () => {
    // 防止重复提交
    if (submissionState.isSubmitting || submissionState.showConfirmModal) {
      return;
    }
    try {
      // 1. 先保存当前tab的数据到缓存，确保最新的编辑数据被保存
      let updatedEditedDataCache = { ...editedDataCache };
      if (currentTab && tableData.length > 0) {
        const currentCacheKey = showTree
          ? getCacheKey(activeTab, selectedKeys[0])
          : getCacheKey(activeTab);

        // 直接更新缓存对象
        updatedEditedDataCache[currentCacheKey] = [...tableData];

        // 同步更新状态
        setEditedDataCache(updatedEditedDataCache);
      }

      // 2. 使用更新后的缓存收集所有tabs的数据
      const collectedData = collectAllTabsData(
        tabItems,
        updatedEditedDataCache, // 使用更新后的缓存
        tableData,
        activeTab,
        selectedKeys,
      );
      console.log('收集到的数据:', collectedData);

      // 3. 验证数据
      const validationResult = validateSubmissionData(collectedData);

      // 4. 计算摘要
      const summary = calculateSubmissionSummary(collectedData);

      // // 5. 如果有严重错误，显示错误信息并停止
      // if (!validationResult.isValid) {
      //   setSubmissionState((prev) => ({
      //     ...prev,
      //     validationErrors: validationResult.errors,
      //     validationResult: validationResult,
      //   }));

      //   // 显示错误信息
      //   Modal.error({
      //     title: '数据验证失败',
      //     content: (
      //       <div>
      //         <p>发现以下错误，请修正后重新提交：</p>
      //         {validationResult.errors.map((error, index) => (
      //           <div key={index} style={{ marginBottom: 8 }}>
      //             <div style={{ fontWeight: 'bold', color: '#ff4d4f' }}>
      //               {error.tabLabel}
      //             </div>
      //             <ul style={{ margin: '4px 0', paddingLeft: 20 }}>
      //               {error.missingFields?.map((field, fieldIndex) => (
      //                 <li key={fieldIndex} style={{ fontSize: '12px' }}>
      //                   {field}
      //                 </li>
      //               ))}
      //             </ul>
      //           </div>
      //         ))}
      //       </div>
      //     ),
      //     width: 600,
      //   });
      //   return;
      // }

      // 6. 显示确认对话框
      setSubmissionState((prev) => ({
        ...prev,
        showConfirmModal: true,
        submissionSummary: summary,
        validationResult: validationResult,
      }));
    } catch (error) {
      console.error('准备提交数据时出错:', error);
      message.error('准备提交数据时出错，请重试');
    }
  }, [
    submissionState.isSubmitting,
    submissionState.showConfirmModal,
    currentTab,
    tableData,
    showTree,
    activeTab,
    selectedKeys,
    editedDataCache,
    tabItems,
  ]);

  // 确认提交
  const handleConfirmSubmit = async () => {
    try {
      setSubmissionState((prev) => ({ ...prev, isSubmitting: true }));

      // 确保最新的表格数据被保存到缓存
      let finalEditedDataCache = { ...editedDataCache };
      if (currentTab && tableData.length > 0) {
        const currentCacheKey = showTree
          ? getCacheKey(activeTab, selectedKeys[0])
          : getCacheKey(activeTab);
        finalEditedDataCache[currentCacheKey] = [...tableData];
      }

      // 收集最新数据，使用最终的缓存
      const collectedData = collectAllTabsData(
        tabItems,
        finalEditedDataCache, // 使用包含最新数据的缓存
        tableData,
        activeTab,
        selectedKeys,
      );

      // 合并数据为提交格式
      const mergedData = mergeAllTabsData(collectedData);
      console.log('最终提交数据:', mergedData);

      // 构建提交载荷
      const payload = {
        areaName: data.data.areaName,
        timeLv: data.data.timeLv,
        yearly: data.data.yearly,
        data: mergedData,
        attachments: uploadedFiles.map((file) => file.name) || [],
      };

      // 提交数据（使用模拟API进行测试）
      const result = await mockSubmitDataForReview(payload);

      if (result.success) {
        message.success(result.message);

        // 关闭对话框
        setSubmissionState((prev) => ({
          ...prev,
          showConfirmModal: false,
          isSubmitting: false,
        }));

        // 跳转到下一步
        setCurrent(current + 1);
      } else {
        throw new Error(result.message);
      }
    } catch (error) {
      console.error('提交数据失败:', error);
      message.error(error.message || '提交失败，请重试');

      setSubmissionState((prev) => ({ ...prev, isSubmitting: false }));
    }
  };

  // 取消提交
  const handleCancelSubmit = () => {
    setSubmissionState((prev) => ({
      ...prev,
      showConfirmModal: false,
      isSubmitting: false,
    }));
  };

  // 防止在提交过程中离开页面
  useEffect(() => {
    const handleBeforeUnload = (e) => {
      if (submissionState.isSubmitting) {
        e.preventDefault();
        e.returnValue = '数据正在提交中，确定要离开页面吗？';
        return '数据正在提交中，确定要离开页面吗？';
      }
    };

    if (submissionState.isSubmitting) {
      window.addEventListener('beforeunload', handleBeforeUnload);
      return () => {
        window.removeEventListener('beforeunload', handleBeforeUnload);
      };
    }
  }, [submissionState.isSubmitting]);
  // 取当前tab配置
  const currentTab = tabItems.find((tab) => tab.key === activeTab);
  let industryTreeData = industryTreeDataRaw;
  const showTree = activeTab === 'energy' || activeTab === 'balance';

  // 动态生成树数据
  if (currentTab && showTree && currentTab.dataSource === 'data1') {
    const tabData = data.data.data1[currentTab.dataKey] || {};
    console.log(
      'Dynamic tree data - currentTab:',
      currentTab,
      'tabData:',
      tabData,
    );
    if (Object.keys(tabData).length > 0) {
      industryTreeData = Object.entries(tabData).map(([objName, arr]) => {
        const status = getTreeNodeStatus(
          objName,
          tabData,
          editedDataCache,
          activeTab,
        );
        let icon;
        if (status === 'completed')
          icon = (
            <img
              src={completed}
              alt="completed"
              style={{
                width: 16,
                height: 16,
                marginRight: 6,
                verticalAlign: 'middle',
              }}
            />
          );
        else if (status === 'partiallyFilledIn')
          icon = (
            <img
              src={partiallyFilledIn}
              alt="partiallyFilledIn"
              style={{
                width: 16,
                height: 16,
                marginRight: 6,
                verticalAlign: 'middle',
              }}
            />
          );
        else
          icon = (
            <img
              src={notFilled}
              alt="notFilled"
              style={{
                width: 16,
                height: 16,
                marginRight: 6,
                verticalAlign: 'middle',
              }}
            />
          );

        return {
          title: (
            <span>
              {icon}
              {objName}
            </span>
          ),
          key: objName,
        };
      });
    }
  }

  // 数据加载效果
  useEffect(() => {
    if (!currentTab) return;

    if (showTree && currentTab.dataSource === 'data1') {
      const tabData = data.data.data1[currentTab.dataKey] || {};
      if (Object.keys(tabData).length === 0) {
        setTreeData([]);
        setTableData([]);
        return;
      }
      const treeData = Object.entries(tabData).map(([objName, arr]) => {
        const status = getTreeNodeStatus(
          objName,
          tabData,
          editedDataCache,
          activeTab,
        );
        let icon;
        if (status === 'completed')
          icon = (
            <img
              src={completed}
              alt="completed"
              style={{
                width: 16,
                height: 16,
                marginRight: 6,
                verticalAlign: 'middle',
              }}
            />
          );
        else if (status === 'partiallyFilledIn')
          icon = (
            <img
              src={partiallyFilledIn}
              alt="partiallyFilledIn"
              style={{
                width: 16,
                height: 16,
                marginRight: 6,
                verticalAlign: 'middle',
              }}
            />
          );
        else
          icon = (
            <img
              src={notFilled}
              alt="notFilled"
              style={{
                width: 16,
                height: 16,
                marginRight: 6,
                verticalAlign: 'middle',
              }}
            />
          );

        return {
          title: (
            <span>
              {icon}
              {objName}
            </span>
          ),
          key: objName,
        };
      });

      // 更新树数据状态
      setTreeData(treeData);

      // 当切换到有tree的tab时，总是选中第一个节点
      const firstNodeKey = treeData[0] && treeData[0].key;
      if (treeData.length > 0 && firstNodeKey) {
        // 如果当前选中的key不在新的tree中，或者没有选中任何key，则选中第一个
        const currentSelectedKey = selectedKeys[0];
        const isCurrentKeyValid = treeData.some(
          (node) => node.key === currentSelectedKey,
        );

        if (!isCurrentKeyValid || selectedKeys.length === 0) {
          setSelectedKeys([firstNodeKey]);
          return; // 等待下次effect执行
        }
      }

      // 使用当前选中的key或第一个key
      const currentKey =
        selectedKeys.length > 0 &&
        treeData.some((node) => node.key === selectedKeys[0])
          ? selectedKeys[0]
          : firstNodeKey;

      // 找到选中key对应的对象名（现在key就是objName）
      const selectedObjName = currentKey;
      const arr = selectedObjName ? tabData[selectedObjName] : [];
      console.log(arr, selectedObjName, tabData, '***');

      const originalTableData = arr.map((item, idx) => ({
        key: idx,
        industry: selectedObjName,
        item: item.dataItem ? item.dataItem.replace(/\n.*$/, '') : '',
        value: item.data,
        unit: '',
        treeId: selectedObjName,
      }));

      // 检查是否有缓存的编辑数据
      const cacheKey = getCacheKey(activeTab, selectedObjName);
      const finalTableData = loadEditedData(
        cacheKey,
        originalTableData,
        editedDataCache,
      );

      console.log('树形tab数据加载:', {
        activeTab,
        selectedObjName,
        cacheKey,
        originalData: originalTableData,
        cachedData: editedDataCache[cacheKey],
        finalData: finalTableData,
      });

      setTableData(finalTableData);
    } else {
      // 其他tab保持原有逻辑
      const dataSource =
        currentTab.dataSource === 'data1' ? data.data.data1 : data.data.data2;
      const originalTableData = convertToTableData(
        dataSource,
        currentTab.dataKey,
      );

      // 检查是否有缓存的编辑数据
      const cacheKey = getCacheKey(activeTab);
      const finalTableData = loadEditedData(
        cacheKey,
        originalTableData,
        editedDataCache,
      );

      console.log('普通tab数据加载:', {
        activeTab,
        cacheKey,
        originalData: originalTableData,
        cachedData: editedDataCache[cacheKey],
        finalData: finalTableData,
      });

      setTableData(finalTableData);
    }
  }, [activeTab, selectedKeys, currentTab, showTree]);

  // 监听表格数据变化，更新树状态图标
  useEffect(() => {
    if (!currentTab || !showTree || currentTab.dataSource !== 'data1') return;

    const tabData = data.data.data1[currentTab.dataKey] || {};
    if (Object.keys(tabData).length === 0) return;

    const updatedTreeData = Object.entries(tabData).map(([objName, arr]) => {
      // 使用缓存数据判断状态
      const status = getTreeNodeStatus(
        objName,
        tabData,
        editedDataCache,
        activeTab,
      );

      let icon;
      if (status === 'completed')
        icon = (
          <img
            src={completed}
            alt="completed"
            style={{
              width: 16,
              height: 16,
              marginRight: 6,
              verticalAlign: 'middle',
            }}
          />
        );
      else if (status === 'partiallyFilledIn')
        icon = (
          <img
            src={partiallyFilledIn}
            alt="partiallyFilledIn"
            style={{
              width: 16,
              height: 16,
              marginRight: 6,
              verticalAlign: 'middle',
            }}
          />
        );
      else
        icon = (
          <img
            src={notFilled}
            alt="notFilled"
            style={{
              width: 16,
              height: 16,
              marginRight: 6,
              verticalAlign: 'middle',
            }}
          />
        );

      return {
        title: (
          <span>
            {icon}
            {objName}
          </span>
        ),
        key: objName,
      };
    });

    setTreeData(updatedTreeData);
  }, [tableData, currentTab, showTree, editedDataCache, activeTab]);

  // 处理表格数据变化的函数
  const handleTableDataChange = useCallback(
    (recordKey, newValue) => {
      // 更新表格数据
      setTableData((prev) => {
        const newTableData = prev.map((row) =>
          row.key === recordKey ? { ...row, value: newValue } : row,
        );

        // 立即将更新后的数据保存到缓存
        const currentCacheKey = showTree
          ? getCacheKey(activeTab, selectedKeys[0])
          : getCacheKey(activeTab);

        // 异步更新缓存，避免状态更新冲突
        setTimeout(() => {
          setEditedDataCache((prevCache) => {
            const newCache = { ...prevCache };
            newCache[currentCacheKey] = [...newTableData];
            return newCache;
          });
        }, 0);

        return newTableData;
      });
    },
    [activeTab, selectedKeys, showTree],
  );

  // 可编辑表格列
  const tableColumns = [
    { title: '行业名称', dataIndex: 'industry', width: 120 },
    { title: '数据项', dataIndex: 'item', width: 120 },
    {
      title: '能源消费量数据',
      dataIndex: 'value', // 修正：使用 value 字段而不是 data
      width: 180,
      render: (text, record, idx) => (
        <Input
          placeholder="请输入"
          value={text || ''}
          onChange={(e) => {
            handleTableDataChange(record.key, e.target.value);
          }}
        />
      ),
    },
    { title: '', dataIndex: 'unit', width: 60, render: () => '万吨' },
  ];

  // Tabs标签加上状态图标
  const tabItemsWithStatus = tabItems.map((tab) => {
    const status = getTabStatus(tab, tableData, activeTab, editedDataCache);
    let icon;
    if (status === 'completed')
      icon = (
        <img
          src={completed}
          alt="completed"
          style={{
            width: 16,
            height: 16,
            marginRight: 4,
            verticalAlign: 'middle',
          }}
        />
      );
    else if (status === 'partiallyFilledIn')
      icon = (
        <img
          src={partiallyFilledIn}
          alt="partiallyFilledIn"
          style={{
            width: 16,
            height: 16,
            marginRight: 4,
            verticalAlign: 'middle',
          }}
        />
      );
    else
      icon = (
        <img
          src={notFilled}
          alt="notFilled"
          style={{
            width: 16,
            height: 16,
            marginRight: 4,
            verticalAlign: 'middle',
          }}
        />
      );
    return {
      key: tab.key,
      label: (
        <span>
          {icon}
          {tab.label}
        </span>
      ),
    };
  });

  return (
    <div
      style={{
        background: '#fff',
        padding: 24,
        maxWidth: '100%',
        margin: '32px auto',
        borderRadius: 8,
      }}
    >
      {/* 展示区 */}
      <Descriptions column={4} size="small" style={{ marginBottom: 16 }}>
        <Descriptions.Item label="所属地市">
          {data.data.areaName}
        </Descriptions.Item>
        <Descriptions.Item label="周期类型">
          {data.data.timeLv === '0' ? '年度' : '月度'}
        </Descriptions.Item>
        <Descriptions.Item label="数据周期">
          {data.data.yearly}
        </Descriptions.Item>
        <Descriptions.Item label="证明材料">
          {uploadedFiles.length === 0
            ? '无'
            : uploadedFiles.map((file) => (
                <span
                  key={file.uid}
                  style={{ display: 'inline-block', marginRight: 12 }}
                >
                  <FileOutlined style={{ marginRight: 4 }} />
                  {file.name}
                  <Tooltip title="查看">
                    <EyeOutlined style={{ marginLeft: 8, cursor: 'pointer' }} />
                  </Tooltip>
                </span>
              ))}
        </Descriptions.Item>
        <Descriptions.Item label="指标数据">
          <span style={{ display: 'inline-block', marginRight: 12 }}>
            <span
              style={{
                display: 'inline-block',
                width: 16,
                height: 16,
                marginRight: 8,
                background: '#d9d9d9',
                borderRadius: '50%',
                textAlign: 'center',
              }}
            >
              <img
                src={notFilled}
                alt="notFilled"
                style={{ width: 16, height: 16, marginRight: 8 }}
              />
            </span>
            表示全部未填
          </span>
          <span
            style={{
              display: 'inline-block',
              width: 16,
              height: 16,
              marginRight: 8,
              background: '#ffe7ba',
              borderRadius: '50%',
              textAlign: 'center',
            }}
          >
            <img
              src={partiallyFilledIn}
              alt="partiallyFilledIn"
              style={{ width: 16, height: 16, marginRight: 8 }}
            />
          </span>{' '}
          <span>表示部分已填</span>
          <span
            style={{
              display: 'inline-block',
              width: 16,
              height: 16,
              marginRight: 8,
              background: '#52c41a',
              borderRadius: '50%',
              textAlign: 'center',
            }}
          >
            <img
              src={completed}
              alt="completed"
              style={{ width: 16, height: 16, marginRight: 8 }}
            />
          </span>{' '}
          <span>表示全部已填</span>
        </Descriptions.Item>
      </Descriptions>
      {/* Tabs在最上方 */}
      <Tabs
        items={tabItems.map((tab) => {
          const status = getTabStatus(
            tab,
            tableData,
            activeTab,
            editedDataCache,
          );
          let icon;
          if (status === 'completed')
            icon = (
              <img
                src={completed}
                alt="completed"
                style={{
                  width: 16,
                  height: 16,
                  marginRight: 4,
                  verticalAlign: 'middle',
                }}
              />
            );
          else if (status === 'partiallyFilledIn')
            icon = (
              <img
                src={partiallyFilledIn}
                alt="partiallyFilledIn"
                style={{
                  width: 16,
                  height: 16,
                  marginRight: 4,
                  verticalAlign: 'middle',
                }}
              />
            );
          else
            icon = (
              <img
                src={notFilled}
                alt="notFilled"
                style={{
                  width: 16,
                  height: 16,
                  marginRight: 4,
                  verticalAlign: 'middle',
                }}
              />
            );
          return {
            key: tab.key,
            label: (
              <span>
                {icon}
                {tab.label}
              </span>
            ),
          };
        })}
        activeKey={activeTab}
        onChange={(newTabKey) => {
          // 在提交过程中禁用tab切换
          if (submissionState.isSubmitting) {
            message.warning('数据提交中，请稍候...');
            return;
          }

          // 保存当前tab的数据到缓存
          if (currentTab && tableData.length > 0) {
            const currentCacheKey = showTree
              ? getCacheKey(activeTab, selectedKeys[0])
              : getCacheKey(activeTab);

            // 立即更新缓存状态
            setEditedDataCache((prevCache) => {
              const newCache = { ...prevCache };
              newCache[currentCacheKey] = [...tableData];
              return newCache;
            });
          }

          // 检查新tab是否有tree结构
          const newTab = tabItems.find((tab) => tab.key === newTabKey);
          const newShowTree = newTabKey === 'energy' || newTabKey === 'balance';

          // 如果新tab有tree结构，清空当前选中的keys，让useEffect重新选择第一个
          if (newShowTree) {
            setSelectedKeys([]);
          }

          setActiveTab(newTabKey);
        }}
        type="line"
        style={{ marginBottom: 16 }}
      />
      {/* Tabs下方内容区：部分tab有Tree+Table，部分tab只有Table */}
      {showTree ? (
        <div style={{ display: 'flex', gap: 16 }}>
          {/* 左侧行业树 */}
          <div
            style={{
              width: 260,
              background: '#fafafa',
              border: '1px solid #eee',
              borderRadius: 6,
              padding: 12,
              overflow: 'auto',
              height: 420,
            }}
          >
            <Tree
              treeData={showTree ? treeData : industryTreeData}
              defaultExpandAll
              selectedKeys={selectedKeys}
              onSelect={(keys) => {
                // 保存当前选中节点的数据
                if (selectedKeys.length > 0 && tableData.length > 0) {
                  const currentCacheKey = getCacheKey(
                    activeTab,
                    selectedKeys[0],
                  );

                  // 立即更新缓存状态
                  setEditedDataCache((prevCache) => {
                    const newCache = { ...prevCache };
                    newCache[currentCacheKey] = [...tableData];
                    return newCache;
                  });
                }
                setSelectedKeys(keys);
              }}
            />
          </div>
          {/* 右侧表格内容区 */}
          <div style={{ flex: 1, minWidth: 600 }}>
            <Table
              columns={tableColumns}
              dataSource={tableData}
              bordered
              pagination={false}
              size="small"
              style={{ background: '#fff' }}
              scroll={{ y: 340 }}
            />
          </div>
        </div>
      ) : (
        <div style={{ minWidth: 600 }}>
          <Table
            columns={tableColumns}
            dataSource={tableData}
            bordered
            pagination={false}
            size="small"
            style={{ background: '#fff' }}
            scroll={{ y: 340 }}
          />
        </div>
      )}
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 16 }}>
        <Button onClick={() => setCurrent(current - 1)}>上一步</Button>
        <Button onClick={debugDataSync} style={{ color: '#666' }}>
          调试数据同步
        </Button>
        <Button
          type="primary"
          onClick={handleSubmitForReview}
          loading={submissionState.isSubmitting}
          disabled={submissionState.isSubmitting}
        >
          提交审核
        </Button>
      </div>

      {/* 提交确认对话框 */}
      <SubmissionConfirmModal
        visible={submissionState.showConfirmModal}
        summary={submissionState.submissionSummary}
        validationResult={submissionState.validationResult}
        onConfirm={handleConfirmSubmit}
        onCancel={handleCancelSubmit}
        loading={submissionState.isSubmitting}
      />
    </div>
  );
}
