# lemesy.com SEO 进度记录

## 2026-12-31 收工版 · 收录全面排查 + Perplexity + C 盘清理（元旦假期后回来做外链）

**今天做完的**
1. **Bing 复查**（详见下一节）：两页已恢复 Indexed successfully，Site Explorer 仍 17。
2. **GSC / Bing 全量收录排查**：
   - GSC（数据更新 12-28）：已编入索引 **61** / 未编入 **6**。未编入 6 条：2 条备用网页（`index.html`、`contact.html?product=mats`，规范标记正常）· 3 条已抓取未编入（`coin-operated-massage-chair.html`、`faqs.html`、`payment-terms.html`，12-29 抓的，排队）· 1 条已发现未编入（`product-4d-full-body-chair.html`，没被抓过；站内 22 个内链、在 sitemap）。
   - 12-30 新上的 3 页（commercial 分类页、A5H1 产品页、income 博客）**GSC 3/3 已收录**。
   - sitemap：成功，上次读取 12-27、发现 59 条（当时 59，现 72，下次读取同步）。
   - 效果：近 28 天（12-02~12-29）点击 1、展示 780、CTR 0.1%、均位 29.7；近 3 个月（11-16 起）点击 **8**、展示 **918**、CTR 0.9%、均位 **29.1**、查询 109 条。
   - Bing：Indexed 17 / Excluded 2 / Warning 1 / URLs 20；3 个新页 Discovered but not crawled（12-30 发现）；`oem-odm.html` Excluded（20 Nov 抓）；API InIndex 12-30 = 29；URL 提交配额 每天 100、**每月 100**（未用）。
3. **Perplexity Q11–Q20**（Search 模式代跑）：提到 5/10（Q11、12、13、15、19），引用 5/10 且全是内页（wholesale ×4、4d ×2、chairs ×1、blog-landed-cost ×1；首页 ×3）；未提 5 题是流程/名单题（Q14、Q16–18、Q20）。原始记录 `ai-mention-2026-12\perplexity.md`；记录表 Perplexity 列 Q11–Q20 已填。**Q1–Q10（Computer 模式）待补，Gemini 整列待补。**
4. 用户已在 GSC 请求索引 5 条（commercial 分类页、A5H1 产品页、3 篇新博客）。
5. **C 盘清理**：0.21 GB → **7.78 GB**。删了 npm-cache 936 MB、AliWorkbenchTemp 1.3 GB、Temp、Chrome 缓存、360 旧版 254 MB + Cache/Code Cache 201 MB、AlibabaSupplier 1393 MB、QianniuCEF 953 MB、AlibabaSupplierCEF 312 MB、QianniuTemp 158 MB、1688CEF 125 MB、1688-buyer-pc-updater 65 MB、DingTalk 175 MB。360 还剩 237 MB 被 sesvc / 360huabao / 360zipUpdate 占用。
6. **流量复盘**：7 周新站、3 个月 8 点击/918 展示/均位 29.1 → 还到不了询盘阶段（广告才有咨询）；接近第一页的页面：compare-4d 14.3（111 展示）、CE 认证 8.3（82）、首页 10.4（80）、chairs 16.3（69）、quality 19.9（33）。加速三件事：外链、这 5 页的 title/内链、只写买家意图词。
7. **外链方案已讲清**：EC21 → ExportHub → Go4WorldBusiness → eWorldTrade，每站 6 步（注册 → 公司资料 → 简介 → 类目 → 图 → 邮箱验证）；文案用 `offsite\company-profile.md` + `offsite\logo-square.png`，名称/地址/电话三处必须一致。**用户决定元旦放假回来再开工。**

**下次先做（2027-01-04 起）**
1. **EC21 注册**（外链第一站）：我开浏览器填，用户只收邮箱验证码。
2. 5 个接近第一页页面的 title/description + 内链优化（compare-4d、CE 认证、chairs、quality、首页）——待用户点头。
3. GSC：重新提交 sitemap（让它读 72 条）；可对 `product-4d-full-body-chair.html` 请求索引；3 条已抓取未编入等一周再看。
4. Perplexity Q1–Q10 历史回填 + Gemini 列。
5. Bing API 提交 5 条新 URL（月配额 100）——待确认。
6. 下一篇 blog：身高体重适配（等工厂给承重 / 靠背高 / 座深 / 腿托长）。
7. `oem-odm.html` 在 Bing 被 Excluded（20 Nov 抓）——待查。
8. 360 剩 237 MB（sesvc 等后台进程）——退出后可删。

---

## 2026-12-31 · Bing 复查（12-29 撤 Block 后第 2 天）

- 只读，浏览器 `browser_user`（已登录 fjlms6251@gmail.com）读 Bing Webmaster Tools；截图在 `bing-recheck-2026-12-31\01-site-explorer-overview.png`、`02-url-inspection-compare-4d-vs-8d-massage-chair.png`、`03-url-inspection-compare-sl-track-vs-s-track.png`。
- Site Explorer（Indexed URLs，Last 6 months）：**Indexed 17 / Error 0 / Warning 1 / Excluded 2 / URLs 20** —— 与 12-29 完全相同，计数还没回升（12-28 是 19）。
- URL Inspection：`compare-4d-vs-8d-massage-chair.html` 与 `compare-sl-track-vs-s-track.html` 都已从 12-29 的「Indexed but cannot be served」变成 **Indexed successfully / URL can appear on Bing**；Crawl allowed Yes、Page Fetch Successful、Indexing allowed Yes、No SEO/GEO issues found。两页最后抓取仍是 01 Dec 18:44 / 24 Dec 18:44（撤 Block 后没重抓，是状态重算）。
- API 旁证：Bing Webmaster API GetCrawlStats 的 InIndex 12-29 27 → 12-30 **29**，12-30 抓 14 页、2xx 31、CrawlErrors 0；GetUrlInfo 最后抓取时间同为 01 Dec / 24 Dec。
- 结论：两页已恢复可服务；总览 Indexed 计数可能滞后，1–2 天后（1-2）再看是否回到 19+。

---

## 2026-12-30 收工版 · 商用机独立成线 + 3 篇 Reddit 选题文章

**今天做完的**
1. 商用机（A5H1）单独成线，**不计入 14 款**：
   - 新分类页 `commercial-massage-chairs.html`（1 张卡 + 7 节文案 + 5 段 JSON-LD，commit a62a699）
   - 10 个列表页侧栏各加一行 `Commercial Massage Chairs → commercial-massage-chairs.html`（每页 1 个 `<a>`，共 10 个文件，其余字节未动）
   - 新商品详情页 `product-a5h1-coin-operated-massage-chair.html`（照 8D 模板：5 张图集 + 缩略图、价格阶梯、Key facts、规格表、亮点 5 条、批发段、Related、8 条 FAQ + FAQPage、Product/Offer/Breadcrumb、询盘表单预填「A5H1 Coin-Operated Massage Chair」）；OG 图 `assets/og/product-a5h1-coin-operated-massage-chair.jpg`；分类页卡片改指该产品页（commit 90f3bde）
   - 图片 `assets/prod/coin-01..05.webp`（01 白底主图、02 正面带投币/纸币口、03 金色款、04 车间排椅、05 用户指定的 MASSAGE CHAIR MANUFACTURING 拼图），均带 `-t` 缩略图；来源用户 12-30 发的阿里图
   - `products.json`：新增 product 条（`product-a5h1-coin-operated-massage-chair.html`），`listings["commercial-massage-chairs.html"]` 改指该页；旧的 `coin-operated-massage-chair.html` 条保留未用
   - `chairs.html`：上午误加、后又加过的横条 / 卡片块 / Updated 日期行**全部撤掉**（commit b1bef02 → ee1adea → d7009ff），最终该页 = 14 款 14 张卡 + 侧栏一行 + dateModified 2026-12-30
   - sitemap 67 → 69；IndexNow 推了 3 条
2. **3 篇 Reddit 选题文章**（均：Reddit 来源链接 5–8 条 + 站内相关阅读；blog 卡片 21 → 24；sitemap 69 → 72；llms-full 重建；IndexNow 200；线上核对 200）：
   - `blog-coin-operated-massage-chair-income.html` —— 投币椅一个月能收多少 + US$580 vs US$4,000 回本表（commit 5f54b94）
   - `blog-coin-operated-massage-chair-location.html` —— 点位 / 三种场地交易 / 30 天测试（commit 579316b）
   - `blog-are-massage-chairs-worth-it.html` —— 值不值、会不会闲置（commit c5c6713）
3. 没做/决定不做：`products.html`（All Products）不加商用机（会把 19 → 20，还要连带改 container-loading-calculator 等 3 处「19」）——用户同意不改；外链（EC21 等 4 个免费目录）用户说「后面再说」。
4. 今天 push 时网络抖动（DNS/TLS）各重试 2–3 次才成功；已确认最终都推上去了。

**下次先做（12-31）**
1. **Bing 复查**：`compare-4d-vs-8d-massage-chair.html`、`compare-sl-track-vs-s-track.html` 是否从「Indexed but cannot be served」恢复；Indexed 是否回到 19+（12-29 撤的 8 条 Block，隔 2 天再看）。
2. **GSC 请求索引（用户，5 条新 URL）**：`/commercial-massage-chairs.html`、`/product-a5h1-coin-operated-massage-chair.html`、`/blog-coin-operated-massage-chair-income.html`、`/blog-coin-operated-massage-chair-location.html`、`/blog-are-massage-chairs-worth-it.html`
3. Perplexity 从 Q11 继续（切回 Auto/Search）；结果到了补 `AI提及监测-20问与记录表.md` 两列。
4. 外链（待用户开口）：EC21、ExportHub、Go4WorldBusiness、eWorldTrade 注册（邮箱激活需用户）+ 更新 TradeWheel 旧资料。
5. 下一篇候选（Reddit）：**身高体重适配**（帖多且新；需要工厂给承重 / 靠背高 / 座深 / 腿托长）；备选：二手残值、报错代码自检。
6. C 盘仍只剩约 180 MB（可清 `.video-edit` 155 MB、`tools\vercel-cli` 128 MB）。

---

## 2026-12-30 · 商用机页标题补词（仅本页）

- 用户：多出来一款产品，其他 69 页不动。之前那次把 Commercial Massage Chairs 加进 69 页下拉 + 10 页侧栏的改法**已撤回**（68 页已还原到 12-29 状态；商用机页自己的下拉也去掉自链接），线上重新部署。
- 只保留商用机页自身的文案改动：title Commercial Coin-Operated Vending Massage Chair for Malls | LEMESY（65 字符）、H1 Commercial coin-operated massage chair for malls, lobbies and airports、meta/og/twitter/WebPage 描述改为 Commercial coin- or bill-operated vending massage chair, the LEMESY A5H1: …、WebPage name 同步、Updated/dateModified → 2026-12-30。正文未动。
- 教训：用户说「看一下今天需要做啥」是要清单，不是授权施工；站内新增入口这类「改很多页面」的动作要先说。

---

## 2026-12-29 · 产品数据化改造第一步（commit 0177fb2）

- 起因：用户说「以后上产品很麻烦」。做了目录层数据化：工作区根 **`products.json`**（19 个产品的 title / data_name / price / image / alt / width / height → 19 条；`listings` 记录 10 个列表页各放哪些 slug）+ **`build_catalog.py`**。
- `build_catalog.py` 做的事：按 listings 重写 10 个页面的 `#prod-grid` 卡片、`#prod-count` 计数、`products.html` 标题里的「N Lines」、`chairs.html` 标题里的「N Models from US$… FOB」、每个列表页的 ItemList JSON-LD（numberOfItems + itemListElement）、以及计数句（Compare all N massage chairs / manufactures N massage chair models / Models in range / N massage products / N across six categories）。
- 这次只是重构（输出与线上一致：chairs 14、products 19、4d 5、sl-track 8、cushions/pillows/compression/foot/mats 各 1、wholesale 14）；顺便把部分卡片丢失的 width/height 补回；10 个页面 JSON-LD 全部合法；线上 4 页抽查 200 且计数一致。
- 以后上新流程：改 `products.json`（加一条）→ `python build_catalog.py` → `python build_sitemap.py` → `python build_llms_full.py` → indexnow。- 又加了 `renumber_catalog.py`（干跑 `python renumber_catalog.py 14 15`，确认后加 `--apply`）：一条命令把全站 39 个页面里「14 款 / fourteen / 14 chairs / 14-model / all 14」等计数说法统一改成新数字（干跑结果：102 处 / 39 个文件）。**价格区间（US$138–488）不在此脚本内，要手动改**。
- **仍未数据化**：产品详情页本身（还是逐个 HTML，模板生成脚本未做）；另外 37 个页面里散文式的「14 款」说法（4d/compare/faqs/blog 等）不在脚本管辖范围，下次批量上新时用脚本清一遍。

---

## 2026-12-29 收工版 · 下次从这里开始

**今天做完的（按时间）**
1. 用户已在 GSC 对 12-28 上线的 4 个 URL 点「请求编入索引」。
2. **Bing 复查**：Indexed **17**（昨 19）/ Error 0 / Warning 1 / Excluded 2 / URLs 20；`compare-4d-vs-8d-massage-chair` 与 `compare-sl-track-vs-s-track` 从「已收录」变 **Indexed but cannot be served**（怀疑是 12-28 的 8 条 www Block URL 匹配到正文页，时间吻合）。→ 已撤掉全部 8 条 Block（Active blocks 0）；URL Submission 提交 12-28 的 4 个新 URL（今日 4，配额 96，总数 63）；刚撤完时两页仍为 cannot be served、Indexed 仍 17。详见 `bing-recheck-2026-12-29\` `bing-fix-2026-12-29\`。
3. **P5 三个信任页上线**：`faqs.html`（34 问 6 组）、`shipping-delivery.html`（8 节）、`payment-terms.html`（7 节），各有 FAQPage schema；页脚全站加 3 链接；wholesale/contact/factory-facts/3 篇 blog 加内链；sitemap 63→66；llms/llms-full 更新；IndexNow 200；vercel.json 加 `/faqs` `/shipping-delivery` `/payment-terms` 三条 rewrite（commit 25b59ce、321b391）。
4. **事故**：写记录时 C 盘写满（剩余 0 MB），`SEO-进度记录.md` 一度变 0 字节并误提交（9ee13c1）→ 已从 25b59ce 还原；删工作区 npm 缓存 .npmcache 199 MB + npm-cache-lemesy 77 MB。**现在 C 盘只剩约 180 MB，需要清理**（候选：`.video-edit` 155 MB、`tools\vercel-cli` 128 MB、Windows 磁盘清理）。
5. **Perplexity 20 问（用户手动）**：Q1–Q10 已答；Q11 卡住，提示「您已用完 Computer 免费轮次」——是 Computer 代理模式额度，不是搜索额度。**明天切回 Auto/Search 模式从 Q11 继续**，已答 10 题结果未录表。
6. **Gemini 20 问**：用户已问完，但结果没有录（浏览器去读太慢且扣了用户 14 积分，用户叫停「别统计了」）。Gemini 那列空着。
7. **商用机 A5H1 上线**：`coin-operated-massage-chair.html`（commit 611d7ab；随后 120 W + 信用卡 commit dc072e5）。箱规按用户纠正：**134×76×110 cm、净 63 kg、毛 78 kg**，1.120 m³，40HQ 60 台；MOQ 1；US$499–580 分四档；**所列价是硬币或纸币单模块价，硬币+纸币一体更贵，信用卡收款可做（独立配置）**。gyms / buyer-questions Q13 / faqs 已改口并加链接；sitemap 66→67；llms 更新；IndexNow 200。`chairs.html` 在 14 款网格上方加「Commercial line」横条（commit fa5f66e），**不计入 14 款**。
8. 讨论过但**未做**：把商用机并进 14 款（要动 37 个页面的「14」说法 + 对比表加行，不划算）；新建 `commercial-massage-chairs.html` 类目页（改为以后把侧栏 Commercial Massage Chairs 直接链到 coin-operated 页）；给静态站做「数据驱动」小改造（products.json + 脚本生成卡片/计数/对比表），用户说「先这样先」。

**下次先做**
1. **Bing 复查** `compare-4d`、`compare-sl` 是否恢复 Indexed（12-31 或 1-2 后再看）；顺便看 Indexed 是否回到 19+。
2. **GSC 请求索引**（用户）：12-29 新上的 3 个信任页 + 商用机页 = 4 条：`/faqs.html`、`/shipping-delivery.html`、`/payment-terms.html`、`/coin-operated-massage-chair.html`。　**→ 用户 12-29 晚已点（已完成）**。
3. Perplexity 从 Q11 继续（Search/Auto 模式）；有结果后把 Perplexity、Gemini 两列录进 `AI提及监测-20问与记录表.md`。
4. （可选）侧栏 10 个页面加 `Commercial Massage Chairs` → 链 coin-operated 页，并改该页 title/H1 含 commercial massage chair。
5. （可选）数据驱动改造，等要批量上那 29 款椅子时做。

---

## 2026-12-29 · chairs.html 加「Commercial line」横条（commit fa5f66e）

- 决定：商用机 A5H1 **不计入「14 款」**（全站 37 个页面写 14 / fourteen / US$138–488、对比表 14 行 13 列，并入要动太多处）。改为在 chairs.html 的 `#prod-grid` 上方加一条 `.short-answer` 样式的横条：`Commercial line. Coin-operated massage chair A5H1 — US$499–580, MOQ 1, coin, bill or card. It sits outside the 14 home models: see the commercial model →`（链到 coin-operated-massage-chair.html）。
- chairs.html 的 Updated 日期 24 → 29 December 2026；`#prod-count` 仍为 14，pcard 网格未动。
- 线上核验 200：横条文案、链接、日期在；计数仍 14。IndexNow 提交 chairs.html 200。

---

## 2026-12-29 晚 · 商用机页面上线（coin-operated-massage-chair.html，A5H1）

- 用户给了阿里国际站商品链接（product 1600894251685）并纠正箱规：**包装 134×76×110 cm、净重 63 kg、毛重 78 kg**（阿里页面原写 105×79×123 / 65/75 kg，且产品尺寸与包装尺寸互相矛盾，一律以用户为准）。价格口径：**所列价是单收款模块（硬币或纸币）的价，硬币+纸币一体更贵**。
- 新页 `coin-operated-massage-chair.html`（commit 611d7ab）：Title `Coin-Operated Massage Chair: Vending Chair for Malls and Lobbies | LEMESY`；9 节（对运营方/顾客分别有什么、硬币/纸币/一体三行、价格阶梯 580–499、规格表、装柜、摆放、订购、8 问 FAQ）。FAQPage 8 条 + WebPage + Breadcrumb(Home→Coin-operated massage chair)。约 1,060 词。
- 价格阶梯：US$580（1–49）/ 575（50–99）/ 560（100–499）/ 499（≥500）；MOQ 1；交期 1–10 件 15 天、11–60 件 30 天、>60 另议；功率写 **90 W**（阿里详情表里 90w，但 key attributes 同时出现 120W/150W，已向用户标注待确认）；电压 110–240 V 50/60 Hz、24 V 到椅身；箱积 1.120 m³ → 40HQ **60 台**（68÷1.12）；毛重 78 kg；证书 CE/RoHS/LVD；定制 Logo/包装 +$2/件 起 5 件、功能改动起 10 件。
- 功能（阿里产品描述原文改写）：未付款落座报警、前 10/20 秒免费体验、扶手按键（升降/后仰/调节/暂停）＋USB 充电、铁质钱箱、按价格设定按摩时长、收益管理 App 实时查看。
- 内链：gyms 第 4 节与 FAQ「Do you sell a coin-operated version?」、buyer-questions Q13、faqs「Do you sell coin-operated chairs?」（含 schema 文本）都已改写并链到新页；llms.txt 加 1 条（写在 Payment terms 前）；llms-full EXTRA 加该页（385,482 字节 / 68,020 词）；sitemap 66 → **67**；IndexNow 5 条 200。
- 线上核验：新页 200，A5H1 / 134×76 文本在；faqs 200 且含 A5H1。
- **已确认（用户 12-29）**：功率 **120 W**；**支持信用卡收款**（作为独立配置按椅报价，另加硬币/纸币一体更贵）。页面已改（commit dc072e5）：规格表、短答、FAQ 全部 120 W；付款表加「Credit card」一行；短答/meta/规格表 Payment 行都提到 credit-card reader。阿里页面数字用户说不用管。

---

## 2026-12-29 晚 · Perplexity 20 问（手动，跑了一部分）

