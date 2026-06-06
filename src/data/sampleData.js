export const initialResumeData = {
  basic: {
    name: '张小明',
    title: '高级前端工程师',
    email: 'zhangxm@example.com',
    phone: '138-0000-0000',
    city: '北京',
    summary: '8年前端开发经验，精通React、Vue等主流框架，擅长性能优化和复杂交互开发。具备良好的团队协作和项目管理能力，曾主导多个百万级用户产品的前端架构设计与开发。'
  },
  work: [
    {
      id: 1,
      company: '某互联网科技有限公司',
      position: '高级前端工程师',
      startDate: '2022-03',
      endDate: '至今',
      description: '负责公司核心产品的前端架构设计与开发；主导技术栈从 Vue2 升级到 Vue3，构建效率提升50%；建立团队代码规范和组件库，提高协作效率。'
    },
    {
      id: 2,
      company: '某创新科技公司',
      position: '前端工程师',
      startDate: '2019-06',
      endDate: '2022-02',
      description: '参与多个 B 端管理系统和 C 端营销活动的开发；使用 React 开发可视化大屏，数据实时更新；优化首屏加载时间，从 3.5s 降至 1.2s。'
    }
  ],
  education: [
    {
      id: 1,
      school: '某知名大学',
      major: '计算机科学与技术',
      degree: '本科',
      startDate: '2014-09',
      endDate: '2018-06'
    }
  ],
  skills: ['JavaScript', 'TypeScript', 'React', 'Vue.js', 'Node.js', 'Webpack', 'Tailwind CSS', 'HTML5', 'CSS3'],
  projects: [
    {
      id: 1,
      name: '企业级中台管理系统',
      role: '前端负责人',
      startDate: '2023-01',
      endDate: '2024-05',
      description: '主导搭建 React 企业级中台框架，接入50+业务子系统；设计权限系统和路由管理方案；封装 30+ 通用业务组件库。'
    },
    {
      id: 2,
      name: '电商营销活动平台',
      role: '核心开发',
      startDate: '2021-03',
      endDate: '2021-12',
      description: '使用 Vue3 + Vite 开发活动配置平台，支持可视化搭建；开发多套 H5 活动模板，助力双十一 GMV 破亿。'
    }
  ]
}

export const templateList = [
  { id: 'modern', name: '现代简约', description: '蓝色调，清爽简洁' },
  { id: 'elegant', name: '优雅经典', description: '灰黑色调，专业稳重' },
  { id: 'creative', name: '创意多彩', description: '紫色调，富有个性' },
  { id: 'minimal', name: '极简风格', description: '黑白简约，突出内容' }
]
