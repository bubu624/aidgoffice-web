import { PlusOutlined, SearchOutlined, DownloadOutlined, EyeOutlined, EditOutlined } from '@ant-design/icons'
import { Button, Card, Table, Tag, Space, Input, Select, Row, Col, Statistic, Tabs, Progress } from 'antd'
import type { ColumnsType } from 'antd/es/table'

const { Search } = Input

interface StandardItem {
  key: string
  code: string
  name: string
  category: string
  version: string
  status: 'published' | 'draft' | 'reviewing'
  publishDate: string
  coverage: number
}

const standardData: StandardItem[] = [
  { key: '1', code: 'STD-CUST-001', name: '客户信息数据标准', category: '基础数据', version: 'v2.1', status: 'published', publishDate: '2023-12-15', coverage: 95 },
  { key: '2', code: 'STD-ORDER-002', name: '订单数据标准规范', category: '业务数据', version: 'v1.5', status: 'published', publishDate: '2024-01-05', coverage: 88 },
  { key: '3', code: 'STD-PROD-003', name: '产品目录编码标准', category: '基础数据', version: 'v3.0', status: 'reviewing', publishDate: '-', coverage: 45 },
  { key: '4', code: 'STD-USER-004', name: '用户行为日志标准', category: '日志数据', version: 'v1.0', status: 'draft', publishDate: '-', coverage: 20 },
]

const statusColorMap: Record<string, string> = {
  published: 'success',
  reviewing: 'processing',
  draft: 'default',
}

const statusTextMap: Record<string, string> = {
  published: '已发布',
  reviewing: '评审中',
  draft: '草稿',
}

const DataStandardService = () => {
  const columns: ColumnsType<StandardItem> = [
    {
      title: '标准编号',
      dataIndex: 'code',
      key: 'code',
      render: (text) => <span className="font-mono text-blue-600">{text}</span>,
    },
    {
      title: '标准名称',
      dataIndex: 'name',
      key: 'name',
      render: (text) => <span className="font-medium text-gray-800">{text}</span>,
    },
    {
      title: '分类',
      dataIndex: 'category',
      key: 'category',
      render: (category) => <Tag color="blue">{category}</Tag>,
    },
    {
      title: '版本',
      dataIndex: 'version',
      key: 'version',
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status) => <Tag color={statusColorMap[status]}>{statusTextMap[status]}</Tag>,
    },
    {
      title: '覆盖率',
      dataIndex: 'coverage',
      key: 'coverage',
      render: (coverage) => (
        <Progress percent={coverage} size="small" strokeColor={coverage >= 80 ? '#52c41a' : coverage >= 50 ? '#1890ff' : '#faad14'} />
      ),
    },
    {
      title: '发布日期',
      dataIndex: 'publishDate',
      key: 'publishDate',
    },
    {
      title: '操作',
      key: 'action',
      render: () => (
        <Space size="small">
          <Button type="link" size="small" icon={<EyeOutlined />}>查看</Button>
          <Button type="link" size="small" icon={<EditOutlined />}>编辑</Button>
          <Button type="link" size="small">下载</Button>
        </Space>
      ),
    },
  ]

  const tabItems = [
    { key: 'standards', label: '标准目录' },
    { key: 'terms', label: '数据字典' },
    { key: 'mapping', label: '映射关系' },
  ]

  return (
    <div className="p-6 h-full overflow-auto">
      <Row gutter={16} className="mb-6">
        <Col span={6}>
          <Card>
            <Statistic title="标准总数" value={42} prefix={<span className="text-blue-500">📚</span>} />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="已发布" value={35} valueStyle={{ color: '#52c41a' }} prefix={<span className="text-green-500">✅</span>} />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="平均覆盖率" value={82} suffix="%" prefix={<span className="text-orange-500">📊</span>} />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="本月更新" value={6} prefix={<span className="text-purple-500">🔄</span>} />
          </Card>
        </Col>
      </Row>

      <Card className="mb-4">
        <div className="flex flex-wrap gap-4 items-center">
          <Search placeholder="搜索标准名称/编号" allowClear style={{ width: 300 }} enterButton={<Button icon={<SearchOutlined />}>搜索</Button>} />
          <Select placeholder="分类" style={{ width: 150 }} />
          <Select placeholder="状态" style={{ width: 120 }} />
          <div className="flex-1" />
          <Button icon={<DownloadOutlined />}>导出</Button>
          <Button type="primary" icon={<PlusOutlined />}>新建标准</Button>
        </div>
      </Card>

      <Card>
        <Tabs defaultActiveKey="standards" items={tabItems} />
        <Table columns={columns} dataSource={standardData} pagination={{ pageSize: 10 }} className="mt-4" />
      </Card>
    </div>
  )
}

export default DataStandardService
