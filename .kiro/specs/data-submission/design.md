# Design Document

## Overview

设计并实现数据填报页面的提交审核功能。该功能需要收集用户在所有tabs中编辑的数据（包括缓存数据），进行数据验证，然后提交到后端API进行审核处理。

## Architecture

### 组件架构
```
DataSubmission Component
├── Data Collection Service (收集所有tab数据)
├── Data Validation Service (数据验证)
├── Submission Confirmation Modal (提交确认对话框)
├── Loading State Management (加载状态管理)
└── API Service (后端通信)
```

### 数据流
1. 用户点击"提交审核"按钮
2. 保存当前tab的编辑数据到缓存
3. 收集所有tabs的完整数据（原始数据 + 缓存数据）
4. 进行数据验证
5. 显示确认对话框
6. 用户确认后发送API请求
7. 处理响应并更新UI状态

## Components and Interfaces

### 1. Data Collection Service

**功能**: 收集所有tabs的完整数据

```javascript
interface CollectedData {
  tabKey: string;
  tabLabel: string;
  data: Array<{
    key: string | number;
    industry?: string;
    item: string;
    value: string;
    unit?: string;
    treeId?: string;
  }>;
}

function collectAllTabsData(
  tabItems: TabItem[],
  editedDataCache: Record<string, any[]>,
  currentTableData: any[],
  activeTab: string,
  selectedKeys: string[]
): CollectedData[]
```

### 2. Data Validation Service

**功能**: 验证数据完整性和有效性

```javascript
interface ValidationResult {
  isValid: boolean;
  errors: Array<{
    tabKey: string;
    tabLabel: string;
    message: string;
    missingFields?: string[];
  }>;
  warnings?: Array<{
    tabKey: string;
    message: string;
  }>;
}

function validateSubmissionData(collectedData: CollectedData[]): ValidationResult
```

### 3. Submission Confirmation Modal

**功能**: 显示提交确认对话框

```javascript
interface SubmissionSummary {
  totalTabs: number;
  filledTabs: number;
  totalFields: number;
  filledFields: number;
  emptyTabs: string[];
}

interface ConfirmationModalProps {
  visible: boolean;
  summary: SubmissionSummary;
  onConfirm: () => void;
  onCancel: () => void;
  loading: boolean;
}
```

### 4. API Service

**功能**: 与后端通信

```javascript
interface SubmissionPayload {
  areaName: string;
  timeLv: string;
  yearly: string;
  data: Record<string, any>;
  attachments?: string[];
}

interface SubmissionResponse {
  success: boolean;
  message: string;
  submissionId?: string;
}

async function submitDataForReview(payload: SubmissionPayload): Promise<SubmissionResponse>
```

## Data Models

### 提交数据结构
### 将所以tabs的数据合并为一个data数组，
```javascript
const submissionData = {
  // 基本信息
  areaName: "中国",
  timeLv: "0", // 0: 年度, 1: 月度
  yearly: "2024",
  
  // 各tab的数据
  data:[
    {  
        "id": null,
            "indicatorType": "能源平衡表",
            "induName": "三.平衡差额",
            "induCode": null,
            "dataItem": "煤炭",
            "data": 62,
            "dataId": 17
          },
           {
            "id": null,
            "indicatorType": "能源平衡表",
            "induName": "三.平衡差额",
            "induCode": null,
            "dataItem": "石油",
            "data": 91,
            "dataId": 17
          },
           {
            "id": null,
            "indicatorType": "分行业分品类能源消费量",
            "induName": "  橡胶和塑料制品业",
            "induCode": null,
            "dataItem": "原    煤\n（万吨）",
            "data": 23,
            "dataId": 17
          },
  ],
  
  // 附件信息
  attachments: []
};
```

### 状态管理
```javascript
const [submissionState, setSubmissionState] = useState({
  isSubmitting: false,
  showConfirmModal: false,
  validationErrors: [],
  submissionSummary: null
});
```

## Error Handling

### 客户端错误处理
1. **数据验证错误**: 显示具体的验证错误信息，阻止提交
2. **网络错误**: 显示网络连接错误，允许重试
3. **服务器错误**: 显示服务器返回的错误信息

### 错误信息展示
- 使用 Ant Design 的 `message` 组件显示简短错误
- 使用 `Modal` 显示详细的验证错误列表
- 在表单字段旁显示具体的字段错误

## Testing Strategy

### 单元测试
1. **数据收集函数测试**
   - 测试从缓存和当前数据收集完整数据
   - 测试不同tab类型的数据收集
   - 测试边界情况（空数据、无效数据）

2. **数据验证函数测试**
   - 测试必填字段验证
   - 测试数据格式验证
   - 测试业务规则验证

3. **API服务测试**
   - 测试成功提交场景
   - 测试各种错误响应场景
   - 测试网络超时处理

### 集成测试
1. **完整提交流程测试**
   - 测试从点击按钮到提交完成的完整流程
   - 测试用户交互（确认、取消、重试）
   - 测试加载状态和错误处理

### 用户体验测试
1. **响应性测试**: 确保在慢网络下有适当的加载提示
2. **错误恢复测试**: 确保用户能够从错误状态中恢复
3. **数据一致性测试**: 确保提交的数据与用户编辑的数据一致

## Implementation Notes

### 性能考虑
- 使用 `useMemo` 缓存数据收集结果
- 避免在提交过程中重复计算
- 使用防抖处理快速连续点击

### 用户体验优化
- 提供清晰的进度指示
- 在提交前显示数据摘要
- 支持提交失败后的重试机制
- 保存用户数据避免意外丢失

### 安全考虑
- 在客户端进行基本数据验证
- 确保敏感数据不在日志中暴露
- 使用HTTPS进行数据传输