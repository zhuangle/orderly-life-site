const scenes = {
 finance: { category: '日常记账', title: '一笔支出，也能有清楚的来处。', description: '把日常收支、真实账户与生活周期放在一起，回看钱花在哪里，也了解每一笔安排。', record: '周末的食材采购', detail: '日常账本 · 餐饮食材', value: '− ¥ 86.50', links: ['关联账户','生活周期','票据附件'], note: '让记录有上下文，回顾时少一点猜测。', icon: 'wallet' },
 home: { category: '起居记录', title: '每个住过的地方，都有自己的日常。', description: '为住所整理水电读数和周期费用。换了住处，过去的生活记录依然有地方安放。', record: '这个月的用电记录', detail: '我的小家 · 电表读数', value: '128 度', links: ['住所档案','周期费用','记账关联'], note: '从一张缴费单，回到一个家的生活档案。', icon: 'home' },
 objects: { category: '物品档案', title: '拥有过的物品，不只留下购买价格。', description: '从购入、使用到退役，为物品留下一份档案。成本、保修与附件，跟着物品一起保存。', record: '陪我读书的台灯', detail: '我的物品 · 使用中', value: '¥ 269.00', links: ['购买记录','保修附件','使用历程'], note: '少一点重复寻找，多一点对拥有之物的了解。', icon: 'box' },
 ride: { category: '摩托车档案', title: '每一程之后，留下一点可回顾的记录。', description: '把里程、加油、保养和车辆费用归在一起。为一次次出发，也为长久的陪伴留下档案。', record: '周末出发前的保养', detail: '我的摩托车 · 更换机油', value: '6,280 km', links: ['车辆档案','保养费用','里程历史'], note: '把零散票据和用车记录，串成一段旅程。', icon: 'ride' }
};
const tabs = [...document.querySelectorAll('[data-scene]')];
function selectScene(tab) {
 const scene = scenes[tab.dataset.scene];
 tabs.forEach(item => { const selected = item === tab; item.classList.toggle('active', selected); item.setAttribute('aria-selected', String(selected)); item.tabIndex = selected ? 0 : -1; });
 document.getElementById('scene-panel').setAttribute('aria-labelledby', tab.id);
 const fields = { 'demo-category': 'category', 'demo-title': 'title', 'demo-description': 'description', 'record-title': 'record', 'record-detail': 'detail', 'record-value': 'value', 'demo-note': 'note' };
 Object.entries(fields).forEach(([id, key]) => { document.getElementById(id).textContent = scene[key]; });
 document.getElementById('record-symbol').setAttribute('href', '#i-' + scene.icon);
 document.getElementById('demo-links').replaceChildren(...scene.links.map(label => { const span = document.createElement('span'); span.textContent = label; return span; }));
}
tabs.forEach((tab,index) => {
 tab.addEventListener('click', () => selectScene(tab));
 tab.addEventListener('keydown', event => {
  let next;
  if (['ArrowDown','ArrowRight'].includes(event.key)) next = (index + 1) % tabs.length;
  if (['ArrowUp','ArrowLeft'].includes(event.key)) next = (index + tabs.length - 1) % tabs.length;
  if (event.key === 'Home') next = 0;
  if (event.key === 'End') next = tabs.length - 1;
  if (next !== undefined) { event.preventDefault(); selectScene(tabs[next]); tabs[next].focus(); }
 });
});

// Progressive enhancement: reveal working controls only after listeners exist.
document.querySelector('[data-interactive]').classList.add('is-ready');
