export interface TaskItem {
  id: string
  title: string
  type: string
  status: 'completed' | 'processing' | 'pending'
  progress: number
  createTime: string
}

export const tasksData: TaskItem[] = [
  {
    id: '1',
    title: '国务院关于同意在粤港澳大湾区内地九市...',
    type: '公文核心内容理解与执行要素提取',
    status: 'completed',
    progress: 100,
    createTime: '15天前'
  },
  {
    id: '2',
    title: '国务院关于印发加快农业农村现代化十五...',
    type: '公文核心内容理解与执行要素提取',
    status: 'completed',
    progress: 100,
    createTime: '23天前'
  },
  {
    id: '3',
    title: '【项目风险审查意见】关于通过合作基金...',
    type: '定向 AMC 项目风险审查',
    status: 'processing',
    progress: 75,
    createTime: '5天前'
  }
]
