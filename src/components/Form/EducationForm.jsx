import React from 'react'

const SectionTitle = ({ children, icon }) => (
  <div className="flex items-center gap-2 mb-4 pb-2 border-b border-gray-200">
    <span className="text-lg">{icon}</span>
    <h3 className="text-base font-semibold text-gray-800">{children}</h3>
  </div>
)

const EducationForm = ({ data, onChange }) => {
  const addItem = () => {
    const newItem = {
      id: Date.now(),
      school: '',
      major: '',
      degree: '',
      startDate: '',
      endDate: ''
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
          <span className="text-lg">🎓</span>
          <h3 className="text-base font-semibold text-gray-800">教育背景</h3>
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
              <span className="text-sm font-medium text-gray-500">学历 {index + 1}</span>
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
                <label className="block text-xs font-medium text-gray-600 mb-1">学校名称</label>
                <input
                  type="text"
                  value={item.school}
                  onChange={(e) => updateItem(item.id, 'school', e.target.value)}
                  placeholder="学校名称"
                  className="w-full px-3 py-1.5 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">专业</label>
                <input
                  type="text"
                  value={item.major}
                  onChange={(e) => updateItem(item.id, 'major', e.target.value)}
                  placeholder="所学专业"
                  className="w-full px-3 py-1.5 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">学历</label>
                <input
                  type="text"
                  value={item.degree}
                  onChange={(e) => updateItem(item.id, 'degree', e.target.value)}
                  placeholder="本科/硕士/博士"
                  className="w-full px-3 py-1.5 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">开始</label>
                  <input
                    type="text"
                    value={item.startDate}
                    onChange={(e) => updateItem(item.id, 'startDate', e.target.value)}
                    placeholder="2020-09"
                    className="w-full px-3 py-1.5 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">结束</label>
                  <input
                    type="text"
                    value={item.endDate}
                    onChange={(e) => updateItem(item.id, 'endDate', e.target.value)}
                    placeholder="2024-06"
                    className="w-full px-3 py-1.5 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default EducationForm
