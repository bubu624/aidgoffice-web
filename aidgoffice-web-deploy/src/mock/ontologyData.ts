import { Node, Edge } from 'reactflow'

export interface Ontology {
  id: string
  name: string
  description: string
  nodeCount: number
  edgeCount: number
}

export const ontologies: Ontology[] = [
  {
    id: '1',
    name: '数据治理体系',
    description: '系统级',
    nodeCount: 11,
    edgeCount: 13
  },
  {
    id: '2',
    name: 'SDOM本体',
    description: '业务级',
    nodeCount: 17,
    edgeCount: 22
  }
]

export const initialNodes: Node[] = [
  { id: '1', type: 'default', position: { x: 250, y: 50 }, data: { label: '数据单元' } },
  { id: '2', type: 'default', position: { x: 100, y: 150 }, data: { label: '元数据' } },
  { id: '3', type: 'default', position: { x: 400, y: 150 }, data: { label: '数据质量' } },
  { id: '4', type: 'default', position: { x: 250, y: 250 }, data: { label: '数据安全' } }
]

export const initialEdges: Edge[] = [
  { id: 'e1-2', source: '1', target: '2' },
  { id: 'e1-3', source: '1', target: '3' },
  { id: 'e1-4', source: '1', target: '4' }
]
