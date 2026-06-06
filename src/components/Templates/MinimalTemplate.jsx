import React from 'react'

const MinimalTemplate = ({ data }) => {
  const { basic, work, education, skills, projects } = data

  return (
    <div className="resume-page bg-white text-black font-sans">
      <div className="px-12 py-12">
        <header className="mb-10 pb-6 border-b border-black">
          <h1 className="text-4xl font-light tracking-wide">{basic.name || '您的姓名'}</h1>
          <p className="text-lg font-light tracking-wider text-gray-500 mt-1">{basic.title || '求职岗位'}</p>
          <div className="flex flex-wrap gap-x-6 gap-y-1 mt-4 text-xs text-gray-500 tracking-wide">
            {basic.email && <span>{basic.email}</span>}
            {basic.phone && <span>{basic.phone}</span>}
            {basic.city && <span>{basic.city}</span>}
          </div>
        </header>

        {basic.summary && (
          <section className="mb-10">
            <h2 className="text-xs font-bold tracking-[0.3em] uppercase text-gray-400 mb-3">个人简介</h2>
            <p className="text-sm leading-relaxed text-gray-700 font-light">{basic.summary}</p>
          </section>
        )}

        {work && work.length > 0 && (
          <section className="mb-10">
            <h2 className="text-xs font-bold tracking-[0.3em] uppercase text-gray-400 mb-5">工作经历</h2>
            <div className="space-y-6">
              {work.map((item) => (
                <div key={item.id} className="flex gap-6">
                  <div className="w-28 flex-shrink-0 pt-0.5">
                    <span className="text-xs text-gray-400 font-light whitespace-nowrap">
                      {item.startDate} — {item.endDate}
                    </span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-baseline justify-between">
                      <h3 className="text-sm font-semibold">{item.position || '职位'}</h3>
                      <span className="text-sm text-gray-500 font-light">{item.company || '公司名称'}</span>
                    </div>
                    {item.description && (
                      <p className="text-sm text-gray-600 font-light leading-relaxed mt-2">{item.description}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {projects && projects.length > 0 && (
          <section className="mb-10">
            <h2 className="text-xs font-bold tracking-[0.3em] uppercase text-gray-400 mb-5">项目经历</h2>
            <div className="space-y-6">
              {projects.map((item) => (
                <div key={item.id} className="flex gap-6">
                  <div className="w-28 flex-shrink-0 pt-0.5">
                    <span className="text-xs text-gray-400 font-light whitespace-nowrap">
                      {item.startDate} — {item.endDate}
                    </span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-baseline justify-between">
                      <h3 className="text-sm font-semibold">{item.name || '项目名称'}</h3>
                      <span className="text-sm text-gray-500 font-light">{item.role || '项目角色'}</span>
                    </div>
                    {item.description && (
                      <p className="text-sm text-gray-600 font-light leading-relaxed mt-2">{item.description}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        <div className="grid grid-cols-3 gap-10">
          {education && education.length > 0 && (
            <section className="col-span-2">
              <h2 className="text-xs font-bold tracking-[0.3em] uppercase text-gray-400 mb-4">教育背景</h2>
              <div className="space-y-4">
                {education.map((item) => (
                  <div key={item.id} className="flex gap-6">
                    <div className="w-28 flex-shrink-0 pt-0.5">
                      <span className="text-xs text-gray-400 font-light whitespace-nowrap">
                        {item.startDate} — {item.endDate}
                      </span>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-sm font-semibold">{item.school || '学校名称'}</h3>
                      <p className="text-sm text-gray-500 font-light">{item.degree} · {item.major}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {skills && skills.length > 0 && (
            <section>
              <h2 className="text-xs font-bold tracking-[0.3em] uppercase text-gray-400 mb-4">技能</h2>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, i) => (
                  <span key={i} className="text-xs text-gray-600 font-light border border-gray-300 px-2 py-0.5">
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

export default MinimalTemplate
