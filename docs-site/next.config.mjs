import nextra from 'nextra'

const withNextra = nextra({
  theme: 'nextra-theme-docs',
  themeConfig: './theme.config.jsx'
})

// 문서는 사내 로그인 뒤 https://agent.hecto.co.kr/docs/<사이트>/ 에서 서빙한다.
// agent 저장소의 scripts/pack-docs.sh 가 DOCS_BASE_PATH=/docs/<사이트> 로 빌드해 agent 에 넣는다.
// 로컬 미리보기(npm run dev)는 basePath 없이 / 에서 뜬다.
const basePath = process.env.DOCS_BASE_PATH || undefined

export default withNextra({
  output: 'export',
  images: { unoptimized: true },
  ...(basePath ? { basePath } : {})
})