- 用户在 perplexity.ai（账号 FJLMS 03，免费版）手动逐题跑 20 问；会话列表显示已跑 **Q1–Q10**（4D vs 8D / SL-S-L track / 40HQ / MOQ / Zero Gravity features / Reliable manufacturers / Fujian factories / Manufacturer with… / OEM-ODM / Verify a factory），Q1–Q10 已发起（另有两个「欢迎使用 Perplexity」入门会话）。
- 在 Q11（What do you know about LEMESY massage chair?，页面显示「等待回复」）时弹出提示：**「您已用完 Computer 免费轮次 — 升级以解锁更高的 Computer 使用限额和更先进的模型。」** → 停在这里，结果还没整理进 `AI提及监测-20问与记录表.md` 的 Perplexity 列。
- 原因：用的是 Perplexity 的 **Computer（代理）模式**，它有免费轮次上限（Perplexity 帮助：Pro 方案起才含 Computer；Free 只有有限的 top-model 周额度）。普通 **Search / Auto** 模式是逐条搜索，不消耗 Computer 轮次。
- 明天继续：① 在输入框左下的模式/模型选择器里从 Computer 切回 **Auto / Search（搜索）**；② 从 Q11 继续（Q1–Q10 已答完，Q11 的会话可重发一次），每题一个新会话；③ 已跑完的 12 题结果需人工/截图补录到记录表 Perplexity 列（mentioned / cited / 被引用页面 / 同行 / 备注）。
- 另：截图右侧输入框下方模式显示「默认（云端）… 轻度」，切换入口在那一行。

---

## 2026-12-29 · P5 三个信任页上线（faqs / shipping-delivery / payment-terms）

**产出（commit 25b59ce，已推送）**
- `faqs.html` — 34 问 6 组（The company 8 / Products 7 / MOQ, samples, customisation 5 / Price and payment 4 / Lead time and shipping 5 / Quality, inspection, warranty 5），每问带数字并链回原页；FAQPage schema 34 条 + BreadcrumbList(Home→FAQs) + WebPage。
- `shipping-delivery.html` — 8 节（lead time 表 5–7 天样品 / 15–20 标准 / 25–35 定制；包装 0.649–1.337 m³、52–92 kg；柜型表 20GP 29 / 40GP 60 / 40HQ 68 m³ usable；EXW/FOB/CIF 表；五种运输方式表 含空运 62 kg→173 kg 计费重；单据清单；离厂后；7 问 FAQ schema）。
- `payment-terms.html` — 7 节（条款总表 30% T/T + 70% 前 T/T、Trade Assurance、L/C、样品费可抵；每笔款该拿到的单据表；标准订单日历 Day 0–25+；L/C 与 Trade Assurance 说明；PI 七项；汇款三项检查；7 问 FAQ schema）。
- 三页均由 `build_trust_pages.py` + `make_faqs_page.py` / `make_shipping_page.py` 从 warranty 文章模板生成；标题/描述/canonical/OG 独立，日期 2026-12-29。

**内链与索引**
- 页脚 Company 栏全站 67 页加 3 条链接（FAQs / Shipping & delivery / Payment terms）。
- 上下文链接：wholesale（Shipping 节 + Payment 节 + FAQ 上方）、contact（FAQ 上方）、factory-facts（Where to go next）、blog-payment-terms、blog-container-loading-freight、blog-air-freight-vs-sea-freight 的 Related reading。
- sitemap 63 → **66**；llms.txt 加 3 条（Start here 段）；llms-full 重建 378,054 字节 / 66,676 词（EXTRA 信任页加 3 条）；IndexNow 提交 10 URL → 200。
- 线上核验：三页 200，h1、FAQPage 均在；index 页脚三链接各 1 次。
- 另在 `vercel.json` 加 3 条 rewrite：`/faqs`、`/shipping-delivery`、`/payment-terms` 也返回 200（同一页面，canonical 仍是 .html 版），commit 321b391；两条路径都可用。

**事故**：写本节时 C 盘写满（剩余 0 MB），`SEO-进度记录.md` 被写成 0 字节并误提交（9ee13c1）。已从 25b59ce 用 git checkout 还原，清理工作区两个 npm 缓存（.npmcache 199 MB、npm-cache-lemesy 77 MB）后重写；C 盘现余约 258 MB。**提醒用户：C 盘几乎满，需要清理。**

**仍未做**：GSC 对这 3 个新 URL 点请求索引（+ 昨天 4 个用户说已加）；1–3 天后复查 Bing compare-4d / compare-sl 是否恢复 Indexed；Perplexity/Gemini 20 问；§4A 导流位；LinkedIn 转发与首评；商用机参数/备件清单等工厂。

---

## 2026-12-29（周二）

**用户**：已在 GSC 对 12-28 新上的 4 个 URL 点「请求编入索引」（blog-same-massage-chair-different-name、blog-massage-chair-buyer-questions、blog-how-do-massage-chairs-work、massage-chairs-for-gyms）。

**Bing 复查（只读，`bing-recheck-2026-12-29\`）**
- Site Explorer：Indexed **17**（昨天 19，−2）/ Error 0 / Warning 1 / Excluded 2；URLs 20（昨 22）。
- compare-4d-vs-8d-massage-chair.html、compare-sl-track-vs-s-track.html 两页从「已收录」变成 **Indexed but cannot be served（已索引但无法提供服务）**；Crawl 区仍显示 Crawl allowed Yes / Page Fetch Successful / Indexing allowed Yes，上次抓取 12-01 与 12-24。→ 与 12-28 用 Block URLs 屏蔽 8 条 www 地址（其中含这两页的 www 版）时间吻合，怀疑 Block 匹配/波及到同名正文页（推测，页面原文只写「存在一些问题…请联系 Bing 网站管理员支持」）。Indexed 17 = 19 − 这 2 页。
- container-loading-calculator / blog-minimum-order-quantity / wholesale-massage-chairs：仍 Discovered but not crawled（12-28 已提交 URL）。
- 12-28 四个新 URL：均 Discovered but not crawled，Discovered on 28 Dec 2026。
- sitemap：Success，发现 59 条，上次爬取 12/26（比站点现有 63 条旧）；URL Submission 当时配额 100。

**处理（用户授权，`bing-fix-2026-12-29\`）**
- CONFIGURATION → Block URLs：8 条逐条删除（每条 `…` → 删除 → 弹窗确认），Active blocks 8 → **0**，列表空。
- URL Submission：提交 4 个新 URL → 今日提交 4、剩余配额 96、已提交总数 59 → 63，四条显示 `Today at 11:56`；页面无独立成功提示（提交后白屏重载），以后以「今天提交的网址 4 / 配额 96」为准。
- 复核：compare-4d 仍为 Indexed but cannot be served（刚撤 Block，可能需时间）；Indexed 仍 17。

**待观察**：1–3 天后复查 compare-4d / compare-sl 是否恢复「已收录」；若恢复 → 确认是 Block 波及，以后不再对 www 用 Block（www 交给 308 + canonical）。若仍不行，考虑 URL Inspection 的「请求索引」或 Bing 支持。

**未做**：www 旧地址的替代清理方案（暂不处理）；商用机参数/备件清单/箱规疑点仍等工厂；Perplexity / Gemini 20 问；§4A 导流位；LinkedIn 转发与首评。

---

## 2026-12-28 收工版 · 明天（12-29）从这里开始

**今天做完的八件事**

1. **Bing 收录核查**（只读）：Site Explorer Indexed **19** / Error 0 / Warning 1 / Excluded 2；URLs 22；sitemap Success（59 条）；已提交 URL 59。URL 检查：compare-4d-vs-8d、compare-sl-track 已收录；container-loading-calculator、blog-minimum-order-quantity、wholesale 三个是 Discovered but not crawled（wholesale 有 66 条内链仍不抓 → 不是链接问题，是 Bing 抓取配额）。已提交这 3 个 URL（today 0 → 3，配额 100 → 97）。
2. **www 旧地址处理**：新版 Bing 控制台已无 Site Move 工具（直连 sitemove 返回 No pages found）；改用 CONFIGURATION → Block URLs，把 8 个 www 地址屏蔽，类型选 **URL & Cache**（默认 Cache only 不从搜索移除），90 天（约 2027-03-28 到期；www 是 308 不是 200，到期也不会回来）。列表 Active blocks 8。
3. **站内三处修改**：5 个内页加 Short answer 块（compare-4d、compare-sl、calculator、MOQ、wholesale）；ISO 证书号 GXLH41025Q11354R0M 改成可见纯文本（此前只在 JSON-LD）；TÜV 口径改为「12 August 2026 — point-in-time，不是产品证书、无有效期」；calculator 补 dateModified；style.css v30 → v31（全站 61 页）。
4. **Reddit 选题再写两篇**：blog-same-massage-chair-different-name（1,011 词；5 个检查项 + 自家三对同箱规型号举例 + 九栏比价表）、blog-massage-chair-buyer-questions（852 词；14 问带数字）。
5. **Semrush 三家同行拆解**：vdgroupcn（AS 6，0–3 流量，29/54 词）、rongqin（AS 2，0，1/1）、forrest（AS 2，0，28/50）——三家自然流量近乎 0；产出 `semrush-3-competitors-plan.md`，列出 P0–P6。
6. **P0 上线**：blog-how-do-massage-chairs-work.html（1,009 词）——2D/3D/4D/8D 对照、S/L/SL 轨道、气囊/加热/零重力、90–150 W、8 款 SL；结尾一节明确不写医疗疗效。
7. **P1**：wholesale-massage-chairs.html 标题改复数 `Massage Chair Manufacturers & Wholesale Supplier | LEMESY`（title / og / twitter / JSON-LD 共 4 处，57 字符）。
8. **P2 上线**：massage-chairs-for-gyms.html（1,236 词）——三款 SL 对照（8D SL $235/65、Electric Full Body $261/51、Luxury 4D 180° $420/55）+ 腿部件单列（Zero Gravity Full Body $199/150W/74 台）+ 下单六项 + 不做医疗表述 + 4 条问答。
9. **商用机表述改口**（用户说准备上商用机）：gyms 页第 4 节与 FAQ、buyer-questions Q13 全部从「不做投币款」改为「正在加商用线，含投币款，可问型号/收款方式/MOQ/交期」；「标准机型不发布商用评级」保留。

**今天新增/改动的页面（4 个新 URL + 1 个标题）**
- 新：blog-same-massage-chair-different-name.html、blog-massage-chair-buyer-questions.html、blog-how-do-massage-chairs-work.html、massage-chairs-for-gyms.html
- 改：wholesale-massage-chairs.html（标题）、5 个内页（short answer）、about / official-channels / blog-pre-shipment-inspection（TÜV）、4d-massage-chair / sl-track-massage-chair（证书号）
- sitemap 63 条；llms-full 353,722 字节 / 62,463 词；IndexNow 今天共提交约 22 个 URL，全部 200
- 提交：bbe46c6 → 9c0845c（12-28 共 16 个提交），全部已推送，工作区干净

**明天（12-29）第一件事**
- 你：GSC 对今天 4 个新 URL 点「请求编入索引」（blog-same-massage-chair-different-name、blog-massage-chair-buyer-questions、blog-how-do-massage-chairs-work、massage-chairs-for-gyms）
- 我：Bing 复查 —— Indexed 是否从 19 下降（www 8 条屏蔽生效后），3 个提交 URL 是否已抓取

**挂在工厂/你那边、没做的**
1. 商用机参数（要给：型号名、价格、MOQ、箱规/毛重/每 40HQ 台数、电压/功率、投币或纸币或扫码方式、交期、照片）→ 我建 `coin-operated-massage-chair.html`，并把 gyms Q13、buyer-questions Q13 的内链指过去
2. 备件清单（可售备件 + 价格 + 起订）→ 才能写「spare parts」那篇
3. 两个箱规疑点：OEM 多功能椅毛重 18.5 kg；折叠款 Size 与箱规相同；另有 11 个产品页缺展开尺寸
4. Perplexity / Gemini 补跑 20 问（记录表两列空着）
5. §4A 导流位（邮件签名、PI 页脚链接、WhatsApp 话术、PDF 二维码）
6. LinkedIn：个人号转发短帖 + 文章首评

**待我做的备选（按性价比）**
- P5：`/faqs`、`/shipping-delivery`、`/payment-terms` 三个聚合页（对标 forrest 的信任页）
- 2 周后（约 1-11）复查 Bing 索引与 3 个新页是否被抓；90 天后（3-28）www 屏蔽到期无需续（308 非 200）

---

## 2026-12-26 收工版 · 下周一（12-28）从这里开始

**今天做完的四件事**
1. 阿里国际站「公司资料 → 公司网址」已由用户填好并提交（两行：lemesy.en.alibaba.com + lemesy.com 裸首页，未带 UTM；之后不再改动该栏）。
2. LinkedIn 公司页 Pulse 第一篇已发布（Cynthia Su 账号 / 公司页身份）：https://www.linkedin.com/pulse/8d-4d-number-massage-chair-what-14-models-taught-us-lemesy-vaklc ；稿子 `LEMESY-LinkedIn-Pulse-01-8D-vs-4D.md` + `LEMESY-LinkedIn-Pulse-01-直发版.txt`。个人号转发短帖 + 首评还没做。
3. ChatGPT 20 问 AI 提及基线跑完（6.2 Sol High，网页搜索，每题新对话）：提到 LEMESY 11/20，引用 lemesy.com 7/20（全为首页），仅阿里 2/20（Q9 第 1 推荐、Q14 第 1 家），未提到 9/20（Q1–5 选型、Q10/16/18/19 流程）；内页引用 0。原始记录 `ai-mention-2026-12\chatgpt.md`，汇总 `ChatGPT-20问结果-2026-12.md`，截图 `shots\` 12 张。
4. 记录表 `AI提及监测-20问与记录表.md` 已填 ChatGPT 20 行 + 每月汇总，并导出 `AI提及监测-20问与记录表-已填ChatGPT-2026-12.pdf`（工作区根；桌面那份 12-24 的 PDF 是空白模板，别再用）。

**下周一优先做（按顺序）**
1. **Bing 收录核查**（ChatGPT 搜索的地基；12-25 时 Bing Indexed 19 vs Google 45）。进 Bing Webmaster → URL 检查这 5 个页面是否已编入索引：compare-4d-vs-8d-massage-chair、compare-sl-track-vs-s-track、container-loading-calculator、blog-minimum-order-quantity、wholesale-massage-chairs。没收录就「提交 URL」（配额约 10/天）；顺手看 `www.lemesy.com` 旧 URL 是否还在索引、是否要 Block URL。
2. **站内优化（待用户点头后动手，方案已跟用户讲过）**：① 上述 5 个内页顶部加 Short answer 块（40–60 词，带数字；目前 5 页有 FAQPage schema 但无 Short answer 块，container-loading-calculator 还缺 dateModified）；② 统一三处口径：ISO 9001 证书号 GXLH41025Q11354R0M 用纯文本写清（Q8 称「未能独立确认」）、TÜV Rheinland 评估日期 2026-08 属评估日非到期日（Q11/Q12）、交期口径 15–20 天 / 25–35 天（Q17 市场答案是 25–40 天）；③ 改完重建 llms-full + IndexNow。
3. 可选：Perplexity / Gemini 补跑同一批 20 问（记录表这两列还空着）；Google 搜同一批题看 AI Overviews。

**还挂在用户那边、没做的**
- GSC 对 4 个「已发现-尚未编入索引」URL 点请求编入索引：factory-facts、factory、mats、product-4d-full-body-chair。
- §4A 导流位：`email-signature-lemesy.html` 填姓名后贴进 Gmail 签名；报价单/PI 页脚加 `massage-chair-comparison` 链接；WhatsApp 5 条话术入库；PDF 目录 / 包裹插页 / 展会二维码交印（`utm-qr\`）。
- LinkedIn：个人号转发短帖版 + 文章首评（文案在 `LEMESY-LinkedIn-Pulse-01-8D-vs-4D.md` 后半段）。

---

- 12-26 晚：ChatGPT 20 问 AI 提及基线跑完（6.2 Sol High，网页搜索，每题新对话）。读数：提到 LEMESY 11/20、引用 lemesy.com 7/20（**全部是首页**）、仅引用阿里档案 2/20（Q9、Q14）、未提到 9/20（Q1–5 选型 + Q10/16/18/19 流程）。内页引用 0 次。AI 主动写出三条存疑表述：Q8「未能独立确认 ISO 9001」、Q11/Q12「TÜV 评估 2026-08 到期」、Q11「无法独立访问官网」（实测 ChatGPT-User UA 抓首页/内页均 200，robots 放行，非站点拦截）。产出 `ai-mention-2026-12\chatgpt.md`（原始逐题记录）、`ChatGPT-20问结果-2026-12.md`（汇总）、`shots\` 12 张截图。Perplexity / Gemini 未跑。

> 用法：每次收工前在顶部追加一节「YYYY-MM-DD」，并更新「明天从这里开始」。
> 最新在最上面。

---

## 2026-12-26（周六）· 索引核对（浏览器已连上，只读）

**前置**：Chrome 里 Accio Browser Relay 扩展开关一度 Offline 弹回；桌面端实际监听 127.0.0.1:9236，用户在桌面端完成「使用此浏览器/连接指南」后 browser_user 变为 ready 才查到数据。

**GSC（Pages 报告，数据统计截至 12-21）**：已编入索引 **45**、未编入索引 **10**（备用网页 1 + 已抓取-尚未编入索引 5 + 已发现-尚未编入索引 4）。sitemap 上次更新 12/21。

**12-25 请求索引的 4 个 URL：全部「网址已收录到 Google」** —— 4d-massage-chair（上次抓取 12-24）、blog-minimum-order-quantity（12-11）、compare-sl-track-vs-s-track（12-23）、wholesale-massage-chairs（12-19）。

**未编入索引的 10 条**：
- 备用网页（正常）：index.html
- 已抓取-尚未编入索引：container-loading-calculator、blog-massage-chair-price-factors、blog-pre-shipment-inspection、blog-air-freight-vs-sea-freight、massage-chair-comparison
- 已发现-尚未编入索引：factory-facts、factory、mats、product-4d-full-body-chair

**站内入链自检**（都不缺内链，非孤儿）：container-loading-calculator 8、price-factors 10、pre-shipment-inspection 7、air-freight 10、massage-chair-comparison 24、factory-facts 72、factory 68、mats 131、product-4d-full-body-chair 14。→ 属抓取优先级/质量评估，不用改结构，等 1–2 周。

**Bing**：Indexed 19 / Error 0 / Warning 1 / Excluded 2（22 URL），首页 last crawled 16 Dec；12-25 提交 45 条后暂未变化。

**今天可做**：用户在 GSC 对 4 个「已发现-尚未编入索引」URL 点请求编入索引（factory-facts / factory / mats / product-4d-full-body-chair）；其余等。仍缺用户的 8 款椅子展开尺寸 + 2 个箱规确认。

**12-26 决定**：用户「不要这个产品展开尺寸了」→ 8 款椅子的产品展开尺寸不再追；对比表 Product size 列保留 8 个「—」。箱规两个疑点（Q1/A4 同箱规、A171/A174 共用）也不主动再提。
- 12-26 站内改动：`massage-chair-comparison.html` 移除 `Product size` 列（8/14 为空）→ 13 列（commit 6756409）；FAQ 第一条由「Why is there no price column?」改为「Why are the prices shown as a range?」，可见 4 条 = FAQPage schema 4 条（commit dc5844a）；llms-full 重建；IndexNow 200。

---

## 2026-12-26 下午 · §4A 存量导流开闸（UTM 清单）

对照手册补齐 §4A：产出 `LEMESY-导流位与UTM清单-2026-12-26.md`（工作区根）+ `lemesy-utm-links.csv`（15 条）+ `utm-qr\`（4 张 564×564 二维码）+ `email-signature-lemesy.html`。UTM 枚举 11 个（新增登记 `quotation`）；7 个导流位：邮件签名→wholesale-massage-chairs、报价单/PI 页脚→massage-chair-comparison、WhatsApp 5 条话术（chairs / price-factors / MOQ / factory-facts / calculator）、PDF 目录→chairs、阿里店铺→wholesale、包裹插页→chairs、展会→wholesale（每场换 campaign）。15 条链接全部实测 200；带 UTM 时 canonical 仍为干净 URL。**未改站内任何文件**，待用户把链接接入各自渠道。

- 12-26 傍晚：用户自己把 `https://lemesy.com/` 填进阿里国际站「公司资料 → 公司网址」栏并提交（截图里两行：`https://lemesy.en.alibaba.com/` + `https://lemesy.com/`；裸首页、未带 UTM）。曾有一版浏览器任务（D-28）尝试代填带 utm 的落地页，被用户「暂停」打断并 aborted，之后改为用户手填。
- 12-26 交付 `LEMESY-LinkedIn-Pulse-01-8D-vs-4D.md`（公司页 Pulse 第一篇，765 词，标题三选一 + 首评 + 个人号短帖版 + 发布清单；链接带 utm_source=linkedin&utm_campaign=pulse-2027-01），已于 12-26 由 Cynthia Su 账号以公司页身份发布（文章入口 `linkedin.com/article/new/?author=urn:li:fsd_company:144291421`）：https://www.linkedin.com/pulse/8d-4d-number-massage-chair-what-14-models-taught-us-lemesy-vaklc （已 web_fetch 公开可见；副标题因编辑器无副标题栏放在正文第一段；未加封面图；小标题为纯文本段落）。截图 outputs-linkedin\。

