export interface MenuItem {
  key: string
  label: string
  icon?: string
  children?: MenuItem[]
}

export const sidebarMenuData: MenuItem[] = [
  {
    key: 'aidgs',
    label: '御数智管家 (AIDGS)',
    children: [
      { key: 'data-resource', label: '数据资源服务' },
      { key: 'data-architecture', label: '数据架构服务' },
      { key: 'data-security', label: '数据安全服务' },
      { key: 'data-quality', label: '数据质量服务' },
      { key: 'data-standard', label: '数据标准服务' },
      { key: 'data-modeling', label: '智能数据建模' },
      { key: 'model-management', label: '模型管理' }
    ]
  },
  {
    key: 'aidgatlas',
    label: '智能知识工厂 (AIDGAtlas)',
    children: [
      {
        key: 'knowledge-center',
        label: '领域知识中心',
        children: [
          { key: 'doc-preprocess', label: '文档预处理' },
          { key: 'knowledge-base', label: '知识中心' },
          { key: 'logic-extractor', label: '逻辑萃取中心' },
          { key: 'graph-visualization', label: '图谱可视化' }
        ]
      },
      { key: 'quality-evaluation', label: '质量评价中心' },
      {
        key: 'ontology-management',
        label: '本体管理中心',
        children: [
          { key: 'ontology-modeler', label: '本体建模器' },
          { key: 'asset-ontology', label: '资产本体升维图' },
          { key: 'evolution-approval', label: '演进审批中心' }
        ]
      },
      { key: 'business-insight', label: '业务洞察中心' },
      { key: 'action-execution', label: '行动执行中心' }
    ]
  }
]
