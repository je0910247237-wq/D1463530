// ===== 故事資料 =====
const storyData = {
  start: {
    chapter: '第一章',
    text: '開學第一天，你走進大學校園。\n\n陽光灑在銀杏樹上，微風帶著花香。你深吸一口氣，感受著新生活的氣息。\n\n突然，一個人從轉角衝了出來，直直撞上了你——書本、筆記、美術用品散落一地。',
    choices: [
      { text: '蹲下幫忙撿書，微笑著說「沒關係啦」', next: 'node2a' },
      { text: '有點不高興，但還是幫忙撿起來', next: 'node2b' },
      { text: '趕著去教室，匆匆說聲抱歉就走', next: 'node2c' }
    ]
  },
  node2a: {
    chapter: '第二章',
    text: '對方抬起頭，你看到一雙明亮的眼睛和溫暖的笑容。\n\n「謝謝你！我叫小晴，今天第一天來報到，找不到教室就慌了……」\n\n你們聊了起來，發現竟然是同個科系的同學！一起走到教室的路上，你注意到小晴的筆記本上畫滿了精美的插畫。\n\n放學後，小晴跑過來問你：「今天謝謝你的幫忙！要不要一起去吃個飯？」',
    choices: [
      { text: '「好啊！聽說校門口有家很讚的咖啡廳！」', next: 'node3a' },
      { text: '「我比較想去圖書館看看，你要一起嗎？」', next: 'node3b' }
    ]
  },
  node2b: {
    chapter: '第二章',
    text: '對方連忙鞠躬道歉：「真的很對不起！」\n\n你注意到對方手上抱著一大堆水彩和畫筆。\n\n「你是美術系的嗎？」你好奇地問。\n\n對方靦腆地點點頭：「嗯，我叫小晴……真的很抱歉撞到你。」\n\n下課後，你在公佈欄前看到社團招新海報。這時小晴也剛好走過來，看著同一張海報。',
    choices: [
      { text: '「你也想加入社團嗎？要不要一起去看看？」', next: 'node3c' },
      { text: '默默走開，反正只是萍水相逢', next: 'node3d' }
    ]
  },
  node2c: {
    chapter: '第二章',
    text: '你趕到教室坐下，鬆了一口氣。\n\n然而，當你轉頭一看——剛才撞到的那個人，竟然就坐在你旁邊。\n\n對方認出了你，有些尷尬地笑了笑：「好巧啊……我叫小晴。」\n\n你注意到她桌上攤開的筆記本上，畫著一棵很美的銀杏樹。',
    choices: [
      { text: '「抱歉剛才太趕了！我叫……」主動自我介紹', next: 'node3b' },
      { text: '禮貌地點點頭，繼續看自己的書', next: 'node3d' }
    ]
  },
  node3a: {
    chapter: '第三章',
    text: '你們在咖啡廳坐了一整個下午。\n\n從喜歡的音樂聊到未來的夢想，小晴說她想當插畫家，你被她描述夢想時眼中的光芒深深吸引。\n\n她在餐巾紙上隨手畫了一隻貓送給你：「送你的，紀念我們認識的第一天。」\n\n離開咖啡廳時，天空突然飄起了小雨。你翻遍背包，只找到一把傘。',
    choices: [
      { text: '把傘遞給小晴：「你拿著吧，我跑快一點就好！」', next: 'ending_good' },
      { text: '「一起撐吧！反正順路嘛。」', next: 'ending_best' }
    ]
  },
  node3b: {
    chapter: '第三章',
    text: '你們在圖書館找了個靠窗的位子，安靜地各自看書。\n\n午後的陽光透過窗戶灑進來，很舒服。你偷偷看了小晴一眼，她正專注地在筆記本上畫些什麼。\n\n過了一會兒，她把筆記本推過來——上面畫了兩個人在銀杏樹下看書的場景，旁邊寫著「今天的圖書館很舒服 ☺」\n\n期中考前，小晴傳訊息問你要不要一起複習。',
    choices: [
      { text: '「好啊，老地方見！我帶飲料過去」', next: 'node4a' },
      { text: '「我習慣自己讀書，不好意思……」', next: 'ending_normal' }
    ]
  },
  node3c: {
    chapter: '第三章',
    text: '你們一起參加了攝影社的迎新活動。\n\n社長宣布：「今天的任務是兩人一組，拍攝一組主題照片，主題自訂！」\n\n你和小晴剛好被分到同一組。小晴興奮地拿出手機：「太好了，我一直想好好拍拍這個校園！」',
    choices: [
      { text: '「走吧，我知道一個看夕陽超美的地方！」', next: 'node4b' },
      { text: '「你來決定主題吧，你比較有藝術感」', next: 'node4a' }
    ]
  },
  node3d: {
    chapter: '第三章',
    text: '日子一天天過去。\n\n你偶爾會在校園裡遇到小晴。每次她都會微笑著跟你打招呼，你也禮貌地回應，但你們從未真正深入交談。\n\n學期末的某天，你經過藝術學院的展覽廳，看到佈告欄上寫著——\n\n「恭喜美術系 林小晴 同學，作品《銀杏樹下》榮獲校內創作比賽第一名」\n\n你停下腳步，想起開學第一天的那個早晨。',
    choices: [
      { text: '鼓起勇氣傳訊息恭喜她', next: 'ending_normal' },
      { text: '默默看了一眼，轉身離開', next: 'ending_miss' }
    ]
  },
  node4a: {
    chapter: '第四章',
    text: '期末考結束那天，校園裡的櫻花正好盛開。\n\n小晴傳訊息約你出來，說有東西要給你。你們約在那棵銀杏樹下見面。\n\n小晴有些緊張地從背包裡拿出一本手繪繪本——翻開一看，裡面畫的全是你們這學期的點點滴滴：圖書館的午後、一起走過的校園小路、還有那天在公佈欄前的偶遇。\n\n最後一頁寫著：「謝謝你讓這個學期變得特別。」',
    choices: [
      { text: '「這是我收過最好的禮物……」', next: 'ending_best' },
      { text: '「謝謝你……其實，我也有話想跟你說」', next: 'ending_good' }
    ]
  },
  node4b: {
    chapter: '第四章',
    text: '夕陽把整個校園染成了金色。\n\n你帶小晴來到教學大樓的頂樓，從這裡可以看到整片被夕陽籠罩的校園。\n\n「好美……」小晴輕聲說。\n\n你舉起相機，拍下了小晴望著夕陽的側臉。她發現後，臉微微泛紅：「什麼時候拍的啦！刪掉！」嘴上這麼說，卻笑得很開心。\n\n社團成果發表那天，你那張照片獲得了「最佳人氣獎」。',
    choices: [
      { text: '把照片沖洗出來，悄悄放在她桌上', next: 'ending_good' },
      { text: '在頒獎台上說：「這張照片好看，是因為拍到的人很好看」', next: 'ending_best' }
    ]
  }
};