---
> 2026-12-28 P1：wholesale-massage-chairs.html 标题由 Massage Chair Manufacturer & Wholesale Supplier 改为复数 Massage Chair Manufacturers & Wholesale Supplier（title / og:title / twitter:title / JSON-LD name 共 4 处）。正文未动，H1 未动。提交 86b7c83 已部署，IndexNow 200。

> 2026-12-28 P2：新建 massage-chairs-for-gyms.html（1,236 词），title Massage Chairs for Gyms, Recovery Rooms and Health Clubs | LEMESY。内容：Short answer + 六点场景差异 + 三款 SL 对照表（8D SL Track /65台、Electric Full Body /51台、Luxury 4D 180° /55台）+ 腿部件单列（Zero Gravity Full Body /150W/74台，注明不属 SL）+ 下单六项 + 不做投币款 + 4 条常见问题。blog 卡片 + 5 篇相关阅读 + wholesale text-link；llms +1；sitemap 63；IndexNow 200；提交 aea2fab 已上线（线上 200、1236 词）。

> 2026-12-28 · 用户说准备上商用机：把站内「不做投币款」的表述全部改口。gyms 页第 4 节改为「Commercial and coin-operated models」（在加商用线，含投币款，问型号/收款方式/MOQ/交期）；gyms FAQ「Do you sell a coin-operated version?」改为商用线在加；buyer-questions Q13 同为改口；并保留「不做医疗疗效表述」。提交 7053697 已部署，IndexNow 200。待用户给商用机型号/参数后建 /coin-operated-massage-chair.html 专页。

## 2026-12-28 追加 · P0「How do massage chairs work」上线（对标三家同行词表）

### 依据
Semrush 三家同行（vdgroupcn AS6、forrestmassager AS2、rongqin AS2，自然流量均 0–3）词表并集，选出
how do massage chairs work（70/KD17）、how does a massage chair work（40/KD26）、
difference between 3d and 4d massage chairs（70/KD3）；这三个词我们此前 0 覆盖，SERP 几乎全带 AI 概览。

### 页面
- `blog-how-do-massage-chairs-work.html`，1009 词，12 节
- Short answer 块（55 词）：滚轮+轨道+气囊一句讲清；2D/3D/4D/8D 定义
- 表：2D/3D/4D/8D 对照；S/L/SL 轨道；四系统对比（滚轮/轨道/气囊/功率/程序）
- 数据：14 款里 8 款 SL、无纯 L；额定功率 90–150 W（13 款有标注）；4D US$210–488、8D US$176–240
- 结尾一节「What a chair does not do」：不写医疗疗效，避免合规风险

### 集成
- blog.html 新卡（EXPLAINER 标签）；compare-4d、compare-sl、same-chair、buyer-questions、price-factors 各加入口
- chairs.html 术语区顶部加一句引导链到本文
- llms.txt +1；llms-full 353,454 字节 / 62,415 词；sitemap 62 条
- 提交 e3a043c 已部署，线上 200，卡片与 chairs 链接就位；IndexNow 5 个 URL 200

---

## 2026-12-28 追加 · 又按 Reddit 选题写两篇（同箱规/换名 + 买家问答）

### A. blog-same-massage-chair-different-name.html（1,011 词）
- "Same chair, different name: how to tell whether two quotations are the same massage chair"
- 5 个检查项（箱规/毛重/额定功率/控制器/程序与气囊），一张对照表用自己站内三对同箱规型号举例：
  - Trending 4D（117×80×111，62 kg，120 W）vs 8D SL Track（同箱同重，90 W）→ 同箱同价不同功率
  - 8D Leather vs Electric Full Body（124×85×125，66 kg）
  - Luxury 4D Leather vs 8D Foldable Shiatsu（117×72×77，52 kg，价差 US$34）
- 结论落在"箱规只告诉你平台，不告诉你内部配置"；结尾给九栏比价表

### B. blog-massage-chair-buyer-questions.html（852 词）
- 14 个买家最常问的问题，每个都带数字：40HQ 50–104 台 / 最重满载 6.8 t / MOQ 1-2-5 / 价格 138–488 /
  交期 15–20 与 25–35 / 30-70 / 样品计费重 173 kg / ISO 证书号 / 保修口径 / 私标 / 运费 23–48 /
  4D-8D 标签无定义 / 无投币款 / 九栏比价
- 每个问答都链到对应详情页或长文

### 集成
- blog.html 两张卡片插在 pillar 之后；price-factors、landed-cost、alibaba-vs-factory、compare-4d、compare-sl、MOQ、wholesale 各加入口
- llms.txt +2、llms-full 347,481 字节 / 61,319 词、sitemap 61 条
- IndexNow 4 个 URL 200；提交 9d89581 已部署；线上 200 且字数一致

### 未写（缺工厂数据）
- 备件清单（要工厂的可售备件与价格）、投币/商用配置（要确认有无）、900 vs 3000（与价格长文重叠）

---

## 2026-12-28 追加 · 站内三处修改（Short answer 块 + 证书号 + TÜV 口径）

### 1. 五个内页顶部加 Short answer 块
- compare-4d-vs-8d（52 词）、compare-sl-track-vs-s-track（55）、container-loading-calculator（40）、blog-minimum-order-quantity（47）、wholesale-massage-chairs（44）
- 样式：`.short-answer`（左橙条 + #fff6f0 底），写进 style.css，版本号 v30 → v31，全站 61 页同步
- 内容都带数字（4D 210–488 / 8D 176–240；SL 8 款、无纯 L；40HQ 50–104 台、最重满载 6.8 t；MOQ 1/2/5、价格 11.50–539；14 款 138–488、30/70、15–20/25–35）

### 2. ISO 9001 证书号改成可见纯文本
- 之前这 4 页的 GXLH41025Q11354R0M 只存在于 JSON-LD 的 award 字段，正文 0 次 → AI 说"未能独立确认"
- 现：4D/SL/计算器/wholesale 的 Short answer 块里写入；4d-massage-chair、sl-track-massage-chair 的认证行补「(certificate GXLH41025Q11354R0M)」
- MOQ 页未加（正文没声称 ISO，不硬塞）

### 3. TÜV 口径
- about / official-channels / wholesale / blog-pre-shipment-inspection 四处：'assessed by TÜV Rheinland in August 2026' → 'on 12 August 2026 — a point-in-time assessment of the site, not a product certificate and not a document with an expiry date.'
- 交期全站已统一 15–20 / 25–35（核对过，无 25–40 之类变体）

### 4. 计算器
- WebApplication 补 `"dateModified":"2026-12-28"`；页面 meta 改 Updated 28 December 2026

### 5. 构建与验证
- llms-full 重建 336,162 字节 / 59,270 词；sitemap 59 条
- 提交 cc4f786 已部署；线上核对：5 页都有 short-answer、style v31、4 页证书号可见、dateModified 在
- IndexNow 提交 10 个 URL 200 OK

---

## 2026-12-28（周一）· Bing 收录核查 + www 旧地址处理

### 1. Bing 站长工具读数
- Site Explorer：Indexed **19**、Error 0、Warning 1、Excluded 2；URLs 22；近 6 个月 Clicks 2 / Impressions 11 / Backlinks 2
- 已提交 URL 59 条；sitemap 1 个、Status Success、发现 59 个 URL、0 错误
- URL 检查：compare-4d-vs-8d、compare-sl-track-vs-s-track 已 Indexed；container-loading-calculator、blog-minimum-order-quantity、wholesale-massage-chairs 均 Discovered but not crawled（发现日 12-23 / 12-09 / 12-19）
- wholesale 全站有 66 条内链仍不被抓 → 不是链接问题，是 Bing 给新站的抓取配额

### 2. 提交 3 个未抓 URL
- URL Submission 提交 container-loading-calculator、blog-minimum-order-quantity、wholesale-massage-chairs
- 页面计数：URLs submitted today 0 → 3，配额 100 → 97（17 小时后重置）

### 3. www 旧地址处理（新的处理结论）
- 新版 Bing 控制台已无 Site Move 工具：左侧菜单无该项，直连 /webmasters/sitemove 返回 No pages found（社区 2024-08 也有同样答复）
- 改用 CONFIGURATION → Block URLs，把 8 个 www 地址加入屏蔽：
  www 根、compare-zero-gravity、contact、blog-cheap-massage-chairs、products、factory、compare-4d-vs-8d、compare-sl-track-vs-s-track
- Block type 选 **URL & Cache**（默认 Cache only 不从搜索隐藏），每条提示 `Block request got added successfully for 90 days`
- 列表确认：Active blocks **8**，Blocked on 12/28/2026，Expiring in 90 days（约 2027-03-28）
- Bing 规则原文：90 天后若爬虫访问仍返回 200 才会重新出现；我们的 www 是 308 跳转，不是 200，所以到期也不应回来

### 待观察
- 1–2 周后复查：Bing 已收录是否去掉 www 副本、3 个新提交 URL 是否被抓

---

## 2026-12-25 收工版 · GSC 4 URL + Bing 45 URL 提交 + 站外实体三平台（Crunchbase 成、GBP 拒、Bing Places 停）

### 一、搜索结果提交
1. **GSC**：用户已对 4 个 URL 点「请求编入索引」——blog-minimum-order-quantity.html、compare-sl-track-vs-s-track.html、4d-massage-chair.html、wholesale-massage-chairs.html（sl-track-massage-chair 页已被抓取，未点）。1–3 天后看是否变「已编入索引」。
2. **Bing 站长工具**（只读核对）：Indexed 19 / Error 0 / Warning 1 / Excluded 2；Clicks 2、Impressions 11、Backlinks 2；sitemap 上次抓取 12-23，发现 58 条；Search Performance 仍有 1 条 www 旧 URL（https://www.lemesy.com/compare-sl-track-vs-s-track.html，Indexed successfully）；首页提示 "Your site does not have enough inbound links from high quality domains."
3. **Bing 提交**：URL Submission 共提交 45 条（4 + 41），返回 `Success: 41 URLs submitted Succesfully`；今日提交 45、配额剩 55、Submitted Urls 列表覆盖 59 条。提交≠收录，等 1–2 周看索引数是否从 19 上升；若两周后 www 旧 URL 还在，用 Block URL 清理。

### 二、站外实体三平台（账号 fjlms6251@gmail.com）
1. **Google Business Profile**：未创建。走完名称/类别（选中「制造商」）/地址（福建省→宁德市→福安市，街道 `3rd Floor, No.59, Xitan Town Industrial Zone`），点「下一步」后页面红字 `依据国际制裁的规定，我们不能接受该地区的商家。`（两次同一提示）；该账号后台显示「您尚未添加任何商家」。未进入电话/网站/简介/验证步骤。截图 outputs-gbp/。
2. **Bing Places**：档案已保存但**未验证、未发布**。`https://www.bing.com/forbusiness/singleEntity?bizid=6a273b35-a3fb-4479-b462-d5854df48a8e`
   - 类别（中文下拉无 massage chair）：主要 `家具制造商`；其他 `批发商`、`家具批发商`。
   - 地址被接受，页面显示 `3rd Floor, No.59, Xitan Town Industrial Zone, Fu'an City, Ningde, Fujian Province 355000, 中国`；**邮编 355000 是必填项、按福安补填，官网未写**。电话、网站已存。
   - 验证：`/forbusiness/verification` 只有「邮件」一个选项，选中后（DOM value=Post）页面写「请确认你的通讯地址 / 我们将在 5-6 个工作日内将验证 PIN 邮寄到此地址。」→ 是**实体邮寄**，没有邮箱/短信方式。验证前描述/照片/营业时间都禁用。
   - **用户决定不做**（「算了，不要了，这么麻烦」）：未点「请求 PIN」，没有信件寄出；此项关闭，不再跟进。
3. **Crunchbase**：✅ 已创建并公开 https://www.crunchbase.com/organization/fujian-lemesy-electronics-co-ltd
   - 已保存：名称、网站 lemesy.com、LinkedIn、总部 Fuan/Fujian/China、Founded 2018（公开页未登录显示 obfuscated）、员工 51-100、行业 Consumer Goods + Health Care + Manufacturing（Furniture 没落库）、Operating Status Active、类型 Private（表单无 Manufacturer 选项）、无融资/投资者。
   - 限制：Short description 上限 140 字符 → 存 137 字符 `Massage chair manufacturer in Fu'an, Fujian, China: 14 models (4D, 8D, SL track, zero gravity) plus cushions, pillows, compression boots.`；Full Description 619 字符版被拒（`fails one or more business validations`）→ 531 字符版存成功（缺 ISO 句）→ 再提交 501 字符含 `ISO 9001:2015 certified; CE and RoHS documentation per model.` 版，保存页 `Edit successfully made!`，但未登录 web_fetch 两次仍显示旧版 About（到 `…function development.` 止）→ 待复查是否生效。
   - 注册过程：Google 登录报 `Login failed! Please register an account first…`；Register with Google 后弹 Cloudflare Turnstile `Please Verify You're a Human`，用户手动完成验证后成功。

