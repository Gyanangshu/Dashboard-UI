import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/layout/Header';
import AppLayout from './components/layout/AppLayout';
import KnowledgeBasePage from './components/knowledge-base/KnowledgeBasePage';
import PlaceholderPage from "./components/pages/PlaceholderPage.jsx";

const App = () => {
  return (
    <BrowserRouter>
      <div className="flex flex-col h-screen overflow-hidden">
        <div className="hidden lg:block">
          <Header />
        </div>
        <Routes>
          <Route path="/" element={<AppLayout />}>

            <Route index element={<Navigate to="/knowledge-base" replace />} />
            <Route path="knowledge-base" element={<KnowledgeBasePage />} />

            {/* routes, whose pages are not created */}
            <Route path="agents" element={<PlaceholderPage title="Agents" />} />
            <Route path="ai-models" element={<PlaceholderPage title="AI Models" />} />
            <Route path="library" element={<PlaceholderPage title="Library" />} />
            <Route path="published" element={<PlaceholderPage title="Published" />} />
            <Route path="machines" element={<PlaceholderPage title="Machines" />} />
            <Route path="queues" element={<PlaceholderPage title="Queues" />} />
            <Route path="triggers" element={<PlaceholderPage title="Triggers" />} />
            <Route path="jobs" element={<PlaceholderPage title="Jobs" />} />
            <Route path="executions" element={<PlaceholderPage title="Executions" />} />
            <Route path="vault" element={<PlaceholderPage title="Vault" />} />
            <Route path="key-store" element={<PlaceholderPage title="Key Store" />} />
            <Route path="tenant" element={<PlaceholderPage title="Tenant" />} />
            <Route path="integrations" element={<PlaceholderPage title="Integrations" />} />

            {/* upon 404 status code error, the user will be redirected to knowledge-base page by default */}
            <Route path="*" element={<Navigate to="/knowledge-base" replace />} />
          </Route>
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App