export interface KnowledgeItem {
  id: string
  title: string
  content: string
  tags: string[]
  score: number
}

export const knowledgeData: KnowledgeItem[] = [
  {
    id: '1',
    title: '国务院关于同意在粤港澳大湾区内地九市...',
    content: '暂时调整实施有关行政法规规定的批复：内地九市自行衔接港澳，实行免担保和临时船舶管理...',
    tags: ['九地市', '港澳'],
    score: 0.86
  },
  {
    id: '2',
    title: '中华人民共和国海关事务担保条例...',
    content: '根据《中华人民共和国船舶登记条例》的有关规定（目录附后），对经粤港澳大湾区内地九市指定口岸暂时入出内地且仅限在粤港澳大湾区内九市自由行驶的港澳游艇，实行免担保和临时船舶国籍登记政策...',
    tags: ['九地市', '港澳'],
    score: 0.86
  }
]