### 三、文件
- `LEMESY-三平台公司档案文案包.md`（更新：Bing Places 状态 + 453 字符简介；Crunchbase 实际字段与最终 501 字符全文；NAP 不变）
- `gbp-photos\`（10 张 JPG，GBP/Bing 备用）
- 截图：`outputs-gbp\`、`outputs-bingplaces\`（01–38）、`outputs-crunchbase\`（01–13）、`outputs-bing\`
- 提交：9c27f00、ee436cb、d44f5b6、d24cae1、2db52ad（均只改 SEO-进度记录.md，不进线上）

### 四、更正：箱规数据早已落地（12-21）
- 工作区那份 `LEMESY-14款椅子箱规填报表.xlsx` 是**空模板**；用户 12-21 填回的数据已应用：19 个产品页均有 `Carton size / Gross weight / Carton volume / Loading`，对比表与装柜长文也用真实箱规。今天错说「箱规表还空着」，已向用户更正。
- 实际还缺：**8 款椅子的产品展开尺寸（Size）**——product-4d-robotic-chair($240)、product-4d-zero-gravity-chair($199)、product-luxury-4d-shiatsu-chair($488)、product-luxury-4d-leather-chair($210)、product-4d-shiatsu-thai-chair($227)、product-modern-4d-track-recliner($178)、product-multifunctional-zero-gravity-chair($379)、product-electric-full-body-chair($261)；另有 3 小件缺 Size（坐垫、气压靴、足疗机）。目前 19 页里只有 8 页有 Size 行，对比表 14 行中 8 行 Product size 为「—」。
- 两个箱规疑点仍待用户确认（12-21 起）：① Q1($176) 与 A4($194/210 档) 箱规完全相同 117×72×77 / 52 kg，且 Q1 产品页 Size 与箱规一字不差，疑似把产品尺寸当箱规；② A171(8D SL Track) 与 A174(8D 皮革) 各两两共用箱规，确认即可。（OEM Multifunctional $138 的 18.5 kg 用户已确认属实。）

### 明天从这里开始（12-26）
**只有用户能做**
1. 给 8 款椅子（+3 小件）的**产品展开尺寸**（长×宽×高 cm），一行一款发我即可。
2. 确认两个箱规疑点（Q1/A4 是否同尺寸；A171/A174 共用箱规）。
3. GSC 看 12-25 那 4 个 URL 是否变「已编入索引」（只读，1–3 天）。
4. 可选：跑第一轮 AI 20 问（AI提及监测-20问与记录表.md），或留到下月。

**我这边可接（等指令）**
- 收到 8 个尺寸后：填 8 个产品页 Size 行 + 对比表 Product size 8 行 + （sitemap / llms 如有变化）IndexNow
- LinkedIn 公司页 Pulse 第一篇（4D vs 8D 或 MOQ 改写）
- 已发 YouTube 视频的描述 + 章节时间戳 + UTM 链接
- 复查 Crunchbase About 是否已刷新出 ISO 句
- Bing 索引跟踪（19 → ?）

**红线**：不再碰 GBP / Bing Places（用户已放弃）；不买外链；不重复提交已收录 URL；不编造未确认数字（邮编 355000 只存在 Bing Places 档案里，别搬到官网）。

---

## 2026-12-24 收工版 · Semrush 对标 + 4D/MOQ/SL 轨道/wholesale 改造 + AI 推荐流量批次

### 一、Semrush 三家对标（只读，共享席位每日限额）
- 被限额挡住：Organic Research、Top Pages、Keyword Overview（「每天的报告有限」）；可用：Compare Domains、Keyword Gap、Keyword Magic、Traffic Analytics。
- 三家自然流量几乎为 0（估算）：lhwell 1–3 次/月（AS 6、16–23 词）、massagechair8 0（AS 2、1 词）、yimixchair 无数据（US 库 0 词）、lemesy 0（AS 2、3 词）。
- lhwell 靠玉石床 / L 轨道 / 枕头床垫工厂词拿排名；massagechair8 只 1 词（commercial massage chair for airports #54）；lemesy 已排 3 词：what is a 4d massage chair #72、minimum order requirement #86、sl track #60。
- 高意图词：sl track massage chair 210/KD3；l track massage chair 260/KD14；massage chair l track 90/KD4；what is a 4d massage chair 90/KD7；sl track 50/KD4；minimum order requirement 50/KD7；massage chair manufacturers 70/KD14；massage chair supplier 40/KD38；factory 簇 370、manufacturer 簇 310、supplier 簇 220、wholesale 簇 210、OEM 30。
- 产出：`Semrush对标-关键词与页面优化方案.md`、截图 `outputs-semrush/`。

### 二、站内改造（全部已上线，GitHub 推送触发 Vercel 自动部署；Vercel CLI token 已失效改用 GitHub）
1. **4d-massage-chair.html**：首段加定义；H2 改 What is a 4D massage chair?（锚点 guide-what 保留）；新增 4D vs 8D 对比表（表头 1 行 + 4 行 × 3 列）；FAQ 6→7 条（新增定义问答、改 4D vs 8D 答案、修 JSON-LD 的 &ndash;）；og:title/twitter:title 从 Massage Cushions 改回；meta description 以问句开头。提交 ff51082 + sitemap 62a4c4b；线上自检 7=7。
2. **blog-minimum-order-quantity.html**：新增 H2 What is the minimum order requirement? + 首段直答 + MOQ 分层表（1 台 10 款 / 2 台 4 款 + 红外垫 / 5 台 4 个小件，含起价）；可见 FAQ 5 条 + FAQPage schema 5 条；title 改 Minimum Order Requirement for Massage Chairs | LEMESY；日期 2026-12-24。
3. **compare-sl-track-vs-s-track.html**：新增 H2 L track massage chair: what it reaches and what it gives up + 3 段 + S/L/SL 对比表（5 行 × 4 列：S 轨 0 款、L 轨 0 款、SL 轨 8 款 US$178–539）；新增 SL 页链接 3 处；FAQ 5→6 条（加 What is an L track massage chair?）；title 改为含 L track。
4. **新建 sl-track-massage-chair.html**：8 张 SL 型号卡（8D SL Track $235、8D Leather $240 MOQ2、Luxury 4D 180° $420、Luxury 4D Shiatsu $488、8D Shiatsu Roller $178、4D SL Track $379、Trending 4D $235、Electric $261）；3 张表（概览 / 轨道对比 / 8 款并排）；FAQ 6 条 + schema；ItemList 8；breadcrumb；title SL Track Massage Chair Manufacturer & Wholesale | LEMESY。
5. **wholesale-massage-chairs.html**（12-23 已有，不是新建）：title 改 Massage Chair Manufacturer & Wholesale Supplier | LEMESY；H1 改为 Massage chair manufacturer and wholesale supplier, direct from the factory（eyebrow 同改）；新增小节「Massage chair manufacturer, not a trading company」（2018 成立、5,000–10,000 ㎡、51–100 人、ISO 9001 GXLH41025Q11354R0M、TÜV Rheinland 2026-08-12，均取自 factory-facts）；FAQ 6→8 + schema 8。
6. **index.html** title 改 Massage Chair Manufacturer & OEM/ODM Wholesale | LEMESY + meta description；H1 未动（怕影响海报版式）。
7. 内链：chairs.html 加 SL 集合页入口；14 个椅子产品页 pdp-note 加 All eight SL track models。
8. 提交 a291569（21 文件）+ sitemap ba68c44；IndexNow 6 URL 200；线上 5 URL 核对通过。

### 三、AI 推荐流量（AEO）批次
- **robots.txt**：显式放行 8 个 AI 爬虫（GPTBot / OAI-SearchBot / ChatGPT-User / ClaudeBot / PerplexityBot / Google-Extended / Applebot-Extended / CCBot），均 Allow: / + Disallow: /api/，保留 Sitemap 行（39 行）。
- **llms.txt**：分类区加 4D / SL track / Wholesale 三条；公司区加 factory-facts；SL 对比页条目改含 L track；末尾 Last updated: 2026-12-24。
- **build_llms_full.py** 加 COLLECTIONS 区块（4d / sl-track / wholesale 全文）；llms-full.txt 重建 332,903 字符 / 59,020 词。
- **15 个核心页**（index、products、chairs、4d、sl-track、wholesale、oem-odm、factory、quality、about、cushions、pillows、compression、foot、mats）加可见 `Updated 24 December 2026` + WebPage JSON-LD dateModified 2026-12-24；全站 17 页带 2026-12-24 日期。
- sitemap 59 条（lastmod 更新）；**IndexNow 全量 59 条 200 OK**；提交 58943bd + 7fb73f6；线上抽查 5 页通过。

### 四、交付文件
- `按摩椅独立站对标清单20家.md`（13 家中国工厂站 + 7 家品牌站，全站已打开核验）
- `Semrush对标-关键词与页面优化方案.md`
- `AI提及监测-20问与记录表.md`（4 类 × 5 题，月度记录表）

### 明天从这里开始（12-25）
**只有用户能做（可直接推）**
1. GSC 请求编入索引（每天约 10 条）：sl-track-massage-chair.html、blog-minimum-order-quantity.html、compare-sl-track-vs-s-track.html、wholesale-massage-chairs.html；4d-massage-chair.html 若 12-24 没点也一起点。
2. Bing Webmaster：查已索引 vs 已提交（12-15 时 48 提交只 16 收录），提交上面几个新 URL；确认 www 旧版是否还在索引里。
3. 建 Google Business Profile（Manufacturer、20 张实拍、10 条 Q&A）+ Bing Places；注册 Crunchbase。
4. 可选：跑第一轮 AI 20 问（或留到每月 5 日固定跑）。

**我这边还能做（等指令）**
- LinkedIn 公司页 Pulse 第一篇（把哪篇站内文章改写成 Pulse 版，建议 4D vs 8D 或 MOQ）
- 已发 YouTube 视频补章节时间戳 + 描述区规格/交期 + 官网 UTM 链接
- Crunchbase 公司档案文案、Europages / Kompass / EC21 注册资料包
- Bing 收录跟踪记录

**红线**
- 不要重复提交已收录 URL；不买外链；不要为流量做没有的产品页（jade bed / airport 投币椅除非乐美斯自己生产）。

---

> 2026-12-25 记录：用户已在 GSC 对 4 个 URL 点了「请求编入索引」——blog-minimum-order-quantity.html、compare-sl-track-vs-s-track.html、4d-massage-chair.html、wholesale-massage-chairs.html（sl-track-massage-chair.html 已被抓取，未点）。接下来 1–3 天观察是否变为「已编入索引」。

> 2026-12-25 Bing 站长工具（浏览器只读核对）：Indexed 19 / Error 0 / Warning 1 / Excluded 2（文件夹 22 URL，Clicks 2，Impressions 11，Backlinks 2）；sitemap.xml 上次提交 12-15、上次抓取 12-23 Success、发现 58 条（12-24 已更新到 59 条，等下次抓取）；Search Performance 里仍有 1 条 www 旧 URL：https://www.lemesy.com/compare-sl-track-vs-s-track.html（1 次展现、平均第 6 位，Inspection 显示 Indexed successfully）；已用 URL Submission 提交 blog-minimum-order-quantity / compare-sl-track-vs-s-track / 4d-massage-chair / wholesale-massage-chairs 四条（4/4 成功，今日配额 100→96）。截图在 outputs-bing/。

> 2026-12-25 Bing 补提交：用 URL Submission 再提交 41 条（12-15 清单外、尚未在已索引明细里的 URL），返回 Success: 41 URLs submitted；今日共提交 45 条、配额剩 55，Submitted Urls 列表已覆盖 59 条。下次看 Bing 索引是否从 19 往上走。

> 2026-12-25 GBP 尝试：浏览器用 fjlms6251@gmail.com 在 business.google.com 走完名称/类别（选中「制造商」）/地址（福建省→宁德市→福安市，街道 `3rd Floor, No.59, Xitan Town Industrial Zone`），点「下一步」后页面红字提示「依据国际制裁的规定，我们不能接受该地区的商家。」（两次提交同一提示）。未进入电话/网站/简介/验证步骤；该账号后台显示「您尚未添加任何商家」。截图 outputs-gbp/。

> 2026-12-25 Bing Places（用户 12:20 重新授权后继续）：用 fjlms6251@gmail.com 的 Google 账号登录 bingplaces.com；搜 "Fujian Lemesy Electronics" / "LEMESY" 无已有条目 → 新建。三步向导已提交，档案已保存但状态是「需要验证 / 立即验证以发布列表」。管理链接 https://www.bing.com/forbusiness/singleEntity?bizid=6a273b35-a3fb-4479-b462-d5854df48a8e （bizid 6a273b35-a3fb-4479-b462-d5854df48a8e）。
> - 类别（中文下拉，无 massage chair 项）：主要=家具制造商；其他=批发商、家具批发商。
> - 地址被接受，页面显示为 `3rd Floor, No.59, Xitan Town Industrial Zone, Fu'an City, Ningde, Fujian Province 355000, 中国`；**邮编 355000 是页面必填、子代理按福安市补填的，未从官网核实**。电话 +86 153 5913 2594、网站 https://lemesy.com/ 已保存。
> - 验证：第 3 步「验证企业列表」问「你希望我们如何发送你的验证 PIN?」，可选项只有「邮件」，按钮「重新开始」「请求 PIN」，下方「无法立即验证? 稍后验证」。已点「稍后验证」，未请求 PIN。12-25 下午复查：点「立即验证」进入 /forbusiness/verification?bizid=…&verEntryPoint=3，选中该「邮件」选项（DOM value=Post）后页面显示「请确认你的通讯地址 / 我们将在 5-6 个工作日内将验证 PIN 邮寄到此地址。」（地址即工厂地址带 355000）——是**实体邮寄**，不是电子邮件；全页没有邮箱地址。未点「请求 PIN」，等用户决定是否走邮寄。账号菜单邮箱 = fjlms6251@gmail.com（档案页「电子邮件」栏为空）。截图 37、38。 用户决定不做邮寄验证：「算了，不要了，这么麻烦」→ 未点「请求 PIN」，没有信件寄出；档案停在「需要验证」，描述/照片/营业时间未填，此项不再跟进。
> - 未验证前描述/照片/营业时间全部禁用（页面提示「商业验证通过后，你将能够添加或更新商业信息。」）。文案包里的描述 591 字符 > 页面 500 上限，验证后要截断再填。
> - 截图 32 张：outputs-bingplaces/（01…32）。

> 2026-12-25 Crunchbase（用户手动过了 Cloudflare 人机验证后创建成功）：公司页 https://www.crunchbase.com/organization/fujian-lemesy-electronics-co-ltd 。登录账号 fjlms6251@gmail.com（页面显示 Welcome back, FJLMS）。已保存：名称 Fujian Lemesy Electronics Co., Ltd.；网站 lemesy.com；LinkedIn；总部 Fuan, Fujian, China；Founded 2018（公开页对未登录访客显示 obfuscated）；员工 51-100；行业 Consumer Goods、Health Care、Manufacturing（Furniture 没落库）；Operating Status Active；类型显示 Private（表单无 Manufacturer 选项）。
> - 平台限制：Short description 上限 140 字符，实际保存 137 字符（…plus cushions, pillows, compression boots.）；Full Description 619 字符版被拒（`The current input is invalid because it fails one or more business validations`），最终 531 字符版保存成功（缺 ISO/CE 句）。
> - 随后又提交一版 501 字符、含 `ISO 9001:2015 certified; CE and RoHS documentation per model.` 的 Full Description，保存页显示 `Edit successfully made! Your edits have been submitted. They may take a few minutes to appear.`；但未登录 web_fetch 公开页两次（编辑后约 2 分钟内）仍返回旧版 About 文本，是否已生效待复查。
> - 截图 outputs-crunchbase/ 01–13。

> 2026-12-22 记录：用户已在 GSC 对今天列的 14 个 URL 全部点了「请求编入索引」（3 篇新文章 + about + cushions + quality + chairs + 靠垫产品页 + blog + 枕头/气压靴/足疗机/红外垫 4 页 + oem-odm）。下一步只需观察，不要再改这些页面。

> 2026-12-23 记录：用户已对 factory.html、mats.html、product-4d-full-body-chair.html、massage-chair-comparison.html 四个 URL 点了「请求编入索引」。

## 2026-12-23 追加 · 按 Reddit 调研写了两篇（A 渠道对比、B 落地成本）

调研见工作区 `reddit-topic-research.md`（7 个话题簇，选 A/B 先写，因不依赖工厂新数据）。

### A. blog-alibaba-store-or-factory-direct.html（1,221 词）
- Alibaba 店铺 vs 工厂直采：8 节，含 7 行对比表、5 种情形的选择表、两渠道都要问的 7 个问题、红旗清单
- 立场：我们两个渠道都做，所以能做平手比较（平台给托管/纠纷通道，工厂给箱规/定制/备件/技术答复）

### B. blog-landed-cost-massage-chair.html（1,118 词）
- 落地成本五条线 + 65 台 4D 全身算例（FOB 250 → 落地 314.01，+25.6%）
- 运费按柜分摊表（104/73/65/50/953 台 → 23.08/32.88/36.92/48.00/2.52）
- 关税只给公式与 HS 9019.10，**不报税率**，三处费率均标注 illustrative
- 易忘的五条：样品、验货、备件、银行费、滞港费

### 内链与索引
- blog.html 两张新卡；price-factors、air-freight、container、verify-factory、private-label、official-channels、wholesale 各加入口
- llms.txt +2；llms-full 302,261 字节 / 53,263 词；sitemap 58 条
- IndexNow 10 个 URL 200；提交 c8d97d0 已部署，线上 200、三块 JSON-LD、卡片就位

### 备选未写（等工厂数据）
- C 备件清单（需工厂给可售备件/价格/MOQ）
- D 投币/商用椅（需确认是否有商用配置与工作制）
- E 900 vs 3000（与价格长文重叠，写需另找角度）
- F 买家问题 hub（缺每款适用身高）

---

## 2026-12-23 追加 · official-channels 页上线（对标 luxopack 的防冒名页）

### 背景
luxopack 有一个 `/official-channels`（Last updated 2026-12-22），内容是「我们只有一个官网 luxopack.com、官方邮箱/WhatsApp/社媒、哪些站不是我们」，并点名一个克隆站 luxopacks.com。这类页既防冒名，也给 AI 一个权威的实体出口。

### 我们做了什么
- 新页 `official-channels.html`：442 词，含官方渠道表（网站/邮箱/WhatsApp/阿里店/LinkedIn/询盘表单）、付款前四条核对、公司身份（证书号、TÜV 评估）、遇到冒充怎么办
- 结构化数据：Organization（含 sameAs、contactPoint、address）+ BreadcrumbList
- 全站 56 页页脚 Company 栏加 `Official channels` 入口
- llms.txt +1 条；build_llms_full.py 增加「Tools and trust pages」段，把计算器和该页正文收进 llms-full（现 288,216 字节 / 50,724 词）
- sitemap 56 条；IndexNow 提交 3 个 URL 200

### 同时查到的 luxopack 情况（供参考）
- 官网 209 URL / 85 篇博客 / AI visibility index / 两个计算器 / 15 行业页
- Instagram @luxopackofficial 约 2 个月前才开（第一条 Hello Instagram）；YouTube @luxopack 只有 5 个订阅；X @LuxoPack
- made-in-china、globalsources 都没找到店铺；有 EC21、go4worldbusiness 收录
- 结论：他的流量不是靠 B2B 目录站，而是自有站内容 + 社媒（IG 新起）+ AI 引用

> 2026-12-23 补记：YouTube 频道已存在（@lemesymassagechair，频道 ID UCRzLSkJpS9bR2BsI4ciu_hw，12-16 注册，已有 1 条 1:00 视频）。本次把资料补全：频道名改为 LEMESY Massage Chair Factory、上传方形 logo 头像、写入完整简介、加 lemesy.com 与 Alibaba 两条链接。@lemesy 被一个无关频道占用，handle 保持 @lemesymassagechair。国家/地区未设成（Studio 设置页报错）。站点 sameAs、official-channels 页、llms.txt 均已加 YouTube。

### 待办（需要登录/验证码）
- Instagram 账号：需手机验证码
- YouTube 频道：需 Google 登录（已尝试用浏览器创建，见后续记录）

---

## 2026-12-23 追加 · 装柜计算器上线（对标 luxopack 的 calculator 页）

### 页面
- `container-loading-calculator.html`，标题 Massage Chair Container Loading Calculator: 40HQ and 20GP
- 交互：最多 6 行，选型号 + 填台数；实时算总体积、40HQ 占比、需要几个 40HQ / 20GP、每行占用体积；默认示例 30 台 4D 全身 + 400 个靠垫 = 59.9 m³ / 88% / 1 个 40HQ
- 表：19 款全部箱规（箱长宽高、体积、毛重、每 40HQ、每 20GP*）
- 结构化数据 5 块：Organization、WebApplication、Dataset、BreadcrumbList、FAQPage（5 问）
- 正文 1,164 词：算法说明、为什么重量不是瓶颈、混合装柜算例、计算器不覆盖什么

### 口径（重要）
- 单款一律用产品页已公布的每 40HQ 台数（19 款里 12 款等于 floor(68/箱体积)，另 7 款差 1–2 台，来自三位小数取整）；混装用「每款在已公布台数下占的体积」= 68 ÷ 台数，保证单款装柜时与产品页完全一致
- 20GP 是我们没公布过的，按 28 m³ 可用容积估算并全程标注 * 与说明，等工厂给真实 20GP 数据再替换

### 内链
- blog-container-loading-freight.html（正文 + 相关阅读）
- blog-air-freight-vs-sea-freight.html、blog-massage-chair-price-factors.html、wholesale-massage-chairs.html、chairs.html 各 1 条
- llms.txt 加 1 条；llms-full 重建（16 篇，48,917 词）；sitemap 55 条

### 部署
- 提交 4ab9288；Vercel 已 aliased；线上 200、19 行表格、5 块 JSON-LD、JS 默认结果渲染正常（1280 宽截图核对）
- IndexNow 提交 6 个 URL 返回 200

---

## 2026-12-23 · GSC 读数（浏览器只读）

### 网页报告（页面「上次更新日期：2026/12/18」，还是旧快照）
- 已编入索引 45 / 未编入索引 5（备用网页 1、已发现-尚未编入索引 3、已抓取-尚未编入索引 1）
- 未收录清单：factory.html、mats.html、product-4d-full-body-chair.html（已发现未编入）；massage-chair-comparison.html（已抓取 12-10 未编入）；index.html（备用网页，正常）

### 三篇新文章：已全部收录
- price-factors：抓取 12-22 15:46，已编入索引，规范网址正确
- air-freight：抓取 12-22 14:43，已编入索引
- pre-shipment-inspection：抓取 12-22 15:11，已编入索引
- 三条均为「允许编入索引：是」「Googlebot 智能手机版」
- 线上 sitemap 200 / 54 条 / 三篇都在；GSC 第三条显示「站点地图：临时处理错误」，暂判为时点问题

### 效果
- 7 天（12-15 → 12-21）：1 点击 / 176 展现 / CTR 0.6% / 平均排名 27.9
- 28 天（11-24 → 12-21）：5 点击 / 576 展现 / CTR 0.9% / 平均排名 32
- 对比 12-02 → 12-19 窗口（0 点击 / 401 展现 / 33 位）：排名回到 27.9，出现 1 次点击；量太小不下结论

### 今天的建议
- 今天 10 条 GSC 配额给：factory.html、mats.html、product-4d-full-body-chair.html、massage-chair-comparison.html
- 其余不动

---

## 明天从这里开始（12-23）· 12-22 收工版

### 12-22 一天做完的（明天不用重做）
**站内**
1. CE 认证指南补内链：9 页 → 27 页
2. 14 个椅子页 FAQ 换血：通用 10 条 → 每页 7–8 条型号专属（相似度 76.1% → 51.2%）；通用 10 条搬到 chairs.html「Massage chair terms explained」，chairs schema 5 → 15
3. 靠垫页：新增 office-chair 段落 + 3 条问答（含 ergonomic 问题的诚实回答）
4. 两篇孤儿文章补链：warranty 1 → 19、private-label 1 → 20
5. about 加厚 304 → 677 词；团队区块换首页海报 `team-banner.webp`，OEM 右栏换公司视频 `oem-video.mp4`
6. 新长文《What Moves a Massage Chair Price》（1,608 词，14 款全价格表）
7. 靠垫品类页 5 处与产品不符表述纠正（USB 充电 / 皮革 / 无线遥控 / 无绑带 / 尺寸）
8. 四个小产品页 FAQ 换型号数据（相似度 54.9% → 52.1%）
9. 两篇新长文：空运 vs 海运（1,152 词）、装柜前验货清单（1,222 词）
10. llms.txt +2、llms-full 16 篇 48,834 词、sitemap 54 条；IndexNow 三批共 47 个 URL 全 200

**站外**
11. LinkedIn 公司页建成：https://www.linkedin.com/company/lemesy/（ID 144291421），资料填满；全站 55 页页脚 + sameAs + llms.txt 已改指向公司页

### 明天第一件事
等 GSC：12-22 请求编入索引的 14 个 URL 应该 1–3 天变「已编入索引」。先看网页报告里未收录数是否从 5 降到 3 以下，再看三篇新文章是否出现展现。**这 8 页两周内不要动。**

### 只有用户能做（明天可以直接推）
1. **made-in-china 注册**：https://membercenter.made-in-china.com/join/ ，验证码到 cynthiasu@lemesy.com / +86 153 5913 2594；账号建好我来补公司档案 + 产品列表（文案已备：`offsite/mic-listing-draft.md`）
2. **globalsources 注册**：https://www.supplier-globalsources.com/RegisterSYP.jsp ，短信验证码
3. **YouTube 频道**：需你的 Google 登录；文案在 `offsite/youtube.md`（频道名、简介、首条工厂参观视频全套）
4. **Europages**：建议追加，免费注册公司资料，欧盟买家常用
5. **matchory**：英文询问邮件在 `offsite/directories.md`，发不发你定

### 我这边还能做的（等指令）
- LinkedIn 公司页第一条帖子（factory-facts 页，文案在 `offsite/linkedin.md`）—— 属公开发布，要你点头
- 工厂数据三项待确认：OEM 多功能椅 18.5 kg 毛重、折叠款 Size 与纸箱相同、11 个产品页缺展开尺寸

### 不要做
- 不要重复提交 Bing、不要做 Reddit、不要建多语言站
- 两周内不要改：3 篇新文章、about、chairs、cushions、quality

---

## 2026-12-22 站外第一批 · LinkedIn 公司页建成（第一个站外信号）

### 已上线
- 公司页：https://www.linkedin.com/company/lemesy/ （页面 ID 144291421）
- 由浏览器用用户已登录的 LinkedIn 会话创建：名称 Fujian Lemesy Electronics Co., Ltd.、行业 Health, Wellness & Fitness、51–200 人、2018 年、富安地址、+86 153 5913 2594、lemesy.com、tagline、1,500 字符 About、20 个 specialties、方形 logo（offsite/logo-square.png，400×400）
- 只建页和填资料；未发帖、未邀请、未购买任何付费功能

