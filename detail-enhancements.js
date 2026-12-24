(()=>{'use strict';
const labels={
chatgpt:'ChatGPT',doubao:'豆包',deepseek:'DeepSeek',claude:'Claude',gemini:'Gemini',grok:'Grok',kimi:'Kimi',yuanbao:'腾讯元宝',wenxin:'文心',spark:'讯飞星火',tongyi:'通义',qwen:'Qwen',zhipu:'智谱清言',minimax:'MiniMax',metaso:'秘塔AI搜索',perplexity:'Perplexity',quark:'夸克',coze:'扣子 Coze','copilot-microsoft':'Microsoft Copilot',writing:'AI 文案与写作',jimeng:'即梦',midjourney:'Midjourney',ideogram:'Ideogram',leonardo:'Leonardo AI',stability:'Stable Diffusion',canva:'Canva',kling:'可灵',hailuo:'海螺 AI',runway:'Runway',sora:'Sora',pika:'Pika',vidu:'Vidu',heygen:'HeyGen',video:'AI 视频制作',cursor:'Cursor',copilot:'GitHub Copilot',trae:'TRAE',windsurf:'Windsurf','tongyi-lingma':'通义灵码',codegeex:'CodeGeeX',feishu:'飞书','wps-ai':'WPS AI','notion-ai':'Notion AI',gamma:'Gamma',notebooklm:'NotebookLM',suno:'Suno',udio:'Udio',elevenlabs:'ElevenLabs'
};
const groups=[
{match:/对话|通用助手|分析与推理|AI 搜索|智能体/i,ids:['chatgpt','doubao','deepseek','kimi','claude','gemini','yuanbao','tongyi','perplexity','coze']},
{match:/写作|文本创作/i,ids:['writing','kimi','chatgpt','doubao','tongyi','notion-ai']},
{match:/绘画|图片|设计|视觉/i,ids:['jimeng','midjourney','ideogram','leonardo','stability','canva']},
{match:/视频/i,ids:['kling','hailuo','runway','sora','pika','vidu','heygen','video']},
{match:/编程|开发|代码/i,ids:['cursor','copilot','trae','windsurf','tongyi-lingma','codegeex']},
{match:/办公|效率|协作|演示/i,ids:['feishu','wps-ai','notion-ai','gamma','notebooklm','canva','coze']},
{match:/音频|音乐|语音/i,ids:['suno','udio','elevenlabs','heygen']}
];
const slug=location.pathname.match(/\/tools\/([^/]+)\//)?.[1];
const main=document.querySelector('main');
if(!main||!slug||main.querySelector('.discovery-section'))return;
const category=main.querySelector('.cat')?.textContent||'';
const group=groups.find(g=>g.match.test(category))||groups[0];
const ids=group.ids.filter(id=>id!==slug&&labels[id]).slice(0,5);
const root='/zhiyong-ai/tools/';
const section=document.createElement('section');section.className='discovery-section';
const heading=document.createElement('h2');heading.textContent='你可能还会用到';section.append(heading);
const intro=document.createElement('p');intro.className='discovery-intro';intro.textContent='同类或互补工具推荐。建议结合实际任务、费用、地区支持和隐私要求进行比较。';section.append(intro);
const list=document.createElement('div');list.className='discovery-grid';
ids.forEach(id=>{const a=document.createElement('a');a.className='discovery-card';a.href=root+id+'/';const name=document.createElement('strong');name.textContent=labels[id];const sub=document.createElement('span');sub.textContent='查看使用指南与注意事项';a.append(name,sub);list.append(a)});
section.append(list);
const faq=document.createElement('section');faq.className='faq-section';const fh=document.createElement('h2');fh.textContent='常见问题';faq.append(fh);
const entries=[
['这些 AI 工具都可以免费使用吗？','不一定。部分产品提供免费版或试用额度，部分功能需要订阅或按量付费。免费额度、套餐价格和支付方式可能随地区与时间变化，请以产品官方价格页或账号内购买页面为准。'],
['AI 生成的内容可以直接发布或商用吗？','不要默认可以。发布前应核对事实、引用、肖像与素材版权，并查看对应平台的服务条款和商业使用许可；涉及重要决策时应由人工审核。'],
['手机和电脑都能使用吗？','不少产品同时提供网页端和手机应用，但功能、地区支持和账号要求可能不同。建议从本页官方入口进入，或通过手机官方应用商店下载，避免安装来源不明的应用。']
];
entries.forEach(([q,a])=>{const d=document.createElement('details');d.className='faq-item';const summary=document.createElement('summary');summary.textContent=q;const p=document.createElement('p');p.textContent=a;d.append(summary,p);faq.append(d)});
const back=main.querySelector('.related')||main.querySelector('p:last-child a')?.parentElement;
if(back)main.insertBefore(section,back);else main.append(section);
main.insertBefore(faq,back||null);
})();