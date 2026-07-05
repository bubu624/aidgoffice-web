import { EyeOutlined, ZoomInOutlined, DownloadOutlined } from '@ant-design/icons'
import { Button, Card, Row, Col, Statistic, Select, Space, List, Tag } from 'antd'

const AssetOntology = () => {

  const entityData = [
    { title: '客户', description: '企业客户和个人用户', count: 15680, level: '一级' },
    { title: '产品', description: '公司销售的各类产品', count: 2845, level: '一级' },
    { title: '订单', description: '客户购买产品的订单记录', count: 125600, level: '一级' },
    { title: '企业客户', description: '公司类客户实体', count: 3250, level: '二级' },
    { title: '个人用户', description: '个人消费者实体', count: 12430, level: '二级' },
  ]

  return (
    <div className="p-6 h-full overflow-auto">
      <Row gutter={16} className="mb-6">
        <Col span={6}>
          <Card>
            <Statistic title="实体类型数" value={42} prefix={<span className="text-blue-500">📦</span>} />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="关系类型数" value={86} prefix={<span className="text-green-500">🔗</span>} />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="实体实例数" value={156800} prefix={<span className="text-orange-500">📊</span>} />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="版本号" value="v2.1" prefix={<span className="text-purple-500">🏷️</span>} />
          </Card>
        </Col>
      </Row>

      <Card
        className="mb-6"
        extra={
          <Space>
            <Select placeholder="选择视图" style={{ width: 150 }} />
            <Button icon={<ZoomInOutlined />}>缩放</Button>
            <Button icon={<DownloadOutlined />}>导出</Button>
            <Button icon={<EyeOutlined />}>全屏</Button>
          </Space>
        }
      >
        <div className="h-96 bg-gray-50 rounded-lg flex items-center justify-center border border-dashed border-gray-300">
          <div className="text-center text-gray-500">
            <div className="text-4xl mb-2">🌐</div>
            <div>资产本体升维图谱可视化区域</div>
            <div className="text-sm mt-1">支持节点拖拽、缩放、筛选等交互</div>
          </div>
        </div>
      </Card>

      <Row gutter={16}>
        <Col span={12}>
          <Card title="主要实体类型">
            <List
              dataSource={entityData}
              renderItem={(item) => (
                <List.Item>
                  <List.Item.Meta
                    title={
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{item.title}</span>
                        <Tag color="blue">{item.level}</Tag>
                      </div>
                    }
                    description={item.description}
                  />
                  <div className="text-gray-500">{item.count.toLocaleString()} 个实例</div>
                </List.Item>
              )}
            />
          </Card>
        </Col>
        <Col span={12}>
          <Card title="核心关系类型">
            <List
              dataSource={[
                { name: '购买', from: '客户', to: '产品', count: 125600 },
                { name: '包含', from: '订单', to: '产品', count: 256800 },
                { name: '属于', from: '企业客户', to: '客户', count: 3250 },
                { name: '推荐', from: '产品', to: '产品', count: 8560 },
              ]}
              renderItem={(item) => (
                <List.Item>
                  <List.Item.Meta
                    title={
                      <div className="flex items-center gap-2">
                        <Tag color="green">{item.from}</Tag>
                        <span className="text-blue-500 font-medium">{item.name}</span>
                        <Tag color="blue">{item.to}</Tag>
                      </div>
                    }
                  />
                  <div className="text-gray-500">{item.count.toLocaleString()} 条关系</div>
                </List.Item>
              )}
            />
          </Card>
        </Col>
      </Row>
    </div>
  )
}

export default AssetOntology
