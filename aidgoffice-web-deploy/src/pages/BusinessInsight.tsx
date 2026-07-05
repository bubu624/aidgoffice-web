import { EyeOutlined, DownloadOutlined, ReloadOutlined } from '@ant-design/icons'
import { Button, Card, Row, Col, Statistic, Select, Space, Tabs, DatePicker, List, Tag } from 'antd'

const { RangePicker } = DatePicker

const BusinessInsight = () => {
  const tabItems = [
    { key: 'overview', label: '洞察概览' },
    { key: 'hotspots', label: '热点分析' },
    { key: 'trends', label: '趋势洞察' },
    { key: 'anomalies', label: '异常发现' },
  ]

  const insightsData = [
    {
      title: '客户投诉热点发现',
      description: '近7天"售后服务"相关投诉量上升35%，主要集中在退款处理环节',
      type: '热点洞察',
      priority: '高',
      time: '10分钟前',
    },
    {
      title: '产品关联推荐机会',
      description: '购买"智能手机"的客户中，68%同时购买"手机壳"，建议强化关联销售',
      type: '关联洞察',
      priority: '中',
      time: '1小时前',
    },
    {
      title: '用户活跃度变化',
      description: '年轻用户群体周末活跃度比工作日高80%，建议调整营销推送时间',
      type: '趋势洞察',
      priority: '中',
      time: '2小时前',
    },
    {
      title: '库存预警提醒',
      description: '产品A库存仅够维持3天销售，建议及时补货',
      type: '预警洞察',
      priority: '高',
      time: '3小时前',
    },
  ]

  const priorityColorMap: Record<string, string> = {
    高: 'red',
    中: 'orange',
    低: 'blue',
  }

  return (
    <div className="p-6 h-full overflow-auto">
      <Row gutter={16} className="mb-6">
        <Col span={6}>
          <Card>
            <Statistic title="今日新洞察" value={12} prefix={<span className="text-blue-500">💡</span>} />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="高优先级" value={5} valueStyle={{ color: '#faad14' }} prefix={<span className="text-orange-500">⚠️</span>} />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="已采纳" value={156} valueStyle={{ color: '#52c41a' }} prefix={<span className="text-green-500">✅</span>} />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="洞察准确率" value={89.5} suffix="%" prefix={<span className="text-purple-500">🎯</span>} />
          </Card>
        </Col>
      </Row>

      <Card className="mb-4">
        <div className="flex flex-wrap gap-4 items-center">
          <Select placeholder="洞察类型" style={{ width: 150 }} />
          <Select placeholder="优先级" style={{ width: 120 }} />
          <Select placeholder="时间范围" style={{ width: 150 }} />
          <RangePicker />
          <Button icon={<ReloadOutlined />}>刷新</Button>
          <div className="flex-1" />
          <Button icon={<DownloadOutlined />}>导出报告</Button>
        </div>
      </Card>

      <Row gutter={16}>
        <Col span={24}>
          <Card
            title="业务洞察列表"
            extra={
              <Space>
                <Select placeholder="排序方式" style={{ width: 120 }} />
                <Button type="primary">新建洞察任务</Button>
              </Space>
            }
          >
            <Tabs defaultActiveKey="overview" items={tabItems} />
            <List
              className="mt-4"
              itemLayout="vertical"
              dataSource={insightsData}
              renderItem={(item) => (
                <List.Item
                  actions={[
                    <Button type="link" size="small" icon={<EyeOutlined />}>查看详情</Button>,
                    <Button type="link" size="small">标记已读</Button>,
                    <Button type="primary" size="small">采纳建议</Button>,
                  ]}
                >
                  <List.Item.Meta
                    title={
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-lg">{item.title}</span>
                        <Tag color="blue">{item.type}</Tag>
                        <Tag color={priorityColorMap[item.priority]}>优先级: {item.priority}</Tag>
                      </div>
                    }
                    description={
                      <div className="mt-2">
                        <p className="text-gray-600">{item.description}</p>
                        <div className="text-gray-400 text-sm mt-1">{item.time}</div>
                      </div>
                    }
                  />
                </List.Item>
              )}
            />
          </Card>
        </Col>
      </Row>
    </div>
  )
}

export default BusinessInsight
