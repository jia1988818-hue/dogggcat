const screens = {
  intro: document.getElementById("introScreen"),
  game: document.getElementById("gameScreen"),
  photo: document.getElementById("photoScreen"),
  ending: document.getElementById("endingScreen")
};

const els = {
  startBtn: document.getElementById("startBtn"),
  levelLabel: document.getElementById("levelLabel"),
  progressLabel: document.getElementById("progressLabel"),
  progressFill: document.getElementById("progressFill"),
  levelLayer: document.getElementById("levelLayer"),
  dog: document.getElementById("dog"),
  analysisEgg: document.getElementById("analysisEgg"),
  photoInput: document.getElementById("photoInput"),
  downloadPhotosBtn: document.getElementById("downloadPhotosBtn"),
  photoPrepStatus: document.getElementById("photoPrepStatus"),
  photoDropStage: document.getElementById("photoDropStage"),
  finishPhotoBtn: document.getElementById("finishPhotoBtn"),
  endingKicker: document.getElementById("endingKicker"),
  endingTitle: document.getElementById("endingTitle"),
  endingPageCount: document.getElementById("endingPageCount"),
  endingPrevBtn: document.getElementById("endingPrevBtn"),
  endingNextBtn: document.getElementById("endingNextBtn"),
  typewriter: document.getElementById("typewriter"),
  modal: document.getElementById("modal"),
  modalIcon: document.getElementById("modalIcon"),
  modalTitle: document.getElementById("modalTitle"),
  modalBody: document.getElementById("modalBody"),
  modalActions: document.getElementById("modalActions")
};

const state = {
  currentLevel: 0,
  completed: 0,
  modalOpen: false,
  keys: new Set(),
  cakeStep: 0,
  cakePhase: "ingredients",
  cakeStirs: 0,
  cakeDecorations: 0,
  cakeSelectedButton: null,
  cakeStirTimer: null,
  bouquetCount: 0,
  fishPos: 12,
  fishDir: 1,
  fishTimer: null,
  catchTimer: null,
  coneX: 50,
  falling: null,
  scoopCount: 0,
  photos: [],
  photoIndex: -1,
  photoDropTimer: null,
  dropCount: 0,
  openedDrops: 0,
  endingPage: 0,
  typeTimer: null,
  typing: false,
  typingText: "",
  typingTarget: null,
  typeDone: null
};

const spriteMap = {
  dog: "dog-sprite",
  cat: "cat-sprite",
  blackCat: "black-cat-sprite",
  cake: "cake-sprite",
  bouquet: "bouquet-sprite",
  fishing: "rod-sprite",
  icecream: "cone-sprite",
  flour: "flour-sprite",
  egg: "egg-sprite",
  cream: "cream-sprite",
  strawberry: "strawberry-sprite",
  fish: "fish-sprite",
  photo: "photo-sprite",
  brain: "brain-sprite",
  paw: "paw-sprite",
  scoopPink: "scoop-sprite scoop-pink",
  scoopBlue: "scoop-sprite scoop-blue",
  scoopYellow: "scoop-sprite scoop-yellow",
  scoopPurple: "scoop-sprite scoop-purple",
  fishbone: "fishbone-sprite",
  star: "star-sprite",
  heart: "heart-sprite",
  moon: "moon-sprite",
  sparkle: "sparkle-sprite",
  cloud: "cloud-sprite"
};

const pixelPalette = {
  O: "#1c4c86",
  W: "#fffdf4",
  A: "#ffd3a0",
  Y: "#fff7a4",
  P: "#ffc9dc",
  H: "#f28bb9",
  R: "#ff6d9d",
  B: "#7fcdf0",
  C: "#b8e8ff",
  D: "#334359",
  V: "#4d5d76",
  G: "#81cfa2",
  M: "#74bd89",
  L: "#ded2ff",
  N: "#9c725d",
  S: "#f1a96f",
  K: "#5f7486",
  Q: "#46b4dc",
  T: "#f4bd55",
  U: "#ffd979",
  E: "#c9833f",
  I: "#fff0c4"
};

