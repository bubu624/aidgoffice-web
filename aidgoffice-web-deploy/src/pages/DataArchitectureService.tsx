import { PlusOutlined, EyeOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons'
import { Button, Card, Table, Tag, Space, Tree, Select, Row, Col, Statistic } from 'antd'
import type { ColumnsType } from 'antd/es/table'

const { Option } = Select

interface ArchitectureItem {
  key: string
  name: string
  type: string
  layer: string
  status: 'active' | 'draft' | 'deprecated'
  updateTime: string
  creator: string
}

const data: ArchitectureItem[] = [
  { key: '1', name: '客户数据模型', type: '概念模型', layer: '业务层', status: 'active', updateTime: '2024-01-15', creator: '张三' },
  { key: '2', name: '订单流程架构', type: '逻辑模型', layer: '应用层', status: 'active', updateTime: '2024-01-14', creator: '李四' },
  { key: '3', name: '产品目录结构', type: '物理模型', layer: '数据层', status: 'draft', updateTime: '2024-01-13', creator: '王五' },
  { key: '4', name: '用户画像标签', type: '概念模型', layer: '业务层', status: 'deprecated', updateTime: '2024-01-10', creator: '赵六' },
]

const statusMap: Record<string, string> = {
  active: 'success',
  draft: 'processing',
  deprecated: 'default',
}

const statusTextMap: Record<string, string> = {
  active: '生效中',
  draft: '草稿',
  deprecated: '已废弃',
}

const treeData = [
  {
    title: '业务数据层',
    key: '0-0',
    children: [
      { title: '客户主题域', key: '0-0-1' },
      { title: '产品主题域', key: '0-0-2' },
      { title: '订单主题域', key: '0-0-3' },
    ],
  },
  {
    title: '应用数据层',
    key: '0-1',
    children: [
      { title: 'CRM数据模型', key: '0-1-1' },
      { title: 'ERP数据模型', key: '0-1-2' },
    ],
  },
  {
    title: '技术数据层',
    key: '0-2',
    children: [
      { title: '数据库 schema', key: '0-2-1' },
      { title: 'API接口定义', key: '0-2-2' },
    ],
  },
]

const DataArchitectureService = () => {
  const columns: ColumnsType<ArchitectureItem> = [
    {
      title: '架构名称',
      dataIndex: 'name',
      key: 'name',
      render: (text) => <span className="font-medium text-gray-800">{text}</span>,
    },
    {
      title: '模型类型',
      dataIndex: 'type',
      key: 'type',
    },
    {
      title: '所属层级',
      dataIndex: 'layer',
      key: 'layer',
      render: (layer) => <Tag color="blue">{layer}</Tag>,
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status) => <Tag color={statusMap[status]}>{statusTextMap[status]}</Tag>,
    },
    {
      title: '创建人',
      dataIndex: 'creator',
      key: 'creator',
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
          <Button type="link" size="small" icon={<EyeOutlined />}>查看</Button>
          <Button type="link" size="small" icon={<EditOutlined />}>编辑</Button>
          <Button type="link" size="small" danger icon={<DeleteOutlined />}>删除</Button>
        </Space>
      ),
    },
  ]

  return (
    <div className="p-6 h-full overflow-auto">
      <Row gutter={16} className="mb-6">
        <Col span={6}>
          <Card>
            <Statistic title="架构模型总数" value={42} prefix={<span className="text-blue-500">🏗️</span>} />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="生效模型" value={35} valueStyle={{ color: '#52c41a' }} prefix={<span className="text-green-500">✅</span>} />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="草稿模型" value={5} valueStyle={{ color: '#1890ff' }} prefix={<span className="text-blue-500">📝</span>} />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="本月更新" value={8} prefix={<span className="text-purple-500">🔄</span>} />
          </Card>
        </Col>
      </Row>

      <Row gutter={16}>
        <Col span={6}>
          <Card title="架构目录树" className="h-full">
            <Tree defaultExpandAll treeData={treeData} />
          </Card>
        </Col>
        <Col span={18}>
          <Card
            title="架构模型列表"
            extra={
              <Space>
                <Select placeholder="模型类型" style={{ width: 120 }}>
                  <Option value="concept">概念模型</Option>
                  <Option value="logic">逻辑模型</Option>
                  <Option value="physical">物理模型</Option>
                </Select>
                <Button type="primary" icon={<PlusOutlined />}>新建架构</Button>
              </Space>
            }
          >
            <Table columns={columns} dataSource={data} pagination={{ pageSize: 8 }} />
          </Card>
        </Col>
      </Row>
    </div>
  )
}

export default DataArchitectureService
