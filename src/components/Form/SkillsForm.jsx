import React, { useState } from 'react'

const SectionTitle = ({ children, icon }) => (
  <div className="flex items-center gap-2 mb-4 pb-2 border-b border-gray-200">
    <span className="text-lg">{icon}</span>
    <h3 className="text-base font-semibold text-gray-800">{children}</h3>
  </div>
)

const SkillsForm = ({ data, onChange }) => {
  const [inputValue, setInputValue] = useState('')

  const addSkill = () => {
    const skill = inputValue.trim()
    if (skill && !data.includes(skill)) {
      onChange([...data, skill])
      setInputValue('')
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      addSkill()
    }
  }

  const removeSkill = (index) => {
    onChange(data.filter((_, i) => i !== index))
  }

  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
      <SectionTitle icon="⚡">技能标签</SectionTitle>
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="输入技能后按回车或点击添加按钮"
          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
        />
        <button
          onClick={addSkill}
          className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition"
        >
          添加
        </button>
      </div>
      <div className="flex flex-wrap gap-2">
        {data.length === 0 && (
          <span className="text-sm text-gray-400">暂无技能，快来添加吧~</span>
        )}
        {data.map((skill, index) => (
          <span
            key={index}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-700 text-sm rounded-full border border-blue-100 group hover:bg-blue-100 transition"
          >
            {skill}
            <button
              onClick={() => removeSkill(index)}
              className="text-blue-400 hover:text-red-500 transition"
              title="删除"
            >
              ×
            </button>
          </span>
        ))}
      </div>
    </div>
  )
}

export default SkillsForm