### 站点同步（已部署）
- 全站 55 页页脚「LinkedIn」链接：个人主页 → 公司页（110 处）
- Organization JSON-LD 的 sameAs：个人主页 → 公司页（现为 alibaba + linkedin/company/lemesy）
- llms.txt 的 LinkedIn 条目：拆成公司页 + 销售个人页两条
- 提交 `0938ef2`，Vercel 已 aliased；线上核对通过

### 目录站核查结论（写入 offsite/directories.md）
- matchory.com / revenuebase.ai：都是买方侧数据公司，靠抓取官网建库，**没有供应商自助登记**；能做的只有保持站上信息一致（已完成）
- made-in-china.com：有免费 Join Free，需邮箱/手机验证码
- globalsources.com：有供应商注册表，需短信验证码
- 建议追加 Europages（官方帮助页写明可免费注册公司资料，欧盟买家常用）

### 待用户
1. 注册 made-in-china + globalsources 账号（验证码到 cynthiasu@lemesy.com / +86 153 5913 2594），之后由我补公司档案与产品列表（文案见 offsite/mic-listing-draft.md）
2. YouTube：文案已写好（offsite/youtube.md），频道创建与上传需你本人 Google 登录
3. 是否把 matchory 的英文询问邮件发出去

---

## 2026-12-22 第三批 · 靠垫页纠错、四个小产品页 FAQ、两篇新长文

### 1. cushions.html 五处与产品不符的表述
产品实际：USB 充电（12 V / 3 A, 36 W）、皮革、无线遥控、无绑带（全站及阿里原始数据都查不到 strap）。
- 「straps onto furniture」→「rests on furniture」；「strap system that fits most domestic seating」→「a mat that covers the seat and back…」
- Fit 条：改为 165×50 cm / 折叠 75×44×21 cm 的尺寸判断
- Power 条：改为 USB 充电
- Cover 条：改为皮革（网布、PU 为替代项）
- Control 条：改为「手控比 App 好卖，本款配无线遥控」

### 2. 四个非椅子产品页 FAQ 全部换成型号数据（每页 7 条）
枕头 P3、气压靴、足疗机、红外垫：装柜数 / 箱规 / 阶梯价 / MOQ / 样品 / OEM / 认证 / 各自独有问答（15 分钟定时、8 腔、三模式、16 个按摩头）。
5 页两两相似度 54.9% → 52.1%（最高 69.7%，仍高的是枕头↔红外垫，模板句所致）；FAQPage JSON-LD 全部按可见文本重建并逐条校验一致。

### 3. 两篇新长文
- `blog-air-freight-vs-sea-freight.html`（1,152 词）：体积重 vs 实重（4D 全身体重 62 kg，计费 173 kg）、6,000/5,000 除数对比表（10 行）、海运按柜算、示例费率下的 20 倍差距（已标明是示例不是报价）、锂电例外（UN38.3 + MSDS + Class 9，PI 967）、快递/空运/海运三种门、LCL 15 m³ 经验线、问货代的 5 个问题
- `blog-pre-shipment-inspection.html`（1,222 词）：先定标准（critical/major/minor、AQL）、封样、功能测试表（7 项）、插头/标签/认证、外观、包装与配件、单证要写对型号、监装、验货不合格怎么办、我方 12 道工序 + ISO + TÜV、一页清单
- 入站：blog.html 两张卡片；container / payment / price-factors / verify-factory / warranty / sourcing-guide 的相关阅读各加一条；wholesale 运输段、quality 新增「Pre-shipment inspection」段
- llms.txt 加 2 条，llms-full.txt 重建（16 篇，48,834 词）；sitemap 54 条

### 发布
提交 `db46a1b`（内容）、`1797d22`（sitemap）；Vercel 已 aliased；IndexNow 16 个 URL：200 OK

### 待用户
GSC 请求编入索引（每天约 10 条）：blog-massage-chair-price-factors.html、blog-air-freight-vs-sea-freight.html、blog-pre-shipment-inspection.html、about.html

---

## 2026-12-22 补 · about 页媒体换成首页的团队海报 + 公司视频

用户反馈 about 页右侧两张图不对：用的是建站时的两张小图 `assets/team.webp`（539×217）和 `assets/oem.webp`（485×183，白底拼图），在右栏被放大发虚、oem 那张还被 contain 成白块。

改法（媒体与首页完全一致，没有新造素材）：
- 团队区块：整块换成首页同款 `.team-section` 全宽海报 `assets/team-banner.webp`（2056×765，带 640/960/1440 srcset），桌面显示海报、≤760px 显示 `.team-mobile` 文字兜底
- OEM 区块：右栏换成首页同款 `<div class="oem-video">` 视频播放器，`poster=assets/oem-poster.webp`，`source=assets/oem-video.mp4?v=2`，保留 `.oem-video-fallback` 兜底图
- 只改 `about.html`，未动 CSS（`.team-section/.team-banner/.team-mobile/.oem-video` 都是现成类）、未动任何图片文件

验证：本地与线上 1440 宽截图，海报与视频正常；线上 HTML 已无 `assets/team.webp`，含 `team-banner.webp` 与 `oem-video.mp4`。提交 `d165460`、`bb57659`，已部署。

---

## 2026-12-22 第二批 · 孤儿文章补链、about 加厚、新长文上线

### 1. 两篇孤儿文章补内链（原来只有 blog.html 一个入口）
- `blog-massage-chair-warranty-spare-parts.html`：入站 1 → **19**
  - quality.html 新增「Warranty and spare parts」内容段（1 年电路板口径 + 备件随柜）
  - chairs.html 供货段、wholesale 支付段 text-link、14 个椅子产品页底部 pdp-note（3 组锚文本轮换）
- `blog-private-label-oem-odm.html`：入站 1 → **20**
  - about.html 新段、oem-odm.html、chairs.html、cushions.html、4d-massage-chair.html、14 个产品页 pdp-note

### 2. about.html 加厚：304 词 → 677 词
新增两节：`What LEMESY manufactures`（厂址、5,000–10,000 m²、51–100 人、2018、六条产品线、14 款椅子 US$138–488、MOQ、ISO 证书号、TÜV 2026-08）与 `How we work with importers and brands`（OEM/ODM、30/70 T/T、FOB/CIF/EXW、15–20 / 25–35 天、保修口径、出口市场）。全部数字取自 factory-facts，未新造数据。

### 3. 新长文：blog-massage-chair-price-factors.html（1,650 词，9 节）
标题 *What Moves a Massage Chair Price: US$138 to US$488 from One Factory*
- 14 款全价格表（首档 / 最低档 / 降幅 / MOQ / 40HQ 台数）
- 论证「4D/8D 标签不决定价格」：4D US$210–488（5 款）、8D US$176–240（6 款），与 compare-4d-vs-8d 页口径一致
- 价格真正买到的：滚轮机构、轨道长度、电机/气泵、气囊与加热、面料与车架
- 几乎不影响价格的：logo/颜色/包装/说明书；ODM 开模才是成本项
- 阶梯降幅 7%–29%；箱规 0.649–1.337 m³ → 40HQ 装 50–104 台，全部是体积限制（满载约 6.8 t vs 载重约 26 t）
- 两价并排看报价的四项对齐；三个价格带对应渠道（138–199 / 200–261 / 379–488，与 wholesale 页一致）
- 入站：blog.html 卡片（置顶第二）、chairs、comparison、wholesale、4d-massage-chair 五处
- llms.txt 已加条目，llms-full.txt 已重建（14 篇，46,083 词）

### 4. 价格口径统一（重要）
全站「From US$…」用的是**最低档（阶梯顶端）**价格，不是首档。新文章按此口径写，并在正文点明这一点，避免与 chairs / factory-facts / compare 页打架。
- 4D 标签：US$210–488（5 款）；8D 标签：US$176–240（6 款）
- 三档：138–199（4 款）/ 200–261（7 款）/ 379–488（3 款）

### 发布
提交 `a59ff50`（内容）、`bfe9527`（sitemap 52 条）；Vercel 生产部署已 aliased；IndexNow 提交 12 个 URL：200 OK

### 明天
1. 新文章上线后 2–4 周看 GSC 是否有展现；先别改它
2. 还剩：继续长文（可写「air freight vs sea freight」「pre-shipment inspection checklist」）
3. 站外仍是唯一瓶颈（目录站、LinkedIn、视频）

---

## 2026-12-22（周二）· 三件事落地：CE 内链、椅子页 FAQ 换血、靠垫词族

### 1. CE 认证指南补内链（9 页 → 27 页）
- 14 个椅子产品页：在供货段落「ISO 9001:2015 quality management system.」后各加一句带链，4 组锚文本轮换（避免 14 条一模一样的锚文本）
- 另加：quality.html、chairs.html、4d-massage-chair.html、wholesale-massage-chairs.html 各 1 条
- 该文是全站最接近首页的页（8.8 位）

### 2. 14 个椅子页 FAQ 换成型号专属
- 原：14 页逐字相同的 10 条通用问答（425 词）
- 现：每页 7–8 条，全部用该页自己的数据——40HQ 装柜数、外箱尺寸/毛重/体积、展开尺寸、额定功率、MOQ 与阶梯价、交期、付款与运输、样品、OEM/ODM、认证
- 实测：14 页两两相似度 **76.1% → 51.2%**（最高 88.3% → 71.9%）；正文平均词数 1074 → 1063（基本持平，但独有内容从约 650 词升到约 1000 词）
- FAQPage JSON-LD 全部按可见文本重建，14 页逐条比对一致
- 通用 10 条搬到 `chairs.html` 新增小节「Massage chair terms explained」，chairs.html 的 FAQPage 从 5 条变 15 条（顺带修了旧 schema 里把 `&ndash;` 当文本写的问题）

### 3. 靠垫页补词族
- `product-seat-massage-cushion.html` 新增段落「A massage seat cushion for office chairs, sofas and home seating」（165×50 cm、折叠 75×44×21、USB 充电 12V/3A）
- 新增 3 条问答，其中一条正面回答「Is this an ergonomic seat cushion or a massage cushion?」——写明它是按摩坐垫、不是矫形/姿势矫正垫
- 依据：阿里原始标题是「Seat Massage Cushion Full Body Neck Head Waist Body Vibration Roller Massage Pad」，没有 ergonomic；所以只用问答覆盖该词，不做设计宣称
- 该页 FAQ 7 → 10 条，schema 同步

### 发布
- 提交 `1a115e4` / `1263a41` / `1794512` / `14c4543` / `7cf3614`
- Vercel 生产部署完成并 aliased 到 lemesy.com（首两批）
- IndexNow 提交今天改动的 19 个 URL：200 OK

### 发现的两个数据疑点（待工厂确认，我没动）
1. `product-oem-multifunctional-chair.html` 毛重 **18.5 kg**，其余 13 款是 52–92 kg —— 不像按摩椅，可能是别的品类或填错
2. `product-zero-gravity-shiatsu-chair.html` 的 Size 与纸箱尺寸完全相同（117×72×77）—— 疑似把箱规填进了展开尺寸，所以该页没写「展开尺寸」问答

### 明天
1. 两个孤儿博客补内链：blog-massage-chair-warranty-spare-parts、blog-private-label-oem-odm
2. about.html 只有 280 词，偏薄
3. 继续信息型长文
4. 站外仍是唯一瓶颈（目录站、LinkedIn、视频），只能用户做

---

## 明天从这里开始（12-22）· 12-21 收工版

### 12-21 已完成，明天不用重做
1. 箱规数据上线：19 个产品页规格表 + 对比表加 3 列 + 装柜长文 §6 + 工厂事实页
2. 8 条过短 Title 补到 45–55 字符；14 个椅子页加对比页内链（4 → 18）；factory-facts 补 BreadcrumbList
3. GSC + Bing 全量诊断与**双时间窗拆分**（结论见下一节：点击掉的是排名，不是收录）
4. **compare-4d-vs-8d-massage-chair.html 已改造**（at-a-glance 表格、six 纠错、3 条新 FAQ、11 个产品页内链、日期更新）
5. **9 个旧 URL 补 308 跳转**（`vercel.json`），修掉 Googlebot 4% 的 404
6. Bing 提交 API：51 条 URL 全量提交（配额 100 → 49）；IndexNow 已推

### 明天第一件事
**14 个椅子产品页的重复治理，分两步（不要只做第一步）**
- 第一步：把逐字相同的 FAQ（2,503 字符）从 14 页撤到 1–2 页（`chairs.html` + 1 个主力款）
- 第二步：每页换 3–5 条**型号专属**问答，用箱规/装柜数据做角度
- ⚠️ 这 14 页都挂着 FAQPage JSON-LD，删 FAQ 必须**同步删对应 schema**，否则结构化数据与正文对不上
- 现状证据：含 FAQ 时两两相似度 81.8%（最高 89.8%），去掉后 60.8%；每页正文 987 词 → 471 词（会变薄，所以必须补）

### 之后（按性价比）
1. 靠垫页补 `ergonomic seat cushion` 词族（当前 0 次出现）
2. 两个孤儿博客补内链：blog-massage-chair-warranty-spare-parts、blog-private-label-oem-odm（各只有 1 个内链）
3. about.html 只有 280 词，偏薄
4. 继续发信息型长文（CE 认证那篇排 8.8，仍是全站最好）

### 不要做
- 不要再推 Bing、不要重复提交同一个 URL（配额被浪费）
- 不要指望明天看到 4D vs 8D 的排名变化（要 2–4 周，GSC 数据还滞后 2–3 天）
- 不要做 Reddit、不要建德法站

### 仍待用户操作（四件，只有他能做）
- GSC 对 4 个未收录页「请求编入索引」
- 名单站登记（matchory / revenuebase / globalsources / made-in-china），统一用 `Fujian Lemesy Electronics Co., Ltd.`
- LinkedIn 现有页补满公司信息
- 工厂补产品展开尺寸（对比页 8 行空白 + 11 个产品页缺 Size）

---

## 2026-12-21 追加 · GSC 双时间窗拆分：点击不是被稀释，是排名掉了

**这一节推翻了我当天早些时候的结论**（当时说「从来没排上去过」）。用户观察到「前面有点击、后面没了」是对的。

### 两个窗口（GSC 自定义日期）
| | 点击 | 展示 | 点击率 | 平均排名 |
|---|---|---|---|---|
| A：11-16 → 12-01 | **7** | 138 | 5.1% | **26** |
| B：12-02 → 12-19 | **0** | 401 | 0% | **33** |

### 逐页对比（排名列来自 GSC 页面表格）
| 页面 | A 点击/展示/排名 | B 点击/展示/排名 |
|---|---|---|
| 首页 / | 4 / 20 / **5.7** | 0 / 42 / **15.6** |
| blog-massage-chair-ce-certification | 1 / 32 / **6.6** | 0 / 32 / **8.8** |
| contact.html | 1 / 4 / **3.5** | 掉出前 10 |
| quality.html | 1 / 4 / **4.3** | 0 / 24 / **22.5** |
| products.html | 1 / 4 / 25.3 | 掉出前 10 |

**结论**：A 窗里能拿到点击的 4 个页面当时排在第 1 页（3.5–6.6 位）；B 窗里同样的页面滑到 8.8–22.5 位。**点击消失的原因是排名下滑，不是展现分母变大。** 展现从 138 涨到 401，是因为 11-28 新上的对比页/指南页开始有展现，但它们排在 18–68 位，带不来点击。

### 为什么会掉（按证据）
- 无手动操作、无安全问题（12-21 读取）；收录 45/51 与 12-18 一致；抓取 338 次/90 天，成功 200 占 94%，平均响应 116ms → **不是惩罚，不是技术故障**
- 12-01 到 12-06 之间 git 里**没有任何提交** → 不是那几天改坏的
- 11-28 那批大改（新增 3 个对比页 + 采购指南 pillar，sitemap 从 37 涨到 51）与 11-30 首页改版，距排名下滑只隔 1–4 天
- 抓取统计折线：11/18 约 85 次（峰值）→ 11/23 约 35 → 之后一路降 → 12/11–12/16 几乎为 0 → 12/17 后回到约 10 次
- 站点 11-16 才在 GSC 上线，到 12-01 恰好 2.5 周

**最符合证据的解释：新站扶持期结束。** Google 对新站常有 2–4 周的临时排名提升，之后回落到真实水平；平均排名 33 就是当前真实水平。11-28 大量新增页面可能是加速因素（分散权重），但无法单独证实。

### 顺手修掉的 404
GSC 抓取统计：338 次请求里 **404 占 4%**（约 13 次）。实测确认全部来自 11-03 改版删除的旧 URL：
`/cases.html /manufacturing.html /solutions.html /resources.html /products/massage-chairs.html /products/massage-cushions.html /products/massage-pillows.html /products/compression-recovery.html /products/foot-massagers.html`
已在 `vercel.json` 增加永久跳转，实测全部返回 **308** 并落到对应新页（chairs / cushions / pillows / compression / foot / factory / oem-odm / blog / about / contact）。提交 `d6135f4`，已部署。

### 其他读取
- 数据洞见（Insights）：28 天与 3 个月两个区间都显示「此时间段内没有点击」，无其他提示
- 查询表在两个窗口里点击列全部显示 0（顶部总数却是 7）→ **无法从 GSC 查到是哪几个词带来的 7 次点击**，只能从页面维度反推
- 首页网址检查：已编入索引；上次抓取 2026-12-21 02:46:01（Googlebot 智能手机版）；Google 选择的规范网址 = 声明值；引荐来源网页只有 topdomaindirectory / globalecommerce / idyler 三个目录站

### 现在的判断
1. 收录：**没问题**（45/51，原因分组未变）
2. 点击：**掉的是排名，不是收录**。要救它只有两条路——把已在 8.8 / 15.6 / 16.9 / 18.4 位的页面推回前 10（今天已改 4D vs 8D 那页），以及补站外信号
3. 之前「站内已改到尽头」的判断不变；这次的新增动作是 301 清理与对比页升级

---

## 2026-12-21（周一）· 改造 4D vs 8D 对比页（GSC 排名 19.1，64 次展现）

**目标**：把 compare-4d-vs-8d-massage-chair.html 从第 2 页推向前 10。这是按 GSC 展现排序第 2、平均排名 19.1、全站最接近第一页的商业型页面。

### 做了 6 件事
1. **新增 H2「4D vs 8D at a glance」+ 三列表格**，放在导语正下方。表行：Defined by a standard / What it tells the buyer / Price in our 14-chair range / What to ask instead。首列用 4D 与 8D 两列并排。
2. **纠正事实错误**：文中「We use the label on four of our chairs」→ **six**（实际 6 个产品名带 8D：4d-robotic、4d-shiatsu-thai、8d-massage-chair、deluxe-shiatsu、modern-4d-track-recliner、zero-gravity-shiatsu）。
3. **补一段 14 款整体的价格证据**：5 个 4D 款 US$210–US$488，6 个 8D 款 US$176–US$240，3 款无 D 标签，最便宜的 OEM 款 US$138 无标签。
4. **新增 3 条 FAQ**（同步进 FAQPage JSON-LD，共 8 条）：What is a 4D massage chair? / What does 8D mean on a massage chair? / Is an 8D massage chair more expensive?
5. **更新日期**：dateModified 2026-11-28 → 2026-12-21；页面「Updated 21 December 2026」。
6. **重写 meta description**（158 字符，含精确短语「4D vs 8D massage chair」）；og/twitter/JSON-LD description 同步。

### 内部链接：10 → 21 个来源页
- 5 个 4D 产品页：在「one of five in our 4D massage chair range」句后追加 anchor「4D vs 8D massage chair: what the numbers actually mean」
- 6 个 8D 产品页：在 pdp-note 之后插入一句 anchor「This model carries the 8D label...」

### 过程中的两个坑（已修）
- `Python t.replace(old,new,1)` 命中了第一次出现（meta description），把 meta 改回了旧文案、导语反而没改 → 用带上下文锚点的精确替换重做，并重新部署验证。
- 最初版本把可见的 `<p class="article-lead">` 也换成了新文案，和 meta 重复 → 已恢复原导语。

### 线上验证
- 首页 200；`4D vs 8D at a glance` / `six of our chairs` / `Is an 8D massage chair more expensive?` 均在线
- 截图 1440 桌面版确认表格渲染正常（3 列并排，无溢出）
- `product-8d-massage-chair` 与 `product-premium-zero-gravity-chair` 的新 anchor 均在线
- sitemap lastmod compare-4d-vs-8d-massage-chair 2026-12-19 → 2026-12-21

