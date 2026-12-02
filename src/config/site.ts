export const siteConfig = {
  brandName: "Accurva Consulting Inc.",
  location: "Calgary, Alberta, Canada",
  email: "support@accurva.ca",
  langs: {
    "zh-Hant": {
      nav: {
        solutions: "核心能力",
        scenarios: "主要核心方案",
        process: "合作流程",
        cta: "聯絡評估",
      },
      hero: {
        badge: "Calgary · 企業營運系統與 AI 自動化",
        title: "更輕量的系統，更省時的營運。",
        desc: "Accurva 專為 Calgary 中小企業打造現代化網站門面、中英雙語 AI 助理與日常行政自動化——無需自建內部 IT 部門，亦無需複雜的企業級架構，助您以最低成本全面提升營運效率。",
        primaryCta: "聯絡了解詳情",
        secondaryCta: "瀏覽核心方案",
        trust: [
          "紮根 Calgary · 創辦人親自交付",
          "繁簡中文及英文三語原生支援",
          "低 TCO 容器架構 · 零平台綁定",
        ],
      },
      solutions: {
        eyebrow: "核心能力",
        title: "專為沒有龐大 IT 團隊的企業打造。",
        desc: "大多數中小企業並不需要空泛的 AI 策略簡報，而是需要清晰的營運系統與切實省時的自動化方案。",
        cards: [
          {
            tag: "系統與門面",
            title: "現代化網站建置與雲端部署",
            desc: "為缺乏官方網站或網站過時的企業，打造極速載入、支援中英雙語與 SEO/AI 搜尋優化的專業門面。採用可攜式架構，未來可隨時無縫遷移至獨立伺服器。",
          },
          {
            tag: "客戶服務",
            title: "24/7 雙語 AI 客服與預約管理",
            desc: "全天候即時回應英文及中文查詢，自動將對話轉化為日曆預約與排期跟進，大幅減少人工來回溝通與非營業時間的潛在客戶流失。",
          },
          {
            tag: "日常營運",
            title: "行政流程與文件自動化",
            desc: "從單據整理、表單資料擷取、報價與通知到跨工具數據同步，協助團隊擺脫重複性行政文書，降低人手輸入誤差。",
          },
          {
            tag: "低成本與可擴展",
            title: "輕量化自建架構，完全由您掌控",
            desc: "堅持以投資回報（ROI）與可量化成效為先，只在能實質省時或增收時建議導入。所有系統維持極低總持有成本（TCO），絕無平台鎖定風險。",
          },
        ],
      },
      scenarios: {
        eyebrow: "主要核心方案",
        title: "針對高重複營運瓶頸，提供務實可落地的解決方案。",
        desc: "圍繞真實日常工作流設計，先整理流程再疊加輕量自動化，讓每一項改善都清晰可見。",
        tabs: [
          {
            num: "01",
            label: "庫存與倉儲管理",
            tag: "B2B 物流與批發",
            title: "加快點貨庫位查詢、相似建材辨識與建商通知。",
            desc: "針對貨倉與建築原材料批發的日常高頻場景，將人手翻查庫位、肉眼比對相似型號建材，以及逐一通知合作建築商報價與到貨變動的流程數字化與自動化。",
            valueLabel: "核心價值",
            valueText: "縮短盤點、查貨與報價跟進時間，降低人手核對錯漏。",
            featuresLabel: "重點功能與實際改善",
            features: [
              {
                title: "即時庫位與進出貨點數查詢",
                desc: "前線人員快速核對貨品庫位與庫存狀態，減少來回倉區翻找與重複點算工時。",
              },
              {
                title: "相似建材輔助辨識查貨",
                desc: "透過相片與規格比對快速鎖定外觀相近建材型號，避免執錯貨或出錯單。",
              },
              {
                title: "合作建築商報價與存貨變動通知",
                desc: "到貨、缺貨或價格調整時自動整理清單並經人手核准發出通知，加快建商報價回應。",
              },
            ],
          },
          {
            num: "02",
            label: "客戶預約與跟進",
            tag: "動態排期服務",
            title: "簡化對話預約排期與即日順延改期跟進。",
            desc: "支援 WhatsApp / Telegram 預約時段安排與 SMS 確認通知，並協助師傅在即日時間臨時調整時，快速通知受影響客戶及更新排程。",
            valueLabel: "核心價值",
            valueText: "減少人手反覆對期時間，提升排期協調效率與客戶體驗。",
            featuresLabel: "重點功能與實際改善",
            features: [
              {
                title: "按服務時長匹配空檔與確認",
                desc: "自動比對師傅時段並發送確認通知，減少人工來回對期與漏接查詢。",
              },
              {
                title: "即日順延與改期快速協調",
                desc: "師傅臨時順延時通知受影響客人並提議新時段，同步更新排程看板。",
              },
              {
                title: "人手審批把關與例外轉交",
                desc: "遇客人拒絕新時段或特殊調整時轉交人手確認，避免全自動誤改排程。",
              },
            ],
          },
          {
            num: "03",
            label: "中小企共通營運",
            tag: "行政與網站基建",
            title: "整理日常行政流程與低成本對外基建。",
            desc: "涵蓋會計及一般小型公司單據整理、跨系統資料同步與跟進提醒，配搭低 TCO 三語靜態網站與企業電郵基礎建設。",
            valueLabel: "核心價值",
            valueText: "減少重複行政工時與平台鎖定成本，讓團隊專注核心業務。",
            featuresLabel: "重點功能與實際改善",
            features: [
              {
                title: "單據整理、資料同步與缺漏追問",
                desc: "協助擷取單據欄位、同步跨工具資料及提醒缺漏文件，減少人手抄寫錯漏。",
              },
              {
                title: "低 TCO 三語網站與企業電郵",
                desc: "以輕量靜態架構與完整 DNS 驗證部署專業網站與企業電郵，維持低長期擁有成本。",
              },
              {
                title: "人手審批關卡與可攜式架構",
                desc: "關鍵寫入與對外發信保留人手把關，架構清晰易維護，避免高昂平台綁定。",
              },
            ],
          },
          {
            num: "04",
            label: "主動客源捕捉系統",
            tag: "Inbound 獲客與量化",
            title: "建立主動吸客入口與前後成效追蹤。",
            desc: "協助抗拒 Cold Call 的中小企建立清晰對外吸客入口與查詢分流跟進，並以 Before / After 指標檢視效率與轉化成效。",
            valueLabel: "核心價值",
            valueText: "提升查詢回應速度與線索跟進清晰度，成效有跡可循。",
            featuresLabel: "重點功能與實際改善",
            features: [
              {
                title: "低門檻主動吸客與查詢入口",
                desc: "建立清晰查詢與預約路徑，加快首次回覆速度，減少潛在客戶流失。",
              },
              {
                title: "查詢意圖分流與跟進提醒",
                desc: "自動整理查詢重點與跟進提醒，協助團隊集中處理有效線索。",
              },
              {
                title: "Before / After 成效對比追蹤",
                desc: "鎖定開工前基線並對比導入後回覆時效與線索進展，讓成效可量化檢視。",
              },
            ],
          },
        ],
      },
      process: {
        eyebrow: "合作流程",
        title: "由系統建置到 AI 落地的務實三步。",
        steps: [
          {
            num: "01",
            title: "營運診斷與梳理",
            desc: "檢視您現有的網站、工具與日常營運瓶頸，坦誠評估最值得優先建置或自動化的環節。",
          },
          {
            num: "02",
            title: "快速建置與試點",
            desc: "先建立穩固的基礎系統並疊加核心自動化功能，以明確指標快速驗證實際成效，拒絕冗長開發。",
          },
          {
            num: "03",
            title: "交接與穩定託管",
            desc: "提供清晰操作文件與團隊上手指導，並可按需提供低成本 24/7 雲端託管與持續維護。",
          },
        ],
      },
      cta: {
        eyebrow: "開始對話",
        title: "準備好升級您的業務營運系統？",
        desc: "歡迎直接發送電郵至 support@accurva.ca 交流您的業務流程與營運需求，探討最具性價比的系統與自動化方案。",
        emailBtn: "直接發送電郵",
        copyBtn: "複製電郵",
        copied: "已複製 ✓",
        disclosurePrefix: "本網站查詢回覆可能涉及 AI 輔助及加拿大境外雲端服務處理，詳情請參閱",
        disclosureLink: "私隱政策與披露",
        disclosureSuffix: "。",
      },
      footer: {
        summary: "為加拿大 Calgary 中小企業提供務實、簡潔且可擴展的營運系統建置與 AI 自動化方案。",
        privacyLink: "私隱政策",
        rights: "版權所有。",
      },
    },
    "zh-Hans": {
      nav: {
        solutions: "核心能力",
        scenarios: "主要核心方案",
        process: "合作流程",
        cta: "联络评估",
      },
      hero: {
        badge: "Calgary · 企业运营系统与 AI 自动化",
        title: "更轻量的系统，更省时的运营。",
        desc: "Accurva 专为 Calgary 中小企业打造现代化网站门面、中英双语 AI 助理与日常行政自动化——无需自建内部 IT 部门，亦无需复杂的企业级架构，助您以最低成本全面提升运营效率。",
        primaryCta: "联络了解详情",
        secondaryCta: "浏览核心方案",
        trust: [
          "扎根 Calgary · 创始人亲自交付",
          "繁简中文及英文三语原生支持",
          "低 TCO 容器架构 · 零平台绑定",
        ],
      },
      solutions: {
        eyebrow: "核心能力",
        title: "专为没有庞大 IT 团队的企业打造。",
        desc: "大多数中小企业并不需要空泛的 AI 策略简报，而是需要清晰的运营系统与切实省时的自动化方案。",
        cards: [
          {
            tag: "系统与门面",
            title: "现代化网站建置与云端部署",
            desc: "为缺乏官方网站或网站过时的企业，打造极速加载、支持中英双语与 SEO/AI 搜索优化的专业门面。采用可移植架构，未来可随时无缝迁移至独立服务器。",
          },
          {
            tag: "客户服务",
            title: "24/7 双语 AI 客服与预约管理",
            desc: "全天候即时回应英文及中文查询，自动将对话转化为日历预约与排期跟进，大幅减少人工来回沟通与非营业时间的潜在客户流失。",
          },
          {
            tag: "日常运营",
            title: "行政流程与文件自动化",
            desc: "从单据整理、表单资料撷取、报价与通知到跨工具数据同步，协助团队摆脱重复性行政文书，降低人手输入误差。",
          },
          {
            tag: "低成本与可扩展",
            title: "轻量化自建架构，完全由您掌控",
            desc: "坚持以投资回报（ROI）与可量化成效为先，只在能实质省时或增收时建议导入。所有系统维持极低总持有成本（TCO），绝无平台锁定风险。",
          },
        ],
      },
      scenarios: {
        eyebrow: "主要核心方案",
        title: "针对高重复运营瓶颈，提供务实可落地的解决方案。",
        desc: "围绕真实日常工作流设计，先整理流程再叠加轻量自动化，让每一项改善都清晰可见。",
        tabs: [
          {
            num: "01",
            label: "库存与仓储管理",
            tag: "B2B 物流与批发",
            title: "加快点货库位查询、相似建材辨识与建商通知。",
            desc: "针对货仓与建筑原材料批发的日常高频场景，将人手翻查库位、肉眼比对相似型号建材，以及逐一通知合作建筑商报价与到货变动的流程数字化与自动化。",
            valueLabel: "核心价值",
            valueText: "缩短盘点、查货与报价跟进时间，降低人手核对错漏。",
            featuresLabel: "重点功能与实际改善",
            features: [
              {
                title: "即时库位与进出货点数查询",
                desc: "前线人员快速核对货品库位与库存状态，减少来回仓区翻找与重复点算工时。",
              },
              {
                title: "相似建材辅助辨识查货",
                desc: "透过相片与规格比对快速锁定外观相近建材型号，避免执错货或出错单。",
              },
              {
                title: "合作建筑商报价与存货变动通知",
                desc: "到货、缺货或价格调整时自动整理清单并经人手核准发出通知，加快建商报价响应。",
              },
            ],
          },
          {
            num: "02",
            label: "客户预约与跟进",
            tag: "动态排期服务",
            title: "简化对话预约排期与即日顺延改期跟进。",
            desc: "支持 WhatsApp / Telegram 预约时段安排与 SMS 确认通知，并协助师傅在即日时间临时调整时，快速通知受影响客户及更新排程。",
            valueLabel: "核心价值",
            valueText: "减少人手反复对期时间，提升排期协调效率与客户体验。",
            featuresLabel: "重点功能与实际改善",
            features: [
              {
                title: "按服务时长匹配空档与确认",
                desc: "自动比对师傅时段并发送确认通知，减少人工来回对期与漏接查询。",
              },
              {
                title: "即日顺延与改期快速协调",
                desc: "师傅临时顺延通知受影响客人并提议新时段，同步更新排程看板。",
              },
              {
                title: "人手审批把关与例外转交",
                desc: "遇客人拒绝新时段或特殊调整时转交人手确认，避免全自动误改排程。",
              },
            ],
          },
          {
            num: "03",
            label: "中小企共通运营",
            tag: "行政与网站基建",
            title: "整理日常行政流程与低成本对外基建。",
            desc: "涵盖会计及一般小型公司单据整理、跨系统资料同步与跟进提醒，配搭低 TCO 三语静态网站与企业电邮基础设施。",
            valueLabel: "核心价值",
            valueText: "减少重复行政工时与平台锁定成本，让团队专注核心业务。",
            featuresLabel: "重点功能与实际改善",
            features: [
              {
                title: "单据整理、资料同步与缺漏追问",
                desc: "协助撷取单据栏位、同步跨工具资料及提醒缺漏文件，减少人手抄写错漏。",
              },
              {
                title: "低 TCO 三语网站与企业电邮",
                desc: "以轻量静态架构与完整 DNS 验证部署专业网站与企业电邮，维持低长期拥有成本。",
              },
              {
                title: "人手审批关卡与可携式架构",
                desc: "关键写入与对外发信保留人手把关，架构清晰易维护，避免高昂平台绑定。",
              },
            ],
          },
          {
            num: "04",
            label: "主动客源捕捉系统",
            tag: "Inbound 获客与量化",
            title: "建立主动吸客入口与前后成效追踪。",
            desc: "协助抗拒 Cold Call 的中小企业建立清晰对外吸客入口与查询分流跟进，并以 Before / After 指标检视效率与转化成效。",
            valueLabel: "核心价值",
            valueText: "提升查询回应速度与线索跟进清晰度，成效有迹可循。",
            featuresLabel: "重点功能与实际改善",
            features: [
              {
                title: "低门槛主动吸客与查询入口",
                desc: "建立清晰查询与预约路径，加快首次回复速度，减少潜在客户流失。",
              },
              {
                title: "查询意图分流与跟进提醒",
                desc: "自动整理查询重点与跟进提醒，协助团队集中处理有效线索。",
              },
              {
                title: "Before / After 成效对比追踪",
                desc: "锁定开工前基线并对比导入后回复时效与线索进展，让成效可量化检视。",
              },
            ],
          },
        ],
      },
      process: {
        eyebrow: "合作流程",
        title: "由系统建置到 AI 落地的务实三步。",
        steps: [
          {
            num: "01",
            title: "运营诊断与梳理",
            desc: "检视您现有的网站、工具与日常运营瓶颈，坦诚评估最值得优先建置或自动化的环节。",
          },
          {
            num: "02",
            title: "快速建置与试点",
            desc: "先建立稳固的基础系统并叠加核心自动化功能，以明确指标快速验证实际成效，拒绝冗长开发。",
          },
          {
            num: "03",
            title: "交接与稳定托管",
            desc: "提供清晰操作文件与团队上手指导，并可按需提供低成本 24/7 云端托管与持续维护。",
          },
        ],
      },
      cta: {
        eyebrow: "开始对话",
        title: "准备好升级您的业务运营系统？",
        desc: "欢迎直接发送电邮至 support@accurva.ca 交流您的业务流程与运营需求，探讨最具性价比的系统与自动化方案。",
        emailBtn: "直接发送电邮",
        copyBtn: "复制电邮",
        copied: "已复制 ✓",
        disclosurePrefix: "本网站查询回复可能涉及 AI 辅助及加拿大境外云端服务处理，详情请参阅",
        disclosureLink: "隐私政策与披露",
        disclosureSuffix: "。",
      },
      footer: {
        summary: "为加拿大 Calgary 中小企业提供务实、简洁且可扩展的运营系统建置与 AI 自动化方案。",
        privacyLink: "隐私政策",
        rights: "版权所有。",
      },
    },
    en: {
      nav: {
        solutions: "Capabilities",
        scenarios: "Major Core Solutions",
        process: "Process",
        cta: "Contact",
      },
      hero: {
        badge: "Calgary · Business Systems & AI Automation",
        title: "Leaner Systems. Smarter Operations.",
        desc: "Accurva builds modern websites, bilingual AI assistants, and everyday workflow automation for Calgary SMBs—without requiring an internal IT department or heavy enterprise overhead.",
        primaryCta: "Get in Touch",
        secondaryCta: "Explore Solutions",
        trust: [
          "Based in Calgary · Direct Founder Delivery",
          "Traditional, Simplified & English Support",
          "Low-TCO Architecture · Zero Lock-In",
        ],
      },
      solutions: {
        eyebrow: "System Capabilities",
        title: "Built for teams without a dedicated IT department.",
        desc: "Most SMBs do not need abstract AI slide decks—they need practical operational systems and time-saving automation.",
        cards: [
          {
            tag: "Web & Hosting",
            title: "Modern Websites & Cloud Deployment",
            desc: "Fast, responsive websites with bilingual/trilingual readiness and search visibility for businesses starting from scratch or replacing outdated pages, with portable deployment.",
          },
          {
            tag: "Client Engagement",
            title: "24/7 AI Inquiries & Scheduling Flow",
            desc: "Respond to customer inquiries around the clock and streamline appointment scheduling and follow-ups without manual back-and-forth.",
          },
          {
            tag: "Operations",
            title: "Workflow & Document Automation",
            desc: "Automate document sorting, data extraction, quote/stock notifications, and cross-tool updates to cut repetitive manual entry.",
          },
          {
            tag: "Low TCO & Control",
            title: "Lean Architecture, Full Ownership",
            desc: "Focused on practical ROI and measurable before-and-after impact with low total cost of ownership and zero vendor lock-in.",
          },
        ],
      },
      scenarios: {
        eyebrow: "Major Core Solutions",
        title: "Practical solutions built around high-friction workflows.",
        desc: "Designed around real daily operations—streamlining core processes first and layering lightweight automation where it saves measurable time.",
        tabs: [
          {
            num: "01",
            label: "Inventory & Warehouse",
            tag: "B2B Logistics & Wholesale",
            title: "Faster inventory lookups, visual material checks & contractor alerts.",
            desc: "Digitizes and streamlines high-frequency warehouse and building-material workflows—replacing manual bin hunting, visual guesswork on similar SKUs, and manual contractor quote/stock notifications.",
            valueLabel: "Core Value",
            valueText: "Shorter count, lookup, and quote follow-up times with fewer manual errors.",
            featuresLabel: "Key Capabilities & Improvements",
            features: [
              {
                title: "Real-Time Bin & Receiving Count Lookup",
                desc: "Staff quickly verify bin locations and stock status, cutting aisle hunting and recount hours.",
              },
              {
                title: "Photo-Assisted Similar Material Lookup",
                desc: "Match visually similar building materials via photo and spec checks to avoid picking or order mistakes.",
              },
              {
                title: "Contractor Quote & Stock-Change Alerts",
                desc: "Prepare quote and stock-change updates with human approval to speed up contractor follow-through.",
              },
            ],
          },
          {
            num: "02",
            label: "Booking & Scheduling",
            tag: "Dynamic Scheduling",
            title: "Streamlined appointment booking & same-day delay updates.",
            desc: "Supports WhatsApp/Telegram booking slot matching and SMS confirmations, while helping stylists notify affected clients and update schedules during same-day delays.",
            valueLabel: "Core Value",
            valueText: "Less back-and-forth coordination time and smoother client scheduling.",
            featuresLabel: "Key Capabilities & Improvements",
            features: [
              {
                title: "Duration-Aware Slot Matching & Confirmation",
                desc: "Match service duration to open slots and send confirmations with less manual back-and-forth.",
              },
              {
                title: "Same-Day Delay Notifications & Rescheduling",
                desc: "Alert affected clients, propose alternative times, and update the schedule when delays occur.",
              },
              {
                title: "Human Approval & Exception Escalation",
                desc: "Route declined slots or special adjustments to staff so schedules stay accurate.",
              },
            ],
          },
          {
            num: "03",
            label: "SMB Admin & Web",
            tag: "Ops & Web Foundation",
            title: "Cleaner daily admin workflows & low-TCO web infrastructure.",
            desc: "Covers document organization, cross-system syncing, and follow-up reminders for accounting and small businesses, paired with low-TCO trilingual websites and business email.",
            valueLabel: "Core Value",
            valueText: "Lower repetitive admin hours and ongoing software lock-in.",
            featuresLabel: "Key Capabilities & Improvements",
            features: [
              {
                title: "Document Sorting, Syncing & Missing-File Reminders",
                desc: "Extract document fields, sync across tools, and follow up on missing items with fewer manual entry errors.",
              },
              {
                title: "Low-TCO Trilingual Site & Business Email",
                desc: "Deploy a fast static site and verified business email with minimal ongoing overhead.",
              },
              {
                title: "HITL Controls & Portable Architecture",
                desc: "Keep human review on key writes and external sends with a clean, maintainable stack.",
              },
            ],
          },
          {
            num: "04",
            label: "Inbound Lead Engine",
            tag: "No-Cold-Call Growth",
            title: "Structured inbound capture & before/after tracking.",
            desc: "Helps SMBs avoiding cold calls establish clear inquiry entry points and routing, tracked against before-and-after efficiency and lead metrics.",
            valueLabel: "Core Value",
            valueText: "Faster inquiry response and clearer visibility into lead flow and outcomes.",
            featuresLabel: "Key Capabilities & Improvements",
            features: [
              {
                title: "Low-Friction Inbound Inquiry Entry",
                desc: "Create clear inquiry and booking paths that improve speed to lead and reduce drop-off.",
              },
              {
                title: "Intent Routing & Follow-Up Prompts",
                desc: "Organize inquiry intent and follow-up reminders so qualified leads stay on track.",
              },
              {
                title: "Before / After Benchmark Tracking",
                desc: "Establish a baseline and compare response speed and lead progress after rollout.",
              },
            ],
          },
        ],
      },
      process: {
        eyebrow: "How We Work",
        title: "Three practical steps from system setup to AI adoption.",
        steps: [
          {
            num: "01",
            title: "Workflow Audit",
            desc: "Review your current tools, website, and bottlenecks to identify where practical setup or automation delivers real value.",
          },
          {
            num: "02",
            title: "Focused Build & Pilot",
            desc: "Establish solid foundations first and layer targeted automation with clear checkpoints rather than over-engineering.",
          },
          {
            num: "03",
            title: "Handover & Support",
            desc: "Provide clear documentation and optional low-cost 24/7 hosting and ongoing maintenance as your needs grow.",
          },
        ],
      },
      cta: {
        eyebrow: "Start a Conversation",
        title: "Ready to streamline your business operations?",
        desc: "Send an email to support@accurva.ca with your current workflows and goals to discuss a practical, low-TCO setup.",
        emailBtn: "Send Email",
        copyBtn: "Copy Email",
        copied: "Copied ✓",
        disclosurePrefix: "Inquiries may involve AI-assisted triage and cloud processing outside Canada. See our ",
        disclosureLink: "Privacy Policy & Disclosure",
        disclosureSuffix: ".",
      },
      footer: {
        summary: "Practical, maintainable business systems and AI automation for SMBs in Calgary, Alberta.",
        privacyLink: "Privacy Policy",
        rights: "All rights reserved.",
      },
    },
  },
};