const pixelArt = {
  dog: [
    "...OO....OO...",
    "..OEEO..OEEO..",
    ".OEEEOTTOEEEO.",
    ".OEEUTTTTUUEO.",
    "OEEUTUUUTTUEEO",
    "OETUUUUUUUTEEO",
    "OTUUOUIIUOUUTO",
    "OTUUUIIIIUUUTO",
    "OTUUIIOOIIUUTO",
    ".OTUUIHHIUUTO.",
    "..OTUUUUUUTO..",
    "...OTTTTTTO...",
    "....OO..OO....",
    ".....O..O....."
  ],
  cat: [
    "O..O....O..O",
    "OO.O....O.OO",
    "OOWOOOOOOWOO",
    "OWWWWWWWWWWO",
    "OWWPWWWWPWWO",
    "OWWWKWWKWWWO",
    "OWWWWWWWWWWO",
    "OWWWPPPPWWWO",
    ".OWWWWWWWO..",
    "..OOO..OOO..",
    "...O....O...",
    "............"
  ],
  blackCat: [
    "O..O....O..O",
    "OO.O....O.OO",
    "OODOOOOODDOO",
    "ODDDDDDDDDDO",
    "ODDVDDDDVDDO",
    "ODDYKDDKYDDO",
    "ODDDDDDDDDDO",
    "ODDDPPPPDDDO",
    ".ODDDDDDDO..",
    "..OOO..OOO..",
    "...O....O...",
    "............"
  ],
  cake: [
    "....Y..Y....",
    "....O..O....",
    "..OOROOROO..",
    ".OWWWWWWWWO.",
    ".OWPWPWPWWO.",
    ".OAAAAAAAAO.",
    ".OAPAPAPAAO.",
    ".OPPPPPPPOO.",
    "..OAAAAAAO..",
    "..OOOOOOOO..",
    "...OCCCCO...",
    "............"
  ],
  bouquet: [
    "....B..L....",
    "...BBBLLL...",
    "..BWBLLWLL..",
    "....C..B....",
    "...CBBCB....",
    "..CCWBCWCC..",
    ".....M......",
    "...M.M.M....",
    "..M..M..M...",
    "....M.M.....",
    "...OAAAOO...",
    "....OOOO...."
  ],
  fishing: [
    "..N.........",
    "..NN........",
    "...N........",
    "...NN.......",
    "....N.......",
    "....NN......",
    ".....N..O...",
    ".....N.OBO..",
    "......OBCBO.",
    ".......OOO..",
    "............",
    "............"
  ],
  icecream: [
    "....CCCC....",
    "...CBBBB....",
    "..CBBBBBC...",
    "..OPPPPPPO..",
    "...OYYYYO...",
    "....OAAO....",
    "...OASAO....",
    "...OASSO....",
    "..OAASSAO...",
    "..OASSSAO...",
    "...OAAO.....",
    "....OO......"
  ],
  flour: [
    "....OOOO....",
    "...OCCCCO...",
    "...OOOOOO...",
    "..OWWWWWWO..",
    "..OWCWCWWO..",
    "..OWWWWWWO..",
    "..OCCCCCCO..",
    "..OCBCCCBO..",
    "..OCCCCCCO..",
    "...OOOOOO...",
    "............",
    "............"
  ],
  egg: [
    "....OOOO....",
    "...OWWWWO...",
    "..OWWWWWWO..",
    "..OWWWWWWO..",
    ".OWWWWWWWO..",
    ".OWWWYWWWO..",
    ".OWWYYWWWO..",
    "..OWWWWWO...",
    "...OWWWO....",
    "....OOO.....",
    "............",
    "............"
  ],
  cream: [
    "....OOOO....",
    "...OWWWWO...",
    "...OOOOO....",
    "..OCCCCCO...",
    "..OCWCWCO...",
    "..OCCCCCO...",
    "..OCCCCCO...",
    "..OCQCCQO...",
    "..OCCCCCO...",
    "...OOOOO....",
    "............",
    "............"
  ],
  strawberry: [
    "....MM......",
    "...MGMM.....",
    "..ORRRRO....",
    ".ORRRRRRO...",
    ".ORWRRWRRO..",
    ".ORRRRRRRO..",
    "..ORWRWRO...",
    "...ORRRO....",
    "....ORO.....",
    ".....O......",
    "............",
    "............"
  ],
  fish: [
    "............",
    ".......O....",
    "..O...OBO...",
    ".OBOOOBBBO..",
    "OBCBBBBBWBO.",
    ".OBOOOBBBO..",
    "..O...OBO...",
    ".......O....",
    "............",
    "............",
    "............",
    "............"
  ],
  photo: [
    ".OOOOOOOOOO.",
    ".OWWWWWWWWO.",
    ".OWWWWWYWWO.",
    ".OWWWWWWWWO.",
    ".OWWCCWWWOO.",
    ".OWCBBCCWOO.",
    ".OCGGGCCCOO.",
    ".OGGGGGGCOO.",
    ".OOOOOOOOOO.",
    "...OPPPO....",
    "............",
    "............"
  ],
  brain: [
    "...OOOOOO...",
    "..OPPHPPO...",
    ".OPPHHPHPO..",
    ".OPPHPHHPO..",
    ".OPPHHPHPO..",
    "..OPHHPPO...",
    "...OOHOO....",
    "....OHO.....",
    "...OHHHO....",
    "..OHHHHHO...",
    "...OOOOO....",
    "............"
  ],
  paw: [
    "............",
    "...PP..PP...",
    "..POO..OOP..",
    "............",
    ".PP......PP.",
    "POOP....POOP",
    "............",
    "...OPPPPO...",
    "..OPHHHHPO..",
    "..OPHHHHPO..",
    "...OOOOO....",
    "............"
  ],
  scoopPink: [
    "............",
    "...OOOOOO...",
    "..OPPPPPPO..",
    ".OPHPPPPHPO.",
    ".OPPPPPPPPO.",
    ".OPPPHPPPPO.",
    "..OPPPPPPO..",
    "...OOOOOO...",
    "............",
    "............",
    "............",
    "............"
  ],
  scoopBlue: [
    "............",
    "...OOOOOO...",
    "..OCCCCCCO..",
    ".OCBCCCCBCO.",
    ".OCCCCCCCCO.",
    ".OCCCBCCCCO.",
    "..OCCCCCCO..",
    "...OOOOOO...",
    "............",
    "............",
    "............",
    "............"
  ],
  scoopYellow: [
    "............",
    "...OOOOOO...",
    "..OYYYYYYO..",
    ".OYAYYYYYAO.",
    ".OYYYYYYYYO.",
    ".OYYYAYYYYO.",
    "..OYYYYYYO..",
    "...OOOOOO...",
    "............",
    "............",
    "............",
    "............"
  ],
  scoopPurple: [
    "............",
    "...OOOOOO...",
    "..OLLLLLLO..",
    ".OLCLLLLCLO.",
    ".OLLLLLLLLO.",
    ".OLLLCLLLLO.",
    "..OLLLLLLO..",
    "...OOOOOO...",
    "............",
    "............",
    "............",
    "............"
  ],
  fishbone: [
    "............",
    "..C.....C...",
    ".CCO...OCC..",
    "..CCOOOCC...",
    "....OCO.....",
    "....OCO.....",
    "..CCOOOCC...",
    ".CCO...OCC..",
    "..C.....C...",
    "............",
    "............",
    "............"
  ],
  star: [
    ".....Y......",
    ".....Y......",
    "....YYY.....",
    "..YYYYYYY...",
    "...YYYYY....",
    "....YYY.....",
    "...YYYYY....",
    "..YY...YY...",
    ".Y.......Y..",
    "............",
    "............",
    "............"
  ],
  heart: [
    "............",
    "..RRR..RRR..",
    ".RHHHRRHHHR.",
    ".RHHHHHHHHR.",
    ".RHHHHHHHHR.",
    "..RHHHHHHR..",
    "...RHHHHR...",
    "....RHHR....",
    ".....RR.....",
    "............",
    "............",
    "............"
  ],
  moon: [
    "....YYYY....",
    "...YYYYYY...",
    "..YYYYY.....",
    ".YYYYY......",
    ".YYYYY......",
    ".YYYYY......",
    "..YYYYY.....",
    "...YYYYYY...",
    "....YYYY....",
    "............",
    "............",
    "............"
  ],
  sparkle: [
    "............",
    ".....W......",
    ".....W......",
    "...WWYWW....",
    "....YYY.....",
    "..WWYYYWW...",
    "....YYY.....",
    "...WWYWW....",
    ".....W......",
    ".....W......",
    "............",
    "............"
  ],
  cloud: [
    "............",
    "....CCCC....",
    "..CCWWWWCC..",
    ".CWWWWWWWWC.",
    "CWWWWWWWWWWC",
    "CWWWWWWWWWWC",
    ".CWWWWWWWWC.",
    "..CCCCCCCC..",
    "............",
    "............",
    "............",
    "............"
  ]
};

