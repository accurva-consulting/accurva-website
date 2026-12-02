export type Lang = 'zh-Hant' | 'zh-Hans' | 'en';

export interface ServicePillar {
  id: string;
  tag: Record<Lang, string>;
  title: Record<Lang, string>;
  problem: Record<Lang, string>;
  solution: Record<Lang, string>;
  aiRole: Record<Lang, string>;
  measurement: Record<Lang, string>;
  control: Record<Lang, string>;
}

export interface SiteConfig {
  brandName: string;
  domain: string;
  previewUrl: string;
  email: string;
  location: Record<Lang, string>;
  hero: {
    badge: Record<Lang, string>;
    headline: Record<Lang, string>;
    subheadline: Record<Lang, string>;
    trustItems: Record<Lang, string[]>;
  };
  pillars: ServicePillar[];
  excludedSectorsNote: Record<Lang, string>;
  processSteps: {
    step: string;
    title: Record<Lang, string>;
    desc: Record<Lang, string>;
  }[];
  cta: {
    title: Record<Lang, string>;
    subtitle: Record<Lang, string>;
    copyButton: Record<Lang, string>;
    copiedText: Record<Lang, string>;
    emailButton: Record<Lang, string>;
  };
  footer: {
    copyright: Record<Lang, string>;
    note: Record<Lang, string>;
  };
}

