import { useState } from 'react'
import './Workspace.css'
import { motion, AnimatePresence } from 'framer-motion'
import { jsPDF } from 'jspdf'
import { Code2, BookOpen, Clock, FileText, CheckCircle, Download } from 'lucide-react'

// eslint-disable-next-line react/prop-types
export default function Workspace({ result, isLoading }) {
  const [activeTab, setActiveTab] = useState('code')
  const [activeFile, setActiveFile] = useState('')

  // Auto-select first file when result changes
  if (result?.files && !activeFile) {
    const fileKeys = Object.keys(result.files);
    if (fileKeys.length > 0) {
      setActiveFile(fileKeys[0])
    }
  }

  const downloadCurrentFile = () => {
    if (!result?.files || !activeFile) return;
    const content = result.files[activeFile];
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = activeFile;
    a.click();
    URL.revokeObjectURL(url);
  };

  const downloadAsPDF = () => {
    if (!result) return;
    const doc = new jsPDF();
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.text("CodeForge Workspace Export", 10, 15);
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    let y = 25;
    
    const addTextWithWrap = (text, startY, font = "helvetica") => {
      doc.setFont(font);
      const lines = doc.splitTextToSize(text, 185);
      let curY = startY;
      lines.forEach((line) => {
        if (curY > 280) {
          doc.addPage();
          curY = 15;
        }
        doc.text(line, 10, curY);
        curY += 6; 
      });
      return curY;
    };

    if (activeTab === 'code' && activeFile && result.files) {
      doc.text(`FILE: ${activeFile}`, 10, y);
      y += 8;
      y = addTextWithWrap(result.files[activeFile], y, "courier");
    } else if (activeTab === 'docs') {
      doc.text("DOCUMENTATION", 10, y);
      y += 8;
      y = addTextWithWrap(result.explanation || "No explanation", y, "helvetica");
    } else if (activeTab === 'revisions') {
      doc.text("REVISION NOTES", 10, y);
      y += 8;
      y = addTextWithWrap(result.revisions || "No revisions", y, "helvetica");
    }
    doc.save(`${activeFile || activeTab}.pdf`);
  };

  const tabs = [
    { id: 'code', label: 'Code', icon: Code2 },
    { id: 'docs', label: 'Docs', icon: BookOpen },
    { id: 'revisions', label: 'Revisions', icon: Clock },
  ]

  return (
    <div className="workspace-container">
      <div className="workspace-header glass">
        <div className="tabs-list">
          {tabs.map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`tab-item ${activeTab === tab.id ? 'active' : ''}`}
              >
                <Icon size={16} />
                <span>{tab.label}</span>
                {activeTab === tab.id && (
                  <motion.div 
                    className="active-tab-indicator" 
                    layoutId="activeTab"
                  />
                )}
              </button>
            )
          })}
        </div>
      </div>

      <div className="workspace-content">
        <AnimatePresence mode="wait">
          {isLoading ? (
            <motion.div 
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="loading-state"
            >
              <div className="skeleton-file-tree"></div>
              <div className="skeleton-editor">
                <div className="skeleton-line"></div>
                <div className="skeleton-line delay-1"></div>
                <div className="skeleton-line delay-2"></div>
                <div className="skeleton-line delay-3"></div>
              </div>
            </motion.div>
          ) : result ? (
            <motion.div 
              key="content"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="content-grid"
            >
              {activeTab === 'code' && (
                <div className="code-workspace">
                  <div className="file-tree glass">
                    <div className="tree-header">FILES</div>
                    <ul className="file-list">
                      {result?.files && Object.keys(result.files).map((filename) => (
                        <li 
                          key={filename}
                          className={`file-item ${activeFile === filename ? 'active' : ''}`}
                          onClick={() => setActiveFile(filename)}
                        >
                          <FileText size={14} />
                          <span>{filename}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="editor-window glass">
                    <div className="editor-header">
                      <span>{activeFile}</span>
                      <div className="editor-actions">
                        <button onClick={downloadCurrentFile} className="download-btn">
                          <Download size={14} />
                          <span>Code</span>
                        </button>
                        <button onClick={downloadAsPDF} className="download-btn">
                          <Download size={14} />
                          <span>PDF</span>
                        </button>
                        <CheckCircle size={14} className="text-success" />
                        <span className="text-xs text-muted">Generated</span>
                      </div>
                    </div>
                    <pre className="code-block">
                      <code>{result?.files && result.files[activeFile]}</code>
                    </pre>
                  </div>
                </div>
              )}

              {activeTab === 'docs' && (
                <div className="docs-panel glass">
                  <h3 className="section-title">Explanation</h3>
                  <div className="docs-content">
                    {result.explanation}
                  </div>
                </div>
              )}

              {activeTab === 'revisions' && (
                <div className="revisions-panel glass">
                  <h3 className="section-title">Revision Notes</h3>
                  <div className="docs-content">
                    {result.revisions}
                  </div>
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div 
              key="empty"
              className="empty-state"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div className="empty-spark"></div>
              <h3>Ready to Forge</h3>
              <p>Ask a question or describe a task below to generate code.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
