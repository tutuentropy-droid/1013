import React from 'react'

const Input = ({ label, value, onChange, type = 'text', placeholder = '' }) => (
  <div>
    <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm transition"
    />
  </div>
)

const Textarea = ({ label, value, onChange, rows = 3, placeholder = '' }) => (
  <div>
    <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      rows={rows}
      placeholder={placeholder}
      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm transition resize-none"
    />
  </div>
)

const SectionTitle = ({ children, icon }) => (
  <div className="flex items-center gap-2 mb-4 pb-2 border-b border-gray-200">
    <span className="text-lg">{icon}</span>
    <h3 className="text-base font-semibold text-gray-800">{children}</h3>
  </div>
)

const BasicForm = ({ data, onChange }) => {
  const updateField = (field) => (value) => {
    onChange({ ...data, [field]: value })
  }

  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
      <SectionTitle icon="👤">基本信息</SectionTitle>
      <div className="grid grid-cols-2 gap-4">
        <Input label="姓名" value={data.name} onChange={updateField('name')} placeholder="请输入姓名" />
        <Input label="职位" value={data.title} onChange={updateField('title')} placeholder="求职岗位" />
        <Input label="邮箱" type="email" value={data.email} onChange={updateField('email')} placeholder="your@email.com" />
        <Input label="电话" value={data.phone} onChange={updateField('phone')} placeholder="138-xxxx-xxxx" />
        <div className="col-span-2">
          <Input label="所在城市" value={data.city} onChange={updateField('city')} placeholder="例如：北京" />
        </div>
        <div className="col-span-2">
          <Textarea
            label="个人简介"
            value={data.summary}
            onChange={updateField('summary')}
            rows={4}
            placeholder="简要介绍自己的专业背景、核心优势和求职意向..."
          />
        </div>
      </div>
    </div>
  )
}

export default BasicForm
