// 圣诞树工坊 · 英文界面。index.html 和 v.html 都引用这一个文件；英文模式下导出的文件里也会带上一份。
// 语言：地址里带 ?lang=en 或 ?lang=zh 就强制并记住；否则浏览器语言里没有中文、时区也不在中国，才用英文。
// 做法：不改打包好的代码，只在页面上把中文文字换成英文（下面的对照表），外加英文模式的默认称呼和字体。
// 改英文价格：这里的 USD 和服务器 /etc/xmas-tree.env 里的 PRICE_USD_CENTS 要一起改。
function XI() {
  var USD = '2.99', MAIL = '';   // MAIL：付款确认失败时让买家联系的邮箱，留空就只写 contact the seller
  var L = null, q = /[?&]lang=(en|zh)\b/.exec(location.search);
  try { if (q) localStorage.setItem('xt.lang', q[1]); L = localStorage.getItem('xt.lang'); } catch (e) { if (q) L = q[1]; }
  var tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
  // 浏览器语言里有中文，或者时区在中国，都算中文（国内把手机设成英文的人照样看到中文和支付宝）
  var ZH = (navigator.languages && navigator.languages.length ? [].slice.call(navigator.languages) : [navigator.language || 'zh']).some(function (l) { return /^zh/i.test(l); }) || /^Asia\/(Shanghai|Chongqing|Harbin|Urumqi|Hong_Kong|Macau|Taipei)$/.test(tz);
  var EN = window.XT_EN = L ? L === 'en' : !ZH;
  var P = window.XT && XT.P, builder = !!document.getElementById('panel'), k;

  // 留言和名字可以选英文字体。成品页不分语言都加，和英文建造器里看到的保持一致；中文建造器不动。
  if (P && (EN || !builder)) {
    var cn = P.CN_FONTS, old = {};
    for (k in cn) { old[k] = cn[k]; delete cn[k]; }
    ['playfair', 'cinzel', 'dancing', 'greatvibes', 'parisienne', 'sacramento'].forEach(function (f) { cn[f] = P.TITLE_FONTS[f]; });
    for (k in old) cn[k] = old[k];
  }
  // 英文模式新开一棵树：称呼用 To / From，留言和名字用英文字体（只改模板和空白起点，不动 DEFAULTS，链接照常能解开）
  if (P && EN && builder) [P.BLANK].concat(P.TEMPLATES.map(function (t) { return t.cfg; })).forEach(function (c) {
    c.names = Object.assign({ style: 'en', font: 'playfair' }, c.names); c.msg = Object.assign({ font: 'playfair' }, c.msg);
  });

  // 首页底部的语言切换
  function lang() {
    var h = document.querySelector('#home .hm'); if (!h || h.querySelector('.lg')) return;
    var b = document.createElement('button'); b.className = 'lg'; b.textContent = EN ? '中文' : 'English';
    b.style.cssText = 'display:block;margin:26px auto 0;color:#a1a1a8;font-size:13px;text-decoration:underline';
    b.onclick = function () { location.replace(location.pathname + '?lang=' + (EN ? 'zh' : 'en')); };
    h.appendChild(b);
  }
  if (builder) { new MutationObserver(lang).observe(document.getElementById('home'), { childList: true }); lang(); }
  if (!EN) return;

  var D = {
    // 界面
    '圣诞树工坊': 'Christmas Tree Studio', '做一棵只属于 TA 的圣诞树': 'Build a Christmas tree just for them',
    '从模板开始': 'Start from a template', '从零开始': 'Start from scratch', '一片夜空，一样样加上去': 'An empty night sky. Add things one by one.',
    '继续上次的设计': 'Continue my last design', '模板': 'Templates', '下一步': 'Next', '上一步': 'Back', '调整细节': 'Fine-tune',
    '完成，导出': 'Done — Export', '导出': 'Export', '重播': 'Replay', '横屏': 'Landscape', '竖屏': 'Portrait', '全屏': 'Fullscreen',
    '退出全屏': 'Exit', '拖动可旋转': 'Drag to rotate', '预览': 'PREVIEW',
    '树': 'Tree', '场景': 'Scene', '文字': 'Text', '演出': 'Show',
    '树形': 'Shape', '树顶': 'Topper', '光带': 'Ribbon', '挂饰': 'Ornaments', '天空': 'Sky', '地面': 'Ground', '氛围': 'Atmosphere',
    '标题': 'Title', '留言': 'Message', '留言样式': 'Message Style', '留言字体': 'Message font', '名字字体': 'Names font', '开场': 'Opening', '镜头': 'Camera', '代码': 'Code', '音乐': 'Music',
    '颜色': 'Color', '质感': 'Material', '光芒': 'Flare', '彩球': 'Baubles', '挂件': 'Charms', '数量': 'Amount', '灯串': 'String Lights',
    '远景': 'Backdrop', '天色': 'Sky Color', '月亮': 'Moon', '花色': 'Flower Color', '雪': 'Snow', '细雪的量': 'Fine snow amount',
    '大雪花的量': 'Big flake amount', '点缀': 'Extras', '显示标题': 'Show title', '内容': 'Text', '字体': 'Font', '出场': 'Entrance',
    '样式': 'Style', '大小': 'Size', '称呼': 'Greeting', '留言出场': 'Message entrance', '名字出场': 'Names entrance', '对齐': 'Align',
    '靠左': 'Left', '居中': 'Center', '靠右': 'Right', '留言大小': 'Message size', '名字大小': 'Names size',
    '点亮时闪光': 'Flash on light-up', '不透明度': 'Opacity', '音量': 'Volume', '送给谁': 'To', '来自谁': 'From',
    'TA 的名字': 'Their name', '你的名字': 'Your name', '在这里写下想对 TA 说的话（不写则不显示）': 'Write your message here (leave empty to hide)',
    '手写仅支持 Merry Christmas': 'Handwriting works only with “Merry Christmas”',
    '这个浏览器打不开预览': 'This browser can’t show the preview', '请换成手机自带浏览器、Chrome 或 Safari 再试。': 'Please try again in Safari or Chrome.',
    // 导出和付款
    '可以带走了': 'It’s yours', '给它起个名字，然后下载文件，或者复制专属链接。': 'Name it, then download the file or copy your private link.',
    '下载文件': 'Download file', '复制专属链接': 'Copy private link', '发到手机上看：': 'On a phone: ',
    '把专属链接发过去，在微信里点开就能看。': 'send the link. It opens in any browser.', '发到电脑上看：': 'On a computer: ',
    '把文件发过去，双击就能打开。': 'send the file. Double-click to open.',
    '这次解锁绑定的是名字和留言：样式随便改、随时重新导出；换一个人送，需要重新解锁。': 'This unlock is tied to the names and message you entered. You can still change the style and export again; a tree for someone else needs a new unlock.',
    '导出这棵树': 'Export this tree', '导出的成品没有水印，可以反复打开、随便转发。': 'The exported tree has no watermark. Open it as often as you like and share it freely.',
    '付款后名字和留言不能改': 'Names and message can’t be changed after payment',
    '你还没有写留言，付款后就不能加了。': 'You haven’t written a message yet. You can’t add one after paying.',
    '支付宝付款': 'Pay $' + USD, '付完会自动回到这里并解锁。': 'You’ll come back here, unlocked, right after paying.',
    '正在打开收银台…': 'Opening checkout…', '收银台没打开，请稍后再试。': 'Checkout didn’t open. Please try again.',
    '正在打包…': 'Packing…', '链接已复制，去微信粘贴发送吧。': 'Link copied. Paste it into any chat.',
    '正在确认付款…': 'Confirming payment…', '付款成功，已解锁': 'Payment received. Unlocked.', '付款成功': 'Payment received', '解锁成功': 'Unlocked',
    '暂时没确认到付款。如果已经付了，请截图付款记录联系店主。': 'We couldn’t confirm the payment yet. If you were charged, ' + (MAIL ? 'email your receipt to ' + MAIL + '.' : 'contact the seller with your receipt.'),
    '我的圣诞树': 'My Christmas tree',
    // 成品页
    '轻点礼物': 'Tap the gift', '轻触开启': 'Tap to begin', '再快一点': 'Faster!', '预览版 · 未解锁': 'PREVIEW · LOCKED', '圣诞快乐': builder ? 'With love' : 'Merry Christmas',
    '这棵树需要用新一点的浏览器打开。': 'This tree needs a newer browser.', '请换成手机自带浏览器、Chrome 或 Safari 再试一次。': 'Please try again in Safari or Chrome.',
    '这个链接不完整，请让对方重新发一次。': 'This link is incomplete. Ask the sender to share it again.',
    '这个链接打不开，可能复制的时候少了一截。请让对方重新发一次。': 'This link can’t be opened. Part of it may be missing. Ask the sender to share it again.',
    // 选项名
    '樱花粉': 'Blossom Pink', '月光银': 'Moonlight Silver', '冰川蓝': 'Glacier Blue', '香槟金': 'Champagne Gold', '松针绿': 'Pine Green',
    '浆果红': 'Berry Red', '鸢尾紫': 'Iris Purple', '初雪白': 'Snow White', '幻彩': 'Iridescent', '自选': 'Custom',
    '随树': 'Match tree', '金': 'Gold', '白': 'White', '粉': 'Pink', '红': 'Red', '蓝': 'Blue', '绿': 'Green', '紫': 'Purple', '黄': 'Yellow',
    '混色': 'Mixed', '冰蓝': 'Ice Blue',
    '星云': 'Nebula', '礼盒': 'Gift Box', '生长': 'Grow', '风暴': 'Storm', '汇聚': 'Gather', '流星': 'Meteor', '升腾': 'Ascend', '绽放': 'Bloom', '渐亮': 'Fade In',
    '粉绒': 'Plush', '羽枝': 'Feather', '冰晶': 'Frost', '星尘': 'Stardust', '丝线': 'Silk', '绿松': 'Fir', '金丝': 'Gold Thread', '螺旋': 'Helix',
    '缎带': 'Sash', '漩涡': 'Vortex', '星旋': 'Nova',
    '闪烁': 'Twinkle', '呼吸': 'Breathe', '碎钻': 'Glitter', '流光': 'Shimmer', '追光': 'Chase',
    '五角星': '5-Point Star', '四芒星': '4-Point Star', '八芒星': '8-Point Star', '十角星': '10-Point Star', '爱心': 'Heart', '雪花': 'Snowflake',
    '月牙': 'Crescent', '皇冠': 'Crown', '礼物盒': 'Gift Box', '无': 'None', '粒子': 'Particles', '金属': 'Metal', '玻璃': 'Glass', '陶瓷': 'Ceramic',
    '丝带': 'Ribbon', '缎面': 'Satin', '细线': 'Fine Line', '三线': 'Triple', '珍珠': 'Pearls', '双股': 'Double',
    '金色': 'Gold', '红金': 'Red & Gold', '缤纷': 'Colorful', '银白': 'Silver', '同色': 'Same color',
    '亮面': 'Glossy', '哑光': 'Matte', '闪粉': 'Glitter', '水晶': 'Crystal', '混搭': 'Mixed',
    '铃铛': 'Bell', '圣诞帽': 'Santa Hat', '星星': 'Star', '拐杖糖': 'Candy Cane', '驯鹿': 'Reindeer', '暖黄': 'Warm White', '彩色': 'Multicolor',
    '纯黑星空': 'Starry Black', '深蓝银河': 'Deep Blue Galaxy', '翡翠极光': 'Emerald Aurora', '幻彩极光': 'Rainbow Aurora', '暮色晚霞': 'Dusk Glow',
    '紫色星云': 'Purple Nebula', '玫瑰夜色': 'Rose Night', '暖金夜色': 'Golden Night', '蓝调时刻': 'Blue Hour', '落日余晖': 'Sunset', '霓虹夜': 'Neon Night',
    '空旷': 'Open', '雪山夜色': 'Alpine Night', '日照金山': 'Alpenglow', '孤峰远镇': 'Lone Peak', '雪山松林': 'Snowy Pines', '雾中松林': 'Misty Pines',
    '城市天际线': 'City Skyline', '霓虹都市': 'Neon City', '宇宙': 'Cosmos', '云海': 'Sea of Clouds',
    '虚空': 'Void', '星环': 'Star Rings', '星尘漩涡': 'Stardust Vortex', '镜面冰湖': 'Mirror Lake', '雪地': 'Snowfield', '郁金香花海': 'Tulip Field', '玫瑰花海': 'Rose Field',
    '细雪': 'Fine Snow', '大雪花': 'Big Flakes', '漫天飞雪': 'Blizzard', '光斑': 'Bokeh', '花瓣': 'Petals', '烟花': 'Fireworks',
    '手写': 'Handwritten', '淡入': 'Fade In', '从左到右': 'Left to Right', '从右到左': 'Right to Left', '居中展开': 'From Center', '发光显现': 'Glow In',
    '上浮': 'Float Up', '由虚到实': 'Focus In', '逐字打出': 'Typewriter', '逐行浮现': 'Line by Line', '星尘凝聚': 'Sparkle In', '霓虹点亮': 'Neon', '由远及近': 'Zoom In',
    '实心': 'Solid', '空心描边': 'Outline', '渐变流光': 'Gradient',
    '电影': 'Cinematic', '环绕': 'Orbit', '推近': 'Push In', '升起': 'Crane Up', '掠过': 'Sweep', '盘旋': 'Spiral', '俯瞰': 'Top Down', '仰望': 'Low Angle', '特写': 'Close-up', '静止': 'Still',
    '编辑器': 'Editor', '整屏': 'Full Screen', '侧栏': 'Sidebar', '旁白': 'Narration',
    '蔷薇': 'Rosé', '轻羽': 'Plume', '冰湖': 'Glacier', '极光': 'Aurora', '初雪': 'First Snow', '金山': 'Alpenglow', '鎏金': 'Gilded', '霓虹': 'Neon',
    '彗星': 'Comet', '轨道': 'Orbit', '常青': 'Evergreen', '天际': 'Skyline'
  };
  var box = { '标题': 'Title', '名字': 'Names', '留言': 'Message' };
  var R = [
    [/^¥[\d.]+$/, function () { return '$' + USD; }],
    [/^(\d+) 款成品，选一款再调整$/, function (m, a) { return a + ' finished designs. Pick one, then tweak.'; }],
    [/^订单号 (.+)$/, function (m, a) { return 'Order ' + a; }],
    [/^(标题|名字|留言) · 按住拖动$/, function (m, a) { return box[a] + ' · drag to move'; }],
    [/^已开始下载「(.+)」（(.+) MB）$/, function (m, a, b) { return 'Downloading “' + a + '” (' + b + ' MB)'; }],
    [/^复制失败，请手动复制：(.+)$/, function (m, a) { return 'Copy failed. Copy it by hand: ' + a; }],
    [/^付款前后名字或留言改过了：这次付款解锁的是付款时那一版（订单号 (.+)）。$/, function (m, a) { return 'The names or message changed after you paid. This payment unlocked the version you paid for (order ' + a + ').'; }],
    [/^送给(.+)的圣诞树$/, function (m, a) { return 'Christmas tree for ' + a; }],
    [/^给(.+)的圣诞树$/, function (m, a) { return 'A Christmas tree for ' + a; }]
  ];
  function tr(s) {
    if (!/[⺀-鿿＀-￯¥]/.test(s)) return s;
    var t = s.trim(), v = D[t], i;
    if (v == null) for (i = 0; i < R.length; i++) if (R[i][0].test(t)) { v = t.replace(R[i][0], R[i][1]); break; }
    return v == null ? s : s.replace(t, function () { return v; });
  }
  function walk(n) {
    if (n.nodeType === 3) { var v = tr(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v; return; }
    if (n.nodeType !== 1 || /^(SCRIPT|STYLE|CANVAS)$/.test(n.tagName)) return;
    if (n.placeholder) n.placeholder = tr(n.placeholder);
    if (n.tagName === 'TEXTAREA') return;                       // 买家自己写的留言不碰
    if (n.tagName === 'INPUT' && n.hasAttribute('data-fn')) n.value = tr(n.value);
    for (var c = n.firstChild; c; c = c.nextSibling) walk(c);
  }
  var mo = new MutationObserver(function (ms) { ms.forEach(function (m) { if (m.type === 'characterData') walk(m.target); else m.addedNodes.forEach(walk); }); });
  (builder ? ['#panel', '#home', '#xdlg', '#toast', '#stagebar', '#wm'] : ['#hint', '#err', 'title']).forEach(function (s) {
    var n = document.querySelector(s); if (n) { walk(n); mo.observe(n, { subtree: true, childList: true, characterData: true }); }
  });
  mo.observe(builder ? document.getElementById('frame') : document.body, { childList: true });   // 文字拖动框的标签 / 成品页的水印
  document.documentElement.lang = 'en';
  if (builder) {
    document.title = 'Christmas Tree Studio · Build a tree just for them';
    var st = document.createElement('style');           // 模板卡片只留一个英文名
    st.textContent = '.tiles.tp .tile small{display:none}.tiles.tp .tile b{padding-bottom:10px}';
    document.head.appendChild(st);
  }
}
XI();
// 英文模式下导出的文件里也带上这一份，收到的人打开才是英文提示
if (window.XT_EN && window.TPL) window.TPL = window.TPL.replace('<script>/*RUNTIME*/</' + 'script>', function (m) { return m + '\n<script>' + XI + '\nXI();</' + 'script>'; });
