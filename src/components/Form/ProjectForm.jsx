import React from 'react'

const SectionTitle = ({ children, icon }) => (
  <div className="flex items-center gap-2 mb-4 pb-2 border-b border-gray-200">
    <span className="text-lg">{icon}</span>
    <h3 className="text-base font-semibold text-gray-800">{children}</h3>
  </div>
)

const ProjectForm = ({ data, onChange }) => {
  const addItem = () => {
    const newItem = {
      id: Date.now(),
      name: '',
      role: '',
      startDate: '',
      endDate: '',
      description: ''
    }
    onChange([...data, newItem])
  }

  const removeItem = (id) => {
    onChange(data.filter((item) => item.id !== id))
  }

  const updateItem = (id, field, value) => {
    onChange(
      data.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    )
  }

  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-4 pb-2 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <span className="text-lg">🚀</span>
          <h3 className="text-base font-semibold text-gray-800">项目经历</h3>
        </div>
        <button
          onClick={addItem}
          className="px-3 py-1.5 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition flex items-center gap-1"
        >
          <span>+</span> 添加
        </button>
      </div>
      <div className="space-y-5">
        {data.map((item, index) => (
          <div key={item.id} className="relative p-4 bg-gray-50 rounded-lg border border-gray-200">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium text-gray-500">项目 {index + 1}</span>
              {data.length > 1 && (
                <button
                  onClick={() => removeItem(item.id)}
                  className="text-red-500 hover:text-red-700 text-sm flex items-center gap-1"
                >
                  <span>🗑</span> 删除
                </button>
              )}
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">项目名称</label>
                <input
                  type="text"
                  value={item.name}
                  onChange={(e) => updateItem(item.id, 'name', e.target.value)}
                  placeholder="项目名称"
                  className="w-full px-3 py-1.5 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">担任角色</label>
                <input
                  type="text"
                  value={item.role}
                  onChange={(e) => updateItem(item.id, 'role', e.target.value)}
                  placeholder="如：项目负责人、核心开发"
                  className="w-full px-3 py-1.5 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">开始时间</label>
                <input
                  type="text"
                  value={item.startDate}
                  onChange={(e) => updateItem(item.id, 'startDate', e.target.value)}
                  placeholder="例如：2023-01"
                  className="w-full px-3 py-1.5 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">结束时间</label>
                <input
                  type="text"
                  value={item.endDate}
                  onChange={(e) => updateItem(item.id, 'endDate', e.target.value)}
                  placeholder="至今 或 2024-06"
                  className="w-full px-3 py-1.5 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                />
              </div>
              <div className="col-span-2">
                <label className="block text-xs font-medium text-gray-600 mb-1">项目描述</label>
                <textarea
                  value={item.description}
                  onChange={(e) => updateItem(item.id, 'description', e.target.value)}
                  rows={3}
                  placeholder="描述项目内容、你的贡献和取得的成果..."
                  className="w-full px-3 py-1.5 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none resize-none"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ProjectForm
