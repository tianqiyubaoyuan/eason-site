// 文章清单：新增文章 = 在 articles/ 放一个 .md 文件 + 在这里登记一行
// 字段：id（唯一）、cat（分类）、nav（导航短标题）、title（完整标题）、time（阅读时长）、file（文件路径）
window.ARTICLES = [
  { id: 'incoterms', cat: '贸易术语', nav: 'EXW / FOB / DDP / CIF', title: '一文搞懂EXW、FOB、DDP、CIF——外贸术语入门指南', time: '6 分钟', file: 'articles/incoterms.md' },
  { id: 'lc', cat: '单证与结算', nav: '信用证（L/C）是什么？', title: '信用证（L/C）是什么？外贸结算的“银行担保”', time: '7 分钟', file: 'articles/lc.md' },
  { id: 'trade-docs', cat: '单证与结算', nav: '核心单证：PI / CI / 提单等', title: '外贸核心单证大全——PI、CI、提单、报关单、装箱单', time: '8 分钟', file: 'articles/trade-docs.md' },
  { id: 'swift-code', cat: '单证与结算', nav: 'SWIFT Code 是什么？', title: 'SWIFT Code是什么？跨境汇款的“银行身份证”', time: '5 分钟', file: 'articles/swift-code.md' },
  { id: 'mt103', cat: '单证与结算', nav: 'MT103 是什么？', title: 'MT103是什么？国际汇款的“追踪单号”', time: '5 分钟', file: 'articles/mt103.md' },
  { id: 'kyc-aml', cat: '风控与合规', nav: '风控四件套 KYC / KYB / CDD / AML', title: '外贸风控四件套——KYC、KYB、CDD、AML', time: '6 分钟', file: 'articles/kyc-aml.md' },
  { id: 'proof-of-address', cat: '风控与合规', nav: '什么是地址证明？', title: '什么是地址证明？KYC中的必备材料', time: '5 分钟', file: 'articles/proof-of-address.md' },
  { id: 'recall-reveal', cat: '风控与合规', nav: 'Recall & Reveal（拒付风险）', title: 'Recall & Reveal——信用卡支付的两大“风险关键词”', time: '4 分钟', file: 'articles/recall-reveal.md' },
  { id: 'card-payment', cat: '风控与合规', nav: '外贸为什么不适合信用卡收款？', title: '外贸为什么不适合信用卡收款？5大风险', time: '5 分钟', file: 'articles/card-payment.md' },
  { id: 'frozen-card', cat: '风控与合规', nav: '什么是冻卡？', title: '什么是冻卡？如何避开外贸人的“资金刺客”', time: '6 分钟', file: 'articles/frozen-card.md' },
  { id: 'tax-rebate-1039', cat: '政策与市场', nav: '出口退税与 1039', title: '出口退税与1039市场采购贸易——两条路怎么选？', time: '7 分钟', file: 'articles/tax-rebate-1039.md' },
  { id: 'guangzhou-market', cat: '政策与市场', nav: '广州外贸市场现状', title: '2026年广州外贸市场现状——数据、趋势与机会', time: '6 分钟', file: 'articles/guangzhou-market.md' },
  { id: 'english-200', cat: '外贸英语', nav: '外贸英语经典口语200句', title: '外贸英语经典口语200句', time: '15 分钟', file: 'articles/english-200.md' },
];
