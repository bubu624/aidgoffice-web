import { HashRouter, Routes, Route, Navigate } from 'react-router-dom'
import MainLayout from './components/Layout/MainLayout'
import KnowledgeBase from './pages/KnowledgeBase'
import OntologyModeler from './pages/OntologyModeler'
import LogicExtractor from './pages/LogicExtractor'
import GraphVisualization from './pages/GraphVisualization'
import DataResourceService from './pages/DataResourceService'
import DataArchitectureService from './pages/DataArchitectureService'
import DataSecurityService from './pages/DataSecurityService'
import DataQualityService from './pages/DataQualityService'
import DataStandardService from './pages/DataStandardService'
import IntelligentDataModeling from './pages/IntelligentDataModeling'
import ModelManagement from './pages/ModelManagement'
import DocPreprocess from './pages/DocPreprocess'
import QualityEvaluation from './pages/QualityEvaluation'
import AssetOntology from './pages/AssetOntology'
import EvolutionApproval from './pages/EvolutionApproval'
import BusinessInsight from './pages/BusinessInsight'
import ActionExecution from './pages/ActionExecution'

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Navigate to="/knowledge-base" replace />} />
          
          {/* 御数智管家 */}
          <Route path="data-resource" element={<DataResourceService />} />
          <Route path="data-architecture" element={<DataArchitectureService />} />
          <Route path="data-security" element={<DataSecurityService />} />
          <Route path="data-quality" element={<DataQualityService />} />
          <Route path="data-standard" element={<DataStandardService />} />
          <Route path="data-modeling" element={<IntelligentDataModeling />} />
          <Route path="model-management" element={<ModelManagement />} />
          
          {/* 智能知识工厂 - 领域知识中心 */}
          <Route path="doc-preprocess" element={<DocPreprocess />} />
          <Route path="knowledge-base" element={<KnowledgeBase />} />
          <Route path="logic-extractor" element={<LogicExtractor />} />
          <Route path="graph-visualization" element={<GraphVisualization />} />
          
          {/* 智能知识工厂 - 质量评价中心 */}
          <Route path="quality-evaluation" element={<QualityEvaluation />} />
          
          {/* 智能知识工厂 - 本体管理中心 */}
          <Route path="ontology-modeler" element={<OntologyModeler />} />
          <Route path="asset-ontology" element={<AssetOntology />} />
          <Route path="evolution-approval" element={<EvolutionApproval />} />
          
          {/* 智能知识工厂 - 业务洞察中心 */}
          <Route path="business-insight" element={<BusinessInsight />} />
          
          {/* 智能知识工厂 - 行动执行中心 */}
          <Route path="action-execution" element={<ActionExecution />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}

export default App
