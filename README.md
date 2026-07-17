# 亚马逊AI应用博主榜

人工精选、纯公益的「亚马逊 AI 应用」博主发现榜单，覆盖公众号 / 小红书 / 视频号 / 抖音 / GitHub。
透明收录、不接受付费排名——帮跨境卖家绕开卖课党，直达懂行的博主。

## 文件结构

```
amazon-ai-blogger-board/
├── index.html              # 页面（展示 + 逻辑，一般不用改）
├── data.js                 # ⭐ 博主数据（改这里就更新榜单）
├── 博主详情-样例文案.md     # 首期 3 位博主详情文案
├── 种子博主候选-候选池.csv   # 候选池（A 档已核验，B/C 档待核）
├── PRD-v0.1-一页纸.md       # 产品需求文档
└── README.md               # 本文件
```

## 如何更新榜单

**只改 `data.js` 里的 `window.BLOGGERS` 数组**，保存即可。字段含义见 `data.js` 顶部注释。
常见操作：
- 新增博主：复制一个 `{...}` 对象，改字段
- 下架博主：删掉对应对象
- 调整排序：改 `recommend`（0–100，越高越靠前）
- 改状态：`status` = `rec`(强烈推荐) / `cand`(候选) / `watch`(观察池)

改完本地预览确认无误，再 git push，1 分钟内自动上线。

## 本地预览

任选其一：

```bash
# 方式 A：直接打开（双击 index.html 也可）
open index.html

# 方式 B：起本地服务器（推荐，行为更接近线上）
python3 -m http.server 8765
# 浏览器访问 http://localhost:8765
```

## 部署上线（海外免备案 · 免费 · 推荐）

### 第 1 步：推到 GitHub

```bash
cd /Users/jacky/projects/amazon-ai-blogger-board
git init
git add .
git commit -m "init: 亚马逊AI应用博主榜 首版"
git branch -M main
# 在 github.com 新建空仓库 amazon-ai-blogger-board（不要勾 README），然后：
git remote add origin https://github.com/<你的用户名>/amazon-ai-blogger-board.git
git push -u origin main
```

> 若已装 `gh` 并登录（`gh auth status` 正常），可一键创建并推送：
> `gh repo create amazon-ai-blogger-board --public --source=. --push`

### 第 2 步：连 Vercel（最简单，推荐）

1. 打开 https://vercel.com ，用 GitHub 账号登录
2. **Add New → Project → Import** 你的 `amazon-ai-blogger-board` 仓库
3. Framework Preset 选 **Other**（纯静态，无需配置），直接 **Deploy**
4. 几十秒后拿到公开地址：`https://amazon-ai-blogger-board.vercel.app`（类似）

之后每次 `git push`，Vercel 自动重新部署，1 分钟内生效。

### 备选：Cloudflare Pages

1. https://pages.cloudflare.com → Create a project → Connect to Git
2. 选仓库，Build command 留空，Output directory 填 `.`（或留空），Save and Deploy

## 绑定自己的域名（可选）

- 先买个 `.com` 域名（阿里云/腾讯云/Namecheap，约 ¥80/年）
- 在 Vercel：Project → Settings → Domains → Add，按提示到域名商加一条 CNAME 记录
- Vercel 自动配 HTTPS

先用免费子域名（`xxx.vercel.app`）验证，满意了再绑域名。

## 关于国内访问 / 备案

当前海外免备案方案：当天上线、零成本、个人即可。代价是国内访问偶尔波动、微信内分享可能提示风险、百度 SEO 弱。
**等访谈验证通过、确定长期做、要深耕微信/百度流量时**，再走国内服务器 + ICP 备案（需个体户/公司主体、2–3 周）。那是 Phase 2 的事。

## 更新数据流程（日常）

1. 编辑 `data.js`
2. 本地 `python3 -m http.server 8765` 预览确认
3. `git add . && git commit -m "更新博主数据" && git push`
4. Vercel 自动部署，线上 1 分钟内更新
