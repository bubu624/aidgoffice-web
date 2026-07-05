import { Layout, Breadcrumb, Button, Space } from 'antd'
import { useLocation } from 'react-router-dom'
import { SettingOutlined } from '@ant-design/icons'

const { Header } = Layout

const breadcrumbMap: Record<string, string[]> = {
  '/knowledge-base': ['首页', '智能知识工厂', '知识中心'],
  '/ontology-modeler': ['首页', '智能知识工厂', '本体建模器'],
  '/logic-extractor': ['首页', '智能知识工厂', '逻辑萃取中心'],
  '/graph-visualization': ['首页', '智能知识工厂', '图谱可视化']
}

const AppHeader = () => {
  const location = useLocation()

  const getBreadcrumbItems = () => {
    const paths = breadcrumbMap[location.pathname] || ['首页', '智能知识工厂', '知识中心']
    return paths.map(title => ({ title }))
  }

  return (
    <Header className="bg-[#0052d9] px-6 flex items-center justify-between z-10 border-b-0 h-12">
      <div className="flex items-center gap-4">
        <Breadcrumb items={getBreadcrumbItems()} className="text-white" />
      </div>
      <div className="flex items-center gap-4">
        <Space size="middle">
          <div className="text-white text-sm">剩余积分: 10000</div>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-white flex items-center justify-center text-[#0052d9] text-sm font-bold">A</div>
            <span className="text-white text-sm">Admin</span>
          </div>
          <Button type="text" icon={<SettingOutlined />} className="text-white hover:text-white hover:bg-white/20">系统管理</Button>
        </Space>
      </div>
    </Header>
  )
}

export default AppHeader
