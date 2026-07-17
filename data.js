// =============================================================
// 博主数据文件 —— 改这里就能更新榜单，无需动 index.html
// 字段说明：
//   name/letter/color   头像与昵称
//   status              rec=强烈推荐 / cand=候选 / watch=观察池
//   tagline             一句话定位
//   cats                方向标签（用于筛选）
//   recommend           推荐度 0-100（用于排序，越高越靠前）
//   fan/fanText         粉丝量数值（排序用）/ 显示文字
//   platforms           平台入口 { key: [显示名, 链接] }，链接为空则不可点
//                        key: wechat/douyin/xhs/weibo/github
//   hasCourse           no=无卖课 / yes=有卖课 / unk=未明
//   courseNote          卖课详情（透明标签）
//   bg                  卖家背景
//   scenes              擅长 AI 场景
//   reason              收录理由
//   warn                待核提示
//   verdict             一句话点评
// 数据核验日期：2026-07-17
// =============================================================
window.BLOGGERS = [
{
  name:'法老 Pharaoh', letter:'法', color:'#4f46e5', status:'rec',
  tagline:'把 AI 全流程搬进亚马逊生意的实战派卖家',
  cats:['卖家实操','AI Agent'], recommend:95, fan:13000, fanText:'抖音 1.3万',
  platforms:{wechat:['跨境电商鹰熊汇（分发）',''],douyin:['跨境法老的Ai圈','https://www.douyin.com']},
  hasCourse:'yes', courseNote:'有，且完全公开：麦加圈子 365元/年 + 线下课 6999元 + 线上课10章',
  bg:'美国留学工商管理出身。自称前赛维时代（A股300016.SZ）、泽宝创新亚马逊运营经理与培训讲师；亿级店铺操盘手；现带十几人团队做亚马逊 + 研究AI应用，10年亚马逊经验。（头部大卖从业背景，间接可信）',
  scenes:'9个公开实操案例，覆盖最广：产品开发/市场调研、Listing文案与关键词、视觉设计、视频制作、广告优化、站外推广/红人、售后管理、GPTs智能助理、AI Agent+RPA自动化。',
  reason:'中文跨境圈少数拥有系统化、公开可查的 AI 实操案例体系的卖家博主——头部大卖从业背景、3年+持续输出、完整变现产品线（公开透明）。卖家背景+实操案例最硬的候选人，榜单权重最高。',
  warn:'真实姓名未公开；「亿级操盘」的具体类目/品牌无法独立核实；自称孵化3000+学员。',
  verdict:'卖课信息完全公开，反而是信任加分项。卖家背景+实操案例最硬，适合作为榜单头牌。'
},
{
  name:'Zach的进化笔记', letter:'Z', color:'#0ea5e9', status:'rec',
  tagline:'用 AI 把跨境电商重做一遍 · AI Native 卖家技术派',
  cats:['技术实战','AI Agent'], recommend:88, fan:0, fanText:'GitHub 109★',
  platforms:{wechat:['Zach的进化笔记',''],github:['@zach22-1999','https://github.com/zach22-1999']},
  hasCourse:'no', courseNote:'无。全开源 CC BY-NC-SA + 免费电子书《卖家第二大脑》79页',
  bg:'自述 Amazon seller，专注 AI Native 跨境电商公司搭建。技术产出（领星ERP MCP、Sorftime选品、Listing健康检查）与卖家工作流高度吻合，但店铺/品牌/业绩未公开，无法独立证实。',
  scenes:'Claude Code Skill 工程 · MCP（Sorftime选品 / 领星ERP只读接入）· Agent工作流落地 · 卖家"第二大脑"知识库 · Listing健康检查与选品研究。',
  reason:'细分赛道技术实战派——把 Claude Code Skill + MCP + Agent 工作流真正落到卖家日常运营且全部开源，技术深度明显高于一般"AI跨境"营销号。',
  warn:'真实身份未公开；多平台触点单薄（仅公众号+GitHub）；影响力偏小众。',
  verdict:'技术最实战、无卖课 = 最干净的信任标的，适合作为"专业度天花板"样本。'
},
{
  name:'饼干哥哥AGI', letter:'饼', color:'#16a34a', status:'rec',
  tagline:'让 AI 直接操作亚马逊/Shopify/TikTok 的自动化科技博主',
  cats:['AI Agent','内容营销'], recommend:85, fan:34000, fanText:'微博 3.4万',
  platforms:{wechat:['饼干哥哥AGI',''],weibo:['饼干哥哥AGI','https://weibo.com'],xhs:['矩阵操盘约50号','']},
  hasCourse:'unk', courseNote:'未找到公开价目，部分小红书AI矩阵方案已开源，偏"开源引流+私域转化"',
  bg:'自称10年数据分析师 + 5年跨境出海；任职/合作 NGS（为跨境品牌做Reddit等海外营销的服务方）。无法确认自有品牌/真实店铺——定位是"数据分析师+跨境营销服务方+AI工具博主"。',
  scenes:'AI Agent / n8n / Coze / MCP 自动化 · Claude Code · Amazon Ads 数据打通 · AI生成亚马逊主图辅图 · Shopify AI Toolkit · 小红书+TikTok矩阵自动化 · Reddit Ads 新渠道。',
  reason:'中文圈"AI Agent / n8n / MCP 自动化 × 跨境电商落地"最具代表性博主，差异化在于"让AI直接操作亚马逊/Shopify/TikTok"，区别于纯Listing/选品派。',
  warn:'短板是无公开的自有店铺实战可供核验——榜上必须诚实标注"非自有店铺卖家出身"，否则会被卖家质疑。',
  verdict:'AI Agent赛道代表，但需诚实标注身份（数据分析师+营销服务方）。'
},
{
  name:'硅基妙妙屋', letter:'硅', color:'#db2777', status:'cand',
  tagline:'拆解 Rufus / GEO 算法，让 Listing 被 AI 推荐',
  cats:['技术实战','选品/Listing'], recommend:70, fan:0, fanText:'粉丝量待核',
  platforms:{wechat:['硅基妙妙屋',''],xhs:['疑似存在·待核','']},
  hasCourse:'unk', courseNote:'未找到付费课程/SaaS/带货，公众号偏干货方法论',
  bg:'高度疑似个人博主（第一人称实战文风、个人化命名），与"硅基流动"非同一主体。卖家背景无法确认，但内容专业度高。',
  scenes:'Rufus / Alexa for Shopping 推荐算法逆向 · GEO（生成式引擎优化）实战 · Listing重写与转化诊断。不是泛AI工具测评号。',
  reason:'定位"AI赋能亚马逊"垂直清晰、内容深度高于行业平均、无明显卖课带货倾向、文风个人实战派——符合个人博主画像。',
  warn:'需在微信内核实账号主体（个人 vs 工作室/工具引流号）后再定档；跨平台痕迹极少。',
  verdict:'内容质量过关的候选，核实主体身份后可正式收录。'
},
{
  name:'商海蟹', letter:'商', color:'#ea580c', status:'watch',
  tagline:'把亚马逊运营 SOP 打包成 Claude 本地桌面 Agent',
  cats:['AI Agent','卖家实操'], recommend:50, fan:0, fanText:'极新·全网零背书',
  platforms:{wechat:['商海蟹',''],github:['疑似 @luotwo','https://github.com/luotwo']},
  hasCourse:'yes', courseNote:'有桌面端 Agent 工具（试用档）+ 疑似知识星球，价格未公开',
  bg:'自述"写了十几年代码、做了8年亚马逊"，基于该经验构建选品/广告诊断/Listing42项检查/补货/内容生成的桌面AI Agent。卖家背景无法独立核实。',
  scenes:'选品 · 广告诊断 · Listing 42项结构化检查 · 补货决策 · 内容生成（Claude本地桌面Agent路线）。',
  reason:'产品思路独特（把运营SOP打包成Claude本地Agent桌面端），有差异化技术视角。',
  warn:'极新（最早文章 2026-05-18，全网零外部背书）、商业化产品刚发布、卖家背景无法核实。暂放观察池，待产出更多文章、有真实用户反馈后再评估。',
  verdict:'潜力候选，但当前信息不足以正式收录，建议观察3个月。'
}
];