export const siteConfig: SiteConfig = {
  brandName: 'Accurva Consulting Inc.',
  domain: 'https://accurva.ca',
  previewUrl: 'https://accurva-website.pages.dev',
  email: 'support@accurva.ca',
  location: {
    'zh-Hant': '加拿大 卡加利（Calgary, AB）',
    'zh-Hans': '加拿大 卡尔加里（Calgary, AB）',
    en: 'Calgary, Alberta, Canada',
  },
  hero: {
    badge: {
      'zh-Hant': 'Operations Agency · 低 TCO 系統與務實 AI',
      'zh-Hans': 'Operations Agency · 低 TCO 系统与务实 AI',
      en: 'Operations Agency · Lean Systems & Practical AI',
    },
    headline: {
      'zh-Hant': '更輕量的系統，更省時的營運。',
      'zh-Hans': '更轻量的系统，更省时的运营。',
      en: 'Leaner Systems. Smarter Operations.',
    },
    subheadline: {
      'zh-Hant':
        '先建立穩固營運系統與標準化工作流，再疊加務實 AI 輔助。聚焦加拿大中小企高重複痛點，以可量化的前後成效與人工把關控制（HITL）穩健落地。',
      'zh-Hans':
        '先建立稳固运营系统与标准化工作流，再叠加务实 AI 辅助。聚焦加拿大中小企业高重复痛点，以可量化的前后成效与人工把关控制（HITL）稳健落地。',
      en:
        'Reliable operational workflows first, practical AI second. Built for Canadian SMBs with measurable before-and-after impact and human-in-the-loop controls.',
    },
    trustItems: {
      'zh-Hant': [
        '先建系統 · 再疊加 AI',
        '低 TCO · 零平台鎖定',
        'Before / After 可量化成效',
      ],
      'zh-Hans': [
        '先建系统 · 再叠加 AI',
        '低 TCO · 零平台锁定',
        'Before / After 可量化成效',
      ],
      en: [
        'Systems First · Practical AI',
        'Low TCO · Zero Lock-In',
        'Measurable Before / After ROI',
      ],
    },
  },
  pillars: [
    {
      id: 'warehouse-building-materials',
      tag: {
        'zh-Hant': '01 · 貨倉物流與建築原材料批發',
        'zh-Hans': '01 · 货仓物流与建筑原材料批发',
        en: '01 · Warehouse & Building Materials',
      },
      title: {
        'zh-Hant': '點貨庫位追蹤、相似建材影相查貨與建商報價通知',
        'zh-Hans': '点货库位追踪、相似建材拍照查货与建商报价通知',
        en: 'Inventory Tracking, Photo Lookup & Contractor Alerts',
      },
      problem: {
        'zh-Hant':
          '進出貨點數、上架擺位與實時查貨依賴人手，易漏數或搵貨慢；相似建材外觀相近難辨認；長期建築商查報價與等存貨變動通知耗時。',
        'zh-Hans':
          '进出货点数、上架摆位与实时查货依赖人手，易漏数或找货慢；相似建材外观相近难辨认；长期建筑商查报价与等存货变动通知耗时。',
        en:
          'Manual receiving, put-away, and stock lookups slow down operations; visually similar building materials are hard to distinguish; contractor quote and stock updates take manual follow-up.',
      },
      solution: {
        'zh-Hant':
          '提供進出貨點數與實時庫位查詢、手機影相輔助辨識相似建材數量與位置、長期建築商統一查報價與存貨變動自動電郵通知，並配搭輕量庫存看板。',
        'zh-Hans':
          '提供进出货点数与实时库位查询、手机拍照辅助辨认相似建材数量与位置、长期建筑商统一查报价与存货变动自动邮件通知，并配搭轻量库存看板。',
        en:
          'Streamlines receiving and bin location lookup, photo-assisted identification for similar materials, unified contractor quote/stock visibility with automated email alerts, and a lightweight inventory view.',
      },
      aiRole: {
        'zh-Hant':
          '以 Vision / OCR 核對單據與貨位標籤，以 Image Recognition 輔助比對相似建材特徵回傳型號與庫位，並以 Workflow Automation 觸發報價與存貨變動通知。',
        'zh-Hans':
          '以 Vision / OCR 核对单据与货位标签，以 Image Recognition 辅助比对相似建材特征回传型号与库位，并以 Workflow Automation 触发报价与存货变动通知。',
        en:
          'Uses Vision/OCR for slips and bin labels, Image Recognition to assist matching similar SKUs with stock and bin locations, and Workflow Automation to send quote and stock-change emails.',
      },
      measurement: {
        'zh-Hant':
          '衡量點貨與查貨平均耗時、報價回覆速度、帳實誤差率與通知觸發量（無統一 SKU 之非標散貨先不納入自動誤差計算）。',
        'zh-Hans':
          '衡量点货与查货平均耗时、报价回复速度、账实误差率与通知触发量（无统一 SKU 之非标散货先不纳入自动误差计算）。',
        en:
          'Tracks receiving/lookup time, quote response speed, stock variance rate, and alert volume (unstandardized loose items without SKU codes are excluded from automated variance scoring).',
      },
      control: {
        'zh-Hant':
          '先統一 SKU 與庫位資料格式，以影相配搭編號作輔助核對並保留人工複核，避免重型系統改造成本與誤判風險。',
        'zh-Hans':
          '先统一 SKU 与库位资料格式，以拍照配搭编号作辅助核对并保留人工复核，避免重型系统改造成本与误判风险。',
        en:
          'Standardizes SKU and bin data first, pairs photo lookup with item/bin IDs, and keeps human verification to prevent false matches and heavy system overhead.',
      },
    },
    {
      id: 'salon-dynamic-scheduling',
      tag: {
        'zh-Hant': '02 · 美容／髮廊與動態預約服務',
        'zh-Hans': '02 · 美容／发廊与动态预约服务',
        en: '02 · Salons & Dynamic Scheduling',
      },
      title: {
        'zh-Hant': 'WhatsApp / Telegram 預約排期與師傅語音即日順延改期',
        'zh-Hans': 'WhatsApp / Telegram 预约排期与师傅语音即日顺延改期',
        en: 'WhatsApp/Telegram Booking & Same-Day Delay Rescheduling',
      },
      problem: {
        'zh-Hant':
          '顧客透過網站或電話導向 WhatsApp / Telegram 預約（如染髮）需按工時夾期並發 SMS 確認；師傅忙於現場或臨時需順延（如加半個鐘）時，逐一通知與改期極耗時間。',
        'zh-Hans':
          '顾客透过网站或电话导向 WhatsApp / Telegram 预约（如染发）需按工时夹期并发 SMS 确认；师傅忙于现场或临时需顺延（如加半个钟）时，逐一通知与改期极耗时间。',
        en:
          'Booking services like coloring via WhatsApp or Telegram requires duration-aware slot matching and SMS confirmation; same-day delays (e.g., adding 30 minutes) create manual rescheduling bottlenecks.',
      },
      solution: {
        'zh-Hant':
          '按服務時長比對師傅 Schedule 完成預約與 SMS 確認，同步更新師傅網頁／Dashboard 未來一週安排；師傅以 WhatsApp 語音或文字要求順延時，自動通知受影響客人、提議新時間（當日不合則另覓合適時段）並更新排程。',
        'zh-Hans':
          '按服务时长比对师傅 Schedule 完成预约与 SMS 确认，同步更新师傅网页／Dashboard 未来一周安排；师傅以 WhatsApp 语音或文字要求顺延时，自动通知受影响客人、提议新时间（当日不合则另觅合适时段）并更新排程。',
        en:
          'Matches service duration against stylist schedules, sends SMS confirmations, updates a weekly stylist dashboard, and handles stylist delay requests by notifying affected clients, proposing new slots, and updating the schedule.',
      },
      aiRole: {
        'zh-Hant':
          '以 Conversational AI 解析預約需求與估算時長並比對空檔；以 Speech-to-Text 與 Intent 辨識拆解延遲指令，計算連鎖影響並協調改期更新。',
        'zh-Hans':
          '以 Conversational AI 解析预约需求与估算时长并比对空档；以 Speech-to-Text 与 Intent 辨识拆解延迟指令，计算连锁影响并协调改期更新。',
        en:
          'Uses Conversational AI to estimate duration and match open slots, and Speech-to-Text plus Intent detection to process stylist delay notes, resolve conflicts, and update bookings.',
      },
      measurement: {
        'zh-Hant':
          '衡量預約確認回覆時間、師傅每日對期／改期協調耗時、改期保留率與排期空檔利用率（純 Walk-in 客流不納入改期指標）。',
        'zh-Hans':
          '衡量预约确认回复时间、师傅每日对期／改期协调耗时、改期保留率与排期空档利用率（纯 Walk-in 客流不纳入改期指标）。',
        en:
          'Measures booking confirmation speed, daily time spent coordinating delays, reschedule retention rate, and schedule utilization (walk-ins without appointments are excluded from delay metrics).',
      },
      control: {
        'zh-Hant':
          '預設服務緩衝時間與改期規則；遇客人拒絕新時段、多次改期或收費調整，立即轉交人手確認，避免全自動誤改。',
        'zh-Hans':
          '预设服务缓冲时间与改期规则；遇客人拒绝新时段、多次改期或收费调整，立即转交人手确认，避免全自动误改。',
        en:
          'Applies duration buffers and rescheduling rules, escalating declined slots, repeated changes, or fee adjustments to human staff for confirmation.',
      },
    },
    {
      id: 'smb-admin-web-foundation',
      tag: {
        'zh-Hant': '03 · 一般中小企共通營運、行政與網站基建',
        'zh-Hans': '03 · 一般中小企业共通运营、行政与网站基建',
        en: '03 · SMB Admin Ops & Web Foundation',
      },
      title: {
        'zh-Hant': '單據流程自動化、營運效率小看板與低 TCO 三語網站基建',
        'zh-Hans': '单据流程自动化、运营效率小看板与低 TCO 三语网站基建',
        en: 'Admin Automation, Ops Dashboard & Low-TCO Web Foundation',
      },
      problem: {
        'zh-Hant':
          '一般中小企與會計／行政團隊日常花大量時間整理單據、跨系統抄寫、追收缺漏文件及跟進審批，同時需要低成本且可持續維護的三語網站與企業電郵基建。',
        'zh-Hans':
          '一般中小企业与会计／行政团队日常花大量时间整理单据、跨系统抄写、追收缺漏文件及跟进审批，同时需要低成本且可持续维护的三语网站与企业电邮基建。',
        en:
          'SMBs and accounting/admin teams spend heavy hours on document sorting, manual re-entry, missing-file follow-ups, and approvals, while needing low-cost, maintainable websites and business email.',
      },
      solution: {
        'zh-Hant':
          '自動化單據整理、跨系統同步、缺漏文件追問與審批提醒，提供營運效率小看板，並建置三語靜態網站與企業電郵驗證配置，降低長期擁有成本（TCO）。',
        'zh-Hans':
          '自动化单据整理、跨系统同步、缺漏文件追问与审批提醒，提供运营效率小看板，并建置三语静态网站与企业电邮验证配置，降低长期拥有成本（TCO）。',
        en:
          'Automates document organization, cross-system syncing, missing-document reminders, and approval alerts with an ops summary view, paired with low-TCO trilingual static sites and verified email setup.',
      },
      aiRole: {
        'zh-Hant':
          '以 LLM 與 OCR 擷取單據／電郵欄位並按規則分流寫入既有系統，同時輔助生成三語正式書面語文案、FAQ 與結構化資料。',
        'zh-Hans':
          '以 LLM 与 OCR 撷取单据／电邮栏位并按规则分流写入既有系统，同时辅助生成三语正式书面语文案、FAQ 与结构化资料。',
        en:
          'Uses LLM and OCR to extract fields from documents and emails for rule-based routing, while assisting with trilingual copy, FAQs, and structured data.',
      },
      measurement: {
        'zh-Hant':
          '衡量每單處理時間、每月節省行政工時、缺漏文件回收週期與抄寫錯誤率（純網站與電郵基建以部署速度、低 TCO 與送達穩定度驗收，不硬套營收轉化）。',
        'zh-Hans':
          '衡量每单处理时间、每月节省行政工时、缺漏文件回收周期与抄写错误率（纯网站与电邮基建以部署速度、低 TCO 与送达稳定度验收，不硬套营收转化）。',
        en:
          'Measures per-item processing time, monthly hours saved, missing-doc turnaround, and entry error reduction (static web/email infrastructure is evaluated on setup speed, low TCO, and deliverability rather than direct sales conversion).',
      },
      control: {
        'zh-Hant':
          '關鍵寫入與對外發信設人手審批（HITL）關卡，並依循加拿大私隱與通訊合規要求管理同意紀錄與資料存取。',
        'zh-Hans':
          '关键写入与对外发信设人手审批（HITL）关卡，并依循加拿大隐私与通讯合规要求管理同意纪录与资料存取。',
        en:
          'Enforces human-in-the-loop (HITL) approvals before writing records or sending external messages, aligned with Canadian privacy and electronic communication compliance.',
      },
    },
    {
      id: 'inbound-lead-engine',
      tag: {
        'zh-Hant': '04 · 免 Cold Call Inbound 客源引擎與成效量化',
        'zh-Hans': '04 · 免 Cold Call Inbound 客源引擎与成效量化',
        en: '04 · No-Cold-Call Inbound Lead Engine',
      },
      title: {
        'zh-Hant': '主動吸客入口、線索分流與 Before / After 成效對比看板',
        'zh-Hans': '主动吸客入口、线索分流与 Before / After 成效对比看板',
        en: 'Inbound Capture Flows & Before/After ROI Tracking',
      },
      problem: {
        'zh-Hant':
          '抗拒 Cold Call 的 B2B 與專業服務中小企缺乏穩定主動吸客機制，查詢跟進慢易流失，且難以向管理層清楚交代推廣與自動化前後的實際成效。',
        'zh-Hans':
          '抗拒 Cold Call 的 B2B 与专业服务中小企业缺乏稳定主动吸客机制，查询跟进慢易流失，且难以向管理层清楚交代推广与自动化前后的实际成效。',
        en:
          'B2B and service SMBs avoiding cold calls often lack structured inbound capture, respond too slowly to inquiries, and struggle to prove before-and-after impact.',
      },
      solution: {
        'zh-Hant':
          '建立清晰對外門面與低門檻互動入口（查貨／報價／診斷／預約），串接自動分流與即時跟進，並提供 Before 與 After 成效對比看板。',
        'zh-Hans':
          '建立清晰对外门面与低门槛互动入口（查货／报价／诊断／预约），串接自动分流与即时跟进，并提供 Before 与 After 成效对比看板。',
        en:
          'Builds clear landing pages and low-friction inquiry/booking entry points with automated routing and follow-up, backed by a before-and-after performance dashboard.',
      },
      aiRole: {
        'zh-Hant':
          '協助梳理目標客群痛點內容與結構化知識庫，自動分類查詢意圖、草擬回覆與跟進提醒，並彙整前後數據對比摘要。',
        'zh-Hans':
          '协助梳理目标客群痛点内容与结构化知识库，自动分类查询意图、草拟回复与跟进提醒，并汇整前后数据对比摘要。',
        en:
          'Structures pain-point content and FAQs, classifies inquiry intent, drafts replies and follow-up reminders, and compiles before-and-after metric summaries.',
      },
      measurement: {
        'zh-Hant':
          '先鎖定 30–90 天基線，追蹤首次回覆速度（Speed to Lead）、節省工時、來源標記（UTM／入口）、Qualified Lead 數量與成交轉化（無歷史數據則以首 30 天建基線）。',
        'zh-Hans':
          '先锁定 30–90 天基线，追踪首次回复速度（Speed to Lead）、节省工时、来源标记（UTM／入口）、Qualified Lead 数量与成交转化（无历史数据则以首 30 天建基线）。',
        en:
          'Establishes a 30–90 day baseline (or first 30 days if new) and tracks speed to lead, hours saved, source tags, qualified leads, and conversion outcomes.',
      },
      control: {
        'zh-Hant':
          '明確區分有效查詢（Qualified Lead）與無效噪音，分開看「過程效率」與「結果轉化」並按進件批次跟進，避免受長成交週期誤判。',
        'zh-Hans':
          '明确区分有效查询（Qualified Lead）与无效噪音，分开看「过程效率」与「结果转化」并按进件批次跟进，避免受长成交周期误判。',
        en:
          'Defines clear qualified-lead criteria, separates process efficiency from revenue conversion, and tracks cohorts over time to account for B2B sales cycles.',
      },
    },
  ],
  excludedSectorsNote: {
    'zh-Hant':
      '已正式排除餐飲、一般個人零售、地產經紀、牙醫診所及一般 Handy 維修工程，集中資源於高重複痛點與低 TCO 可複製場景。',
    'zh-Hans':
      '已正式排除餐饮、一般个人零售、地产经纪、牙医诊所及一般 Handy 维修工程，集中资源于高重复痛点与低 TCO 可复制场景。',
    en:
      'Dining, general retail, real estate brokerage, dentistry, and general handy work are excluded so execution stays focused on high-friction, repeatable SMB workflows.',
  },
  processSteps: [
    {
      step: '01',
      title: {
        'zh-Hant': '營運診斷與基線梳理',
        'zh-Hans': '运营诊断与基线梳理',
        en: 'Workflow Audit & Baseline',
      },
      desc: {
        'zh-Hant': '盤點現有流程、資料格式與前後衡量基線，鎖定高回報且低 TCO 的切入點。',
        'zh-Hans': '盘点现有流程、资料格式与前后衡量基线，锁定高回报且低 TCO 的切入点。',
        en: 'Map current workflows, data hygiene, and baseline metrics to target high-impact, low-TCO wins.',
      },
    },
    {
      step: '02',
      title: {
        'zh-Hant': '快速建置與風控試點',
        'zh-Hans': '快速建置与风控试点',
        en: 'Rapid Build & Controlled Pilot',
      },
      desc: {
        'zh-Hant': '部署標準化工作流、AI 輔助模組與人工審批（HITL）關卡，於真實場景驗證。',
        'zh-Hans': '部署标准化工作流、AI 辅助模块与人工审批（HITL）关卡，于真实场景验证。',
        en: 'Deploy standardized automations, AI helpers, and HITL checkpoints in real operational testing.',
      },
    },
    {
      step: '03',
      title: {
        'zh-Hant': '成效量化與穩定交接',
        'zh-Hans': '成效量化与稳定交接',
        en: 'ROI Tracking & Handover',
      },
      desc: {
        'zh-Hant': '透過 Before / After 指標檢視效率與成效，提供清晰文件與可擴展託管方案。',
        'zh-Hans': '透过 Before / After 指标检视效率与成效，提供清晰文件与可扩展托管方案。',
        en: 'Review before-and-after efficiency and outcomes with clear documentation and scalable hosting.',
      },
    },
  ],
  cta: {
    title: {
      'zh-Hant': '準備好梳理你的營運流程與自動化方案？',
      'zh-Hans': '准备好梳理你的运营流程与自动化方案？',
      en: 'Ready to Streamline Your Operations?',
    },
    subtitle: {
      'zh-Hant':
        '歡迎直接寄信至 support@accurva.ca，說明你的業務流程、痛點與目標，安排務實評估。',
      'zh-Hans':
        '欢迎直接寄信至 support@accurva.ca，说明你的业务流程、痛点与目标，安排务实评估。',
      en:
        'Email support@accurva.ca with your workflows, bottlenecks, and goals to start a practical assessment.',
    },
    copyButton: {
      'zh-Hant': '複製聯絡電郵',
      'zh-Hans': '复制联络电邮',
      en: 'Copy Email Address',
    },
    copiedText: {
      'zh-Hant': '已複製 support@accurva.ca',
      'zh-Hans': '已复制 support@accurva.ca',
      en: 'Copied support@accurva.ca',
    },
    emailButton: {
      'zh-Hant': '立即寄送電郵',
      'zh-Hans': '立即寄送电邮',
      en: 'Send Email Now',
    },
  },
  footer: {
    copyright: {
      'zh-Hant': '© 2026 Accurva Consulting Inc. 版權所有。',
      'zh-Hans': '© 2026 Accurva Consulting Inc. 版权所有。',
      en: '© 2026 Accurva Consulting Inc. All rights reserved.',
    },
    note: {
      'zh-Hant': '加拿大 卡加利 · 三語 Config-Driven 架構 · 聯絡電郵：support@accurva.ca',
      'zh-Hans': '加拿大 卡尔加里 · 三语 Config-Driven 架构 · 联络电邮：support@accurva.ca',
      en: 'Calgary, Canada · Trilingual Config-Driven Architecture · support@accurva.ca',
    },
  },
};