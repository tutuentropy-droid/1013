import React from 'react'
import ModernTemplate from './Templates/ModernTemplate'
import ElegantTemplate from './Templates/ElegantTemplate'
import CreativeTemplate from './Templates/CreativeTemplate'
import MinimalTemplate from './Templates/MinimalTemplate'
import { templateList } from '../data/sampleData'

const PreviewPanel = ({ data, template, onTemplateChange }) => {
  const renderTemplate = () => {
    switch (template) {
      case 'modern':
        return <ModernTemplate data={data} />
      case 'elegant':
        return <ElegantTemplate data={data} />
      case 'creative':
        return <CreativeTemplate data={data} />
      case 'minimal':
        return <MinimalTemplate data={data} />
      default:
        return <ModernTemplate data={data} />
    }
  }

  const handlePrint = () => {
    window.print()
  }

  const handleExportJSON = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${data.basic.name || 'resume'}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="h-full flex flex-col">
      <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-lg">🎨</span>
          <span className="text-sm font-medium text-gray-700">选择模板：</span>
          <div className="flex gap-2">
            {templateList.map((t) => (
              <button
                key={t.id}
                onClick={() => onTemplateChange(t.id)}
                className={`px-3 py-1.5 text-sm rounded-lg transition ${
                  template === t.id
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
                title={t.description}
              >
                {t.name}
              </button>
            ))}
          </div>
        </div>
        <div className="flex gap-2">
          <button
            onClick={handleExportJSON}
            className="px-4 py-2 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition flex items-center gap-1.5"
          >
            <span>📥</span> 导出数据
          </button>
          <button
            onClick={handlePrint}
            className="px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center gap-1.5 shadow-sm"
          >
            <span>🖨</span> 打印 / 保存PDF
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-auto bg-gray-100 p-8">
        <div style={{ transform: 'scale(0.85)', transformOrigin: 'top center' }}>
          {renderTemplate()}
        </div>
      </div>
    </div>
  )
}

export default PreviewPanel
