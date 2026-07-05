import { Button, Progress, Table, Tag, Space, Input } from 'antd'
import { SearchOutlined, PlusOutlined, FilterOutlined, PlayCircleOutlined } from '@ant-design/icons'
import { tasksData } from '@/mock/tasksData'

const { Search } = Input

const LogicExtractor = () => {
  const columns = [
    {
      title: '',
      dataIndex: 'checkbox',
      key: 'checkbox',
      width: 40,
      render: () => <input type="checkbox" />
    },
    {
      title: '任务名称',
      dataIndex: 'title',
      key: 'title',
      ellipsis: true
    },
    {
      title: '任务类型',
      dataIndex: 'type',
      key: 'type',
      ellipsis: true
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => {
        const colorMap: Record<string, string> = {
          completed: 'green',
          processing: 'blue',
          pending: 'orange'
        }
        const textMap: Record<string, string> = {
          completed: '已完成',
          processing: '进行中',
          pending: '待处理'
        }
        return <Tag color={colorMap[status]} className="text-xs">{textMap[status]}</Tag>
      }
    },
    {
      title: '进度',
      dataIndex: 'progress',
      key: 'progress',
      width: 150,
      render: (progress: number) => (
        <Progress percent={progress} size="small" strokeColor={progress === 100 ? '#52c41a' : '#0052d9'} />
      )
    },
    {
      title: '操作',
      key: 'action',
      width: 240,
      render: () => (
        <Space size="small">
          <Button type="link" size="small" className="text-[#0052d9]">查看详情</Button>
          <Button type="link" size="small">暂停</Button>
          <Button type="link" size="small">重启</Button>
          <Button type="link" size="small">查看</Button>
        </Space>
      )
    },
    {
      title: '创建时间',
      dataIndex: 'createTime',
      key: 'createTime'
    }
  ]

  return (
    <div className="h-full flex flex-col bg-gray-50">
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <Space size="middle">
            <Search
              placeholder="搜索文件名称"
              allowClear
              enterButton={<Button type="primary" icon={<SearchOutlined />} className="bg-[#0052d9]">搜索</Button>}
              style={{ width: 400 }}
            />
          </Space>
          <Space size="middle">
            <Button icon={<PlusOutlined />} className="text-[#0052d9] border-[#0052d9] hover:text-[#0052d9] hover:border-[#0052d9]">新建任务</Button>
            <Button icon={<FilterOutlined />} className="text-[#0052d9] border-[#0052d9] hover:text-[#0052d9] hover:border-[#0052d9]">批量筛选</Button>
            <Button icon={<PlayCircleOutlined />} className="text-[#0052d9] border-[#0052d9] hover:text-[#0052d9] hover:border-[#0052d9]">批量开始</Button>
          </Space>
        </div>
      </div>

      <div className="flex-1 p-6">
        <div className="bg-white border border-gray-200 rounded-sm shadow-sm">
          <Table
            dataSource={tasksData}
            columns={columns}
            rowKey="id"
            pagination={{ pageSize: 10 }}
            size="small"
          />
        </div>
      </div>
    </div>
  )
}

export default LogicExtractor