import { CheckCircleOutlined, CloseCircleOutlined, ClockCircleOutlined, EyeOutlined } from '@ant-design/icons'
import { Button, Card, Table, Tag, Space, Row, Col, Statistic, Tabs, Select, DatePicker, Timeline } from 'antd'
import type { ColumnsType } from 'antd/es/table'

const { RangePicker } = DatePicker

interface ApprovalItem {
  key: string
  title: string
  type: string
  proposer: string
  proposeTime: string
  status: 'pending' | 'approved' | 'rejected' | 'processing'
  priority: 'high' | 'medium' | 'low'
  currentApprover: string
}

const approvalData: ApprovalItem[] = [
  { key: '1', title: '新增"供应商"实体类型', type: '实体变更', proposer: '张三', proposeTime: '2024-01-15 10:30', status: 'pending', priority: 'high', currentApprover: '李总' },
  { key: '2', title: '修改"客户-产品"关系定义', type: '关系变更', proposer: '李四', proposeTime: '2024-01-15 09:15', status: 'processing', priority: 'medium', currentApprover: '王经理' },
  { key: '3', title: '删除废弃的"临时用户"实体', type: '实体删除', proposer: '王五', proposeTime: '2024-01-14 16:45', status: 'approved', priority: 'low', currentApprover: '-' },
  { key: '4', title: '调整"产品分类"层级结构', type: '结构调整', proposer: '赵六', proposeTime: '2024-01-14 14:20', status: 'rejected', priority: 'medium', currentApprover: '-' },
]

const statusColorMap: Record<string, string> = {
  pending: 'default',
  processing: 'processing',
  approved: 'success',
  rejected: 'error',
}

const statusTextMap: Record<string, string> = {
  pending: '待审批',
  processing: '审批中',
  approved: '已通过',
  rejected: '已拒绝',
}

const priorityColorMap: Record<string, string> = {
  high: 'red',
  medium: 'orange',
  low: 'blue',
}

const priorityTextMap: Record<string, string> = {
  high: '高',
  medium: '中',
  low: '低',
}

const EvolutionApproval = () => {
  const columns: ColumnsType<ApprovalItem> = [
    {
      title: '申请标题',
      dataIndex: 'title',
      key: 'title',
      render: (text) => <span className="font-medium text-gray-800">{text}</span>,
    },
    {
      title: '类型',
      dataIndex: 'type',
      key: 'type',
      render: (type) => <Tag color="blue">{type}</Tag>,
    },
    {
      title: '优先级',
      dataIndex: 'priority',
      key: 'priority',
      render: (priority) => <Tag color={priorityColorMap[priority]}>{priorityTextMap[priority]}</Tag>,
    },
    {
      title: '申请人',
      dataIndex: 'proposer',
      key: 'proposer',
    },
    {
      title: '申请时间',
      dataIndex: 'proposeTime',
      key: 'proposeTime',
    },
    {
      title: '当前审批人',
      dataIndex: 'currentApprover',
      key: 'currentApprover',
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status) => (
        <Tag color={statusColorMap[status]} icon={status === 'approved' ? <CheckCircleOutlined /> : status === 'rejected' ? <CloseCircleOutlined /> : <ClockCircleOutlined />}>
          {statusTextMap[status]}
        </Tag>
      ),
    },
    {
      title: '操作',
      key: 'action',
      render: (_, record) => (
        <Space size="small">
          <Button type="link" size="small" icon={<EyeOutlined />}>查看详情</Button>
          {record.status === 'pending' && (
            <>
              <Button type="primary" size="small">通过</Button>
              <Button type="link" size="small" danger>拒绝</Button>
            </>
          )}
        </Space>
      ),
    },
  ]

  const tabItems = [
    { key: 'my', label: '我的审批' },
    { key: 'all', label: '全部申请' },
    { key: 'history', label: '审批历史' },
    { key: 'statistics', label: '审批统计' },
  ]

  return (
    <div className="p-6 h-full overflow-auto">
      <Row gutter={16} className="mb-6">
        <Col span={6}>
          <Card>
            <Statistic title="待我审批" value={5} valueStyle={{ color: '#1890ff' }} prefix={<ClockCircleOutlined />} />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="本月申请" value={28} prefix={<span className="text-blue-500">📋</span>} />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="已通过" value={21} valueStyle={{ color: '#52c41a' }} prefix={<CheckCircleOutlined />} />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="审批时效" value={2.5} suffix="天" prefix={<span className="text-purple-500">⏱️</span>} />
          </Card>
        </Col>
      </Row>

      <Card className="mb-4">
        <div className="flex flex-wrap gap-4 items-center">
          <Select placeholder="申请类型" style={{ width: 150 }} />
          <Select placeholder="状态" style={{ width: 120 }} />
          <Select placeholder="优先级" style={{ width: 120 }} />
          <RangePicker />
          <div className="flex-1" />
          <Button>导出记录</Button>
          <Button type="primary">发起申请</Button>
        </div>
      </Card>

      <Row gutter={16}>
        <Col span={16}>
          <Card title="审批申请列表">
            <Tabs defaultActiveKey="my" items={tabItems} />
            <Table columns={columns} dataSource={approvalData} pagination={{ pageSize: 8 }} className="mt-4" />
          </Card>
        </Col>
        <Col span={8}>
          <Card title="最近审批动态">
            <Timeline
              mode="left"
              items={[
                { color: 'green', children: '张三的"新增供应商"申请已提交' },
                { color: 'blue', children: '李四的"关系定义修改"正在审批中' },
                { color: 'green', children: '王五的"删除临时用户"已通过' },
                { color: 'red', children: '赵六的"结构调整"被拒绝' },
                { color: 'gray', children: '上周共完成 12 项审批' },
              ]}
            />
          </Card>
        </Col>
      </Row>
    </div>
  )
}

export default EvolutionApproval