function sprite(name, extraClass = "") {
  const classes = spriteMap[name] || name;
  const art = pixelArt[name];
  if (!art) return `<span class="pixel-sprite ${classes} ${extraClass}" aria-hidden="true"></span>`;
  const cols = art[0].length;
  const rows = art.length;
  const cells = art.map((row) => (
    [...row].map((key) => {
      const color = pixelPalette[key];
      return color ? `<b style="--c:${color}"></b>` : "<b></b>";
    }).join("")
  )).join("");
  return `<span class="pixel-sprite pixel-art ${classes} ${extraClass}" style="--cols:${cols};--rows:${rows}" aria-hidden="true">${cells}</span>`;
}

function hydrateStaticSprites() {
  document.querySelectorAll("[data-sprite]").forEach((slot) => {
    slot.outerHTML = sprite(slot.dataset.sprite, slot.dataset.spriteClass || "");
  });
}

const levels = [
  {
    id: "cake",
    label: "第一关：小狗做蛋糕",
    title: "做一块 520 小蛋糕",
    clue: "第一次认真喜欢",
    icon: "cake"
  },
  {
    id: "bouquet",
    label: "第二关：蓝色花束",
    title: "给小猫插一束蓝色系的花",
    clue: "聪明小狗也会被认真喜欢",
    icon: "bouquet"
  },
  {
    id: "fishing",
    label: "第三关：公园钓鱼",
    title: "在公园里钓起一条鱼",
    clue: "靠着小猫就会安心",
    icon: "fishing"
  },
  {
    id: "icecream",
    label: "第四关：猫猫冰淇淋",
    title: "接住空中掉落的冰淇淋球",
    clue: "怎么闹都不会生气的小狗",
    icon: "icecream"
  }
];

const cakeOrder = [
  { key: "flour", label: "面粉", icon: "flour" },
  { key: "egg", label: "鸡蛋", icon: "egg" },
  { key: "cream", label: "奶油", icon: "cream" },
  { key: "strawberry", label: "草莓", icon: "strawberry" }
];

const cakeDecorOrder = [
  { key: "cream", label: "奶油", icon: "cream", x: "23%", y: "28%" },
  { key: "strawberry", label: "草莓", icon: "strawberry", x: "56%", y: "24%" },
  { key: "heart", label: "小爱心", icon: "heart", x: "40%", y: "45%" },
  { key: "cream", label: "奶油", icon: "cream", x: "67%", y: "50%" },
  { key: "strawberry", label: "草莓", icon: "strawberry", x: "30%", y: "60%" }
];

const bouquetFlowers = [
  { label: "雾蓝绣球", color: "#9bdcff", blue: true },
  { label: "浅蓝风铃", color: "#75c8f5", blue: true },
  { label: "蓝紫鸢尾", color: "#b6b5ff", blue: true },
  { label: "冰蓝小雏菊", color: "#c9f6ff", blue: true },
  { label: "星蓝勿忘我", color: "#86d9ff", blue: true },
  { label: "粉色玫瑰", color: "#ff9fc6", blue: false },
  { label: "橘色郁金香", color: "#ffc27c", blue: false }
];

const clueTexts = {
  cake: `小狗把蛋糕做好了。

蛋糕上有小猫偷偷留下的纸条：

‘听说我是你第一次认真喜欢的人。

那我就偷偷骄傲一下。

我不着急让你一下子相信永远。
我只想慢慢陪你，
让你一次一次发现：

我是真的会选择你。’

获得线索：第一次认真喜欢`,
  bouquet: `小狗把蓝色系的花插进花瓶里。

小猫看了一会儿，
很认真地说：

‘你总是想很多。
但这一次不用推理。

小猫不是随机变量。
小猫是真的喜欢小狗。’

获得线索：聪明小狗也会被认真喜欢。`,
  fishing: `小狗在公园里钓起了一条鱼。

鱼吐出一张小小的卡片：

‘每一次你靠过来的时候，
我都知道你是在确认安全。

没关系。
你可以靠着我。
小猫会接住小狗。’

获得线索：靠着小猫就会安心。`,
  icecream: `黑猫从空中掉进甜筒里，
先吃掉了所有冰淇淋球，
又把整个甜筒变成猫猫冰淇淋。

系统评价：
满分小狗。

小猫咬你、抓你、闹你，
都不视为攻击。

那是小猫表达喜欢的特殊方式。

获得线索：怎么闹都不会生气的小狗。`
};

const endingText = `铛铛铛，520快乐，小狗

你刚刚玩完的，
其实不是一个很难的小游戏。

因为我留下的每一个线索，
都不是为了把你绕晕。

而是想让你一点点发现：

我有在记得你。
我有在靠近你。
我也有在很认真地喜欢你。

我知道你很聪明，
脑子里会想很多很多问题。

你会分析，
会怀疑，
也会在感情里小心翼翼。

刚在一起的时候，
你可能不太敢相信，
我们真的可以走很久。

但我一直觉得，
这不是因为你不喜欢我。

而是因为你太认真了，
所以才会害怕失去。

可是宝宝啊，

你不用一下子相信永远。

你只要一次一次相信我就好。

相信我会在。
相信我会选择你。
相信你靠过来的时候，
我是真的愿意接住你。

你总是喜欢粘着我，
一定要有哪里靠着我。

有时候是手臂，
有时候是腿，
有时候是整只狗都贴过来。

你可能不知道，
每一次你这样靠近我的时候，
我都会觉得你特别特别可爱。

你也总是很惯着我。

我哼唧一下，
你就来抱我。

我叫你做什么，
你就乖乖去做。

我咬你、抓你、闹你，
你也不会真的生气。

你只是很无奈，
但还是会继续抱着我。

所以我常常觉得：

怎么会有这么可爱的小狗。

聪明。
别扭。
黏人。
温柔。

我很珍惜你，
也很珍惜你慢慢开始相信我的过程。

我不敢保证未来每一天都完美，
也不会说我们永远不会遇到问题。

但我可以很认真地告诉你：

我想和你一起走很久。

不是今天突然想这样说。

是很多次你靠着我的时候，
很多次你抱住我的时候，
很多次你从不相信到慢慢相信的时候，

我都在心里这样想过。

所以今天，
我把答案交给你

我的答案是：

我们可以很久很久。

520 快乐，我的小狗。

谢谢你找到我。
也谢谢你，
慢慢相信我，
慢慢相信我们。

这是我们过的第一个520，
虽然我也一直觉得这些被人类赋予价值的日期好像不是特别有必要，
因为相互喜欢的人肯定在日常的生活里就能表现出来，
看起来好像不需要一个节日来特定的表达什么，

但是520不是为了证明爱，而是为了庆祝爱。

就像生日不是用来证明你活着，而是庆祝你的存在一样。

我很开心我们可以过这第一个520o(^▽^)o`;

