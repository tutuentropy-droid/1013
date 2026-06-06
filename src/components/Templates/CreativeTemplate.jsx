import React from 'react'

const CreativeTemplate = ({ data }) => {
  const { basic, work, education, skills, projects } = data

  return (
    <div className="resume-page bg-white text-gray-800 font-sans">
      <div className="relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-purple-500 rounded-full -translate-y-1/2 translate-x-1/3 opacity-10"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-pink-500 rounded-full translate-y-1/2 -translate-x-1/3 opacity-10"></div>
        <div className="px-10 py-10 relative">
          <div className="flex items-start gap-6">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 flex items-center justify-center text-white text-3xl font-bold shadow-lg">
              {(basic.name || 'N').charAt(0)}
            </div>
            <div className="flex-1">
              <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 bg-clip-text text-transparent">
                {basic.name || '您的姓名'}
              </h1>
              <p className="text-lg text-gray-600 mt-1 font-medium">{basic.title || '求职岗位'}</p>
              <div className="flex flex-wrap gap-3 mt-3 text-sm text-gray-500">
                {basic.email && <span className="bg-purple-50 px-2.5 py-1 rounded-md">{basic.email}</span>}
                {basic.phone && <span className="bg-pink-50 px-2.5 py-1 rounded-md">{basic.phone}</span>}
                {basic.city && <span className="bg-orange-50 px-2.5 py-1 rounded-md">{basic.city}</span>}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="px-10 pb-8">
        {basic.summary && (
          <section className="mb-6">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-1 h-5 bg-gradient-to-b from-purple-500 to-pink-500 rounded-full"></div>
              <h2 className="text-base font-bold text-gray-800">关于我</h2>
            </div>
            <p className="text-sm leading-relaxed text-gray-600 bg-gradient-to-r from-purple-50 to-transparent p-4 rounded-lg border-l-4 border-purple-400">
              {basic.summary}
            </p>
          </section>
        )}

        {work && work.length > 0 && (
          <section className="mb-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-1 h-5 bg-gradient-to-b from-purple-500 to-pink-500 rounded-full"></div>
              <h2 className="text-base font-bold text-gray-800">工作经历</h2>
            </div>
            <div className="space-y-5">
              {work.map((item) => (
                <div key={item.id} className="bg-gradient-to-r from-gray-50 to-white p-4 rounded-xl border border-gray-100 hover:shadow-sm transition">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-bold text-purple-700">{item.position || '职位'}</h3>
                      <p className="text-sm text-gray-600 font-medium">{item.company || '公司名称'}</p>
                    </div>
                    <span className="text-xs text-white bg-gradient-to-r from-purple-500 to-pink-500 px-3 py-1 rounded-full">
                      {item.startDate} ~ {item.endDate}
                    </span>
                  </div>
                  {item.description && (
                    <p className="text-sm text-gray-600 leading-relaxed mt-2">{item.description}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {projects && projects.length > 0 && (
          <section className="mb-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-1 h-5 bg-gradient-to-b from-purple-500 to-pink-500 rounded-full"></div>
              <h2 className="text-base font-bold text-gray-800">项目经历</h2>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {projects.map((item) => (
                <div key={item.id} className="bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 p-4 rounded-xl border border-purple-100">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-gray-800">{item.name || '项目名称'}</h3>
                    <span className="text-xs text-gray-500">{item.startDate} ~ {item.endDate}</span>
                  </div>
                  <p className="text-xs font-medium text-purple-600 mb-2">{item.role || '项目角色'}</p>
                  {item.description && (
                    <p className="text-xs text-gray-600 leading-relaxed">{item.description}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        <div className="grid grid-cols-2 gap-6">
          {education && education.length > 0 && (
            <section>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-1 h-5 bg-gradient-to-b from-purple-500 to-pink-500 rounded-full"></div>
                <h2 className="text-base font-bold text-gray-800">教育背景</h2>
              </div>
              <div className="space-y-3">
                {education.map((item) => (
                  <div key={item.id} className="p-3 bg-gray-50 rounded-lg">
                    <h3 className="font-bold text-gray-800 text-sm">{item.school || '学校名称'}</h3>
                    <p className="text-xs text-gray-500 mt-0.5">{item.degree} · {item.major}</p>
                    <p className="text-xs text-gray-400">{item.startDate} - {item.endDate}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {skills && skills.length > 0 && (
            <section>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-1 h-5 bg-gradient-to-b from-purple-500 to-pink-500 rounded-full"></div>
                <h2 className="text-base font-bold text-gray-800">技能特长</h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, i) => {
                  const colors = [
                    'from-purple-500 to-purple-600',
                    'from-pink-500 to-pink-600',
                    'from-orange-500 to-orange-600',
                    'from-blue-500 to-blue-600',
                    'from-teal-500 to-teal-600'
                  ]
                  const color = colors[i % colors.length]
                  return (
                    <span
                      key={i}
                      className={`text-xs px-3 py-1.5 text-white rounded-lg bg-gradient-to-r ${color} font-medium shadow-sm`}
                    >
                      {skill}
                    </span>
                  )
                })}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  )
}

export default CreativeTemplate
