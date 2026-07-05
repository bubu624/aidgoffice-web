import { CheckCircleOutlined, WarningOutlined, EyeOutlined } from '@ant-design/icons'
import { Button, Card, Table, Tag, Space, Progress, Row, Col, Statistic, Tabs, Select, DatePicker } from 'antd'
import type { ColumnsType } from 'antd/es/table'

const { RangePicker } = DatePicker

interface EvaluationItem {
  key: string
  name: string
  type: string
  completeness: number
  accuracy: number
  consistency: number
  timeliness: number
  overall: number
  status: 'excellent' | 'good' | 'medium' | 'poor'
  evaluateTime: string
}

const evaluationData: EvaluationItem[] = [
  { key: '1', name: '客户基础知识库', type: '知识图谱', completeness: 95, accuracy: 92, consistency: 88, timeliness: 90, overall: 91.25, status: 'excellent', evaluateTime: '2024-01-15' },
  { key: '2', name: '产品文档库', type: '文档库', completeness: 82, accuracy: 78, consistency: 85, timeliness: 70, overall: 78.75, status: 'good', evaluateTime: '2024-01-15' },
  { key: '3', name: '技术支持FAQ', type: '问答库', completeness: 65, accuracy: 70, consistency: 60, timeliness: 55, overall: 62.5, status: 'medium', evaluateTime: '2024-01-14' },
  { key: '4', name: '历史订单数据', type: '结构化数据', completeness: 45, accuracy: 50, consistency: 40, timeliness: 35, overall: 42.5, status: 'poor', evaluateTime: '2024-01-13' },
]

const statusColorMap: Record<string, string> = {
  excellent: 'success',
  good: 'processing',
  medium: 'warning',
  poor: 'error',
}

const statusTextMap: Record<string, string> = {
  excellent: '优秀',
  good: '良好',
  medium: '一般',
  poor: '较差',
}

const QualityEvaluation = () => {
  const columns: ColumnsType<EvaluationItem> = [
    {
      title: '评估对象',
      dataIndex: 'name',
      key: 'name',
      render: (text) => <span className="font-medium text-gray-800">{text}</span>,
    },
    {
      title: '类型',
      dataIndex: 'type',
      key: 'type',
      render: (type) => <Tag color="blue">{type}</Tag>,
    },
    {
      title: '完整性',
      dataIndex: 'completeness',
      key: 'completeness',
      render: (score) => <Progress percent={score} size="small" strokeColor={score >= 80 ? '#52c41a' : score >= 60 ? '#1890ff' : '#faad14'} />,
    },
    {
      title: '准确性',
      dataIndex: 'accuracy',
      key: 'accuracy',
      render: (score) => <Progress percent={score} size="small" strokeColor={score >= 80 ? '#52c41a' : score >= 60 ? '#1890ff' : '#faad14'} />,
    },
    {
      title: '一致性',
      dataIndex: 'consistency',
      key: 'consistency',
      render: (score) => <Progress percent={score} size="small" strokeColor={score >= 80 ? '#52c41a' : score >= 60 ? '#1890ff' : '#faad14'} />,
    },
    {
      title: '时效性',
      dataIndex: 'timeliness',
      key: 'timeliness',
      render: (score) => <Progress percent={score} size="small" strokeColor={score >= 80 ? '#52c41a' : score >= 60 ? '#1890ff' : '#faad14'} />,
    },
    {
      title: '综合评分',
      dataIndex: 'overall',
      key: 'overall',
      render: (score) => (
        <div className="flex items-center gap-2">
          <span className={`font-bold ${score >= 80 ? 'text-green-500' : score >= 60 ? 'text-blue-500' : 'text-orange-500'}`}>{score.toFixed(1)}</span>
          <Tag color={statusColorMap[score >= 80 ? 'excellent' : score >= 60 ? 'good' : score >= 40 ? 'medium' : 'poor']} className="ml-2">
            {statusTextMap[score >= 80 ? 'excellent' : score >= 60 ? 'good' : score >= 40 ? 'medium' : 'poor']}
          </Tag>
        </div>
      ),
    },
    {
      title: '评估时间',
      dataIndex: 'evaluateTime',
      key: 'evaluateTime',
    },
    {
      title: '操作',
      key: 'action',
      render: () => (
        <Space size="small">
          <Button type="link" size="small" icon={<EyeOutlined />}>查看详情</Button>
          <Button type="link" size="small">重新评估</Button>
        </Space>
      ),
    },
  ]

  const tabItems = [
    { key: 'overview', label: '质量概览' },
    { key: 'details', label: '评估详情' },
    { key: 'trends', label: '质量趋势' },
    { key: 'reports', label: '评估报告' },
  ]

  return (
    <div className="p-6 h-full overflow-auto">
      <Row gutter={16} className="mb-6">
        <Col span={6}>
          <Card>
            <Statistic title="平均质量分" value={78.8} suffix="分" valueStyle={{ color: '#52c41a' }} prefix={<CheckCircleOutlined />} />
            <Progress percent={78.8} strokeColor="#52c41a" className="mt-3" />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="优秀知识库" value={12} valueStyle={{ color: '#52c41a' }} prefix={<span className="text-green-500">🏆</span>} />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="需优化" value={5} valueStyle={{ color: '#faad14' }} prefix={<WarningOutlined />} />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="本月评估" value={35} prefix={<span className="text-purple-500">📊</span>} />
          </Card>
        </Col>
      </Row>

      <Card className="mb-4">
        <div className="flex flex-wrap gap-4 items-center">
          <Select placeholder="知识类型" style={{ width: 150 }} />
          <Select placeholder="质量等级" style={{ width: 120 }} />
          <RangePicker />
          <div className="flex-1" />
          <Button>导出报告</Button>
          <Button type="primary">开始评估</Button>
        </div>
      </Card>

      <Card title="质量评估列表">
        <Tabs defaultActiveKey="overview" items={tabItems} />
        <Table columns={columns} dataSource={evaluationData} pagination={{ pageSize: 10 }} className="mt-4" />
      </Card>
    </div>
  )
}

export default QualityEvaluation
