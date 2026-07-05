import { Button, Input, Slider, Tag, Space } from 'antd'
import ReactFlow, { Background, Controls, Node, Edge } from 'reactflow'
import 'reactflow/dist/style.css'
import { SearchOutlined, DownloadOutlined, ReloadOutlined } from '@ant-design/icons'

const { Search } = Input

const GraphVisualization = () => {
  const initialNodes: Node[] = [
    { id: '1', type: 'default', position: { x: 300, y: 50 }, data: { label: '国务院' }, style: { background: '#e6f7ff', border: '1px solid #1890ff', borderRadius: 2 } },
    { id: '2', type: 'default', position: { x: 150, y: 150 }, data: { label: '港澳' }, style: { background: '#f6ffed', border: '1px solid #52c41a', borderRadius: 2 } },
    { id: '3', type: 'default', position: { x: 450, y: 150 }, data: { label: '九地市' }, style: { background: '#f6ffed', border: '1px solid #52c41a', borderRadius: 2 } },
    { id: '4', type: 'default', position: { x: 100, y: 250 }, data: { label: '游艇' }, style: { background: '#fff7e6', border: '1px solid #fa8c16', borderRadius: 2 } },
    { id: '5', type: 'default', position: { x: 300, y: 250 }, data: { label: '政策' }, style: { background: '#fff1f0', border: '1px solid #ff4d4f', borderRadius: 2 } }
  ]

  const initialEdges: Edge[] = [
    { id: 'e1-2', source: '1', target: '2' },
    { id: 'e1-3', source: '1', target: '3' },
    { id: 'e2-4', source: '2', target: '4' },
    { id: 'e3-4', source: '3', target: '4' },
    { id: 'e4-5', source: '4', target: '5' }
  ]

  const legendData = [
    { color: '#1890ff', label: '身份信息', count: 1 },
    { color: '#52c41a', label: '执行主体对象', count: 2 },
    { color: '#fa8c16', label: '时间节点', count: 1 },
    { color: '#ff4d4f', label: '辅助分类对象', count: 1 }
  ]

  return (
    <div className="h-full flex flex-col">
      <div className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Tag color="blue" className="text-sm">定向萃取图谱</Tag>
          <span className="font-medium text-gray-800">国务院关于同意在粤港澳大湾区内地九市...</span>
        </div>
        <div className="flex items-center gap-2">
          <Space size="small">
            <Button icon={<ReloadOutlined />} size="small">重云图谱</Button>
            <Button size="small">精简图</Button>
            <Button size="small">完整版</Button>
            <Button icon={<DownloadOutlined />} type="primary" size="small" className="bg-[#0052d9]">下载图谱</Button>
          </Space>
        </div>
      </div>

      <div className="flex-1 flex">
        <div className="flex-1 relative bg-[#0f172a]">
          <div className="absolute top-4 right-4 z-10">
            <Search
              placeholder="搜索节点..."
              prefix={<SearchOutlined />}
              size="small"
              style={{ width: 260 }}
            />
          </div>
          <ReactFlow nodes={initialNodes} edges={initialEdges} fitView>
            <Background color="#334155" gap={20} />
            <Controls />
          </ReactFlow>
        </div>

        <div className="w-56 bg-white border-l border-gray-200 p-4">
          <h3 className="font-medium text-gray-800 mb-3">图例</h3>
          <div className="space-y-2 mb-5">
            {legendData.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded" style={{ backgroundColor: item.color }}></div>
                  <span className="text-xs text-gray-700">{item.label}</span>
                </div>
                <span className="text-xs text-gray-500">{item.count}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-gray-200 pt-4">
            <div className="mb-2 font-medium text-xs text-gray-800">节点显示</div>
            <div className="mb-2 text-xs text-gray-600">500 个节点，2 关系</div>
            <Slider defaultValue={50} min={10} max={100} className="mb-1" />
            <div className="text-right text-xs text-gray-500 mb-4">国内 130</div>
            <Button type="primary" block size="small" className="bg-[#0052d9]">应用</Button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default GraphVisualization