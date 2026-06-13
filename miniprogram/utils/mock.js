const navItems = [
  { id: 1, name: '本会简介', icon: '📋', bgColor: '#E8F5E9' },
  { id: 2, name: '党建活动', icon: '🚩', bgColor: '#FFEBEE' },
  { id: 3, name: '军创联盟', icon: '👥', bgColor: '#E3F2FD' },
  { id: 4, name: '会员服务', icon: '✅', bgColor: '#F3E5F5' },
]

const banners = [
  {
    id: 1,
    title: '军创联盟',
    sub: '汇聚退役军人创业力量',
    theme: 'red',
    url: '/pages/alliance/alliance',
  },
  {
    id: 2,
    title: '党建风采',
    sub: '传承红色基因 弘扬党建精神',
    theme: 'party',
    url: '/pages/detail/detail',
  },
  {
    id: 3,
    title: '会员专属名片',
    sub: '展示个人与企业形象',
    theme: 'blue',
    url: '/pages/member-card/member-card',
    btn: '查看详情',
  },
  {
    id: 4,
    title: '欢迎加入',
    sub: '成为会员解锁更多权益',
    theme: 'orange',
    url: '/pages/join/join',
    btn: '查看详情',
  },
]

const activities = [
  {
    id: 1,
    title: '"戎耀APEC·科创领航"退役军人科创企业家高级研修班',
    time: '2026/04/22 17:00 ~ 2026/06/20 00:00',
    count: 41,
    remaining: 79,
    status: 'ongoing',
    bannerTitle: '戎耀 APEC·科创领航',
    bannerSub: '深圳市退役军人科创企业家高级研修班',
    theme: 'dark',
  },
  {
    id: 2,
    title: '"戎耀鹏城，军创未来"创新创业论坛暨2026年新春联谊会',
    time: '2026/01/25 14:00 ~ 2026/01/25 22:00',
    count: 23,
    remaining: 0,
    status: 'ended',
    bannerTitle: '戎耀鹏城，军创未来',
    bannerSub: '创新创业论坛暨2026年新春联谊会',
    theme: 'orange',
  },
  {
    id: 3,
    title: '退役军人就业创业指导讲座',
    time: '2026/05/15 09:00 ~ 2026/05/15 12:00',
    count: 56,
    remaining: 44,
    status: 'ongoing',
    bannerTitle: '就业创业指导',
    bannerSub: '退役军人专场讲座',
    theme: 'dark',
  },
]

const supplyList = [
  {
    id: 1,
    title: '广告设计制作服务',
    type: 'demand',
    industry: '行业要求：广告设计、品牌策划',
    category: '企业服务',
    updatedAt: '2026-04-15',
    likes: 0,
    views: 24,
  },
  {
    id: 2,
    title: '提供跨境电商运营团队',
    type: 'supply',
    industry: '所属行业：跨境电商',
    category: '业务合作',
    updatedAt: '2026-04-12',
    likes: 3,
    views: 56,
  },
  {
    id: 3,
    title: '寻求军创企业投融资对接',
    type: 'demand',
    industry: '所属行业：金融投资',
    category: '投融资',
    updatedAt: '2026-04-10',
    likes: 1,
    views: 38,
  },
  {
    id: 4,
    title: '智能制造产线改造方案',
    type: 'supply',
    industry: '所属行业：智能制造',
    category: '技术服务',
    updatedAt: '2026-04-08',
    likes: 5,
    views: 72,
  },
]

const mapPerson = {
  id: 1,
  name: '宁勇',
  role: '预备会员',
  company: '深圳瑞联通电子有限公司 总经理',
  industry: '跨境电商外贸',
  distance: '2.05km',
  latitude: 22.5431,
  longitude: 114.0579,
}

module.exports = {
  navItems,
  banners,
  activities,
  supplyList,
  mapPerson,
}
