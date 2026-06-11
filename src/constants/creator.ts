export const creatorSections = [
  { key: 'generate', label: '素材生成' },
  { key: 'assets', label: '资产管理' },
  { key: 'storyboard', label: '故事板' },
] as const

export type CreatorSectionKey = (typeof creatorSections)[number]['key']

export const generatorTools = [
  { key: 'image', label: '图像生成' },
  { key: 'variation', label: '图像裂变' },
  { key: 'video', label: '视频生成' },
  { key: 'reference-video', label: '参考生视频' },
  { key: 'video-edit', label: '视频编辑' },
  { key: 'lip-sync', label: '对口型' },
  { key: 'audio', label: '音频生成' },
] as const

export type GeneratorToolKey = (typeof generatorTools)[number]['key']

export const creatorFilters = ['全部', '日期', '类型'] as const

export const assetTabs = [
  { key: 'role', label: '角色', allLabel: '全部角色', actionLabel: '新建角色' },
  { key: 'prop', label: '道具', allLabel: '全部道具', actionLabel: '新建道具' },
  { key: 'scene', label: '场景', allLabel: '全部场景', actionLabel: '新建场景' },
] as const

export type AssetTabKey = (typeof assetTabs)[number]['key']

export interface ReferenceAsset {
  id: string
  name: string
  tab: AssetTabKey
  status: string
  previewBackground: string
}

export const referenceAssets: ReferenceAsset[] = [
  {
    id: 'role-yi-qin-e',
    name: '杨志强',
    tab: 'role',
    status: '已审核',
    previewBackground: '#edeefd',
  },
]

export const referenceAssetTypes = ['真人角色', '拟人角色', '生物角色'] as const

export interface StoryboardProject {
  id: string
  name: string
  type: string
  ratio: string
  status: string
  previewBackground: string
}

export const storyboardProjects: StoryboardProject[] = [
  {
    id: '11164',
    name: '主角',
    type: '分镜',
    ratio: '9:16',
    status: '已入库',
    previewBackground: 'linear-gradient(135deg, #eef2ff 0%, #f8fafc 50%, #ffffff 100%)',
  },
]

export interface StoryboardPart {
  id: string
  title: string
  scene: string
  text: string
}

export const storyboardRoles = ['柳青禾', '春桃', '秦师傅', '班主'] as const

export const storyboardParts: StoryboardPart[] = [
  {
    id: 'part-1',
    title: 'Part1 灶房偷唱',
    scene: '戏班后院灶房外',
    text:
      '清晨薄雾裹着关中黄土坡的小镇，戏班后院的灶房烟囱先冒出了烟。十七岁的 @柳青禾 蹲在灶口，灰扑扑的指尖捏着枯柴往灶膛里塞，前台胡琴的声响顺着风飘进来。',
  },
  {
    id: 'part-2',
    title: 'Part2 深夜戏台遇师',
    scene: '戏班空戏台',
    text:
      '画面一转跳到深夜，空荡的戏台只剩一盏追光亮着，@柳青禾 对着破铜镜抬步走台步，暗处的 @秦师傅 看着她，突然开口：“谁教你的？”',
  },
  {
    id: 'part-3',
    title: 'Part3 苦练学艺',
    scene: '城墙根、戏班灶房、雪地练功场',
    text:
      '快速闪过几个蒙太奇镜头：清晨她对着城墙根吊嗓，中午烧火时嘴里还念念有词背着戏文，冬天在雪地里跑圆场。',
  },
  {
    id: 'part-4',
    title: 'Part4 首次登台救场',
    scene: '戏班后台、戏台',
    text:
      '救场的后台，班主急得团团转。@秦师傅 转头看向站在角落的 @柳青禾：“让她上。”鼓点落，她踩着锣声踏上戏台。',
  },
]