// ===== 結局資料 =====
const endings = {
  ending_best: {
    icon: '💕',
    title: '心動的答案',
    subtitle: '✨ 最佳結局 ✨',
    text: '畢業那天，你們站在那棵銀杏樹下。\n\n陽光穿過樹葉，灑在你們身上，就像第一次相遇那天一樣。\n\n小晴輕輕牽起你的手：「還記得我們第一次見面嗎？」\n\n你笑著點頭：「當然記得，那是我人生中最幸運的一次意外。」\n\n銀杏葉緩緩飄落，這個故事的結局，是另一個故事的開始。',
    canvasType: 'hearts'
  },
  ending_good: {
    icon: '💗',
    title: '溫柔的開始',
    subtitle: '🌟 好結局 🌟',
    text: '那天之後，你們的關係悄悄發生了變化。\n\n走在校園裡的時候，你們的手會不經意地碰在一起。圖書館裡，你會發現她偷偷畫了你的側臉。\n\n雖然誰都沒有先開口說那句話，但你們都知道——\n\n有些感情，不需要言語，也能被彼此感受到。\n\n這份溫柔的心意，終會在某個陽光燦爛的日子裡，變成最好的告白。',
    canvasType: 'stars'
  },
  ending_normal: {
    icon: '🌸',
    title: '美好的友誼',
    subtitle: '🌿 普通結局 🌿',
    text: '你和小晴成了很好的朋友。\n\n你們會一起去圖書館、一起吃午餐、一起參加校園活動。小晴偶爾會在你生日時送上一張手繪卡片，你也會在她比賽時到場加油。\n\n也許這段關係沒有變成愛情，但這份純粹的友誼，成為了大學四年裡最珍貴的回憶之一。\n\n畢竟，不是所有美好的相遇，都需要一個浪漫的結局。',
    canvasType: 'petals'
  },
  ending_miss: {
    icon: '🍂',
    title: '來不及說出口',
    subtitle: '🌙 錯過結局 🌙',
    text: '畢業典禮那天，你在人群中看到了小晴。\n\n她穿著學士服，和朋友們笑著合照。你站在遠處，想走過去說些什麼，卻始終邁不出那一步。\n\n後來你才從別人口中得知，那幅得獎作品《銀杏樹下》，畫的其實是開學那天的場景——一個人在銀杏樹下撿起散落的書本。\n\n有些人，一旦錯過，就真的只能留在回憶裡了。',
    canvasType: 'leaves'
  }
};