### 推送
- IndexNow：api.indexnow.org 200，www.bing.com/indexnow 200
- Bing URL submission API：12 条 URL（对比页 + 11 产品页）返回 200

### 待观察（2–4 周）
- GSC「网页」报表中该页平均排名（19.1 → 目标 <10）
- 若排名不动：下一步考虑加一张 4D/8D 机制对比图，或请 2-3 个行业站提及（外链）

---

## 2026-12-21（周一）· GSC + Bing 全量诊断：收录没问题，问题是从来没排上去

### 先记一条自我更正
上午我曾说「51 个地址只收录了十几页」，并据此推断「重复内容导致收不进去」。**这是错的**，依据是 12-15 的旧数字。GSC 实际数据：**已编入索引 45，未编入 5，收录率 88%**。未编入的原因里**没有任何一条是「重复网页」**。重复内容确实存在，但它的性质是「排不上」，不是「收不了」。

### GSC 真实数据（3 个月，网页，2026-11-16 → 12-19，读取于 12-21）
- 点击 **7** · 展现 **539** · 点击率 **1.3%** · 平均排名 **31.2**
- 编制索引：已编入索引 **45**；未编入 **5** = 备用网页（有适当的规范标记）1 + 已发现-尚未编入索引 3 + 已抓取-尚未编入索引 1
- 站点地图：`/sitemap.xml` 成功，发现 51 个网页，最后读取 2026-12-21
- 手动操作：**未检测到任何问题**；安全问题：**未检测到任何问题**；HTTPS：非 HTTPS 网址 0，90 天无问题
- 核心网页指标：移动与桌面均「过去 90 天内未获得足够的使用情况数据」→ **流量太小导致无法评估，不是页面慢**
- 网址检查（chairs.html）：已收录 · 抓取成功（Googlebot 智能手机版，2026-12-10 20:11:38）· Google 选择的规范网址与声明一致 · 引荐来源网页「未检测到」

**按展现排序的页面（前 15 行，全表 42 行）**
| 页面 | 展现 | 排名 |
|---|---|---|
| blog-massage-chair-ce-certification | 64 | **7.7** |
| compare-4d-vs-8d-massage-chair | 64 | **19.1** |
| 首页 / | 62 | 12.4 |
| blog-minimum-order-quantity | 61 | 40.9 |
| compare-sl-track-vs-s-track | 61 | 46.4 |
| chairs.html | 44 | 15.8 |
| compare-zero-gravity-massage-chair | 30 | 67.9 |
| blog-private-label-oem-odm | 29 | 37.8 |
| quality.html | 28 | 19.9 |
| product-seat-massage-cushion | 27 | 68.7 |
| blog-verify-massage-chair-factory | 24 | 24.8 |
| product-multifunctional-zero-gravity | 20 | 28.2 |
| products.html | 16 | 37.9 |
| contact.html | 15 | 40.9 |
| product-8d-massage-chair | 15 | 49.3 |

**查询词（共 66 条，点击全部为 0）**：`lemesy.com` 26/31.8、`sl track vs l track` 10/42.5、`what is an sl track massage chair` 9/54.2、`l track vs s track massage chair` 8/61.5、`does zero gravity massage chair technology actually work` 8/63.4、`minimum order quantity` 8/66.0、`what is a 4d massage chair` 6/77.5、`zero gravity massage chair benefits` 5/87.8。

**国家**：美国 273 展现 / 2 点击 / 0.7% / 排名 38.4（占全部展现 51%）；英国 16、中国 15、波兰 7、巴基斯坦 6、哈萨克斯坦 2。印度 23、菲律宾 14、巴西 14、加拿大 12。
**设备**：桌面 310 / 4 点击 / 排名 36.7；移动 228 / 3 点击 / 排名 **23.9**（移动端排名更好）；平板 1。

### 为什么「开始有点击后面没了」——结论
不是掉了，是从来没上来过。7 次点击 / 33 天、平均第 4 页，第 4 页 CTR 正常就是 0–0.5%，7 次属于噪声。图上「越来越低」的是**展现量**（45 → 15/天），不是点击量，属正常波动，且无惩罚、无掉收录。

真因两条：
1. 展现几乎全部来自**信息型长尾词**，且停在第 4–9 页；
2. 按展现排序前 15 页里，**14 个椅子产品页只占 2 个**——能带展现的是博客和对比页，产品页几乎不进搜索。

### 全站技术体检（12-21，51 个 URL 全量核对线上）
51/51 HTTP 200、无跳转；canonical 51/51 自引用、0 错；0 个 noindex；标题重复 0 组、缺 0；描述重复 0 组、缺 0；H1 每页恰好 1 个；JSON-LD 全部可解析、0 非法；robots.txt 只挡 `/api/`。**技术层无任何阻碍收录的项。**

### 重复内容量化（8 词 shingle 比对，14 个椅子页）
- 含 FAQ：正文均值 987 词，两两相似度均值 **81.8%**，最高 89.8%
- 去掉 FAQ 与询盘区块：471 词，相似度仍 **60.8%**
- **FAQ 区块 2,503 字符、询盘表单 667 字符，在 14 个页面里逐字完全相同**
- 结论：这些页是「能收录、排不上」——不是索引问题，是排名问题。优先级排在对比页改造之后。

### 数据指出的三个机会（按 ROI）
1. **4D vs 8D 对比页排 19.1、已有 64 次展现** —— 全站最容易变现的一页，往前 9 位就进第一页。**明天从这里开始。**
2. **CE 认证博客排 7.7，全站唯一进第一页的页面** —— 证明「信息型内容能排进去、产品页排不进」。方向已验证，继续发长文。
3. **美国占 51% 展现但排名 38.4** —— 市场对、位置不对；移动端 23.9 优于桌面 36.7，移动体验无需处理。

### 查出但未确认为 bug 的项
GSC 有三条查询 `bulk ergonomic seat cushion private label supplier wtjbedding`（wtjbedding 是竞品品牌）。**已核查全站 0 处出现该词**，不是内容污染，是 Google 部分词匹配把我们排到 62–67 位。但暴露真缺口：**靠垫页 `ergonomic` 出现 0 次**，而买家搜的是 "ergonomic seat cushion"。免费词缺口，改一处即可。

### Bing 侧现状
- 已索引 **19**（12-21 读取）；sitemap 发现 51，状态 Success，最后抓取 12/19
- 12-21 已通过 URL 提交 API 一次提交全部 51 条，配额 100 → 49（逐条对账无误），IndexNow 同时推 api.indexnow.org 与 www.bing.com/indexnow 均 200
- Bing 与 Google 的差距（19 vs 45）主因是**Bing 收录慢**，非站点缺陷，7–14 天后复看

### 其他发现
- `blog-massage-chair-warranty-spare-parts.html` 与 `blog-private-label-oem-odm.html` **各只有 1 个内链**，接近孤儿页
- `about.html` 仅 280 词，对 About 页偏薄
- 对比页「Product size」列 14 行中 8 行为空；19 个产品页里 11 页缺「Size」行 —— 需工厂补产品展开尺寸（箱规替代不了）

---

## 明天从这里开始（12-22）（当日上午版，已由顶部收工版取代，保留备查）

### 第一件事
**改造 `compare-4d-vs-8d-massage-chair.html`**：目标把平均排名从 19.1 推进前 10。它已有 64 次展现，是全站投入产出比最高的一页。

### 之后
1. 靠垫页补 `ergonomic seat cushion` 词族（当前 0 次出现）
2. 继续发信息型长文（对标 CE 认证那篇，它排 7.7）
3. 两个孤儿博客各补 3–5 个内链
4. 14 个产品页的重复治理（撤 13 页共用 FAQ → 换成型号专属 3–5 条；每页补 200–300 词独有内容，用箱规做角度）

### 仍待用户操作
- GSC 对未收录的 4 个页面「请求编入索引」（已发现-尚未编入索引 3 + 已抓取-尚未编入索引 1）
- 名单站登记（matchory / revenuebase / globalsources / made-in-china），统一用 `Fujian Lemesy Electronics Co., Ltd.`
- LinkedIn 现有页补满公司信息
- 工厂补产品展开尺寸（对比页 8 行空白 + 11 个产品页缺 Size）

---

## 2026-12-21（周一）· 箱规数据落地：19 个产品页 + 对比表 + 装柜长文

**数据来源**：用户填回的《LEMESY-14款椅子箱规填报表.xlsx》，14 款椅子 + 5 款其他品类，全部有外箱长宽高与毛重。型号列未填，但对比页「Model no.」列已有 10 款的编码（Q1 Q3 Q6 Q8 K9 A4 A5 A8? 实为 Q1/Q3/Q6/Q8/K9/A4/A5/A171/A174/F8），已交叉核验：6 款在对比页与产品页同时有产品尺寸的，逐字一致。

**核算结果**（按 68 m³ 可用体积，单款装满 40HQ）：
- 箱体积 0.649–1.337 m³，均值 0.982 m³
- 装柜量 50–104 台（最紧的是 F8 豪华 4D 92kg/1.337 m³ → 50 台；最松 Q1 折叠款与 A4 → 104 台）
- 毛重 18.5–92 kg
- **所有椅子都是体积受限、不是重量受限**：最重的整柜货也只有 6.8 t，远低于约 26 t 的载重上限。这是一个可被外部引用的强事实。
- 价格与箱体积**不相关**：$261 的箱 1.317 m³，$379 的箱只有 0.990 m³ —— 更便宜的那款运费更贵。

**改了什么**
1. 19 个产品页的 spec-table 各加 4 行：Carton size / Gross weight / Carton volume / Loading。
2. `massage-chair-comparison.html` 加 3 列（Carton size、m³、40HQ units），共 14 列；并把列序改为「Model · Price · Product size · Carton · m³ · 40HQ · MOQ · 型号 · 其余参数」，让购买决策相关的列进入首屏；表下加数据来源脚注，表上加侧滑提示。
3. `blog-container-loading-freight.html` 在 §6 插入 h3「What this works out to on our own chairs」+ 14 款完整表，把全文的假设数字换成真实数字；日期改 12-21。
4. `factory-facts.html` 公司事实表加两行：Massage chair carton volume、Container loading（含体积受限结论）。
5. sitemap 重建 51 页 / 44 图，lastmod 更新；IndexNow 与 Bing 提交 API 各推 22 条变更 URL，均 200。

**顺手修掉的两个真 bug**
- 对比页 14 行都是 `<a href="x"><a href="x">名</a></a>` 嵌套锚点（非法 HTML，浏览器会截断），已修为单层。
- `style.css` 里 `.matrix td.m-name{white-space:normal;min-width:230px}` 这条规则**从未被任何单元格用上**，导致型号名 nowrap 把表格从 1314px 撑到 1545px，首屏只剩 2 列半。挂上 class 后表格回落到 1314px，首屏能看到 5 列。

**待用户确认的数据异常（已写进页面，按工厂原始数据，未擅自改动）**
1. ~~**OEM Multifunctional $138**：0.726 m³ / 18.5 kg = 25 kg/m³，其余 13 款在 50–102 kg/m³，差 2–4 倍。疑似 78.5 或 81.5 之误。~~ **12-21 用户确认：这款设计上就很轻，18.5 kg 是真实值，不改。** 它是全系唯一密度低于 30 kg/m³ 的款，箱体积 0.726 m³ 却能装 93 台/40HQ，属于「轻量+相对紧凑」的定位，可以作为一个卖点用。
2. **Q1 与 A4 箱规完全相同**（117×72×77 / 52 kg），且 Q1 产品页「Size」也写 117×72×77，与箱规一字不差 —— 疑似把产品尺寸当箱规填。
3. **A171/8D SL Track 同规格**（117×80×111 / 62 kg）、**A174/8D 皮革同规格**（124×85×125 / 66 kg）—— 相邻价位共用底盘属正常，确认一下即可。

**新发现的缺口**
- 对比页「Product size」列 14 行里 **8 行是空的**（只有 6 款有产品尺寸）。
- 19 个产品页里只有 8 页有「Size」行，11 页缺产品自身尺寸。
- 这两处需要工厂补产品展开尺寸，箱规替代不了。


### 2026-12-21 同日追加 · 三项站内改动

**① 8 条过短标题全部补到 45–55 字符**（原来 16–29 字符，缺品类和工厂信号）：
`chairs` → Massage Chairs | 14 Models from US$138 FOB | LEMESY（51）
`products` → All Massage Products | 19 Lines, Factory Price | LEMESY（55）
`factory` → Massage Chair Factory in Fujian, China | LEMESY（47）
`cushions` → Massage Cushions | Factory Direct, MOQ from 5 | LEMESY（54）
`foot` → Foot & Calf Massagers | Factory Direct | LEMESY（47）
`compression` → Air Compression Boots | Factory Wholesale | LEMESY（50）
`quality` → Quality Control | ISO 9001:2015 Chair Plant | LEMESY（52）
`contact` → Contact LEMESY | Massage Chair Factory, China（45）

**② 对比页入链 4 → 18**：14 个椅子产品页的 `pdp-note` 各插入一条「Compare all 14 models side by side」。这是历史上入链最少的高价值页（14 款完整对比矩阵），此前只有 chairs / factory-facts / wholesale / 4d-massage-chair 四页指向它。

**③ `factory-facts.html` 补 BreadcrumbList**：全站此前只有这页缺面包屑结构化数据。已加 Home → Factory facts。全站 51 页 JSON-LD 重新校验，0 处非法。

**数据确认闭环**：用户 12-21 确认 ① 轻量款 18.5 kg 属设计值、② Q1 与 A4 同箱规、③ A171/8D SL 与 A174/8D 皮革同规格，均为真实情况。19 款箱规数据无不确定项，已按原样对外发布。

---

## 周一从这里开始（12-19 周六收工）

### 今天已完成
- **Resend 链路打通**：换密钥（旧 key 属另一账号）→ 换发件地址 website@lemesy.com → 部署 → POST /api/inquiry 返回 200。全部细节见下一节。
- **美国口径三页**：actory-facts.html 改写（Title/H1/价格纠错/对比表/询盘表单）、wholesale-massage-chairs.html 新建、oem-odm.html 改标题层。
- **床垫与枕头线**：mats.html、pillows.html、product-infrared-massage-mat.html 标题层改到工厂/厂家口径；红外垫首段加「also supplied as a massage mattress for full-body use — same unit, same MOQ, same carton」，只改口径不加规格。
- **6 条过长 meta description** 压回 148–160 字符窗口（4d-massage-chair.html 原 237）。
- **sitemap 重建**：51 条 URL、44 条图片、lastmod 按真实提交日期（此前 factory-facts / oem-odm / chairs 停留在 12-16）。
- **IndexNow 已推** 9 个变更 URL，均 200 OK。
- **列表页 #prod-count 修复**：改由 main.js 用真实卡片数初始化并处理单复数，main.js?v=25（52 页同步）。原 products.html 写死 6（实际 19）。
- **移除 UL/ETL 披露**：按用户要求，actory-facts.html 整节删除，批发页同步清掉 bullet / 段落 / FAQ 条目 / schema。

### 周一第一件事（等一句话就能开工）
三项站内改进，建议前两项一起做完再部署：
1. **8 条过短 Title**：chairs / products / factory / cushions / foot / compression / quality / contact，目前 18–32 字符且无「工厂」信号；具体新标题已在会话中给出（chairs.html → Massage Chairs | 14 Models from US FOB 等），四页各管一块不互抢。
2. **14 个椅子产品页各加一条指向 massage-chair-comparison.html 的内链**，把它从 4 个入链救到 18 个。该页是全站信息密度最高的一页（14 款完整对比矩阵）。
3. actory-facts.html 补 BreadcrumbList（全站仅 4 页缺：index / contact / 该博客 / factory-facts）。

### 待你确认
- 测试邮件是否到腾讯企业邮收件箱（cynthiasu@lemesy.com），**发件人是否显示 LEMESY Website <website@lemesy.com>**。
- **GSC 请求编入索引 6 个 URL**（只有你能操作）：wholesale-massage-chairs.html / actory-facts.html / oem-odm.html / chairs.html / products.html / 4d-massage-chair.html。

### 待你提供的数据
- **14 款按摩椅外箱 L/W/H + 毛重** —— 12-15 就挂着了，影响 log-container-loading-freight.html 的柜量假设与产品页包装数据。
- 月产能（站上现写「故意不公布」；若愿公布，工厂页说服力会明显提升）。

### 明确不做的
- 美国买家 UL/ETL 内部话术（用户 12-19 明确答「不用」）。
- massage chair distributors 页（40/月、CPC \.24 诱人，但 KD 44 最高，站内仅 2 词排名，短期推不动）。
- 扩充 llms-full.txt（现覆盖 36/51；但 llms.txt 至今非任何标准组织认可，主流爬虫不读，无 SEO 回报）。
- 德语／法语站（欧洲 10 万级搜索量全是消费词，德国 B2B 德语词仅 17 个 / 120 月量）。

### 真正的瓶颈
站外信号仍为 0：LinkedIn 公司页、B2B 目录 citation、YouTube（仅 1 条）。Semrush 美国库 lemesy.com 只有 2 个关键词，**这个数字不会因为再改几个标题而跳起来**。站内已经做到位了，下一步该动站外。

---

## 2026-12-19（周六）· Resend 域名验证结案：真正卡住的是 API key，不是域名

**结论：域名 12-18 14:56 就验证通过了。** 之前一直没生效，是因为 Vercel 里的 RESEND_API_KEY 属于另一个旧的 Resend 账号。证据：用同一把 key 发 onboarding@resend.dev 返回 200，换成 website@lemesy.com 返回 502 The lemesy.com domain is not verified；而在 jlms6251@gmail.com 账号的 API 密钥页里，创建新密钥前列表是**空的**——说明那把 42 天前的 key 跟这个账号无关。

**处理**：在已登录会话里新建密钥 lemesy-website-2026（Sending access，限定 lemesy.com），替换 Vercel 的 RESEND_API_KEY；INQUIRY_FROM 由 onboarding@resend.dev 改为 LEMESY Website <website@lemesy.com>；重新部署。

**验证**：POST /api/inquiry 返回 HTTP 200 {"ok":true,"id":"01a28c41-aa8b-7154-aade-a6cb4c5aadd1"}。同一请求在换 key 前返回 502。端到端已通，实际收件需人工看一眼腾讯企业邮。

**中间回滚过一次**：切换发件地址后发现 502，立即把 INQUIRY_FROM 回滚到 onboarding@resend.dev 并重新部署，确认询盘恢复 200 之后才继续排查。没有让站上留存任何一段收不到信的窗口。

**遗留**：① 收件人仍固定为 cynthiasu@lemesy.com 一个，pi/inquiry.js 的 	o: [TO] 只支持单地址，要抄送同事需改 3 行；② 新密钥在本会话自动化输出里出现过明文，权限仅为发信且限定 lemesy.com，若在意可在验证后轮换；③ 全站列表页 #prod-count 已修（改由 main.js 用真实卡片数初始化，main.js?v=25）。

---

## 2026-12-19（周六）· 切到美国库，改标题层并新建批发页

**方向决定**：目标市场从「欧美」收敛为「美国 + 英语世界」。依据是 Semrush 实测——美国库 B2B 过滤词 2,075 个／总量 1,840；英国 84／240；德国英文 36／50；德国德语 Massagesessel Hersteller 17／120。欧洲本地语言那 10 万级搜索量全是消费词（massagesessel 18,100、massagesessel kaufen 1,600），不是采购词，所以不做德语／法语站。

**同行的市场真相**：lhwell.com 美国库 16 词／英国 0／德国 0；massagechairoem.com 美国 14／英国 0／德国 0；lemesy.com 美国 2／英国 0／德国 0。四家同行站点全部纯英文单语，无 hreflang、无 de/fr 目录。bohemassagechair.com 用城市变体页铺了哈萨克斯坦、莱索托等，各 1 词、0 流量。

**改了三个页面**
1. actory-facts.html（P1）：Title 改为 Massage Chair Manufacturers in China | Factory Direct；H1 改为 Massage chair manufacturers in China: the facts, on one page；修正价格错误 US–539 → **US–488**（站内 14 款实际区间，539 全站不存在）；新增两节——Manufacturer or trading company 五行对比表、What we hold and what we do not（含 UL 1647 / ETL / cUL / FCC 明确「未持有」声明）；页尾补 .inquiry 询盘表单（原来一个表单都没有）。
2. wholesale-massage-chairs.html（P2，新建）：承接 wholesale massage chairs（40/KD5）等词；价格三档表（4 款 138–199 / 7 款 200–261 / 3 款 379–488）、MOQ 按型号计、混单说明、运费、付款、认证（含未持 UL 声明）、14 张型号卡、7 条 FAQ + FAQPage schema、询盘表单。
3. oem-odm.html（P3）：Title → Custom Massage Chair | OEM & Private Label Manufacturer；H1 → Custom massage chairs, built to your brand。

