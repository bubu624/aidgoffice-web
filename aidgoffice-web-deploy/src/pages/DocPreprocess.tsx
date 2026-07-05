import { UploadOutlined, FileTextOutlined, CheckCircleOutlined, LoadingOutlined } from '@ant-design/icons'
import { Button, Card, Table, Tag, Space, Upload, Progress, Row, Col, Statistic, Tabs, Select } from 'antd'
import type { ColumnsType } from 'antd/es/table'

interface DocumentItem {
  key: string
  name: string
  type: string
  size: string
  status: 'pending' | 'processing' | 'completed' | 'failed'
  progress: number
  uploadTime: string
}

const documentData: DocumentItem[] = [
  { key: '1', name: '客户服务手册.pdf', type: 'PDF', size: '2.5MB', status: 'completed', progress: 100, uploadTime: '2024-01-15 10:30' },
  { key: '2', name: '产品规格说明.docx', type: 'Word', size: '856KB', status: 'processing', progress: 65, uploadTime: '2024-01-15 11:15' },
  { key: '3', name: '技术架构文档.pptx', type: 'PPT', size: '5.2MB', status: 'pending', progress: 0, uploadTime: '2024-01-15 11:45' },
  { key: '4', name: '用户反馈数据.xlsx', type: 'Excel', size: '1.8MB', status: 'failed', progress: 30, uploadTime: '2024-01-15 09:20' },
]

const statusColorMap: Record<string, string> = {
  pending: 'default',
  processing: 'processing',
  completed: 'success',
  failed: 'error',
}

const statusTextMap: Record<string, string> = {
  pending: '待处理',
  processing: '处理中',
  completed: '已完成',
  failed: '失败',
}

const DocPreprocess = () => {
  const columns: ColumnsType<DocumentItem> = [
    {
      title: '文档名称',
      dataIndex: 'name',
      key: 'name',
      render: (text) => (
        <div className="flex items-center gap-2">
          <FileTextOutlined className="text-blue-500" />
          <span className="font-medium">{text}</span>
        </div>
      ),
    },
    {
      title: '类型',
      dataIndex: 'type',
      key: 'type',
      render: (type) => <Tag color="blue">{type}</Tag>,
    },
    {
      title: '大小',
      dataIndex: 'size',
      key: 'size',
    },
    {
      title: '进度',
      dataIndex: 'progress',
      key: 'progress',
      render: (progress, record) => (
        <Progress
          percent={progress}
          size="small"
          status={record.status === 'failed' ? 'exception' : undefined}
          strokeColor={progress === 100 ? '#52c41a' : '#1890ff'}
        />
      ),
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status) => (
        <Tag color={statusColorMap[status]} icon={status === 'processing' ? <LoadingOutlined /> : status === 'completed' ? <CheckCircleOutlined /> : undefined}>
          {statusTextMap[status]}
        </Tag>
      ),
    },
    {
      title: '上传时间',
      dataIndex: 'uploadTime',
      key: 'uploadTime',
    },
    {
      title: '操作',
      key: 'action',
      render: (_, record) => (
        <Space size="small">
          <Button type="link" size="small">预览</Button>
          {record.status === 'pending' && <Button type="link" size="small">开始处理</Button>}
          {record.status === 'failed' && <Button type="link" size="small">重试</Button>}
          <Button type="link" size="small" danger>删除</Button>
        </Space>
      ),
    },
  ]

  const tabItems = [
    { key: 'upload', label: '文档上传' },
    { key: 'tasks', label: '处理任务' },
    { key: 'rules', label: '预处理规则' },
  ]

  return (
    <div className="p-6 h-full overflow-auto">
      <Row gutter={16} className="mb-6">
        <Col span={6}>
          <Card>
            <Statistic title="文档总数" value={156} prefix={<span className="text-blue-500">📄</span>} />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="今日处理" value={28} prefix={<span className="text-green-500">✅</span>} />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="处理中" value={5} valueStyle={{ color: '#1890ff' }} prefix={<span className="text-blue-500">⚙️</span>} />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="成功率" value={96.8} suffix="%" prefix={<span className="text-purple-500">🎯</span>} />
          </Card>
        </Col>
      </Row>

      <Card className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-medium mb-2">上传文档</h3>
            <p className="text-gray-500 text-sm">支持 PDF、Word、Excel、PPT、TXT 等格式</p>
          </div>
          <Upload.Dragger
            name="file"
            multiple
            action="/upload"
            beforeUpload={() => false}
          >
            <p className="ant-upload-drag-icon">
              <UploadOutlined />
            </p>
            <p className="ant-upload-text">点击或拖拽文件到此区域上传</p>
            <p className="ant-upload-hint">单次最多上传 10 个文件，单个文件不超过 50MB</p>
          </Upload.Dragger>
        </div>
      </Card>

      <Card
        title="文档处理列表"
        extra={
          <Space>
            <Select placeholder="文档类型" style={{ width: 120 }} />
            <Select placeholder="状态" style={{ width: 120 }} />
            <Button type="primary">批量处理</Button>
          </Space>
        }
      >
        <Tabs defaultActiveKey="tasks" items={tabItems} />
        <Table columns={columns} dataSource={documentData} pagination={{ pageSize: 10 }} className="mt-4" />
      </Card>
    </div>
  )
}

export default DocPreprocess