const couponText = `小猫专属抱抱券

持有人：我的小狗
签发人：你的小猫

有效期：永久
使用次数：不限

适用场景：

1. 小狗想贴贴的时候
2. 小狗需要充电的时候
3. 小猫哼唧的时候
4. 小猫装酷但其实想被抱的时候
5. 小狗又开始胡思乱想的时候

使用方式：

靠近小猫。
贴住小猫。
抱紧小猫。

特别条款：

当小猫咬你、抓你、闹你的时候，
不视为攻击。

视为小猫表达喜欢的特殊方式。

最终解释权归小猫所有。
但小狗可以随时兑换。`;

const achievementText = `小狗玩家已解锁成就：

[蛋糕] 完成小猫的 520 蛋糕
[蓝花] 插好一束蓝色系的花
[钓鱼] 在公园钓起一条鱼
[甜筒] 接住猫猫冰淇淋
[照片] 点开掉落的回忆照片
[小猫] 成功找到小猫

最终奖励：
获得小猫的长期喜欢。`;

const analysisText = `小狗分析中……

变量 A：小猫准备了蛋糕关卡
变量 B：小猫准备了蓝色花束
变量 C：小猫准备了公园钓鱼点
变量 D：小猫准备了猫猫冰淇淋
变量 E：小猫还准备了会掉照片的小礼物

推理结果：
小猫在嘴硬。

真实结论：
小猫很喜欢你。`;

const endingPages = [
  ...paginateText(endingText, 118).map((text, index) => ({
    kicker: "给小狗的最终奖励",
    title: index === 0 ? "小猫的答案" : "小猫的答案",
    text
  })),
  ...paginateText(couponText, 116).map((text, index) => ({
    kicker: "小猫专属抱抱券",
    title: index === 0 ? "抱抱券" : "抱抱券续页",
    text
  })),
  ...paginateText(achievementText, 150).map((text) => ({
    kicker: "通关成就",
    title: "小狗玩家成就",
    text
  }))
];

function showScreen(name) {
  Object.values(screens).forEach((screen) => screen.classList.add("hidden"));
  screens[name].classList.remove("hidden");
}

function showModal({ icon = "", title = "", body = "", actions = [] }) {
  state.modalOpen = true;
  els.modalIcon.innerHTML = icon ? sprite(icon, "modal-sprite") : "";
  els.modalTitle.textContent = title;
  els.modalBody.textContent = body;
  els.modalActions.innerHTML = "";

  actions.forEach((action) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = action.label;
    if (action.secondary) button.classList.add("secondary-btn");
    button.addEventListener("click", action.onClick);
    els.modalActions.appendChild(button);
  });

  if (!actions.length) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = "继续";
    button.addEventListener("click", closeModal);
    els.modalActions.appendChild(button);
  }

  els.modal.classList.remove("hidden");
}

function closeModal() {
  state.modalOpen = false;
  els.modal.classList.add("hidden");
}

function notice(icon, title, body, onContinue) {
  showModal({
    icon,
    title,
    body,
    actions: [
      {
        label: "继续",
        onClick: () => {
          closeModal();
          if (onContinue) onContinue();
        }
      }
    ]
  });
}

function updateProgress() {
  els.progressLabel.textContent = `寻猫进度：${state.completed} / 4`;
  els.progressFill.style.width = `${(state.completed / 4) * 100}%`;
}

function startGame() {
  showScreen("game");
  state.currentLevel = 0;
  state.completed = 0;
  updateProgress();
  renderLevel();
  notice("dog", "小狗出发", "小狗走进新的 520 地图。\n\n这一次，小猫把线索藏进了四个小游戏里。");
}

function cleanupLevel() {
  clearInterval(state.fishTimer);
  clearInterval(state.catchTimer);
  clearInterval(state.photoDropTimer);
  clearInterval(state.cakeStirTimer);
  state.fishTimer = null;
  state.catchTimer = null;
  state.photoDropTimer = null;
  state.cakeStirTimer = null;
  state.falling = null;
}

function renderLevel() {
  cleanupLevel();
  const level = levels[state.currentLevel];
  els.levelLabel.textContent = level.label;
  screens.game.classList.toggle("needs-dpad", level.id === "icecream");
  els.dog.classList.toggle("hidden", level.id === "icecream");
  els.dog.style.left = "12%";
  els.dog.style.top = "84%";
  els.levelLayer.className = `level-layer ${level.id}-level`;
  els.levelLayer.innerHTML = "";

  if (level.id === "cake") renderCakeLevel();
  if (level.id === "bouquet") renderBouquetLevel();
  if (level.id === "fishing") renderFishingLevel();
  if (level.id === "icecream") renderIcecreamLevel();
}

