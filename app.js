const drugs=[
 {name:'布洛芬',en:'Ibuprofen',cat:'解热镇痛',rx:false,ingredient:'布洛芬',uses:'缓解轻至中度疼痛，如头痛、关节痛、牙痛及普通感冒或流感引起的发热。',warning:'活动性消化道溃疡、严重肝肾功能不全者禁用；孕晚期禁用。',symptoms:'发热 头痛 牙痛 痛经 关节痛 感冒',interact:'避免与其他非甾体抗炎药同用；与华法林同用可能增加出血风险。'},
 {name:'对乙酰氨基酚',en:'Paracetamol',cat:'解热镇痛',rx:false,ingredient:'对乙酰氨基酚',uses:'用于普通感冒或流感引起的发热，也用于缓解轻至中度疼痛。',warning:'严重肝肾功能不全者禁用；避免超剂量或与含同成分的复方感冒药重复服用。',symptoms:'发热 头痛 牙痛 感冒',interact:'长期大量饮酒或与肝酶诱导剂合用会增加肝损伤风险。'},
 {name:'阿莫西林',en:'Amoxicillin',cat:'抗感染',rx:true,ingredient:'阿莫西林',uses:'用于敏感菌所致的呼吸道、泌尿生殖道、皮肤软组织等感染。',warning:'青霉素过敏者禁用；抗菌药不治疗普通病毒性感冒，须遵医嘱使用。',symptoms:'细菌感染 咽炎 扁桃体炎',interact:'与别嘌醇合用可能增加皮疹发生率；可能影响华法林抗凝效果。'},
 {name:'氯雷他定',en:'Loratadine',cat:'抗过敏',rx:false,ingredient:'氯雷他定',uses:'缓解过敏性鼻炎相关症状及慢性荨麻疹、瘙痒性皮肤病症状。',warning:'严重肝功能不全者应在医生指导下调整剂量。',symptoms:'过敏 鼻炎 喷嚏 荨麻疹 瘙痒',interact:'与酮康唑、红霉素等合用时血药浓度可能升高。'},
 {name:'奥美拉唑',en:'Omeprazole',cat:'消化系统',rx:true,ingredient:'奥美拉唑',uses:'用于胃溃疡、十二指肠溃疡、反流性食管炎等酸相关疾病。',warning:'长期使用需关注低镁血症、维生素B12缺乏等风险。',symptoms:'胃痛 反酸 烧心 胃溃疡',interact:'可能降低氯吡格雷活性代谢物暴露，联合使用应咨询医生。'},
 {name:'蒙脱石散',en:'Diosmectite',cat:'消化系统',rx:false,ingredient:'蒙脱石',uses:'用于成人及儿童急、慢性腹泻的对症治疗。',warning:'过量可能引起便秘；持续腹泻、脱水或便血应及时就医。',symptoms:'腹泻 拉肚子',interact:'可能影响其他药物吸收，通常建议与其他药物间隔服用。'},
 {name:'二甲双胍',en:'Metformin',cat:'内分泌',rx:true,ingredient:'盐酸二甲双胍',uses:'配合饮食和运动用于2型糖尿病患者的血糖控制。',warning:'严重肾功能不全、代谢性酸中毒者禁用；造影检查前后需遵医嘱停药。',symptoms:'2型糖尿病 血糖高',interact:'与含碘造影剂合用可能增加乳酸性酸中毒风险。'},
 {name:'硝苯地平',en:'Nifedipine',cat:'心血管',rx:true,ingredient:'硝苯地平',uses:'用于高血压及心绞痛的治疗。',warning:'不可自行掰开或嚼碎控释制剂；低血压患者慎用。',symptoms:'高血压 心绞痛',interact:'葡萄柚汁可能升高血药浓度；与其他降压药合用需监测血压。'},
 {name:'沙丁胺醇',en:'Salbutamol',cat:'呼吸系统',rx:true,ingredient:'硫酸沙丁胺醇',uses:'缓解哮喘或慢性阻塞性肺疾病患者的支气管痉挛。',warning:'频繁需要使用可能提示病情控制不佳，应及时复诊。',symptoms:'哮喘 喘息 呼吸困难',interact:'与非选择性β受体阻滞剂同用可能互相拮抗。'},
 {name:'右美沙芬',en:'Dextromethorphan',cat:'呼吸系统',rx:false,ingredient:'氢溴酸右美沙芬',uses:'用于干咳的对症治疗。',warning:'痰多、哮喘或呼吸功能不全者慎用；不得超量使用。',symptoms:'干咳 咳嗽',interact:'禁止与单胺氧化酶抑制剂近期合用，可能引起严重反应。'},
 {name:'维生素C',en:'Vitamin C',cat:'维生素矿物质',rx:false,ingredient:'维生素C',uses:'用于预防和治疗维生素C缺乏症。',warning:'长期过量服用可能增加泌尿系统结石风险。',symptoms:'维生素C缺乏 坏血病',interact:'大剂量可能影响部分实验室检验结果。'},
 {name:'华法林',en:'Warfarin',cat:'心血管',rx:true,ingredient:'华法林钠',uses:'用于预防及治疗血栓栓塞性疾病。',warning:'治疗窗窄，须定期监测INR；出血风险较高，必须遵医嘱。',symptoms:'血栓 抗凝',interact:'与多种药物和食物存在相互作用，新增或停用任何药物前应咨询医生。'}
];
const tasks=[
 {tag:'药效评价',title:'新型抗炎候选化合物体外活性筛选',company:'华东创新药物研究院',money:'¥ 8,000',days:'18天',people:12},
 {tag:'制剂研发',title:'口服缓释片处方工艺探索与报告',company:'明康制药',money:'¥ 12,000',days:'26天',people:8},
 {tag:'数据分析',title:'真实世界用药数据清洗及信号挖掘',company:'启源医药科技',money:'¥ 6,500',days:'12天',people:19},
 {tag:'质量研究',title:'中药指纹图谱方法开发与验证',company:'本草生命科学',money:'¥ 9,600',days:'21天',people:15},
 {tag:'文献研究',title:'肿瘤免疫联合用药前沿综述',company:'远航生物',money:'¥ 4,000',days:'9天',people:23},
 {tag:'药理实验',title:'动物模型给药方案可行性研究',company:'新研实验中心',money:'¥ 15,000',days:'30天',people:6}
];
const videos=[
 {cat:'安全用药',title:'退烧药怎么选？布洛芬与对乙酰氨基酚',time:'03:42',views:'2.8万',tone:''},
 {cat:'药理机制',title:'一粒药片进入身体后，发生了什么？',time:'04:18',views:'1.9万',tone:'blue'},
 {cat:'法律法规',title:'处方药与非处方药：边界在哪里',time:'05:06',views:'1.2万',tone:'orange'},
 {cat:'实验技能',title:'移液器的正确使用与常见误差',time:'06:15',views:'8,426',tone:'purple'},
 {cat:'安全用药',title:'看懂药盒：批准文号、批号与有效期',time:'03:26',views:'1.6万',tone:'orange'},
 {cat:'法律法规',title:'互联网药品信息发布合规要点',time:'07:10',views:'6,920',tone:'blue'}
];
let mode='symptom',category='全部',videoCat='全部';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2200)}
function openModal(html){$('#modalBody').innerHTML=html;$('#modal').classList.add('open');$('#modal').setAttribute('aria-hidden','false')}
function closeModal(){$('#modal').classList.remove('open');$('#modal').setAttribute('aria-hidden','true')}
function saveHistory(q,type){if(!q)return;const h=JSON.parse(localStorage.getItem('yzxy_history')||'[]').filter(x=>x.q!==q);h.unshift({q,type,time:new Date().toLocaleString('zh-CN')});localStorage.setItem('yzxy_history',JSON.stringify(h.slice(0,20)))}
function renderCategories(){const cats=['全部',...new Set(drugs.map(d=>d.cat))];$('#categoryFilters').innerHTML=cats.map(c=>`<button class="${c===category?'active':''}" data-cat="${c}">${c}</button>`).join('');$$('#categoryFilters button').forEach(b=>b.onclick=()=>{category=b.dataset.cat;renderCategories();renderDrugs($('#drugSearch').value)})}
function renderDrugs(q=''){q=q.trim().toLowerCase();const list=drugs.filter(d=>(category==='全部'||d.cat===category)&&(!q||[d.name,d.en,d.ingredient,d.uses,d.symptoms,d.cat].join(' ').toLowerCase().includes(q)));$('#resultCount').textContent=`找到 ${list.length} 种药品`;$('#drugGrid').innerHTML=list.length?list.map(d=>`<article class="drug-card" data-name="${d.name}"><span class="pill">◒</span><h3>${d.name}</h3><small>${d.en}</small><p>${d.uses}</p><div class="badges"><span class="badge">${d.cat}</span><span class="badge ${d.rx?'rx':''}">${d.rx?'处方药 Rx':'非处方药 OTC'}</span></div></article>`).join(''):'<div class="empty">暂未找到相关药品，请更换关键词试试。</div>';$$('.drug-card').forEach(c=>c.onclick=()=>showDrug(c.dataset.name))}
function showDrug(name){const d=drugs.find(x=>x.name===name);openModal(`<div class="detail-head"><span>${d.cat} · ${d.rx?'处方药 Rx':'非处方药 OTC'}</span><h2>${d.name}</h2><small>${d.en} ｜ 主要成分：${d.ingredient}</small></div><div class="detail-section"><h4>适应症与用途</h4><p>${d.uses}</p></div><div class="detail-section"><h4>常见相互作用提示</h4><p>${d.interact}</p></div><div class="detail-section"><h4>禁忌与注意事项</h4><div class="warning">${d.warning}</div></div><div class="detail-section"><p>本条目为产品原型演示信息，不能替代药品说明书、医生诊断或药师指导。</p></div>`)}
function doHeroSearch(){const q=$('#heroSearch').value.trim();if(!q){toast('请输入症状或药品名称');return}saveHistory(q,mode==='symptom'?'症状':'药品');location.hash='medicine';category='全部';renderCategories();$('#drugSearch').value=q;renderDrugs(q)}
function renderTasks(company=false){$('#taskGrid').innerHTML=(company?tasks.slice(0,3):tasks).map(t=>`<article class="task-card"><div class="task-top"><span class="badge">${t.tag}</span><span class="money">${t.money}</span></div><h3>${t.title}</h3><p>${t.company}</p><footer><span>◷ 剩余 ${t.days}</span><span>♙ ${t.people} 人关注</span></footer></article>`).join('');$$('.task-card').forEach(c=>c.onclick=()=>openModal(`<div class="detail-head"><span>科研悬赏任务</span><h2>${c.querySelector('h3').textContent}</h2></div><div class="detail-section"><h4>任务流程</h4><p>学生登录并完成实名认证 → 提交报名材料 → 企业选择团队 → 开展实验并提交报告 → 专家验收 → 发放奖金与实践证明。</p></div><div class="warning">此为原型任务，尚未连接真实企业、支付与合同系统。</div><button class="primary-wide" onclick="toast('请先登录学生账号')">立即报名</button>`))}
function renderVideos(){const list=videos.filter(v=>videoCat==='全部'||v.cat===videoCat);$('#videoGrid').innerHTML=list.map((v,i)=>`<article class="video-card" data-index="${videos.indexOf(v)}"><div class="video-cover ${v.tone}"><span class="play">▶</span><span class="duration">${v.time}</span></div><div class="video-info"><span>${v.cat}</span><h3>${v.title}</h3><div class="video-meta">▷ ${v.views} 次学习 · 药知新语内容中心</div></div></article>`).join('');$$('.video-card').forEach(c=>c.onclick=()=>showVideo(+c.dataset.index))}
function showVideo(i){const v=videos[i];openModal(`<div class="lesson-player"><div><small>${v.cat} · ${v.time}</small><h2>${v.title}</h2><p>药知新语 · 科普微课</p></div></div><div class="detail-section"><h4>本期导读</h4><p>这是可交互的视频内容位原型。正式上线时可接入平台自有 MP4、云点播或经授权的科普视频，并配套字幕、讲义、作者与审核专家信息。</p></div><div class="warning">科普内容仅用于知识传播，不作为诊疗依据。</div>`)}
function setup(){renderCategories();renderDrugs();renderTasks();renderVideos();const opts='<option value="">请选择药品</option>'+drugs.map(d=>`<option>${d.name}</option>`).join('');$('#drugA').innerHTML=opts;$('#drugB').innerHTML=opts;
 $$('.search-tabs button').forEach(b=>b.onclick=()=>{$$('.search-tabs button').forEach(x=>x.classList.remove('active'));b.classList.add('active');mode=b.dataset.mode;$('#heroSearch').placeholder=mode==='symptom'?'请描述症状，如：发热、头痛、咳嗽…':'请输入药品名称，如：布洛芬、阿莫西林…'});
 $$('.quick-tags button').forEach(b=>b.onclick=()=>{$('#heroSearch').value=b.textContent;doHeroSearch()});$('#heroSearchBtn').onclick=doHeroSearch;$('#heroSearch').onkeydown=e=>{if(e.key==='Enter')doHeroSearch()};
 const searchDrug=()=>{const q=$('#drugSearch').value;saveHistory(q,'药品');renderDrugs(q)};$('#drugSearchBtn').onclick=searchDrug;$('#drugSearch').onkeydown=e=>{if(e.key==='Enter')searchDrug()};
 $$('[data-jump]').forEach(b=>b.onclick=()=>location.hash=b.dataset.jump);
 $$('.role-switch button').forEach(b=>b.onclick=()=>{$$('.role-switch button').forEach(x=>x.classList.remove('active'));b.classList.add('active');const company=b.dataset.role==='company';renderTasks(company);$('#moreTasks').textContent=company?'发布新的悬赏任务':'查看更多科研任务'});
 $('#moreTasks').onclick=()=>toast('更多任务功能将在接入后台后开放');
 $$('#videoTabs button').forEach(b=>b.onclick=()=>{$$('#videoTabs button').forEach(x=>x.classList.remove('active'));b.classList.add('active');videoCat=b.dataset.cat;renderVideos()});
 $('#checkInteraction').onclick=()=>{const a=$('#drugA').value,b=$('#drugB').value;if(!a||!b){toast('请选择两种药品');return}if(a===b){toast('请选择两种不同药品');return}const da=drugs.find(d=>d.name===a),db=drugs.find(d=>d.name===b);openModal(`<div class="detail-head"><span>联合用药核验</span><h2>${a} + ${b}</h2></div><div class="detail-section"><h4>${a} 相互作用信息</h4><p>${da.interact}</p></div><div class="detail-section"><h4>${b} 相互作用信息</h4><p>${db.interact}</p></div><div class="warning">演示数据库未发现不等于可以安全合用。真实核验须接入权威相互作用数据库，并由医生或药师结合剂量、病史、肝肾功能等判断。</div>`)};
 $('#loginBtn').onclick=()=>{const user=localStorage.getItem('yzxy_user');if(user){openModal(`<div class="detail-head"><span>用户中心</span><h2>你好，${user}</h2></div><div class="detail-section"><p>你可以在这里管理科研任务、学习记录、收藏药品和隐私设置。</p></div><button class="primary-wide" id="logout">退出登录</button>`);setTimeout(()=>$('#logout').onclick=()=>{localStorage.removeItem('yzxy_user');$('#loginBtn').textContent='登录 / 注册';closeModal();toast('已退出登录')},0)}else openModal(`<div class="detail-head"><span>欢迎回来</span><h2>登录药知新语</h2></div><div class="login-form"><label>手机号 / 用户名</label><input id="username" placeholder="请输入用户名"><label>密码</label><input type="password" placeholder="请输入密码"><button class="primary-wide" id="doLogin">登录</button><p>登录即表示同意《用户协议》和《隐私政策》</p></div>`);setTimeout(()=>{const b=$('#doLogin');if(b)b.onclick=()=>{const u=$('#username').value.trim();if(!u)return toast('请输入用户名');localStorage.setItem('yzxy_user',u);$('#loginBtn').textContent=u;closeModal();toast('登录成功')}},0)};
 const u=localStorage.getItem('yzxy_user');if(u)$('#loginBtn').textContent=u;
 $('#historyBtn').onclick=()=>{const h=JSON.parse(localStorage.getItem('yzxy_history')||'[]');openModal(`<div class="detail-head"><span>个人数据</span><h2>搜索记录</h2></div>${h.length?`<ul class="history-list">${h.map(x=>`<li><span>${x.q} <small>· ${x.type}</small></span><small>${x.time}</small></li>`).join('')}</ul><button class="danger-link" id="clearHistory">清空全部记录</button>`:'<div class="empty">还没有搜索记录</div>'}`);setTimeout(()=>{const b=$('#clearHistory');if(b)b.onclick=()=>{localStorage.removeItem('yzxy_history');closeModal();toast('搜索记录已清空')}},0)};
 $$('.modal-close,.modal-mask').forEach(x=>x.onclick=closeModal);document.onkeydown=e=>{if(e.key==='Escape')closeModal()};
 const sections=$$('.page-section');window.addEventListener('scroll',()=>{let id='home';sections.forEach(s=>{if(scrollY>=s.offsetTop-140)id=s.id});$$('#nav a').forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+id))});
}
setup();