// ===== 進度對照 =====
const progressMap = {
  start: 10, node2a: 25, node2b: 25, node2c: 25,
  node3a: 50, node3b: 50, node3c: 50, node3d: 50,
  node4a: 75, node4b: 75
};

let currentNode = null;

// ===== 背景花瓣 Canvas =====
function initBgCanvas() {
  const canvas = document.getElementById('bg-canvas');
  const ctx = canvas.getContext('2d');
  let petals = [];
  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  for (let i = 0; i < 25; i++) {
    petals.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 8 + 4,
      speedX: (Math.random() - 0.5) * 0.5,
      speedY: Math.random() * 0.6 + 0.2,
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.02,
      opacity: Math.random() * 0.3 + 0.1,
      color: ['#f9a8d4','#f472b6','#e879a0','#c084c8','#dda0dd'][Math.floor(Math.random()*5)]
    });
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    petals.forEach(p => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.globalAlpha = p.opacity;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.size, p.size * 0.6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      p.x += p.speedX;
      p.y += p.speedY;
      p.rotation += p.rotSpeed;
      if (p.y > canvas.height + 20) { p.y = -20; p.x = Math.random() * canvas.width; }
      if (p.x > canvas.width + 20) p.x = -20;
      if (p.x < -20) p.x = canvas.width + 20;
    });
    requestAnimationFrame(draw);
  }
  draw();
}

// ===== 畫面切換 =====
function switchScreen(from, to) {
  const fromEl = document.getElementById(from);
  const toEl = document.getElementById(to);
  fromEl.classList.add('screen-exit');
  setTimeout(() => {
    fromEl.classList.remove('active', 'screen-exit');
    toEl.classList.add('active');
    toEl.style.animation = 'none';
    toEl.offsetHeight;
    toEl.style.animation = '';
  }, 300);
}

// ===== 開始遊戲 =====
function startGame() {
  switchScreen('title-screen', 'story-screen');
  setTimeout(() => showNode('start'), 350);
}

// ===== 顯示節點 =====
function showNode(nodeId) {
  currentNode = nodeId;
  const node = storyData[nodeId];
  document.getElementById('chapter-label').textContent = node.chapter;
  document.getElementById('progress-fill').style.width = (progressMap[nodeId] || 10) + '%';
  document.getElementById('story-text').textContent = node.text;

  const choicesEl = document.getElementById('choices');
  choicesEl.innerHTML = '';
  node.choices.forEach((choice, i) => {
    const btn = document.createElement('button');
    btn.className = 'choice-btn fade-in';
    btn.id = 'choice-' + i;
    btn.innerHTML = '<span class="choice-number">' + String.fromCharCode(65 + i) + '</span><span>' + choice.text + '</span>';
    btn.onclick = () => handleChoice(choice.next);
    choicesEl.appendChild(btn);
  });
}

// ===== 處理選擇 =====
function handleChoice(next) {
  if (next.startsWith('ending_')) {
    showEnding(next);
  } else {
    const card = document.querySelector('.story-card');
    card.style.animation = 'none';
    card.offsetHeight;
    card.style.animation = 'fadeIn .5s ease';
    setTimeout(() => showNode(next), 50);
  }
}

// ===== 顯示結局 =====
function showEnding(endingId) {
  const ending = endings[endingId];
  document.getElementById('ending-icon').textContent = ending.icon;
  document.getElementById('ending-title').textContent = ending.title;
  document.getElementById('ending-subtitle').textContent = ending.subtitle;
  document.getElementById('ending-text').textContent = ending.text;
  document.getElementById('progress-fill').style.width = '100%';

  switchScreen('story-screen', 'ending-screen');
  setTimeout(() => drawEndingCanvas(ending.canvasType), 400);
}

