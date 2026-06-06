import React from 'react'

const SectionTitle = ({ children, icon }) => (
  <div className="flex items-center gap-2 mb-4 pb-2 border-b border-gray-200">
    <span className="text-lg">{icon}</span>
    <h3 className="text-base font-semibold text-gray-800">{children}</h3>
  </div>
)

const WorkForm = ({ data, onChange }) => {
  const addItem = () => {
    const newItem = {
      id: Date.now(),
      company: '',
      position: '',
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
          <span className="text-lg">💼</span>
          <h3 className="text-base font-semibold text-gray-800">工作经历</h3>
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
              <span className="text-sm font-medium text-gray-500">经历 {index + 1}</span>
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
                <label className="block text-xs font-medium text-gray-600 mb-1">公司名称</label>
                <input
                  type="text"
                  value={item.company}
                  onChange={(e) => updateItem(item.id, 'company', e.target.value)}
                  placeholder="公司名称"
                  className="w-full px-3 py-1.5 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">职位</label>
                <input
                  type="text"
                  value={item.position}
                  onChange={(e) => updateItem(item.id, 'position', e.target.value)}
                  placeholder="职位名称"
                  className="w-full px-3 py-1.5 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">开始时间</label>
                <input
                  type="text"
                  value={item.startDate}
                  onChange={(e) => updateItem(item.id, 'startDate', e.target.value)}
                  placeholder="例如：2022-03"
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
                <label className="block text-xs font-medium text-gray-600 mb-1">工作描述</label>
                <textarea
                  value={item.description}
                  onChange={(e) => updateItem(item.id, 'description', e.target.value)}
                  rows={3}
                  placeholder="描述你的工作职责和成就..."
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

export default WorkForm
