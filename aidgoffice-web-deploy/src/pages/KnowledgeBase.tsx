import { SearchOutlined } from '@ant-design/icons'
import { Button, Card, Checkbox, Input, Select, Tabs, Tag, Space } from 'antd'
import { knowledgeData } from '@/mock/knowledgeData'

const { Search } = Input

const KnowledgeBase = () => {
  const tabItems = [
    { key: '1', label: '文档列表' },
    {
      key: '2',
      label: '智能检索',
      children: (
        <div className="bg-gray-50 min-h-full">
          <div className="bg-white border-b border-gray-200 px-6 py-4">
            <div className="max-w-5xl mx-auto">
              <Search
                placeholder="关于游艇相关的政策有哪些"
                allowClear
                enterButton={<Button type="primary" icon={<SearchOutlined />} className="bg-[#0052d9] hover:bg-[#0052d9]/90">搜索</Button>}
                size="large"
              />
            </div>
          </div>

          <div className="px-6 py-4">
            <div className="max-w-5xl mx-auto">
              <div className="bg-white border border-gray-200 rounded-sm p-4 mb-4">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-gray-700 font-medium">模式</span>
                  <Select defaultValue="智能混合" style={{ width: 120 }} options={[{ value: '智能混合', label: '智能混合' }]} />
                  <Checkbox className="text-gray-700">精排 Top-50</Checkbox>
                  <Checkbox className="text-gray-700">图谱增强</Checkbox>
                  <Checkbox className="text-gray-700">范式分批</Checkbox>
                </div>
                <div className="border-t border-gray-100 pt-3">
                  <div className="mb-2 text-gray-700 font-medium">筛选</div>
                  <div className="space-y-3">
                    <div>
                      <span className="mr-3 text-gray-600">类型</span>
                      <Space wrap size="small">
                        {['法规', '国标', '行标', '企业制度', '论文', '书籍', '最佳实践', '内部资料'].map(tag => (
                          <Tag key={tag} className="text-sm">{tag}</Tag>
                        ))}
                      </Space>
                    </div>
                    <div>
                      <span className="mr-3 text-gray-600">文件夹</span>
                      <Space wrap size="small">
                        {['学校', '法规', '农业测试', '投资合同', '数利', '金融数据治理'].map(tag => (
                          <Tag key={tag} className="text-sm">{tag}</Tag>
                        ))}
                      </Space>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Tag color="blue" className="text-sm">共 10 篇</Tag>
                  <Tag className="text-sm">已展示 10</Tag>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-gray-600">对结果提问 (LLORA)</span>
                  <Button className="text-gray-600">历史问题</Button>
                </div>
              </div>

              <div className="space-y-3">
                {knowledgeData.map(item => (
                  <Card key={item.id} hoverable className="border border-gray-200 rounded-sm shadow-sm" styles={{ body: { padding: '12px 16px' } }}>
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <h3 className="font-medium text-base mb-2 text-[#0052d9] cursor-pointer">{item.title}</h3>
                        <p className="text-gray-600 text-sm mb-2">{item.content}</p>
                        <div className="flex gap-2">
                          {item.tags.map(tag => (
                            <Tag key={tag} color="blue" className="text-xs">{tag}</Tag>
                          ))}
                        </div>
                      </div>
                      <div className="ml-5 text-right">
                        <div className="text-lg font-medium text-gray-800">{item.score.toFixed(2)}</div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      )
    }
  ]

  return (
    <div className="h-full flex flex-col">
      <Tabs defaultActiveKey="2" items={tabItems} className="bg-white border-b border-gray-200" />
    </div>
  )
}

export default KnowledgeBase