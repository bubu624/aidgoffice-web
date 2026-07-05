import { Layout } from 'antd'
import Sidebar from './Sidebar'
import AppHeader from './Header'
import { Outlet } from 'react-router-dom'

const { Content } = Layout

const MainLayout = () => {
  return (
    <Layout className="h-full">
      <div className="w-56 flex-shrink-0">
        <Sidebar />
      </div>
      <Layout className="flex flex-col">
        <AppHeader />
        <Content className="flex-1 overflow-auto bg-gray-50">
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  )
}

export default MainLayout