function renderCakeLevel() {
  state.cakeStep = 0;
  state.cakePhase = "ingredients";
  state.cakeStirs = 0;
  state.cakeDecorations = 0;
  state.cakeSelectedButton = null;
  els.levelLayer.innerHTML = `
    <div class="level-card cake-maker-card">
      <h3>做一块 520 小蛋糕</h3>
      <p id="cakeHint">按顺序把材料拖进搅拌碗：面粉、鸡蛋、奶油、草莓。</p>
      <div class="cake-workbench">
        <div id="cakeBowl" class="cake-bowl" role="button" tabindex="0" aria-label="搅拌碗">
          <div id="cakeBatter" class="cake-batter"></div>
          <div id="cakeBowlLabels" class="cake-bowl-labels"></div>
        </div>
        <div id="cakePlate" class="cake-plate cake-final hidden">
          ${sprite("cake", "plate-main-sprite")}
          <div id="cakeDecorLayer" class="cake-decor-layer"></div>
        </div>
      </div>
      <div class="cake-progress">
        <span>搅拌</span>
        <div class="mix-track"><i id="mixFill"></i></div>
      </div>
      <button id="stirBtn" class="stir-btn hidden" type="button">按住搅拌</button>
      <div id="ingredientTray" class="ingredient-row cake-tray">
        ${shuffle(cakeOrder).map((item) => `<button class="pixel-item" type="button" data-ingredient="${item.key}">${sprite(item.icon)}<small>${item.label}</small></button>`).join("")}
      </div>
      <div id="decorRow" class="decor-row hidden">
        ${[
          { key: "cream", label: "奶油", icon: "cream" },
          { key: "strawberry", label: "草莓", icon: "strawberry" },
          { key: "heart", label: "小爱心", icon: "heart" }
        ].map((item) => `<button class="pixel-item" type="button" data-decor="${item.key}">${sprite(item.icon)}<small>${item.label}</small></button>`).join("")}
      </div>
    </div>
  `;

  els.levelLayer.querySelectorAll("[data-ingredient]").forEach((button) => {
    button.addEventListener("pointerdown", (event) => beginCakeDrag(event, button));
  });
  els.levelLayer.querySelectorAll("[data-decor]").forEach((button) => {
    button.addEventListener("click", () => placeCakeDecoration(button));
  });
  const bowl = document.getElementById("cakeBowl");
  bowl.addEventListener("click", () => {
    if (state.cakeSelectedButton) addIngredient(state.cakeSelectedButton);
  });
  bowl.addEventListener("keydown", (event) => {
    if ((event.key === "Enter" || event.key === " ") && state.cakeSelectedButton) {
      event.preventDefault();
      addIngredient(state.cakeSelectedButton);
    }
  });
  const stirBtn = document.getElementById("stirBtn");
  stirBtn.addEventListener("click", stirCake);
  stirBtn.addEventListener("pointerdown", startCakeStirring);
  stirBtn.addEventListener("pointerup", stopCakeStirring);
  stirBtn.addEventListener("pointerleave", stopCakeStirring);
  stirBtn.addEventListener("pointercancel", stopCakeStirring);
}

function addIngredient(button) {
  if (state.cakePhase !== "ingredients") return;
  const expected = cakeOrder[state.cakeStep];
  const hint = document.getElementById("cakeHint");
  if (!expected) return;

  if (button.dataset.ingredient !== expected.key) {
    button.classList.add("shake");
    button.classList.remove("grabbed");
    hint.textContent = "小狗的小脑袋：顺序好像不太对，再分析一下。";
    setTimeout(() => button.classList.remove("shake"), 320);
    state.cakeSelectedButton = null;
    return;
  }

  button.disabled = true;
  button.classList.add("selected");
  button.classList.remove("grabbed");
  state.cakeSelectedButton = null;
  const bowl = document.getElementById("cakeBowl");
  const labels = document.getElementById("cakeBowlLabels");
  const label = document.createElement("i");
  label.innerHTML = sprite(expected.icon);
  labels.appendChild(label);
  state.cakeStep += 1;
  bowl.classList.add(`mix-${state.cakeStep}`);

  if (state.cakeStep >= cakeOrder.length) {
    state.cakePhase = "mixing";
    hint.textContent = "材料都进碗啦。现在按住搅拌，把进度搅到满。";
    document.getElementById("ingredientTray").classList.add("hidden");
    document.getElementById("stirBtn").classList.remove("hidden");
  } else {
    hint.textContent = `成功加入 ${expected.label}。下一步拖入：${cakeOrder[state.cakeStep].label}`;
  }
}

function beginCakeDrag(event, button) {
  if (button.disabled || state.cakePhase !== "ingredients") return;
  event.preventDefault();
  els.levelLayer.querySelectorAll("[data-ingredient].grabbed").forEach((item) => item.classList.remove("grabbed"));
  state.cakeSelectedButton = button;
  button.classList.add("grabbed");
  const hint = document.getElementById("cakeHint");
  hint.textContent = `拿起了${button.querySelector("small").textContent}，拖到搅拌碗里。`;
  const ghost = button.cloneNode(true);
  ghost.className = "cake-drag-ghost";
  document.body.appendChild(ghost);

  const moveGhost = (pointerEvent) => {
    ghost.style.left = `${pointerEvent.clientX}px`;
    ghost.style.top = `${pointerEvent.clientY}px`;
  };
  const finishDrag = (pointerEvent) => {
    window.removeEventListener("pointermove", moveGhost);
    window.removeEventListener("pointerup", finishDrag);
    ghost.remove();
    const bowl = document.getElementById("cakeBowl");
    const rect = bowl.getBoundingClientRect();
    const inside = pointerEvent.clientX >= rect.left && pointerEvent.clientX <= rect.right && pointerEvent.clientY >= rect.top && pointerEvent.clientY <= rect.bottom;
    if (inside) {
      addIngredient(button);
    } else if (!button.disabled) {
      hint.textContent = "还没有放进碗里。可以继续拖，或者点一下搅拌碗确认。";
    }
  };

  moveGhost(event);
  window.addEventListener("pointermove", moveGhost);
  window.addEventListener("pointerup", finishDrag);
}

function startCakeStirring(event) {
  if (state.cakePhase !== "mixing") return;
  event.preventDefault();
  stirCake();
  clearInterval(state.cakeStirTimer);
  state.cakeStirTimer = setInterval(stirCake, 180);
}

function stopCakeStirring() {
  clearInterval(state.cakeStirTimer);
  state.cakeStirTimer = null;
}

