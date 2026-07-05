import { CheckCircleOutlined, CloseCircleOutlined, WarningOutlined, ReloadOutlined } from '@ant-design/icons'
import { Button, Card, Table, Tag, Space, Progress, Row, Col, Statistic, Select, DatePicker, Tabs } from 'antd'
import type { ColumnsType } from 'antd/es/table'

const { RangePicker } = DatePicker

interface QualityRule {
  key: string
  name: string
  type: string
  resource: string
  passRate: number
  checkCount: number
  lastCheck: string
  status: 'normal' | 'warning' | 'error'
}

const qualityRules: QualityRule[] = [
  { key: '1', name: '客户手机号格式校验', type: '格式校验', resource: '客户基础信息表', passRate: 98.5, checkCount: 15680, lastCheck: '2024-01-15 14:00', status: 'normal' },
  { key: '2', name: '订单金额非空检查', type: '完整性校验', resource: '订单交易表', passRate: 99.8, checkCount: 28450, lastCheck: '2024-01-15 13:00', status: 'normal' },
  { key: '3', name: '产品ID唯一性校验', type: '唯一性校验', resource: '产品目录表', passRate: 87.2, checkCount: 5820, lastCheck: '2024-01-15 12:00', status: 'warning' },
  { key: '4', name: '时间范围合理性检查', type: '逻辑性校验', resource: '用户行为日志', passRate: 72.5, checkCount: 125600, lastCheck: '2024-01-15 11:00', status: 'error' },
]

const statusColorMap: Record<string, string> = {
  normal: 'success',
  warning: 'warning',
  error: 'error',
}

const statusIconMap: Record<string, any> = {
  normal: CheckCircleOutlined,
  warning: WarningOutlined,
  error: CloseCircleOutlined,
}

const statusTextMap: Record<string, string> = {
  normal: '正常',
  warning: '警告',
  error: '异常',
}

const DataQualityService = () => {
  const columns: ColumnsType<QualityRule> = [
    {
      title: '规则名称',
      dataIndex: 'name',
      key: 'name',
      render: (text) => <span className="font-medium text-gray-800">{text}</span>,
    },
    {
      title: '规则类型',
      dataIndex: 'type',
      key: 'type',
      render: (type) => <Tag color="blue">{type}</Tag>,
    },
    {
      title: '检查资源',
      dataIndex: 'resource',
      key: 'resource',
    },
    {
      title: '通过率',
      dataIndex: 'passRate',
      key: 'passRate',
      render: (rate) => (
        <Progress percent={rate} size="small" strokeColor={rate >= 95 ? '#52c41a' : rate >= 80 ? '#faad14' : '#ff4d4f'} />
      ),
    },
    {
      title: '检查次数',
      dataIndex: 'checkCount',
      key: 'checkCount',
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status) => {
        const Icon = statusIconMap[status]
        return <Tag color={statusColorMap[status]} icon={<Icon />}>{statusTextMap[status]}</Tag>
      },
    },
    {
      title: '最后检查',
      dataIndex: 'lastCheck',
      key: 'lastCheck',
    },
    {
      title: '操作',
      key: 'action',
      render: () => (
        <Space size="small">
          <Button type="link" size="small">详情</Button>
          <Button type="link" size="small">重新检查</Button>
        </Space>
      ),
    },
  ]

  const tabItems = [
    { key: 'rules', label: '质量规则' },
    { key: 'reports', label: '质量报告' },
    { key: 'trends', label: '质量趋势' },
  ]

  return (
    <div className="p-6 h-full overflow-auto">
      <Row gutter={16} className="mb-6">
        <Col span={6}>
          <Card>
            <Statistic title="综合质量分" value={92.5} suffix="分" valueStyle={{ color: '#52c41a' }} prefix={<CheckCircleOutlined />} />
            <Progress percent={92.5} strokeColor="#52c41a" className="mt-3" />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="质量规则数" value={86} prefix={<span className="text-blue-500">📋</span>} />
            <div className="mt-3 text-sm text-gray-500">本月新增 5 条</div>
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="异常数据量" value={1258} valueStyle={{ color: '#faad14' }} prefix={<WarningOutlined />} />
            <div className="mt-3 text-sm text-gray-500">较昨日 -156</div>
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="今日检查" value={28} prefix={<span className="text-purple-500">🔍</span>} />
            <div className="mt-3 text-sm text-gray-500">覆盖 15 个资源</div>
          </Card>
        </Col>
      </Row>

      <Card className="mb-4">
        <div className="flex flex-wrap gap-4 items-center">
          <Select placeholder="规则类型" style={{ width: 150 }} />
          <Select placeholder="状态" style={{ width: 120 }} />
          <RangePicker />
          <Button icon={<ReloadOutlined />}>刷新</Button>
          <div className="flex-1" />
          <Button>导出报告</Button>
          <Button type="primary">新建规则</Button>
          <Button type="primary" danger>执行检查</Button>
        </div>
      </Card>

      <Card>
        <Tabs defaultActiveKey="rules" items={tabItems} />
        <Table columns={columns} dataSource={qualityRules} pagination={{ pageSize: 10 }} className="mt-4" />
      </Card>
    </div>
  )
}

export default DataQualityService
