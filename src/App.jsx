import { useState } from 'react'
import BasicForm from './components/Form/BasicForm'
import WorkForm from './components/Form/WorkForm'
import EducationForm from './components/Form/EducationForm'
import SkillsForm from './components/Form/SkillsForm'
import ProjectForm from './components/Form/ProjectForm'
import PreviewPanel from './components/PreviewPanel'
import { initialResumeData } from './data/sampleData'

function App() {
  const [resumeData, setResumeData] = useState(initialResumeData)
  const [activeTemplate, setActiveTemplate] = useState('modern')

  const updateBasic = (data) => setResumeData({ ...resumeData, basic: data })
  const updateWork = (data) => setResumeData({ ...resumeData, work: data })
  const updateEducation = (data) => setResumeData({ ...resumeData, education: data })
  const updateSkills = (data) => setResumeData({ ...resumeData, skills: data })
  const updateProjects = (data) => setResumeData({ ...resumeData, projects: data })

  return (
    <div className="h-screen flex overflow-hidden">
      <aside className="w-[480px] h-full flex-shrink-0 border-r border-gray-200 bg-slate-50 flex flex-col">
        <div className="bg-white px-6 py-4 border-b border-gray-200 flex-shrink-0">
          <div className="flex items-center gap-2">
            <span className="text-2xl">📝</span>
            <div>
              <h1 className="text-lg font-bold text-gray-800">简历生成器</h1>
              <p className="text-xs text-gray-500">左侧填写信息，右侧实时预览</p>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5">
          <BasicForm data={resumeData.basic} onChange={updateBasic} />
          <WorkForm data={resumeData.work} onChange={updateWork} />
          <EducationForm data={resumeData.education} onChange={updateEducation} />
          <SkillsForm data={resumeData.skills} onChange={updateSkills} />
          <ProjectForm data={resumeData.projects} onChange={updateProjects} />
        </div>

        <div className="bg-white px-5 py-3 border-t border-gray-200 text-xs text-gray-400 text-center flex-shrink-0">
          💡 提示：可随时切换模板查看不同效果
        </div>
      </aside>

      <main className="flex-1 h-full">
        <PreviewPanel
          data={resumeData}
          template={activeTemplate}
          onTemplateChange={setActiveTemplate}
        />
      </main>
    </div>
  )
}

export default App
