export interface HomeProject {
  id: string
  name: string
  owner: string
  createdAt: string
  coverTone: 'blank' | 'soft'
}

export const projectTabs = [
  { key: 'created', label: '我创建的', disabled: false },
  { key: 'shared', label: '', disabled: true },
] as const

export const homeProjects: HomeProject[] = [
  {
    id: 'f4d93b32-3c9a-4dfb-8100-67d66190aa98',
    name: 'yangzhiqiang',
    owner: '我',
    createdAt: '2026-05-25 22:43',
    coverTone: 'soft',
  },
]