function stirCake() {
  if (state.cakePhase !== "mixing") return;
  const bowl = document.getElementById("cakeBowl");
  const fill = document.getElementById("mixFill");
  const hint = document.getElementById("cakeHint");
  state.cakeStirs = Math.min(10, state.cakeStirs + 1);
  fill.style.width = `${state.cakeStirs * 10}%`;
  bowl.classList.add("stirring");
  setTimeout(() => bowl.classList.remove("stirring"), 120);
  hint.textContent = state.cakeStirs < 10 ? `搅拌中：${state.cakeStirs} / 10` : "面糊完成！现在按提示装饰蛋糕。";

  if (state.cakeStirs >= 10) {
    stopCakeStirring();
    state.cakePhase = "decorating";
    document.getElementById("cakeBowl").classList.add("hidden");
    document.getElementById("stirBtn").classList.add("hidden");
    document.getElementById("cakePlate").classList.remove("hidden");
    document.getElementById("decorRow").classList.remove("hidden");
    updateCakeDecorHint();
  }
}

function placeCakeDecoration(button) {
  if (state.cakePhase !== "decorating") return;
  const target = cakeDecorOrder[state.cakeDecorations];
  const hint = document.getElementById("cakeHint");
  if (!target) return;

  if (button.dataset.decor !== target.key) {
    button.classList.add("shake");
    hint.textContent = `小猫的配方说：下一步要放${target.label}。`;
    setTimeout(() => button.classList.remove("shake"), 320);
    return;
  }

  const piece = document.createElement("i");
  piece.className = "cake-decor-piece";
  piece.style.left = target.x;
  piece.style.top = target.y;
  piece.innerHTML = sprite(target.icon);
  document.getElementById("cakeDecorLayer").appendChild(piece);
  state.cakeDecorations += 1;

  if (state.cakeDecorations >= cakeDecorOrder.length) {
    state.cakePhase = "done";
    document.getElementById("decorRow").classList.add("hidden");
    hint.textContent = "蛋糕完成！小猫偷偷把纸条藏在蛋糕下面。";
    setTimeout(() => completeLevel("cake"), 620);
  } else {
    updateCakeDecorHint();
  }
}

function updateCakeDecorHint() {
  const next = cakeDecorOrder[state.cakeDecorations];
  document.getElementById("cakeHint").textContent = `装饰第 ${state.cakeDecorations + 1} 步：放${next.label}。`;
}

function renderBouquetLevel() {
  state.bouquetCount = 0;
  els.levelLayer.innerHTML = `
    <div class="level-card">
      <h3>插一束蓝色系的花</h3>
      <p id="bouquetHint">选择 5 朵蓝色系的花放进花瓶。</p>
      <div id="vase" class="vase"><span></span></div>
      <div class="flower-row">
        ${shuffle(bouquetFlowers).map((flower, index) => `
          <button class="flower-choice" data-blue="${flower.blue}" data-index="${index}" style="--flower:${flower.color}">
            <span></span><small>${flower.label}</small>
          </button>
        `).join("")}
      </div>
    </div>
  `;

  els.levelLayer.querySelectorAll(".flower-choice").forEach((button) => {
    button.addEventListener("click", () => pickFlower(button));
  });
}

function pickFlower(button) {
  const hint = document.getElementById("bouquetHint");
  if (button.dataset.blue !== "true") {
    button.classList.add("shake");
    hint.textContent = "这朵很漂亮，但小猫今天想要蓝色系。";
    setTimeout(() => button.classList.remove("shake"), 320);
    return;
  }

  button.disabled = true;
  button.classList.add("selected");
  state.bouquetCount += 1;
  const stem = document.createElement("i");
  stem.style.setProperty("--stem-flower", button.style.getPropertyValue("--flower"));
  stem.style.left = `${30 + state.bouquetCount * 7}%`;
  stem.style.transform = `rotate(${state.bouquetCount % 2 ? -12 : 10}deg)`;
  document.getElementById("vase").appendChild(stem);

  if (state.bouquetCount >= 5) {
    hint.textContent = "蓝色花束完成！小猫嘴硬地说只是刚好喜欢。";
    setTimeout(() => completeLevel("bouquet"), 520);
  } else {
    hint.textContent = `还需要 ${5 - state.bouquetCount} 朵蓝色系的花。`;
  }
}

function renderFishingLevel() {
  state.fishPos = 8;
  state.fishDir = 1;
  els.levelLayer.innerHTML = `
    <div class="level-card fishing-card">
      <h3>在公园里钓起一条鱼</h3>
      <p id="fishHint">鱼游进蓝色捕获区时，立刻收线。</p>
      <div class="fishing-scene">
        <div class="park-tree"></div>
        <div class="fish-meter">
          <span class="catch-zone"></span>
          <span id="fishMarker" class="fish-marker">${sprite("fish")}</span>
        </div>
        <button id="reelBtn" class="primary-btn" type="button">收线</button>
      </div>
    </div>
  `;

  const marker = document.getElementById("fishMarker");
  state.fishTimer = setInterval(() => {
    state.fishPos += state.fishDir * 1.7;
    if (state.fishPos > 92 || state.fishPos < 4) state.fishDir *= -1;
    marker.style.left = `${state.fishPos}%`;
  }, 30);

  document.getElementById("reelBtn").addEventListener("click", reelFish);
}

function reelFish() {
  const hint = document.getElementById("fishHint");
  if (state.fishPos > 43 && state.fishPos < 63) {
    hint.textContent = "钓到了！鱼嘴里居然叼着一张线索卡。";
    clearInterval(state.fishTimer);
    state.fishTimer = null;
    setTimeout(() => completeLevel("fishing"), 520);
  } else {
    hint.textContent = "鱼滑走了。小狗决定再耐心一点。";
  }
}

function renderIcecreamLevel() {
  state.coneX = 50;
  state.scoopCount = 0;
  els.levelLayer.innerHTML = `
    <div class="level-card catch-card">
      <h3>接住冰淇淋球</h3>
      <p id="catchHint">移动甜筒接住 4 个冰淇淋球，最后接住掉下来的黑猫。</p>
      <div id="catchStage" class="catch-stage">
        <div id="fallingItem" class="falling-item"></div>
        <div id="cone" class="cone"><span></span></div>
      </div>
    </div>
  `;
  spawnFallingItem();
  state.catchTimer = setInterval(tickCatchGame, 24);
}

function spawnFallingItem() {
  const isCat = state.scoopCount >= 4;
  state.falling = {
    x: 12 + Math.random() * 76,
    y: -8,
    cat: isCat,
    icon: isCat ? "blackCat" : ["scoopPink", "scoopBlue", "scoopYellow", "scoopPurple"][state.scoopCount % 4]
  };
  renderCatchObjects();
}