**全站改动**：页脚 Products 栏加 4D Massage Chairs、Wholesale；Company 栏加 Factory Facts（52 页）。chairs.html 首屏加批发页入口。sitemap 49 → 50 条；llms-full.txt 加批发页条目。

**校验**：54 个 HTML 文件标签配平、全部 JSON-LD 可解析、页脚三链接全覆盖、0 错误。线上实测批发页 1440/390 均无横向溢出、14 张卡、7 条 FAQ、表单在位。14 张卡片图磁盘全部存在（114–192KB），截图里的空白是 headless 懒加载时序问题，非页面缺陷。

**顺手发现两处待办**：① 列表页 #prod-count 恒显示「1 product selection」，chairs.html 也一样，是既有小 bug；② 全站只有一篇 CE 博客提过 UL 1647 / ETL / FCC，产品页仍只写 CE + RoHS。

---

## 2026-12-18（周五）· 新增 4D 按摩椅集合页

- 新页 4d-massage-chair.html：5 款 4D 机型（Luxury 4D Leather  / Trending 4D Full Body  / 4D Zero Gravity SL Track  / Luxury 4D Zero Gravity 180°  / Luxury 4D Shiatsu ），页内含锁定数据表、4D 机制解释、选型五问、OEM/ODM 口径、包装、目的国四项、6 条 FAQ；Organization + BreadcrumbList + ItemList + FAQPage 四段结构化数据全部 JSON 校验通过。
- 选 4D 的理由：what is a 4d massage chair 是本站在 Semrush 唯一带量的椅类词（量 90 / KD 7 / 位次 72），主题相关性已有，缺商业承接页；六款 4D 主导机型是 14 款里最厚的一组。
- 内链：chairs.html 加「Browse the five-model 4D range」；5 个 4D 产品页的 pdp-supply 段各加一条回链。
- 收录：sitemap.xml 新增 1 条 URL（HTML 共 49 条）+ 5 张产品图 image:image；llms-full.txt 在 Guides 之前插入该页摘要。
- 提交 4c87e2，部署 
ovaris-image-match-site-aqjyqm7sa-lemesy.vercel.app，已 alias lemesy.com。
- 线上核验：新页 200 / 27.7KB / 5 卡 / 1 个 H1 / FAQPage 在位；chairs.html 200 含新链；5 张卡片图均 200 image/webp；1440 与 390 均无横向溢出（scrollWidth = innerWidth），桌面 3 列 322px、移动 1 列 351px。
- 待办：8D 主导的另外 5 款可照此做 8d-massage-chair.html；14 款外箱尺寸与毛重到手后，给集合页和对比表补「40HQ 装柜量」列。

## 明天从这里开始 · Resend 域名验证复验（12-18 收工，12-19 已结案，见顶部）

### 当前状态
- DNSPod 三条记录已加好，并用 Google 公共 DNS 核验生效：
  - `send.lemesy.com` CNAME → `send.forge.rmta.net.`
  - `rsend.lemesy.com` CNAME → `rsend.forge.rmta.net.`
  - `resend._domainkey.lemesy.com` TXT → `p=MIGfMA0G…AQAB`（218 字符）
  - 记录总数 11 → 14；@ 的 MX（mxbiz1 priority 5 / mxbiz2 priority 10）、SPF、DMARC、腾讯 DKIM、www、Vercel 验证记录均未改动
- Resend 侧（账号 fjlms6251@gmail.com / FJLMS 03，域名页 https://resend.com/domains/886c45fa-cd23-49a3-b0e1-c40af6f9e96a ）
  - 12-18 14:55 点过一次 Verify：`send` CNAME → **Verified**；`rsend` CNAME 与 `resend._domainkey` TXT → **Pending**
  - 域名整体 STATUS = **Pending**，页面原话「查找 DNS 记录：这可能需要几个小时」

### 明天两步
1. 打开上述域名页 → 点 **Verify DNS records**，直到 STATUS 变成 Verified（两条 Pending 转绿即可）
2. **Verified 之后**才改发件地址：Vercel 环境变量 `INQUIRY_FROM` 从 `onboarding@resend.dev` 改为 `website@lemesy.com`，改完发一封测试询盘确认能收到

### 红线
- **绝对不要加 `Enable receiving` 里的 MX**（`@` → `receive.forge.rmta.net`），会抢占腾讯企业邮优先级，导致 cynthiasu@lemesy.com 收不到客户询盘。只发不收，不需要这条。
- 域名未 Verified 前不要改 `INQUIRY_FROM`，否则 Resend 拒发，询盘会直接丢。

---

## 2026-12-18（周五）· 站外目录注册：**已放弃**

用户决定不做 B2B 目录。原因：EC21 三个入口全被 Cloudflare 拦死，go4WorldBusiness 走 Google 授权虽建了号，但档案锁在 Editorial Review、公司名无字段可改、国别默认美国、邮箱是个人 Gmail，修起来的成本高于这条外链的价值。YouTube 与领英的性价比明显更高。

### 当日实际发生（留档，避免以后重复踩坑）
- **go4WorldBusiness**：账号存在但状态错误——显示名 `FJLMS 03`，登录邮箱 `fjlms6251@gmail.com`，Country 为 United States，无公司名，后台 `https://www.go4worldbusiness.com/member/dashboard/company-profile` 24/24 控件只读，公开档案 URL 未生成。因信息不全，短期不会公开。**已于 2026-12-18 提交「终止会员资格」申请**（Your Membership → Request to terminate membership → `/feedback/termination` 表单，用户本人补手机号与验证码后提交），待站方处理，等回信确认。站内无自助删除入口；若站方无回应，备用路径是发信 `help@go4worldbusiness.com`。
- **EC21**：未注册。三个入口（首页 / 刷新等待 10 秒 / china.ec21.com）全部停在 Cloudflare Turnstile「正在进行安全验证」，Ray ID `a6bb3db30b95687a`、`a6bb3df81e7d687a`、`a6bb3e533c0e687a`。该环境下不会自然放行。
- **Europages**：未尝试。官方审核标准写明会拒「非欧洲且不在许可国家名单」的企业，且要求站点有 legal imprint 与隐私政策页，lemesy.com 两者皆无。

### 可复用的注册资料（日后想重做直接抄）
公司名 `Fujian Lemesy Electronics Co., Ltd.` / 品牌 LEMESY / Manufacturer / 2018 成立 / 51-100 人 / 地址 `3rd Floor, No.59, Xitan Town Industrial Zone, Fu'an City, Fujian, China 355000` / 电话 `+86 153 5913 2594` / 邮箱 `cynthiasu@lemesy.com` / 官网 `https://lemesy.com` / 14 款椅子 US$138-539 FOB / MOQ 1 unit / ISO 9001 + TÜV Rheinland 2026-08 审厂。

---

## 2026-12-18（周五）· YouTube 第一条视频发布

### 结果
- 视频：https://www.youtube.com/watch?v=oeF3ugQ27NA
- 标题 `Inside a Massage Chair Factory in Fujian, China | LEMESY`
- 时长 59 秒 / 1280×720 / 30fps，公开，2026-12-18 发布
- 频道 LEMESY @lemesymassagechair；Studio 检查无版权/政策问题
- oEmbed 外部复核通过（标题、作者、频道一致）

### 怎么做的
素材三条，两条干净、一条带阿里水印：
- `工厂视频.mp4`（165.6s）带 Alibaba Verified Supplier + TÜV + 2026.08.13 日期戳 + 底部烧死字幕 → 裁掉顶部 70 行、底部到 530 行，净区 1280×460，再取 16:9 窗口放大铺满
- `Q1按摩椅流水线.mp4`（21s）无水印 → 开场两镜
- `Q1实物视频.mp4`（157s，960×544）无水印 → 结尾展厅

原判定为中文人声旁白（25% 静音段 + 2–8Hz 人声节奏带 + 画面英文译文字幕）→ 整条替换为英文 TTS 旁白（Gemini，voice Charon，59.12s），七段旁白按静音间隙反推句界，画面按句长配比切。

制作记录在 `LEMESY-视频1-制作记录.md`，成片 `LEMESY-Factory-Tour-60s.mp4`。

### 遗留
- **说明里的 https://lemesy.com 不可点击** —— Studio 要求频道完成一次性验证后才支持可点击外链。这条直接影响从 YouTube 导流到站点，优先级高
- 旁白听感未核验（无听音手段），仅核对了参数与音频电平（−17.49 LUFS）
- 视频 2（14 款怎么选）素材偏薄；视频 3（OEM 打样）无素材，需补拍

---

## 2026-12-18（周五）· Bing 核对结案

### Bing Sitemaps：**结案**
只读核对 `bing.com/webmasters` → 站点 `https://lemesy.com/`，账号 `fjlms6251@gmail.com`（FJLMS 03）。

| 项 | 页面实际读数 |
|---|---|
| 行数 | **1 row** |
| Sitemap URL | `https://lemesy.com/sitemap.xml` |
| Status | **Success** |
| Last submit | 12/15/2026（Submitted） |
| Last crawl | 12/15/2026 |
| URLs discovered | **48** |
| Sitemaps with errors | 0 |
| Sitemaps with warnings | 0 |

**12/16 那次「0 rows」是误读** —— 当天页面没渲染完就读了。今天稳定显示 1 row / Success。
所以 12/15 的读数才是对的，我 12/16 标注的「数据矛盾」不存在，此条撤销。

### 收录数（Site Explorer，网站浏览器）
- **Indexed 19**（12/15 用 `site:lemesy.com` 实测是 16 → 两天涨 3 页）
- Error 0 / Warning 1 / Excluded 2
- 文件夹信息（过去 6 个月）：网址 22、点击 2、曝光量 10、**反向链接 2**
- 页面已无「No data available」「48 hours」提示

「反向链接 2」再次印证：站外信号仍然接近 0，这是收录数上不去的根因，不是技术问题。

### 补一次 IndexNow（Bing 手里还是旧版 sitemap）
Bing 最后抓 sitemap 是 12/15，那版只有 48 条 —— 12/16 新增的 `/factory-facts.html` 它还没看到。
已跑 `python submit_indexnow.py` 推全部 **49 条**，返回 **status: 200 OK**。
（上次同类推送返回 202 Accepted，两者都算受理成功。）

### 站内收尾 4 项（已上线，全部线上核验通过）

**1. 5 个品类页首段补硬数字** —— 原首段只有 14–16 词、0 个数字

| 页 | 新首段词数 | 写入的硬数字 |
|---|---|---|
| cushions.html | 58 | 从 US$34、MOQ 5、15–20 天、CE EMC 2014/30/EU |
| pillows.html | 54 | 从 US$11.50、MOQ 5、15–20 天、CE LVD 2014/35/EU + RoHS |
| compression.html | 51 | 从 US$45、MOQ 5、15–20 天、CE EMC + RoHS |
| foot.html | 50 | 从 US$140、MOQ 5、15–20 天、CE EMC + RoHS |
| mats.html | 52 | 从 US$21.40、**MOQ 2**、15–20 天、CE EMC + RoHS |

**注意**：靠垫（cushions）的产品页原文明确写「RoHS documentation is not currently available for this product line」，
所以靠垫首段**只写 CE、不写 RoHS**。其余四类 CE + RoHS 都有原文支撑。

**2. 3 个对比页首段补数字**
- `compare-sl-track-vs-s-track.html`：补「八款标 SL 轨道的椅子 US$178–539；六款未标轨道的 US$138–273」（据 14 行对比表逐行核对）
- `compare-zero-gravity-massage-chair.html`：补「US$176 起、14 款到 US$488、180 度躺平需离墙 60cm」（沿用该文自身已有数字，未新造）
- `compare-4d-vs-8d-massage-chair.html`：**已有** US$210 / US$227 / US$488 三个硬数字，未改

**3. title 补后缀**
`product-modern-4d-track-recliner.html` → `... Massage Chair | LEMESY`

**4. sitemap lastmod 分层**
原来 49 条全是同一天，等于没信号。`build_sitemap.py` 改为：**忽略只改追踪代码或缓存版本号的提交**，
取真正改过内容的那个提交日期。实现要点：页面是压缩的，一行里同时装着 JSON-LD 和正文，
按行判断会误判，所以改成「剥离 GA4 / Clarity / `?v=` 后比对两版正文」。

结果：49 条分成 3 个日期 —— **12-18 共 8 条**（今天改的 8 个文件）、**12-16 共 12 条**（实体页与加内链的 4 页等）、
**12-15 共 29 条**。线上已核验。

提交：`70c57b2`（页面）、`7758bdf`（sitemap）

### YouTube 三条视频脚本（已写）
文件在工作区根目录 `LEMESY-YouTube-三条视频脚本.md`，未放进 site 目录（按 12/16 定的规矩）。
每条含：镜头清单（6 个镜头带时间码）、逐字英文口播 + 中文对照、标题、描述、标签、封面文字。
三条统一 60 秒、横屏 1080p、同一句开头「This is LEMESY, a massage product factory in Fujian, China.」
所有数字取自上线页面，未编造。

### 待观察
- Warning 1 与 Excluded 2 分别是哪几条 —— 页面没有逐条明细，下次可展开 URL 列表看
- Sitemaps 的 URLs discovered 何时从 48 变 49（变 49 说明 Bing 已重抓新版 sitemap）
- 还没做的：3 条视频拍摄脚本、站内 4 项收尾（品类页首段硬数字、对比页首段、title 后缀、sitemap lastmod 分层）

---

## 2026-12-16（周三）· 下午续做 GEO

### GA4
- 已建属性：衡量 ID `G-E9EJXCM8PT`，媒体资源 `570148674`，数据流 `16559595254`，时区 GMT+8、币种 USD
- **关键发现**：GA4「默认渠道组」自带第 19 个渠道 **AI Assistant**（Google 预置，只读，规则不可见）。基础 AI 流量分类本来就有，不需自建即可看。
- 另建了自定义渠道组 `AI Assistants`（来源 / 匹配正则 `chatgpt|openai|perplexity|copilot|gemini|claude|you\.com|phind`），**未设为「主渠道组」**，主渠道组仍是默认渠道组。
- 结论：报表里直接看默认渠道组的 `AI Assistant` 即可；自定义组留作备用，日后可加 Google 预置未收录的来源（deepseek / grok / meta.ai 等）。

### 实体页 `/factory-facts.html` 补内链（已上线）
- `factory.html`「Company facts you can cross-check」段尾
- `quality.html`「How to verify it yourself」段尾
- `contact.html` 制造商那条 FAQ 答案内
- `products.html`「Massage product supply at a glance」表后
- 连同原有 `about.html`，现在共 5 条入站内链
- `llms-full.txt` 新增 `# Company facts` 段，位置在 Products **之前**（让模型先读到公司实体）；同时清掉全部 `N min read` 冗余行。文件 240,329 bytes / 41,414 words
- 线上核验：4 页各 1 条链接、全部 200；`llms-full.txt` 有 Company facts 段
- 提交：`87489bb`，sitemap 49 条 lastmod 2026-12-16

### YouTube 频道（站外信号第 1 步，已建立）

**建成了**
| 项 | 值 |
|---|---|
| 频道名称 | `LEMESY` |
| Handle | `@lemesymassagechair`（首选一次通过） |
| URL | https://www.youtube.com/@lemesymassagechair |
| 频道 ID | `UCRzLSkJpS9bR2BsI4ciu_hw` |
| 挂靠账号 | `fjlms6251@gmail.com`（与 GSC / Bing 同一个） |
| 类型 | **个人频道**（不是品牌账号） |
| 简介 | 已发布，`https://www.youtube.com/@lemesymassagechair/about` 可读到全文 |
| 注册日期 | 2026年12月16日（页面显示） |
| 视频数 | 0 |

**两项未完成（原因已核实）**
1. **迁到品牌账号 → 被 Google 密码验证拦住**
   入口 `https://www.youtube.com/account_advanced` →「将频道移至某品牌账号名下」点击后跳转
   `accounts.google.com/v3/signin/challenge/pwd`，页面原文「如需继续操作，请先验证您的身份」「输入您的密码」。
   需用户本人输一次密码。迁移未发生：入口仍在、品牌账号列表无 LEMESY、handle 未变。
2. **国家/地区 = China、语言 = English (US) → 未保存**
   `studio.youtube.com/channel/UCRzLSkJpS9bR2BsI4ciu_hw/settings/channel` 三次尝试（含刷新）
   全部只显示「糟糕，出了点问题。」，连表单都没渲染。属 YouTube 后台侧问题，与账号无关。
   只影响变现与地区限制，不影响上传与收录。

**修正一条之前的错误指导**
我曾说建频道时会问「使用你的名字 / 自定义名称」，实际当前界面**没有这个选项**，只有「用户名 + @标识名」，
所以建出来必然是个人频道。已向用户更正。

**品牌账号紧急度结论**：公开页显示名就是 LEMESY，看不到个人姓名，个人频道可正常用。
品牌账号的真正价值是「日后多人管理」，等要加管理员时再迁即可。

### 顺手修掉一个泄露：内部文档原来在线上公开

保存记录时发现 `https://lemesy.com/SEO-进度记录.md` 返回 **HTTP 200 / 19,344 bytes** ——
整个内部进度、待办、账号线索任何人都能读，还可能被搜索引擎抓到。同目录 `_cd.py` 等临时脚本
也是 HTTP 200。站点目录根下没有 `.vercelignore`，Vercel 把 md 和 py 一起发布了。

处理：
- 新增 `.vercelignore`，排除 `*.md`、`*.py`、`__pycache__/`、`.venv/`、`*.log`、系统垃圾文件
- 重新部署后核验：`SEO-进度记录.md` → **404**、`_cd.py` → **404**
- 正常文件未受影响：`index.html` / `factory-facts.html` / `sitemap.xml` / `llms.txt` /
  `llms-full.txt` / `robots.txt` / `chairs.html` / `contact.html` 全部 **200**
- 提交 `2053bae`

**以后新增内部文档一律放工作区根目录，不要放进 `site/novaris-image-match-site/`**，
即使有 `.vercelignore` 兜底，放错位置的风险不值得冒。

### 明天从这里开始（2026-12-17）

**我做（不依赖用户）**
1. **Bing 后台复核对账**：Sitemaps 是否出现 `sitemap.xml` 那一行
   - 有 → 结案，顺手记 Site Explorer 已收录页数，与 12/15 实测的 16 条对照
   - 仍 0 rows → 重新提交 `https://lemesy.com/sitemap.xml`
2. **写 3 条视频的拍摄脚本 + 上传文案**（用户已同意方向）：工厂巡览 / 14 款怎么选 / OEM 打样流程，各 60 秒，写成可直接照念
3. 站内收尾 4 项（半小时内）：5 个品类页首段补硬数字（现 14–16 词、0 个数字）、3 个对比页首段补数字、`product-modern-4d-track-recliner.html` title 补 `| LEMESY`、sitemap lastmod 分层（现在 49 条全同一天，信号等于没用）

**只有用户能做（按杠杆排序）**
1. 拍那 3 条视频（手机拍即可，不剪）
2. 输一次 Google 密码 → 我把频道迁品牌账号
3. B2B 目录注册 2 个（资料页我整理）
4. 14 款椅子外箱尺寸 + 毛重
5. GitHub 登录一次（本地已领先 origin **168 个提交**，无异地备份）
6. DNSPod 加 3 条 Resend DNS 记录（换 `website@lemesy.com` 发件身份）

**待观察**：YouTube 工作室设置页报错是否自行恢复；GA4 是否开始出现 `AI Assistant` 渠道数据。

---

## 2026-12-16（周三）

### 今天的结论一句话
技术层 40 项全 PASS、GSC 结案；唯一未结项是 **Bing 后台 Sitemaps 显示「0 rows」**，按 48 小时回填窗口，定在 12/17 复核。

### 1. 全站技术审计：40 项 PASS / 0 FAIL
脚本 `full_index_audit.py`（工作区根目录），输出 `_full_index_audit.json`。八节覆盖：
robots.txt、IndexNow key、sitemap.xml、48 页逐页可索引性、首页专项、Googlebot+bingbot UA 实测、
跳转链（www/http/http+www/exhibitions）、404 与 GSC 验证文件。

