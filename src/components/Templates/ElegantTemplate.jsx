import React from 'react'

const ElegantTemplate = ({ data }) => {
  const { basic, work, education, skills, projects } = data

  return (
    <div className="resume-page bg-white text-gray-800 font-serif">
      <div className="grid grid-cols-3 min-h-[297mm]">
        <aside className="bg-slate-800 text-slate-100 px-6 py-10">
          <div className="mb-8">
            <div className="w-24 h-24 mx-auto bg-slate-600 rounded-full flex items-center justify-center text-3xl font-bold text-white mb-4">
              {(basic.name || 'N').charAt(0)}
            </div>
            <h1 className="text-2xl font-bold text-center tracking-wide">{basic.name || '您的姓名'}</h1>
            <p className="text-slate-300 text-center text-sm mt-1">{basic.title || '求职岗位'}</p>
          </div>

          <div className="border-t border-slate-600 pt-6 mb-6">
            <h2 className="text-sm font-bold text-slate-200 uppercase tracking-widest mb-3">联系方式</h2>
            <div className="space-y-2 text-sm">
              {basic.email && (
                <div className="flex items-start gap-2">
                  <span className="text-slate-400">✉</span>
                  <span className="break-all">{basic.email}</span>
                </div>
              )}
              {basic.phone && (
                <div className="flex items-start gap-2">
                  <span className="text-slate-400">☎</span>
                  <span>{basic.phone}</span>
                </div>
              )}
              {basic.city && (
                <div className="flex items-start gap-2">
                  <span className="text-slate-400">⌖</span>
                  <span>{basic.city}</span>
                </div>
              )}
            </div>
          </div>

          {education && education.length > 0 && (
            <div className="border-t border-slate-600 pt-6 mb-6">
              <h2 className="text-sm font-bold text-slate-200 uppercase tracking-widest mb-3">教育背景</h2>
              <div className="space-y-4">
                {education.map((item) => (
                  <div key={item.id} className="text-sm">
                    <p className="font-semibold text-slate-100">{item.school || '学校名称'}</p>
                    <p className="text-slate-300 text-xs mt-0.5">{item.degree} · {item.major}</p>
                    <p className="text-slate-400 text-xs">{item.startDate} - {item.endDate}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {skills && skills.length > 0 && (
            <div className="border-t border-slate-600 pt-6">
              <h2 className="text-sm font-bold text-slate-200 uppercase tracking-widest mb-3">技能标签</h2>
              <div className="flex flex-wrap gap-1.5">
                {skills.map((skill, i) => (
                  <span
                    key={i}
                    className="text-xs px-2.5 py-1 bg-slate-700 text-slate-200 rounded-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}
        </aside>

        <main className="col-span-2 px-8 py-10">
          {basic.summary && (
            <section className="mb-8">
              <h2 className="text-base font-bold text-slate-800 uppercase tracking-widest pb-2 border-b-2 border-slate-800 mb-4">
                个人简介
              </h2>
              <p className="text-sm leading-7 text-slate-600 italic">
                "{basic.summary}"
              </p>
            </section>
          )}

          {work && work.length > 0 && (
            <section className="mb-8">
              <h2 className="text-base font-bold text-slate-800 uppercase tracking-widest pb-2 border-b-2 border-slate-800 mb-4">
                工作经历
              </h2>
              <div className="space-y-6">
                {work.map((item) => (
                  <div key={item.id} className="relative pl-4 border-l-2 border-slate-200">
                    <div className="absolute -left-[5px] top-1 w-2 h-2 rounded-full bg-slate-700"></div>
                    <div className="flex justify-between items-baseline mb-1">
                      <h3 className="font-bold text-slate-800">{item.position || '职位'}</h3>
                      <span className="text-xs text-slate-500 font-medium">
                        {item.startDate} — {item.endDate}
                      </span>
                    </div>
                    <p className="text-sm text-slate-500 mb-2">{item.company || '公司名称'}</p>
                    {item.description && (
                      <p className="text-sm leading-7 text-slate-600">{item.description}</p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {projects && projects.length > 0 && (
            <section>
              <h2 className="text-base font-bold text-slate-800 uppercase tracking-widest pb-2 border-b-2 border-slate-800 mb-4">
                项目经历
              </h2>
              <div className="space-y-6">
                {projects.map((item) => (
                  <div key={item.id} className="relative pl-4 border-l-2 border-slate-200">
                    <div className="absolute -left-[5px] top-1 w-2 h-2 rounded-full bg-slate-700"></div>
                    <div className="flex justify-between items-baseline mb-1">
                      <h3 className="font-bold text-slate-800">{item.name || '项目名称'}</h3>
                      <span className="text-xs text-slate-500 font-medium">
                        {item.startDate} — {item.endDate}
                      </span>
                    </div>
                    <p className="text-sm text-slate-500 mb-2">{item.role || '项目角色'}</p>
                    {item.description && (
                      <p className="text-sm leading-7 text-slate-600">{item.description}</p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  )
}

export default ElegantTemplate