function tickCatchGame() {
  if (state.modalOpen || screens.game.classList.contains("hidden")) return;
  moveCone();
  state.falling.y += state.falling.cat ? 1.15 : 1.55;
  const caught = state.falling.y > 76 && Math.abs(state.falling.x - state.coneX) < 13;

  if (caught) {
    if (state.falling.cat) {
      finishIcecreamLevel();
      return;
    }
    state.scoopCount += 1;
    addScoopToCone();
    document.getElementById("catchHint").textContent = state.scoopCount >= 4 ? "最后一团云里，掉下来一只黑猫！" : `接住了 ${state.scoopCount} 个，还差 ${4 - state.scoopCount} 个。`;
    spawnFallingItem();
    return;
  }

  if (state.falling.y > 108) spawnFallingItem();
  renderCatchObjects();
}

function moveCone() {
  if (state.keys.has("ArrowLeft") || state.keys.has("a")) state.coneX -= 1.5;
  if (state.keys.has("ArrowRight") || state.keys.has("d")) state.coneX += 1.5;
  state.coneX = clamp(state.coneX, 10, 90);
}

function renderCatchObjects() {
  const item = document.getElementById("fallingItem");
  const cone = document.getElementById("cone");
  if (!item || !cone || !state.falling) return;
  item.innerHTML = sprite(state.falling.icon);
  item.classList.toggle("black-cat", state.falling.cat);
  item.style.left = `${state.falling.x}%`;
  item.style.top = `${state.falling.y}%`;
  cone.style.left = `${state.coneX}%`;
}

function addScoopToCone() {
  const cone = document.getElementById("cone");
  const scoop = document.createElement("i");
  scoop.style.setProperty("--scoop-y", `${-state.scoopCount * 13}px`);
  scoop.style.setProperty("--scoop-color", ["#ffc9dc", "#b8e8ff", "#fff7a4", "#ded2ff"][state.scoopCount - 1]);
  cone.appendChild(scoop);
}

function finishIcecreamLevel() {
  clearInterval(state.catchTimer);
  state.catchTimer = null;
  const cone = document.getElementById("cone");
  const item = document.getElementById("fallingItem");
  cone.classList.add("cat-icecream");
  item.classList.add("hidden");
  document.getElementById("catchHint").textContent = "黑猫吃掉冰淇淋球，甜筒变成猫猫冰淇淋！";
  setTimeout(() => completeLevel("icecream"), 760);
}

function completeLevel(id) {
  const level = levels.find((item) => item.id === id);
  state.completed = Math.max(state.completed, levels.findIndex((item) => item.id === id) + 1);
  updateProgress();
  notice(level.icon, `获得线索：${level.clue}`, clueTexts[id], () => {
    state.currentLevel += 1;
    if (state.currentLevel >= levels.length) {
      showPhotoDrops();
    } else {
      renderLevel();
    }
  });
}

function showPhotoDrops() {
  cleanupLevel();
  loadStoredPhotos();
  showScreen("photo");
  state.dropCount = 0;
  state.openedDrops = 0;
  els.photoDropStage.innerHTML = "";
  spawnPhotoDrop();
  state.photoDropTimer = setInterval(spawnPhotoDrop, 760);
  notice("photo", "回忆小礼物掉下来了", "小猫把照片藏进了小鱼干、小星星、小爱心和小月亮里。\n\n点击掉落物，就会弹出一张照片。");
}

function loadStoredPhotos() {
  const bundled = Array.isArray(window.LOVE_GAME_PHOTOS) ? window.LOVE_GAME_PHOTOS : [];
  let local = [];
  try {
    local = JSON.parse(localStorage.getItem("loveGamePhotos") || "[]");
  } catch {
    local = [];
  }
  state.photos = local.length ? local : bundled;
  updatePhotoStatus();
}

function spawnPhotoDrop() {
  if (!els.photoDropStage || state.modalOpen || screens.photo.classList.contains("hidden")) return;
  const charms = ["fishbone", "star", "heart", "moon", "sparkle", "heart", "fish", "cloud"];
  const labels = ["小鱼干", "小星星", "小爱心", "小月亮", "闪闪", "蓝色小心心", "小鱼", "小云朵"];
  const index = state.dropCount % charms.length;
  const button = document.createElement("button");
  button.type = "button";
  button.className = "photo-drop";
  button.innerHTML = sprite(charms[index]);
  button.setAttribute("aria-label", labels[index]);
  button.style.left = `${8 + Math.random() * 78}%`;
  button.style.setProperty("--fall-duration", `${5.2 + Math.random() * 2.8}s`);
  button.style.setProperty("--fall-delay", `${Math.random() * 0.35}s`);
  button.style.setProperty("--drift", `${Math.random() > 0.5 ? 18 : -18}px`);
  button.addEventListener("click", () => openDroppedPhoto(button));
  button.addEventListener("animationend", () => button.remove());
  els.photoDropStage.appendChild(button);
  state.dropCount += 1;
}

function openDroppedPhoto(button) {
  button.remove();
  state.openedDrops += 1;
  state.photoIndex = (state.photoIndex + 1) % Math.max(state.photos.length, 1);
  const src = state.photos.length ? state.photos[state.photoIndex] : "";
  showPhotoModal(src);
}

function showPhotoModal(src) {
  showModal({
    icon: "photo",
    title: src ? "小猫藏起来的照片" : "这里还缺一张照片",
    body: src ? "" : "还没有准备照片。\n\n在开场页选择照片并生成 photos.js，部署时把新的 photos.js 一起放上去，对象打开链接就能看到。",
    actions: [
      {
        label: "继续接小礼物",
        onClick: closeModal
      }
    ]
  });
  if (!src) return;
  els.modalBody.innerHTML = "";
  const frame = document.createElement("div");
  frame.className = "photo-modal-frame";
  const img = document.createElement("img");
  img.src = src;
  img.alt = "小猫藏起来的照片";
  frame.appendChild(img);
  els.modalBody.appendChild(frame);
}

function finishPhotoDrops() {
  cleanupLevel();
  closeModal();
  showEnding();
}

function showEnding() {
  showScreen("ending");
  state.endingPage = 0;
  renderEndingPage();
}

