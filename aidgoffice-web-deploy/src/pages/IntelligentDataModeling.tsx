import { PlusOutlined, PlayCircleOutlined, EyeOutlined, EditOutlined, SaveOutlined } from '@ant-design/icons'
import { Button, Card, Table, Tag, Space, Row, Col, Statistic, Tabs, Select, Steps, Progress } from 'antd'
import type { ColumnsType } from 'antd/es/table'

interface ModelingTask {
  key: string
  name: string
  type: string
  dataSource: string
  status: 'draft' | 'training' | 'completed' | 'failed'
  progress: number
  createTime: string
  creator: string
}

const modelingTasks: ModelingTask[] = [
  { key: '1', name: '客户分群模型', type: '聚类模型', dataSource: '客户行为数据', status: 'completed', progress: 100, createTime: '2024-01-12', creator: '张三' },
  { key: '2', name: '销售预测模型', type: '时序预测', dataSource: '历史订单数据', status: 'training', progress: 68, createTime: '2024-01-14', creator: '李四' },
  { key: '3', name: '风险识别模型', type: '分类模型', dataSource: '交易日志', status: 'draft', progress: 25, createTime: '2024-01-15', creator: '王五' },
  { key: '4', name: '推荐系统模型', type: '协同过滤', dataSource: '用户行为+产品', status: 'failed', progress: 45, createTime: '2024-01-10', creator: '赵六' },
]

const statusColorMap: Record<string, string> = {
  draft: 'default',
  training: 'processing',
  completed: 'success',
  failed: 'error',
}

const statusTextMap: Record<string, string> = {
  draft: '草稿',
  training: '训练中',
  completed: '已完成',
  failed: '失败',
}

const IntelligentDataModeling = () => {
  const columns: ColumnsType<ModelingTask> = [
    {
      title: '任务名称',
      dataIndex: 'name',
      key: 'name',
      render: (text) => <span className="font-medium text-gray-800">{text}</span>,
    },
    {
      title: '模型类型',
      dataIndex: 'type',
      key: 'type',
      render: (type) => <Tag color="blue">{type}</Tag>,
    },
    {
      title: '数据源',
      dataIndex: 'dataSource',
      key: 'dataSource',
    },
    {
      title: '进度',
      dataIndex: 'progress',
      key: 'progress',
      render: (progress, record) => (
        <Progress percent={progress} size="small" status={record.status === 'failed' ? 'exception' : undefined} />
      ),
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status) => <Tag color={statusColorMap[status]}>{statusTextMap[status]}</Tag>,
    },
    {
      title: '创建人',
      dataIndex: 'creator',
      key: 'creator',
    },
    {
      title: '创建时间',
      dataIndex: 'createTime',
      key: 'createTime',
    },
    {
      title: '操作',
      key: 'action',
      render: (_, record) => (
        <Space size="small">
          <Button type="link" size="small" icon={<EyeOutlined />}>查看</Button>
          {record.status === 'draft' && <Button type="link" size="small" icon={<EditOutlined />}>编辑</Button>}
          {record.status === 'draft' && <Button type="link" size="small" icon={<PlayCircleOutlined />}>训练</Button>}
        </Space>
      ),
    },
  ]

  const tabItems = [
    { key: 'tasks', label: '建模任务' },
    { key: 'models', label: '模型仓库' },
    { key: 'features', label: '特征工程' },
  ]

  return (
    <div className="p-6 h-full overflow-auto">
      <Row gutter={16} className="mb-6">
        <Col span={6}>
          <Card>
            <Statistic title="建模任务数" value={28} prefix={<span className="text-blue-500">🤖</span>} />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="运行中" value={3} valueStyle={{ color: '#1890ff' }} prefix={<span className="text-blue-500">⚡</span>} />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="已完成" value={21} valueStyle={{ color: '#52c41a' }} prefix={<span className="text-green-500">✅</span>} />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="模型准确率" value={89.5} suffix="%" prefix={<span className="text-purple-500">🎯</span>} />
          </Card>
        </Col>
      </Row>

      <Row gutter={16} className="mb-6">
        <Col span={24}>
          <Card title="快速建模流程">
            <Steps
              current={2}
              items={[
                { title: '数据准备', description: '选择数据源' },
                { title: '特征工程', description: '特征提取与处理' },
                { title: '模型训练', description: '选择算法训练' },
                { title: '模型评估', description: '效果验证' },
                { title: '模型部署', description: '上线发布' },
              ]}
            />
            <div className="mt-4 flex justify-center gap-4">
              <Button type="primary" icon={<PlusOutlined />}>开始建模</Button>
              <Button icon={<SaveOutlined />}>使用模板</Button>
            </div>
          </Card>
        </Col>
      </Row>

      <Card
        title="建模任务列表"
        extra={
          <Space>
            <Select placeholder="模型类型" style={{ width: 150 }} />
            <Select placeholder="状态" style={{ width: 120 }} />
            <Button type="primary" icon={<PlusOutlined />}>新建任务</Button>
          </Space>
        }
      >
        <Tabs defaultActiveKey="tasks" items={tabItems} />
        <Table columns={columns} dataSource={modelingTasks} pagination={{ pageSize: 8 }} className="mt-4" />
      </Card>
    </div>
  )
}

export default IntelligentDataModeling