// ===== 結局 Canvas 繪圖 =====
function drawEndingCanvas(type) {
  const canvas = document.getElementById('ending-canvas');
  const ctx = canvas.getContext('2d');
  canvas.width = canvas.offsetWidth * 2;
  canvas.height = canvas.offsetHeight * 2;
  ctx.scale(2, 2);
  const w = canvas.offsetWidth;
  const h = canvas.offsetHeight;

  // 背景漸層
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  if (type === 'hearts') {
    grad.addColorStop(0, '#fdf2f8'); grad.addColorStop(1, '#fce7f3');
  } else if (type === 'stars') {
    grad.addColorStop(0, '#faf5ff'); grad.addColorStop(1, '#f3e8ff');
  } else if (type === 'petals') {
    grad.addColorStop(0, '#fdf2f8'); grad.addColorStop(1, '#ffe4e6');
  } else {
    grad.addColorStop(0, '#fefce8'); grad.addColorStop(1, '#fef3c7');
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // 地面
  ctx.fillStyle = type === 'leaves' ? '#d4c89a' : '#c8e6c0';
  ctx.fillRect(0, h - 30, w, 30);

  // 銀杏樹
  ctx.fillStyle = '#8B6914';
  ctx.fillRect(w/2 - 8, h - 90, 16, 60);
  ctx.fillStyle = type === 'leaves' ? '#e8a030' : '#6abf69';
  ctx.beginPath(); ctx.arc(w/2, h - 100, 45, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = type === 'leaves' ? '#d4881a' : '#4da84d';
  ctx.beginPath(); ctx.arc(w/2 - 15, h - 90, 28, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(w/2 + 18, h - 88, 25, 0, Math.PI * 2); ctx.fill();

  // 人物
  drawPerson(ctx, w/2 - 22, h - 55, '#e879a0');
  drawPerson(ctx, w/2 + 22, h - 55, '#7c9ce8');

  // 裝飾元素
  if (type === 'hearts') {
    for (let i = 0; i < 8; i++) drawHeart(ctx, Math.random()*w, Math.random()*(h-50), 4+Math.random()*6, 'rgba(232,121,160,'+(0.2+Math.random()*0.4)+')');
  } else if (type === 'stars') {
    for (let i = 0; i < 12; i++) drawStar(ctx, Math.random()*w, Math.random()*(h-50), 3+Math.random()*4, 'rgba(192,132,200,'+(0.3+Math.random()*0.4)+')');
  } else if (type === 'petals') {
    for (let i = 0; i < 10; i++) {
      ctx.fillStyle = 'rgba(249,168,212,'+(0.3+Math.random()*0.3)+')';
      ctx.beginPath(); ctx.ellipse(Math.random()*w, Math.random()*(h-40), 4, 2.5, Math.random()*Math.PI, 0, Math.PI*2); ctx.fill();
    }
  } else {
    for (let i = 0; i < 12; i++) {
      ctx.fillStyle = ['rgba(232,160,48,0.5)','rgba(212,136,26,0.4)','rgba(200,170,100,0.5)'][Math.floor(Math.random()*3)];
      ctx.beginPath(); ctx.ellipse(Math.random()*w, 40+Math.random()*(h-60), 4, 2.5, Math.random()*Math.PI, 0, Math.PI*2); ctx.fill();
    }
  }
}

function drawPerson(ctx, x, y, color) {
  ctx.fillStyle = '#ffe0cc';
  ctx.beginPath(); ctx.arc(x, y - 18, 7, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#4a3030';
  ctx.beginPath(); ctx.arc(x, y - 21, 7.5, Math.PI, Math.PI * 2); ctx.fill();
  ctx.fillStyle = color;
  ctx.beginPath(); ctx.moveTo(x - 9, y - 10); ctx.lineTo(x + 9, y - 10);
  ctx.lineTo(x + 7, y + 12); ctx.lineTo(x - 7, y + 12); ctx.closePath(); ctx.fill();
}

function drawHeart(ctx, x, y, size, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x, y + size * 0.3);
  ctx.bezierCurveTo(x - size * 0.5, y - size * 0.3, x - size, y + size * 0.1, x, y + size);
  ctx.bezierCurveTo(x + size, y + size * 0.1, x + size * 0.5, y - size * 0.3, x, y + size * 0.3);
  ctx.fill();
}

function drawStar(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 5; i++) {
    const angle = (i * 4 * Math.PI) / 5 - Math.PI / 2;
    const method = i === 0 ? 'moveTo' : 'lineTo';
    ctx[method](x + r * Math.cos(angle), y + r * Math.sin(angle));
  }
  ctx.closePath(); ctx.fill();
}

// ===== 重新開始 =====
function restartGame() {
  switchScreen('ending-screen', 'title-screen');
}

// ===== 初始化 =====
initBgCanvas();
