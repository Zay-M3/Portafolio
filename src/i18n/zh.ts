import type { Dictionary } from './es'

export const zh: Dictionary = {
  meta: {
    title: 'Oscar Estrada — 全栈开发者',
    description: 'Oscar David Estrada — 全栈开发者。Python、FastAPI、Django、React 和 TypeScript。',
  },
  nav: {
    projects: '项目',
    experience: '经历',
    about: '关于我',
    contact: '联系',
    cv: '简历 ↓',
    home: 'Oscar Estrada，首页',
    label: '主导航',
    language: '语言',
  },
  hero: {
    role: '全栈开发者',
    intro: '我开发在真实业务中运行的软件：工业维护平台、CRM 和 AI 工具。',
    hint: '你的光标也有引力',
    canvas: '被引力弯曲的吸积盘环绕的黑洞',
  },
  projects: {
    title: '精选作品',
    eyebrow: '01 — 项目',
    private: '私有',
    items: {
      mmaintenance: '工业维护管理系统，已在 Celco S.A.S 投入生产。',
      naturalsql: '将 SQL 数据库结构转化为上下文的 RAG，让大语言模型生成准确的 SQL。',
      nolimitai: '支持轮询负载均衡和多服务商故障转移的大语言模型路由器。',
      estructuras: '为一家工业焊接公司打造的网站，真实客户项目。',
      explorapulmones: '通过交互式 3D 模型和小游戏学习肺部解剖。',
      turifa: '创建、管理和参与抽奖活动的平台。',
    },
  },
  experience: {
    title: '经历',
    eyebrow: '02 — 履历',
    remote: '远程',
    items: {
      rgHolding: {
        role: '全栈开发者',
        period: '2026年3月 — 至今',
        summary:
          '为一家代发货电商开发 CRM：需求分析与 PRD，基于模块化架构开发 FastAPI 后端和 Preact 前端，遵循 TDD、DDD 和 KISS 原则。',
      },
      estructuras: {
        role: '自由职业开发者',
        period: '2026年',
        summary: '为一家焊接与钢结构公司开发并上线的网站。',
      },
      siesa: {
        role: '初级开发者 · 实习',
        period: '2025年9月 — 2026年2月',
        summary: '开发带访问控制的内部 IT 模板平台；处理生产环境故障，并通过 Freshdesk 提供用户支持。',
      },
      celco: {
        role: '全栈开发者 / DevOps',
        period: '2025年1月 — 2025年8月',
        summary:
          '设计并上线 MMaintenance，将人工文档时间缩短 80%；并为现场技术人员开发了支持离线、电子签名和 PDF 报告的移动应用。',
      },
    },
  },
  about: {
    eyebrow: '03 — 关于我',
    lead: '全栈开发者，熟悉 Python、FastAPI、Django、React 和 TypeScript。我关注能解决真实业务问题的软件。',
    body: '毕业于 Universidad del Valle 软件开发专业。代码之外，我热爱天文学。',
    stack: { backend: '后端', frontend: '前端', data: '数据与 AI', infra: '基础设施' },
  },
  contact: {
    eyebrow: '04 — 联系',
    title: '聊聊吧。',
    downloadCv: '下载简历 ↓',
  },
  footer: {
    made: '用 React 和一点广义相对论打造',
  },
  notFound: {
    eyebrow: '错误 404',
    title: '这个页面越过了事件视界。',
    back: '← 返回首页',
  },
}
