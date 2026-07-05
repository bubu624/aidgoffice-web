import { Button, Tabs, Tree } from 'antd'
import ReactFlow, { Background, Controls, MiniMap } from 'reactflow'
import 'reactflow/dist/style.css'
import { ontologies, initialNodes, initialEdges } from '@/mock/ontologyData'

const OntologyModeler = () => {
  const treeData = ontologies.map(ont => ({
    title: <div className="flex items-center gap-2">
      <span>{ont.name}</span>
      <span className="text-gray-400 text-xs">{ont.description}</span>
    </div>,
    key: ont.id,
    children: []
  }))

  const tabItems = [
    { key: '1', label: '图谱视图' },
    { key: '2', label: '属性编辑器' },
    { key: '3', label: '关系视图' }
  ]

  return (
    <div className="h-full flex flex-col bg-gray-50">
      <div className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h2 className="text-lg font-semibold text-gray-800">Atlas 本体建模器</h2>
          <span className="text-sm text-gray-500">定义治理对象、属性和关系 (LLORA 架构)</span>
        </div>
        <div className="flex items-center gap-4">
          <Button type="primary" className="bg-[#0052d9] hover:bg-[#0052d9]/90">领域包管理</Button>
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-600">定义视图</span>
            <div className="w-10 h-5 bg-gray-200 rounded-full relative cursor-pointer flex items-center">
              <div className="w-5 h-5 bg-[#0052d9] rounded-full absolute top-0 left-0 shadow-sm transition-transform flex items-center justify-center text-white text-xs">
                ✓
              </div>
            </div>
            <span className="text-sm font-medium text-gray-800">实景视图</span>
          </div>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
          <div className="p-4 border-b border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-medium text-gray-800">本体库</h3>
              <Button type="text" size="small" className="text-[#0052d9]">+</Button>
            </div>
            <div className="text-xs text-gray-500">选择要查看的本体</div>
          </div>
          <div className="flex-1 overflow-y-auto p-2">
            <Tree
              treeData={treeData}
              defaultExpandAll
              defaultSelectedKeys={['1']}
              blockNode
              className="text-sm"
            />
          </div>
          <div className="border-t border-gray-200 p-4">
            <h3 className="font-medium text-gray-800 mb-2">资产托盘</h3>
            <div className="text-xs text-gray-500 mb-2">把物理拖拽到画布进行映射</div>
            <div className="text-center py-8 bg-gray-50 rounded-sm border border-dashed border-gray-300">
              <div className="text-3xl text-gray-300 mb-1">!</div>
              <div className="text-gray-400 text-xs">暂无资产数据</div>
            </div>
          </div>
        </div>

        <div className="flex-1 flex flex-col">
          <div className="bg-white border-b border-gray-200 px-4 py-2">
            <Tabs defaultActiveKey="1" size="small" items={tabItems} />
            <div className="flex items-center justify-between mt-1">
              <div className="flex items-center gap-3">
                <span className="text-xs text-gray-600">11 概念</span>
                <span className="text-gray-300">|</span>
                <span className="text-xs text-gray-600">13 关系</span>
              </div>
              <div className="flex items-center gap-1">
                <Button size="small">实景视图</Button>
                <Button size="small">网络</Button>
                <Button size="small">层次</Button>
                <Button size="small">放射</Button>
                <Button size="small">分组</Button>
                <Button size="small" type="primary" className="bg-[#0052d9]">导出</Button>
              </div>
            </div>
          </div>

          <div className="flex-1 bg-white">
            <ReactFlow nodes={initialNodes} edges={initialEdges} fitView>
              <Background />
              <Controls />
              <MiniMap />
            </ReactFlow>
          </div>
        </div>
      </div>
    </div>
  )
}

export default OntologyModeler