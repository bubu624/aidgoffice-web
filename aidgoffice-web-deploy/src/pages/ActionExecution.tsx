
import { PlayCircleOutlined, PauseCircleOutlined, CheckCircleOutlined, EyeOutlined, ReloadOutlined } from '@ant-design/icons'
import { Button, Card, Table, Tag, Space, Progress, Row, Col, Statistic, Tabs, Select, DatePicker, Timeline } from 'antd'
import type { ColumnsType } from 'antd/es/table'

const { RangePicker } = DatePicker

interface ActionItem {
  key: string
  name: string
  type: string
  trigger: string
  status: 'running' | 'idle' | 'paused' | 'failed'
  successRate: number
  executionCount: number
  lastRun: string
}

const actionData: ActionItem[] = [
  { key: '1', name: '客户投诉自动分派', type: '自动流程', trigger: '投诉提交', status: 'running', successRate: 98.5, executionCount: 1568, lastRun: '2024-01-15 14:30' },
  { key: '2', name: '库存预警补货提醒', type: '定时任务', trigger: '每天09:00', status: 'idle', successRate: 95.2, executionCount: 256, lastRun: '2024-01-15 09:00' },
  { key: '3', name: '新客户欢迎推送', type: '自动流程', trigger: '新注册', status: 'paused', successRate: 88.6, executionCount: 8956, lastRun: '2024-01-14 18:25' },
  { key: '4', name: '周报自动生成', type: '定时任务', trigger: '每周一08:00', status: 'failed', successRate: 0, executionCount: 0, lastRun: '-' },
]

const statusColorMap: Record<string, string> = {
  running: 'success',
  idle: 'default',
  paused: 'warning',
  failed: 'error',
}

const statusTextMap: Record<string, string> = {
  running: '运行中',
  idle: '空闲',
  paused: '已暂停',
  failed: '失败',
}

const ActionExecution = () => {
  const columns: ColumnsType<ActionItem> = [
    {
      title: '动作名称',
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
      title: '触发方式',
      dataIndex: 'trigger',
      key: 'trigger',
    },
    {
      title: '成功率',
      dataIndex: 'successRate',
      key: 'successRate',
      render: (rate) => (
        <Progress percent={rate} size="small" strokeColor={rate >= 90 ? '#52c41a' : rate >= 70 ? '#1890ff' : '#faad14'} />
      ),
    },
    {
      title: '执行次数',
      dataIndex: 'executionCount',
      key: 'executionCount',
      render: (count) => count.toLocaleString(),
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status) => (
        <Tag color={statusColorMap[status]} icon={status === 'running' ? <PlayCircleOutlined /> : status === 'failed' ? <PauseCircleOutlined /> : undefined}>
          {statusTextMap[status]}
        </Tag>
      ),
    },
    {
      title: '最后运行',
      dataIndex: 'lastRun',
      key: 'lastRun',
    },
    {
      title: '操作',
      key: 'action',
      render: (_, record) => (
        <Space size="small">
          <Button type="link" size="small" icon={<EyeOutlined />}>查看日志</Button>
          {record.status === 'idle' && <Button type="link" size="small" icon={<PlayCircleOutlined />}>启动</Button>}
          {record.status === 'running' && <Button type="link" size="small" danger icon={<PauseCircleOutlined />}>暂停</Button>}
          {record.status === 'paused' && <Button type="link" size="small" icon={<PlayCircleOutlined />}>恢复</Button>}
          {record.status === 'failed' && <Button type="link" size="small" icon={<ReloadOutlined />}>重试</Button>}
        </Space>
      ),
    },
  ]

  const tabItems = [
    { key: 'executions', label: '执行列表' },
    { key: 'logs', label: '执行日志' },
    { key: 'workflows', label: '工作流' },
    { key: 'schedules', label: '定时任务' },
  ]

  return (
    <div className="p-6 h-full overflow-auto">
      <Row gutter={16} className="mb-6">
        <Col span={6}>
          <Card>
            <Statistic title="执行动作数" value={42} prefix={<span className="text-blue-500">⚙️</span>} />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="运行中" value={15} valueStyle={{ color: '#52c41a' }} prefix={<PlayCircleOutlined />} />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="今日执行" value={1256} prefix={<span className="text-orange-500">📊</span>} />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="平均成功率" value={96.8} suffix="%" prefix={<CheckCircleOutlined />} />
          </Card>
        </Col>
      </Row>

      <Card className="mb-4">
        <div className="flex flex-wrap gap-4 items-center">
          <Select placeholder="动作类型" style={{ width: 150 }} />
          <Select placeholder="状态" style={{ width: 120 }} />
          <RangePicker />
          <Button icon={<ReloadOutlined />}>刷新</Button>
          <div className="flex-1" />
          <Button>导出日志</Button>
          <Button type="primary">创建动作</Button>
        </div>
      </Card>

      <Row gutter={16}>
        <Col span={16}>
          <Card title="动作执行列表">
            <Tabs defaultActiveKey="executions" items={tabItems} />
            <Table columns={columns} dataSource={actionData} pagination={{ pageSize: 8 }} className="mt-4" />
          </Card>
        </Col>
        <Col span={8}>
          <Card title="最近执行记录">
            <Timeline
              mode="left"
              items={[
                { color: 'green', children: '客户投诉自动分派 - 成功处理 15 条' },
                { color: 'blue', children: '库存预警补货提醒 - 任务已完成' },
                { color: 'gray', children: '新客户欢迎推送 - 已暂停' },
                { color: 'red', children: '周报自动生成 - 执行失败' },
                { color: 'green', children: '客户满意度调查 - 发送成功 256 份' },
              ]}
            />
          </Card>
        </Col>
      </Row>
    </div>
  )
}

export default ActionExecution
