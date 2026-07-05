import { PlusOutlined, SearchOutlined, DownloadOutlined, ReloadOutlined } from '@ant-design/icons'
import { Button, Card, Table, Tag, Space, Input, Select, DatePicker, Statistic, Row, Col, Progress } from 'antd'
import type { ColumnsType } from 'antd/es/table'

const { Search } = Input
const { RangePicker } = DatePicker

interface DataResource {
  key: string
  name: string
  type: string
  source: string
  status: 'online' | 'offline' | 'maintaining'
  size: string
  updateTime: string
  usage: number
}

const data: DataResource[] = [
  { key: '1', name: '客户基础信息库', type: '结构化数据', source: 'CRM系统', status: 'online', size: '2.3GB', updateTime: '2024-01-15', usage: 85 },
  { key: '2', name: '订单交易数据', type: '结构化数据', source: '电商平台', status: 'online', size: '5.8GB', updateTime: '2024-01-15', usage: 92 },
  { key: '3', name: '产品目录信息', type: '结构化数据', source: 'ERP系统', status: 'maintaining', size: '156MB', updateTime: '2024-01-14', usage: 45 },
  { key: '4', name: '用户行为日志', type: '非结构化数据', source: '埋点系统', status: 'online', size: '12.5GB', updateTime: '2024-01-15', usage: 78 },
  { key: '5', name: '社交媒体数据', type: '非结构化数据', source: 'API采集', status: 'offline', size: '8.2GB', updateTime: '2024-01-10', usage: 32 },
]

const statusMap: Record<string, string> = {
  online: 'success',
  offline: 'default',
  maintaining: 'warning',
}

const statusTextMap: Record<string, string> = {
  online: '在线',
  offline: '离线',
  maintaining: '维护中',
}

const DataResourceService = () => {
  const columns: ColumnsType<DataResource> = [
    {
      title: '资源名称',
      dataIndex: 'name',
      key: 'name',
      render: (text) => <span className="font-medium text-gray-800">{text}</span>,
    },
    {
      title: '数据类型',
      dataIndex: 'type',
      key: 'type',
    },
    {
      title: '数据来源',
      dataIndex: 'source',
      key: 'source',
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status) => <Tag color={statusMap[status]}>{statusTextMap[status]}</Tag>,
    },
    {
      title: '数据量',
      dataIndex: 'size',
      key: 'size',
    },
    {
      title: '使用率',
      dataIndex: 'usage',
      key: 'usage',
      render: (usage) => (
        <Progress percent={usage} size="small" strokeColor={usage > 80 ? '#52c41a' : usage > 50 ? '#1890ff' : '#faad14'} />
      ),
    },
    {
      title: '更新时间',
      dataIndex: 'updateTime',
      key: 'updateTime',
    },
    {
      title: '操作',
      key: 'action',
      render: () => (
        <Space size="small">
          <Button type="link" size="small">预览</Button>
          <Button type="link" size="small">下载</Button>
          <Button type="link" size="small">配置</Button>
        </Space>
      ),
    },
  ]

  return (
    <div className="p-6 h-full overflow-auto">
      <Row gutter={16} className="mb-6">
        <Col span={6}>
          <Card>
            <Statistic title="数据资源总数" value={156} prefix={<span className="text-blue-500">📊</span>} />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="在线资源" value={142} valueStyle={{ color: '#52c41a' }} prefix={<span className="text-green-500">✅</span>} />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="总数据量" value="256" suffix="GB" prefix={<span className="text-orange-500">💾</span>} />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="今日访问" value={2847} prefix={<span className="text-purple-500">👁️</span>} />
          </Card>
        </Col>
      </Row>

      <Card className="mb-4">
        <div className="flex flex-wrap gap-4 items-center">
          <Search placeholder="搜索数据资源" allowClear style={{ width: 300 }} enterButton={<Button icon={<SearchOutlined />}>搜索</Button>} />
          <Select placeholder="数据类型" style={{ width: 150 }} options={[{ value: 'structured', label: '结构化数据' }, { value: 'unstructured', label: '非结构化数据' }]} />
          <Select placeholder="状态" style={{ width: 120 }} options={[{ value: 'online', label: '在线' }, { value: 'offline', label: '离线' }, { value: 'maintaining', label: '维护中' }]} />
          <RangePicker />
          <Button icon={<ReloadOutlined />}>刷新</Button>
          <div className="flex-1" />
          <Button type="primary" icon={<PlusOutlined />}>新建资源</Button>
          <Button icon={<DownloadOutlined />}>导出</Button>
        </div>
      </Card>

      <Card>
        <Table columns={columns} dataSource={data} pagination={{ pageSize: 10 }} />
      </Card>
    </div>
  )
}

export default DataResourceService
