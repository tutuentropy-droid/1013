import React from 'react'

const ModernTemplate = ({ data }) => {
  const { basic, work, education, skills, projects } = data

  return (
    <div className="resume-page bg-white text-gray-800 font-sans">
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-10 py-8">
        <h1 className="text-3xl font-bold tracking-wide">{basic.name || '您的姓名'}</h1>
        <p className="text-blue-100 text-lg mt-1">{basic.title || '求职岗位'}</p>
        <div className="flex flex-wrap gap-x-6 gap-y-1 mt-4 text-sm text-blue-100">
          {basic.email && <span>📧 {basic.email}</span>}
          {basic.phone && <span>📱 {basic.phone}</span>}
          {basic.city && <span>📍 {basic.city}</span>}
        </div>
      </div>

      <div className="px-10 py-8">
        {basic.summary && (
          <section className="mb-7">
            <h2 className="text-base font-bold text-blue-600 border-b-2 border-blue-600 pb-1.5 mb-3 uppercase tracking-wider">
              个人简介
            </h2>
            <p className="text-sm leading-relaxed text-gray-700">{basic.summary}</p>
          </section>
        )}

        {work && work.length > 0 && (
          <section className="mb-7">
            <h2 className="text-base font-bold text-blue-600 border-b-2 border-blue-600 pb-1.5 mb-4 uppercase tracking-wider">
              工作经历
            </h2>
            <div className="space-y-5">
              {work.map((item) => (
                <div key={item.id}>
                  <div className="flex justify-between items-start mb-1">
                    <div>
                      <h3 className="font-semibold text-gray-800">{item.position || '职位'}</h3>
                      <p className="text-sm text-blue-600 font-medium">{item.company || '公司名称'}</p>
                    </div>
                    <span className="text-xs text-gray-500 bg-gray-100 px-2.5 py-1 rounded-full">
                      {item.startDate} - {item.endDate}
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
          <section className="mb-7">
            <h2 className="text-base font-bold text-blue-600 border-b-2 border-blue-600 pb-1.5 mb-4 uppercase tracking-wider">
              项目经历
            </h2>
            <div className="space-y-5">
              {projects.map((item) => (
                <div key={item.id}>
                  <div className="flex justify-between items-start mb-1">
                    <div>
                      <h3 className="font-semibold text-gray-800">{item.name || '项目名称'}</h3>
                      <p className="text-sm text-blue-600 font-medium">{item.role || '项目角色'}</p>
                    </div>
                    <span className="text-xs text-gray-500 bg-gray-100 px-2.5 py-1 rounded-full">
                      {item.startDate} - {item.endDate}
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

        <div className="grid grid-cols-2 gap-8">
          {education && education.length > 0 && (
            <section>
              <h2 className="text-base font-bold text-blue-600 border-b-2 border-blue-600 pb-1.5 mb-4 uppercase tracking-wider">
                教育背景
              </h2>
              <div className="space-y-4">
                {education.map((item) => (
                  <div key={item.id}>
                    <h3 className="font-semibold text-gray-800">{item.school || '学校名称'}</h3>
                    <p className="text-sm text-gray-600">
                      {item.degree} · {item.major}
                    </p>
                    <p className="text-xs text-gray-500 mt-0.5">
                      {item.startDate} - {item.endDate}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {skills && skills.length > 0 && (
            <section>
              <h2 className="text-base font-bold text-blue-600 border-b-2 border-blue-600 pb-1.5 mb-4 uppercase tracking-wider">
                技能特长
              </h2>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, i) => (
                  <span
                    key={i}
                    className="text-xs px-3 py-1 bg-blue-50 text-blue-700 border border-blue-200 rounded"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  )
}

export default ModernTemplate