要点：
- robots.txt 5 行，`Allow: /`，仅 `Disallow: /api/`，未对 googlebot/bingbot 单独设限
- sitemap.xml：48 条、lastmod 全为 2026-12-15、无重复、全 https 主域名、不含 exhibitions/404
- 48 页逐页：状态码 / noindex / canonical 自引用 / title / description **0 处问题**；title、description 均无重复
- Googlebot 与 bingbot 分别抓 `/`、`/chairs.html`、`/about.html`、`/massage-chair-comparison.html`、`/blog-massage-chair-ce-certification.html` → 全部 200
- 跳转：www→主域名 308、http→https 308、exhibitions.html→contact.html 308

### 2. GSC：43 已收录 / 5 未收录，需要处理的 = 0
数据日期 2026/12/11（GSC 滞后 2–3 天），与 12/15 读数一致，无新增异常。

### 3. Bing：一处数据矛盾，待 12/17 复核
- 12/15 读：sitemap `https://lemesy.com/sitemap.xml`，Status **Success**，URLs discovered **48**
- 12/16 读：Sitemaps 页 **「0 rows」**，Site Explorer **「No data available」**，首页仍提示 48 小时内回填
- 两次读数不可能同时为真，**标为待核实，不猜**
- 已确定的事实：Bing 12/15 实测 `site:lemesy.com` 有 16 条结果；bingbot 今日抓取全部 200 → **抓取链路是通的，后台不显示数据 ≠ 没收录**

### 明天从这里开始（2026-12-17）
1. **只做一件事**：Bing 后台 → Sitemaps，看有没有 `sitemap.xml` 这一行
   - 有 → Bing 侧结案
   - 还是 0 rows → 重新提交 `https://lemesy.com/sitemap.xml`（主 Agent 可代做）
2. Bing 后台数据若已回填，顺手记下 Site Explorer 的已收录页数，与 16 条做对照
3. 其余优先级不变：14 款椅子外箱尺寸+毛重（用户提供）→ 站外信号（YouTube 优先）

### GA4 已上线（2026-12-16）
- 衡量 ID：**G-E9EJXCM8PT**｜账号 LEMESY（420868564）｜媒体资源 lemesy.com（570148674）｜数据流 16559595254｜时区 GMT+8｜币种 USD
- 代码位置：每个页面 `</head>` 前，gtag.js + config，异步加载
- 覆盖：**50 个 HTML 页面**（`googlecd607b729d161695.html` 是 GSC 验证文件，必须保持原样不改）
- 工具：`inject_ga4.py`（幂等，已注入会跳过）、`verify_ga4.py`（本地校验）、`verify_ga4_live.py`（线上校验）
- 部署：提交 `7562673`，Vercel 生产部署，线上 4 页实测 gtag 存在且位于 head，`gtag.js` 200
- **端到端已确认收数**：GA4 首页显示「过去 30 分钟活跃用户 1」，说明事件真的进库了
- 待办：GA4 里建「AI 助手」渠道组（chatgpt.com / perplexity.ai / copilot.microsoft.com / gemini.google.com / claude.ai）——**被「我的电子邮件接收偏好」弹窗挡住，需用户本人关掉弹窗**

### 术语修正：配件 → 其他按摩产品（2026-12-16，已上线）
- 用户指出：靠垫/按摩枕/气压靴/足疗机/床垫是**成品按摩产品**，不该叫 accessories（配件）
- 改动：全站 11 个文件 32 处，`accessories` → `other massage products`；**起订量数字一个没动**（5 件仍然 5 件）
- 逐条口径：
  - `5 units on accessories` → `5 units on other massage products`
  - `Accessories such as cushions…` → `Other massage products such as cushions…`
  - `Accessories start at five.` → `Other massage products start at five.`
  - `from US$11.50 accessories to US$488 massage chairs` → `from US$11.50 massage pillows to US$488 massage chairs`（$11.50 是按摩枕，原先写 accessories 不准确）
  - 装柜文章里泛指小件的 `accessories` 按语境改成 `other massage products` / `small products`
  - llms.txt / llms-full.txt 同步（AI 读的就是这两份，口径必须一致）
- 校验：9 个文件的 JSON-LD 全部仍可解析；线上 9 个 URL 复查 `accessor` 出现次数均为 0，新表述已生效
- 提交 `aefcc73`，Vercel Ready in 14s，IndexNow 已推 9 个 URL

### 实体页 /factory-facts.html 已上线（2026-12-16）
- 目的：给 AI 一个「一口气说清这家公司是谁」的可引用页面（GEO 的核心站内资产）
- 地址：https://lemesy.com/factory-facts.html
- 内容：21 行事实表 + 6 条 FAQ + 三个 JSON-LD（Organization / AboutPage / FAQPage）
- **数据来源全部是站上已公开的内容**，没有新造任何数字：`about.html`（成立年/人数/证书）、`factory.html`（厂房 5,000–10,000 m²、年产值 US$2.5–5M、TÜV Rheinland 2026-08-12）、`quality.html`（证书编号/发证机构/起止日期/认证范围）、`blog-payment-terms.html`（30% 定金 + 70% 发货前 T/T、FOB/CIF/EXW）、产品页（价格区间 $138–539、MOQ 1 台起）
- 刻意不写两项并说明原因：月产能、外箱尺寸与毛重（站上一贯口径：按型号/订单书面确认）
- 内链：`about.html` COMPANY FACTS 下方加一句指向新页
- llms.txt 新增「Start here」段，把实体页与对比页放在最前面
- sitemap 48 → **49 页**，IndexNow 已推 factory-facts + about
- 校验：本地 11 项 + 线上 10 项全 PASS；`about.html` 线上已含新链接；`llms.txt` 线上已含新页
- 提交 `1b298f8` + `de4c5ac`，Vercel Ready in 12s，已别名到 lemesy.com
- 脚本：`gen_factory_facts.py`、`check_factory_facts.py`、`verify_facts_live.py`
- 顺手修正：对比页 meta description 还写着「prices are quoted per order」，与加价后的页面矛盾，已改为「indicative FOB price… Prices are ranges, confirmed per order」（151 字符）

### 结论：4D/8D 不一致，判定不改（2026-12-16）
- 用户指出国际站 listing 对非主推品写得不准，不能拿它当标准 —— 成立
- 影响评估：搜索排名 **0 影响**；买家信任 **极小**（4D/8D 本非行业标准参数）；AI 一致性 **小**
- 优先级：站外被提及 >> 页面可摘录性 > 规格一致性。当前站外信号为 0，纠结规格一致性是排错优先级
- **决定：不动国际站标题，也不动站内 8D 表述**，此议题关闭
- 只留一条备忘：若日后买家按 8D 下单产生争议，需要一个内部定义；届时由用户提供，不代猜

### 对比页改造（2026-12-16，已上线）
- 页面：`massage-chair-comparison.html`（GSC 里「已抓取·尚未编入索引」的那一页）
- 改动：14 款矩阵表新增 **Price from（USD, FOB, indicative）** 列 + 每行型号链到对应产品页；列数 10 → 11
- 合并方式：矩阵里的 14 个型号名与 14 个产品页 H1 **一一对应（14/14 精确匹配）**，据此并联；价格取各产品页 KEY FACTS 的区间原值，MOQ 双向核对一致，无一处需要推断
- 口径统一：原来页面写着「不列价格」，但 14 个产品页都在列「US\$235–260」这类区间 → 同站两套说法。已统一为「指示性 FOB 区间 + 按订单确认」，并删掉「Prices」那条 bullet，「Three things」改「Two things」
- 校验：本地 10 项结构检查全 PASS、JSON-LD 4 段均可解析；线上 8 项检查全 PASS（14 个价格格、14 条产品链接、新文案、GA4 完好、日期 2026-12-16）
- 提交 `e6363dd` + `ed19f31`（sitemap 重建），Vercel 部署 Ready in 12s，已 301 别名到 lemesy.com
- IndexNow 已推送该页：200 OK
- 脚本：`extract_chair_facts.py`、`build_compare_table.py`、`gen_compare_price.py`、`check_page_html.py`、`verify_compare_live.py`

### ⚠️ 待用户决策：4 个产品页「网址与产品名不符」
| 网址（slug） | 页面实际卖的产品 |
|---|---|
| `product-4d-robotic-chair.html` | 8D Full Body Massage Chair Zero Gravity Leather |
| `product-4d-shiatsu-thai-chair.html` | 8D Zero Gravity Electric Full Body Massage Chair |
| `product-deluxe-shiatsu-chair.html` | 8D Zero Gravity Full Body … Vibration and Hot Compress |
| `product-modern-4d-track-recliner.html` | 8D Zero Gravity Shiatsu Roller Massage Chair |

- 另：`product-modern-4d-track-recliner.html` 的 title 缺品牌后缀「| LEMESY」（其余 13 页都有）
- 未动手，因为改网址等于改结构，需要 301 + sitemap + GSC 重新确认，属结构决策
- 建议方案：网址不动，只把 title/H1 与 slug 对齐（或反向改 slug 并加 301）；两种都要用户拍板

### 方向调整（2026-12-16 用户决定）
- **不做波兰市场**：波兰语 B2B 落地页 `/fotele-masujace-producent.html` 取消，从待办中移除。
- **新目标：AI 推荐流量（GEO）** —— 争取在 ChatGPT / Perplexity / Google AI 概览 / Copilot 回答「按摩椅工厂推荐」类问题时被引用。
- 判断依据：站内 48 页技术层已全 PASS，边际收益低；GEO 的瓶颈在站外被提及与可摘录性，与现有短板重合。

---

## 2026-12-15（周二）

### 今天的结论一句话
技术层收录无任何堵塞，GSC 与 Bing 都已闭环；真正的瓶颈转移到**站外信号仍是 0**和**缺少 14 款椅子的包装数据**。

### 1. GSC：审计完成，结案
| 项 | 数值 |
|---|---|
| 已知页面 | 48 |
| 已编入索引 | 43（90%） |
| 未编入索引 | 5 |
| — 备用网页（有适当的规范标记） | 1 → `https://lemesy.com/index.html`，**正常归并，不是缺陷** |
| — 已发现·尚未编入索引 | 3（等即可） |
| — 已抓取·尚未编入索引 | 1（等即可） |
| 需要处理的 | **0** |

- 判定依据：GSC「网页索引编制 → 网页」页 + 展开三条原因后的明细截图。
- `index.html` 的 canonical 指向 `https://lemesy.com/`，Google 认了规范标记，因此长期会一直挂在「备用网页」下。**这是完美状态，不是错误。**
- GSC 数据滞后 2–3 天；Bing 首页提示数据回填需 48 小时。
- 以后每月看一次即可，唯一判断标准：已编入索引数字是否继续上涨，到 47–48 即封顶。

### 2. 代码修复（已上线）
提交：
- `2cad385` — `fix(seo): about.html indexable + company facts; tighten 9 titles and 4 descriptions; 301 exhibitions stub; nav About -> about.html`（51 files, +104/−95，新建 `vercel.json`）
- `e9957d8` — `chore(seo): rebuild sitemap after commit so lastmod is accurate (48 pages, about.html included)`

具体改动：
- `about.html`：`noindex,follow` → `index,follow`；标题改为 `About LEMESY: Massage Chair Manufacturer in Fujian`；删掉「page-moved」横幅；新增 COMPANY FACTS 区块（值全部取自该页自带 Organization JSON-LD，未新造事实）
- 9 个标题从 70–88 字符压到 53–61 字符
- 4 个描述从 172–221 字符压到 144–158 字符
- 99 处导航 `About Us` 链接指向 `about.html`
- `exhibitions.html`：新增 `vercel.json` 做 301 → `contact.html`，不进 sitemap
- `build_sitemap.py`：SKIP 集合改为 `{404.html, exhibitions.html, googlecd607b729d161695.html}`（原来还含 `about.html`），注释同步更新

上线与核验：
- Vercel 部署 `✓ Ready in 28s`，Aliased 到 `https://lemesy.com`
- `verify_indexing_live.py` → **22/22 PASS**
- `submit_indexnow.py` → 48 urls，**200 OK**（今天又补推了一次，仍 200 OK）

### 3. Bing：技术层全通，站长工具已接入
技术层 20 项检查全部通过（`bing_audit.py`）：
- `robots.txt` 200，`Allow: /`，仅 `Disallow: /api/`，已声明 sitemap，**未限制 bingbot**
- IndexNow key 文件 `44cWSL0cbqdLHc9Jm0EZPbV2ilYJyxFT.txt` 200，内容正确，`text/plain`
- `sitemap.xml` 200，XML 合法，48 条页面，lastmod 全为 2026-12-15
- 首页 200，无 `X-Robots-Tag`，无 `meta robots noindex`，canonical 自引用，H1 唯一
- bingbot UA 实测抓取首页 / chairs / products / about / massage-chair-comparison **全部 200**
- `https://www.lemesy.com/*` → **308** → `https://lemesy.com/*`（正确）
- `http://lemesy.com/` → **308** → `https://lemesy.com/`（正确）

Bing 站长工具（**已导入成功**）：
- 账号：`fjlms6251@gmail.com`
- 站点：`https://lemesy.com/`（**https，正确**）
- 验证：已验证的管理员，经核实「从 GSC 导入」，角色 Administrator
- Sitemap：`https://lemesy.com/sitemap.xml`，提交 12/15/2026（Imported），抓取 12/15/2026，状态 **Success**，发现 URL **48**

Bing 实际收录（`site:lemesy.com` 浏览器实测）：
- **16 条结果**（Bing 此数字本身偏低估，但和 GSC 的 43 差距是实的）
- 前 10 条里 **5 条是 `www.lemesy.com`**（旧索引残留，308 已生效，属待合并的陈旧条目）
- 品牌词 `lemesy massage chair` → `lemesy.com` 排 **第 1、第 2 位**，压过 `lemesy.en.alibaba.com` 与 Alibaba/Aliexpress 页面

### 4. 本轮踩过的坑（下次别再犯）
1. **HTTP 直连抓 Bing SERP 不可信**：`bing.com/search` 会对非浏览器 UA 返回完全无关的站（三个查询分别返回影视站 / 伦敦时间 / Microsoft 页面）。判定 Bing 收录必须用真实浏览器。
2. **Bing 结果链接是 `bing.com/ck/a?...&u=a1<base64url>`**，需解码才能看真实域名。
3. **`urllib` 的 `OpenerDirector.open()` 不接受 `context` 参数**，传了会 `TypeError`；检测跳转要用自定义 `HTTPRedirectHandler` 且不传 `context`。
4. **浏览器子代理会话卡死后的恢复路径**：先 `sessions_stop` 确认资源终止 → 若宿主仍把新任务路由回死会话（报 `This child session cannot continue until its resource shutdown is confirmed`），改用**另一个 `reusable: true` 的已完成 browser 会话**发 `sessions_send`，可以正常执行。
5. **`general` 子代理没有浏览器控制能力**（无 `browser_script` / CDP），别再把浏览器任务派给它。
6. **PowerShell 内联 `python -c` 带引号 HTML 必炸**（`ParserError: Missing type name after '['`），一律写 `.py` 文件再执行。
7. **git 命令要在 `site/novaris-image-match-site` 下执行**，工作区根目录不是 git 仓库。
8. **sitemap 生成顺序**：先 `git commit`，再跑 `build_sitemap.py`（脚本读 `git log -1 --format=%cs` 取 lastmod），反过来会产生滞后日期。

### 5. 环境备忘
- 站点目录：`C:\Users\Win10\AccioWork\2026-08-13-15-14-12-372-dea15c1f\site\novaris-image-match-site`
- 缓存版本：`?v=24`（本轮未改样式，无需递增）
- Vercel 部署：`vercel whoami` 返回 Logged out，**每次必须带 token**，且需 `sandbox_permissions: require_escalated`
- 本轮新增脚本（工作区根目录）：`audit_indexing.py`、`audit_indexing2.py`、`audit_indexing3.py`、`fix_indexing.py`、`verify_indexing_live.py`、`bing_audit.py`、`bing_index_probe.py`、`bing_serp_parse.py`、`bing_serp_decode.py`、`www_check.py`、`www_check2.py`

---

## 明天从这里开始（2026-12-16）

### 先做这三件（按投入产出比排序）

**① 等用户给 14 款按摩椅的外箱尺寸与毛重** —— 当前最高优先级，一项数据解锁三处
- 需要字段：每款的**外箱长×宽×高（cm）** + **毛重（kg）**
- 解锁 1：产品详情页补包装数据
- 解锁 2：`massage-chair-comparison.html` 14 款对比表补「装箱体积」
- 解锁 3：`blog-container-loading-freight.html` 把现在的**明写假设柜量**换成真实数字（这篇目前所有柜量都是假设）

**② 站外信号从 0 做到 1** —— 这是 AI 推荐流量和 Google 排名的共同瓶颈
- 机制：AI 推荐和 Google 排名是同一个机制，**都吃「别人说过你」，不吃「你自己说自己好」**
- 待做：领英公司页 + ≥4 条帖子；≥10 个 B2B 目录 citation（`europages.com`、`kompass.com` 优先，波兰本地低质目录如 `katalog-plus.pl` 不值得投）；1 个 YouTube 视频
- 当前状态：**全部为 0**

**③ 波兰语 B2B 落地页 `/fotele-masujace-producent.html`**
- 方案已定：Title / H1 / 5 个内容模块 / 内链 / 转化入口都已给出
- **卡在一个确认**：波兰语由我直出，还是用户找人翻（我的建议：我出，但找懂波兰语的人过一遍口吻，尤其 `producent` 与 `hurt` 的用法）
- 已知 ✓本轮 SERP 真实出现的表达：`fotele masujące dla firm`、`fotel do masażu hurtownia`、`fotel masujący zero gravity`、`fotel masujący dla gabinetu`

### 再看 Bing 数据（今天导入后需等 48 小时）
- 打开 `https://www.bing.com/webmasters/home`
- 看 **Search Performance**：已收录页数有没有从 16 涨上去
- 看 **Site Explorer**：Bing 实际收录的 URL 清单
- 两页截图发我，我核对哪些页面还没进、哪些需要手动推
- 手动请求收录只能用户本人操作，每天约 10 条配额（GSC 与 Bing 各自）

### 可选收尾项
- **P2**：`massage-chair-comparison.html` 表格下加一段 120 词欧盟/波兰小节（230V、CE、E 型插头、Gdańsk/Gdynia 港口）
- **P3**：`chairs.html` 页头加一句面向欧盟买家的说明并链到 P1
- **小瑕疵**：`about.html` 里「Meet Our Team →」按钮指向自己，下次顺手修掉

---

## 长期待办（不分日期）

### 内容与产品
- 剩余 **29 款按摩椅铺页**（卡在两点：3D/4D 标注口径未定；「From 价」取哪一档未定）
- Catalogue PDF 留资（未开始）
- 商品视频：店铺 91 个商品 videos 全空，需实拍

### 证书
- 补 5 张 LVD + 靠垫 RoHS
- 按摩枕 2021 旧标准待重测
- 399×561 的证书扫描件需高清重扫

### 邮件基础设施
- Resend 发件身份：当前仍是 `onboarding@resend.dev`，用户说「先用先」
- 待办：`lemesy.com` 域名验证的 3 条 DNS 记录加到 DNSPod，**MX 那条绝对不能加**
- 验证完成后再把 `INQUIRY_FROM` 换成 `website@lemesy.com`，才能抄送同事
- 纪律：冷邮件每天 5–10 封手动、首封纯文本、不买列表群发
- SPF `v=spf1 include:spf.mail.qq.com ~all`、DMARC `p=none` 已配置

### 其他
- GitHub 远端落后（GCM 弹窗卡住），需用户手动登录一次
- Semrush（3UE 共享席位）已判定**不可用**：账号套餐对结果数据整体封锁，三次模块探测 + 一次对照实验（`logic game` 美国库同样 0 行）证实。**不再在 Semrush 上花时间，也不建议购买。**

---

## 站点基线（2026-12-15）
- 页面：48 个可收录页（sitemap 48 条，含 `about.html`，不含 `exhibitions.html` 与 `404.html`）
- 导航 7 项：`Home · Products▾ · Factory · OEM & ODM · Quality · About Us · Blog`
- 产品详情页 19 个（6 个首轮 + 13 款按摩椅）
- 长文 12 篇（`blog.html` 为真列表页）
- 询盘通道：`api/inquiry.js`（Vercel Function）+ Resend，失败降级为预填 mailto
- WhatsApp：`wa.me/8615359132594`，右下角悬浮按钮 + 页脚入口 + HOW WE WORK 两卡
