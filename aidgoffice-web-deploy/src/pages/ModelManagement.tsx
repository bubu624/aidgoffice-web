import { PlayCircleOutlined, PauseCircleOutlined, EyeOutlined, CloudUploadOutlined, ReloadOutlined } from '@ant-design/icons'
import { Button, Card, Table, Tag, Space, Row, Col, Statistic, Select, Tabs, Progress, Badge } from 'antd'
import type { ColumnsType } from 'antd/es/table'

interface Model {
  key: string
  name: string
  version: string
  type: string
  accuracy: number
  status: 'online' | 'offline' | 'testing'
  calls: number
  lastUpdate: string
  creator: string
}

const models: Model[] = [
  { key: '1', name: '客户分群模型', version: 'v2.1.0', type: '聚类模型', accuracy: 92.5, status: 'online', calls: 15680, lastUpdate: '2024-01-15', creator: '张三' },
  { key: '2', name: '销售预测模型', version: 'v1.3.2', type: '时序预测', accuracy: 88.3, status: 'online', calls: 8245, lastUpdate: '2024-01-14', creator: '李四' },
  { key: '3', name: '风险识别模型', version: 'v3.0.0', type: '分类模型', accuracy: 95.8, status: 'testing', calls: 0, lastUpdate: '2024-01-13', creator: '王五' },
  { key: '4', name: '推荐系统模型', version: 'v1.0.5', type: '协同过滤', accuracy: 76.2, status: 'offline', calls: 25680, lastUpdate: '2024-01-08', creator: '赵六' },
]

const statusColorMap: Record<string, string> = {
  online: 'success',
  testing: 'processing',
  offline: 'default',
}

const statusTextMap: Record<string, string> = {
  online: '运行中',
  testing: '测试中',
  offline: '已下线',
}

const ModelManagement = () => {
  const columns: ColumnsType<Model> = [
    {
      title: '模型名称',
      dataIndex: 'name',
      key: 'name',
      render: (text, record) => (
        <div>
          <div className="font-medium text-gray-800">{text}</div>
          <div className="text-xs text-gray-400">版本: {record.version}</div>
        </div>
      ),
    },
    {
      title: '模型类型',
      dataIndex: 'type',
      key: 'type',
      render: (type) => <Tag color="blue">{type}</Tag>,
    },
    {
      title: '准确率',
      dataIndex: 'accuracy',
      key: 'accuracy',
      render: (accuracy) => (
        <Progress percent={accuracy} size="small" strokeColor={accuracy >= 90 ? '#52c41a' : accuracy >= 80 ? '#1890ff' : '#faad14'} />
      ),
    },
    {
      title: '调用次数',
      dataIndex: 'calls',
      key: 'calls',
      render: (calls) => calls.toLocaleString(),
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status) => (
        <Badge status={status === 'online' ? 'success' : status === 'testing' ? 'processing' : 'default'} text={<Tag color={statusColorMap[status]}>{statusTextMap[status]}</Tag>} />
      ),
    },
    {
      title: '创建人',
      dataIndex: 'creator',
      key: 'creator',
    },
    {
      title: '更新时间',
      dataIndex: 'lastUpdate',
      key: 'lastUpdate',
    },
    {
      title: '操作',
      key: 'action',
      render: (_, record) => (
        <Space size="small">
          <Button type="link" size="small" icon={<EyeOutlined />}>详情</Button>
          {record.status === 'offline' && <Button type="link" size="small" icon={<PlayCircleOutlined />}>上线</Button>}
          {record.status === 'online' && <Button type="link" size="small" danger icon={<PauseCircleOutlined />}>下线</Button>}
          {record.status === 'testing' && <Button type="link" size="small" icon={<CloudUploadOutlined />}>部署</Button>}
        </Space>
      ),
    },
  ]

  const tabItems = [
    { key: 'online', label: '在线模型' },
    { key: 'all', label: '全部模型' },
    { key: 'versions', label: '版本管理' },
    { key: 'monitoring', label: '监控告警' },
  ]

  return (
    <div className="p-6 h-full overflow-auto">
      <Row gutter={16} className="mb-6">
        <Col span={6}>
          <Card>
            <Statistic title="模型总数" value={35} prefix={<span className="text-blue-500">🤖</span>} />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="在线服务" value={18} valueStyle={{ color: '#52c41a' }} prefix={<span className="text-green-500">🟢</span>} />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="今日调用" value={125680} prefix={<span className="text-orange-500">📊</span>} />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="平均响应" value={28} suffix="ms" prefix={<span className="text-purple-500">⚡</span>} />
          </Card>
        </Col>
      </Row>

      <Card className="mb-4">
        <div className="flex flex-wrap gap-4 items-center">
          <Select placeholder="模型类型" style={{ width: 150 }} />
          <Select placeholder="状态" style={{ width: 120 }} />
          <Button icon={<ReloadOutlined />}>刷新</Button>
          <div className="flex-1" />
          <Button>导出列表</Button>
          <Button type="primary">导入模型</Button>
        </div>
      </Card>

      <Card>
        <Tabs defaultActiveKey="online" items={tabItems} />
        <Table columns={columns} dataSource={models} pagination={{ pageSize: 10 }} className="mt-4" />
      </Card>
    </div>
  )
}

export default ModelManagement
