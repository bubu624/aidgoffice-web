import { Menu } from 'antd'
import { sidebarMenuData } from '@/mock/sidebarData'
import type { MenuProps } from 'antd'
import { useNavigate, useLocation } from 'react-router-dom'
import { DatabaseOutlined, ThunderboltOutlined, SafetyOutlined, CheckCircleOutlined, ApiOutlined, AppstoreOutlined, BookOutlined, ThunderboltTwoTone, EyeOutlined, BulbOutlined } from '@ant-design/icons'

const pathMap: Record<string, string> = {
  'data-resource': '/data-resource',
  'data-architecture': '/data-architecture',
  'data-security': '/data-security',
  'data-quality': '/data-quality',
  'data-standard': '/data-standard',
  'data-modeling': '/data-modeling',
  'model-management': '/model-management',
  'doc-preprocess': '/doc-preprocess',
  'knowledge-base': '/knowledge-base',
  'logic-extractor': '/logic-extractor',
  'graph-visualization': '/graph-visualization',
  'quality-evaluation': '/quality-evaluation',
  'ontology-modeler': '/ontology-modeler',
  'asset-ontology': '/asset-ontology',
  'evolution-approval': '/evolution-approval',
  'business-insight': '/business-insight',
  'action-execution': '/action-execution'
}

const iconMap: Record<string, React.ReactNode> = {
  'data-resource': <DatabaseOutlined />,
  'data-architecture': <ThunderboltOutlined />,
  'data-security': <SafetyOutlined />,
  'data-quality': <CheckCircleOutlined />,
  'data-standard': <ApiOutlined />,
  'data-modeling': <ApiOutlined />,
  'model-management': <AppstoreOutlined />,
  'knowledge-center': <BookOutlined />,
  'quality-evaluation': <CheckCircleOutlined />,
  'ontology-management': <ThunderboltTwoTone />,
  'business-insight': <EyeOutlined />,
  'action-execution': <BulbOutlined />
}

const Sidebar = () => {
  const navigate = useNavigate()
  const location = useLocation()

  const handleMenuClick: MenuProps['onClick'] = ({ key }) => {
    const path = pathMap[key]
    if (path) {
      navigate(path)
    }
  }

  const getSelectedKeys = () => {
    const path = location.pathname
    const key = Object.entries(pathMap).find(([_, v]) => v === path)?.[0]
    return key ? [key] : []
  }

  const menuItems: MenuProps['items'] = sidebarMenuData.map(group => ({
    key: group.key,
    label: <span className="text-gray-400 text-xs font-semibold tracking-wider">{group.label}</span>,
    type: 'group',
    children: group.children?.map(item => {
      if (item.children) {
        return {
          key: item.key,
          label: <span className="text-gray-300">{item.label}</span>,
          icon: iconMap[item.key],
          children: item.children.map(child => ({
            key: child.key,
            label: <span className="text-gray-200">{child.label}</span>
          }))
        }
      }
      return {
        key: item.key,
        label: <span className="text-gray-300">{item.label}</span>,
        icon: iconMap[item.key]
      }
    })
  }))

  return (
    <div className="h-full bg-[#001529] flex flex-col">
      <div className="h-12 flex items-center px-4 border-b border-gray-700/30">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-700 rounded flex items-center justify-center">
            <span className="text-white font-bold text-sm">A</span>
          </div>
          <span className="text-white text-base font-semibold">AIDGOffice</span>
        </div>
      </div>
      <div className="flex-1 py-1 overflow-y-auto">
        <Menu
          mode="inline"
          theme="dark"
          items={menuItems}
          defaultOpenKeys={['aidgatlas', 'knowledge-center', 'ontology-management']}
          selectedKeys={getSelectedKeys()}
          onClick={handleMenuClick}
          className="border-none"
          inlineIndent={18}
        />
      </div>
    </div>
  )
}

export default Sidebar