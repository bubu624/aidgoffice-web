import { SafetyCertificateOutlined, WarningOutlined, LockOutlined, EyeOutlined } from '@ant-design/icons'
import { Button, Card, Table, Tag, Space, Progress, Row, Col, Statistic, Timeline, Alert } from 'antd'
import type { ColumnsType } from 'antd/es/table'

interface SecurityEvent {
  key: string
  time: string
  type: 'high' | 'medium' | 'low'
  resource: string
  action: string
  user: string
  status: 'resolved' | 'pending' | 'processing'
}

const securityEvents: SecurityEvent[] = [
  { key: '1', time: '2024-01-15 14:32:21', type: 'high', resource: '客户敏感信息表', action: '异常访问', user: 'ip:192.168.1.100', status: 'resolved' },
  { key: '2', time: '2024-01-15 12:15:33', type: 'medium', resource: '订单数据API', action: '调用频率超限', user: 'service:order-api', status: 'processing' },
  { key: '3', time: '2024-01-15 10:08:12', type: 'low', resource: '产品目录', action: '未授权查询', user: 'user:test01', status: 'pending' },
  { key: '4', time: '2024-01-14 18:45:00', type: 'high', resource: '财务报表', action: '数据导出', user: 'user:admin', status: 'resolved' },
]

const typeColorMap: Record<string, string> = {
  high: 'red',
  medium: 'orange',
  low: 'blue',
}

const typeTextMap: Record<string, string> = {
  high: '高危',
  medium: '中危',
  low: '低危',
}

const statusColorMap: Record<string, string> = {
  resolved: 'success',
  processing: 'processing',
  pending: 'default',
}

const statusTextMap: Record<string, string> = {
  resolved: '已解决',
  processing: '处理中',
  pending: '待处理',
}

const DataSecurityService = () => {
  const columns: ColumnsType<SecurityEvent> = [
    {
      title: '时间',
      dataIndex: 'time',
      key: 'time',
    },
    {
      title: '风险等级',
      dataIndex: 'type',
      key: 'type',
      render: (type) => <Tag color={typeColorMap[type]} icon={<WarningOutlined />}>{typeTextMap[type]}</Tag>,
    },
    {
      title: '涉及资源',
      dataIndex: 'resource',
      key: 'resource',
      render: (text) => <span className="font-medium">{text}</span>,
    },
    {
      title: '事件类型',
      dataIndex: 'action',
      key: 'action',
    },
    {
      title: '操作用户',
      dataIndex: 'user',
      key: 'user',
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status) => <Tag color={statusColorMap[status]}>{statusTextMap[status]}</Tag>,
    },
    {
      title: '操作',
      key: 'action',
      render: () => (
        <Space size="small">
          <Button type="link" size="small" icon={<EyeOutlined />}>详情</Button>
          <Button type="link" size="small">处理</Button>
        </Space>
      ),
    },
  ]

  return (
    <div className="p-6 h-full overflow-auto">
      <Alert
        message="安全状态"
        description="系统安全评分: 92分 - 整体安全状况良好，请继续保持。"
        type="success"
        showIcon
        icon={<SafetyCertificateOutlined />}
        className="mb-6"
      />

      <Row gutter={16} className="mb-6">
        <Col span={6}>
          <Card>
            <Statistic title="安全评分" value={92} suffix="/ 100" valueStyle={{ color: '#52c41a' }} prefix={<SafetyCertificateOutlined />} />
            <Progress percent={92} strokeColor="#52c41a" className="mt-3" />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="高危事件" value={2} valueStyle={{ color: '#ff4d4f' }} prefix={<WarningOutlined />} />
            <div className="mt-3 text-sm text-gray-500">较昨日 -1</div>
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="加密资源" value={128} prefix={<LockOutlined />} />
            <div className="mt-3 text-sm text-gray-500">覆盖率 82%</div>
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="今日审计" value={1256} prefix={<EyeOutlined />} />
            <div className="mt-3 text-sm text-gray-500">较昨日 +15%</div>
          </Card>
        </Col>
      </Row>

      <Row gutter={16}>
        <Col span={8}>
          <Card title="最近安全事件时间线">
            <Timeline
              mode="left"
              items={[
                { color: 'red', children: '14:32 高危事件 - 异常访问已解决' },
                { color: 'orange', children: '12:15 中危事件 - API调用超限' },
                { color: 'blue', children: '10:08 低危事件 - 未授权查询' },
                { color: 'green', children: '09:00 安全巡检完成' },
              ]}
            />
          </Card>
        </Col>
        <Col span={16}>
          <Card
            title="安全事件列表"
            extra={
              <Space>
                <Button>导出报告</Button>
                <Button type="primary">安全扫描</Button>
              </Space>
            }
          >
            <Table columns={columns} dataSource={securityEvents} pagination={{ pageSize: 8 }} />
          </Card>
        </Col>
      </Row>
    </div>
  )
}

export default DataSecurityService