function typeText(text, target, done) {
  let i = 0;
  clearInterval(state.typeTimer);
  state.typeTimer = null;
  state.typing = true;
  state.typingText = text;
  state.typingTarget = target;
  state.typeDone = done;
  syncEndingNav();
  target.textContent = "";
  target.classList.remove("done");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const speed = reducedMotion ? 0 : 14;
  const charsPerTick = reducedMotion ? text.length : 2;
  if (reducedMotion) {
    finishTypeText();
    return;
  }
  state.typeTimer = setInterval(() => {
    target.textContent += text.slice(i, i + charsPerTick);
    i += charsPerTick;
    if (i % 20 === 0) target.scrollTop = target.scrollHeight;
    if (i >= text.length) {
      finishTypeText();
    }
  }, speed);
}

function finishTypeText() {
  if (state.typeTimer) clearInterval(state.typeTimer);
  state.typeTimer = null;
  if (state.typingTarget) {
    state.typingTarget.textContent = state.typingText;
    state.typingTarget.scrollTop = 0;
    state.typingTarget.classList.add("done");
  }
  state.typing = false;
  const done = state.typeDone;
  state.typeDone = null;
  syncEndingNav();
  if (done) done();
}

function renderEndingPage() {
  const page = endingPages[state.endingPage];
  els.endingKicker.textContent = page.kicker;
  els.endingTitle.textContent = page.title;
  els.endingPageCount.textContent = `${state.endingPage + 1} / ${endingPages.length}`;
  els.typewriter.scrollTop = 0;
  syncEndingNav();
  typeText(page.text, els.typewriter, syncEndingNav);
}

function nextEndingPage() {
  if (state.typing) {
    finishTypeText();
    return;
  }
  if (state.endingPage >= endingPages.length - 1) {
    state.endingPage = 0;
  } else {
    state.endingPage += 1;
  }
  renderEndingPage();
}

function prevEndingPage() {
  if (state.typing) {
    finishTypeText();
    return;
  }
  state.endingPage = Math.max(0, state.endingPage - 1);
  renderEndingPage();
}

function syncEndingNav() {
  if (!els.endingPrevBtn || !els.endingNextBtn) return;
  els.endingPrevBtn.disabled = state.typing || state.endingPage === 0;
  if (state.typing) {
    els.endingNextBtn.textContent = "显示本页";
  } else if (state.endingPage >= endingPages.length - 1) {
    els.endingNextBtn.textContent = "再看一遍";
  } else {
    els.endingNextBtn.textContent = "下一页";
  }
}

function paginateText(text, maxChars) {
  const pages = [];
  let current = "";
  text.split(/\n\n+/).forEach((paragraph) => {
    const block = paragraph.trim();
    if (!block) return;
    const next = current ? `${current}\n\n${block}` : block;
    if (current && next.length > maxChars) {
      pages.push(current);
      current = block;
    } else {
      current = next;
    }
  });
  if (current) pages.push(current);
  return pages;
}

function handlePhotoFiles(files) {
  const selected = Array.from(files).filter((file) => file.type.startsWith("image/")).slice(0, 18);
  if (!selected.length) {
    els.photoPrepStatus.textContent = "没有识别到照片。";
    return;
  }

  Promise.all(selected.map(readFileAsDataUrl)).then((photos) => {
    state.photos = photos;
    try {
      localStorage.setItem("loveGamePhotos", JSON.stringify(photos));
    } catch {
      els.photoPrepStatus.textContent = "照片已载入当前页面，但数量较多时可能无法缓存。请直接生成照片包。";
    }
    updatePhotoStatus();
  });
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function downloadPhotosPackage() {
  if (!state.photos.length) loadStoredPhotos();
  if (!state.photos.length) {
    els.photoPrepStatus.textContent = "请先选择照片，再生成照片包。";
    return;
  }
  const content = `window.LOVE_GAME_PHOTOS = ${JSON.stringify(state.photos, null, 2)};\n`;
  const blob = new Blob([content], { type: "text/javascript;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "photos.js";
  link.click();
  URL.revokeObjectURL(url);
  els.photoPrepStatus.textContent = "照片包已生成。部署时用它替换项目里的 photos.js。";
}

function updatePhotoStatus() {
  if (!els.photoPrepStatus) return;
  const count = state.photos.length || (Array.isArray(window.LOVE_GAME_PHOTOS) ? window.LOVE_GAME_PHOTOS.length : 0);
  els.photoPrepStatus.textContent = count ? `已准备 ${count} 张照片。` : "还没有选择照片。";
}

function bindControls() {
  window.addEventListener("keydown", (event) => {
    const key = normalizeKey(event.key);
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "w", "a", "s", "d"].includes(key)) {
      event.preventDefault();
      state.keys.add(key);
    }
  });

  window.addEventListener("keyup", (event) => {
    state.keys.delete(normalizeKey(event.key));
  });

  document.querySelectorAll(".dpad-btn[data-dir]").forEach((button) => {
    const dir = button.dataset.dir;
    const key = {
      up: "ArrowUp",
      down: "ArrowDown",
      left: "ArrowLeft",
      right: "ArrowRight"
    }[dir];

    const press = (event) => {
      event.preventDefault();
      button.classList.add("pressed");
      state.keys.add(key);
    };
    const release = (event) => {
      if (event) event.preventDefault();
      button.classList.remove("pressed");
      state.keys.delete(key);
    };

    button.addEventListener("pointerdown", press);
    button.addEventListener("pointerup", release);
    button.addEventListener("pointerleave", release);
    button.addEventListener("pointercancel", release);
  });

  els.startBtn.addEventListener("click", startGame);
  els.analysisEgg.addEventListener("click", () => notice("brain", "隐藏分析", analysisText));
  els.endingPrevBtn.addEventListener("click", prevEndingPage);
  els.endingNextBtn.addEventListener("click", nextEndingPage);
  els.finishPhotoBtn.addEventListener("click", finishPhotoDrops);
  els.photoInput.addEventListener("change", (event) => handlePhotoFiles(event.target.files));
  els.downloadPhotosBtn.addEventListener("click", downloadPhotosPackage);
}

function normalizeKey(key) {
  return key.length === 1 ? key.toLowerCase() : key;
}

function shuffle(items) {
  return [...items].sort(() => Math.random() - 0.5);
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

hydrateStaticSprites();
bindControls();
loadStoredPhotos();
updateProgress();
