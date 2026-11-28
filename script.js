// DOM 元素選取
const startButton = document.querySelector("#startButton");
const viewCardsButton = document.querySelector("#viewCardsButton");
const homePanel = document.querySelector("#homePanel");
const difficultyPanel = document.querySelector("#difficultyPanel");
const gamePanel = document.querySelector("#gamePanel");
const cardEditorPanel = document.querySelector("#cardEditorPanel");
const difficultyButtons = document.querySelectorAll(".difficulty-button");
const difficultyStatus = document.querySelector("#difficultyStatus");
const aiStatus = document.querySelector("#aiStatus");
const turnIndicator = document.querySelector("#turnIndicator");
const drawButton = document.querySelector("#drawButton");
const redrawButton = document.querySelector("#redrawButton");
const cardPanel = document.querySelector("#cardPanel");
const emptyFieldSlot = document.querySelector("#emptyFieldSlot");
const playerHand = document.querySelector("#playerHand");
const emptyHandSlot = document.querySelector("#emptyHandSlot");
const moveList = document.querySelector("#moveList");
const energyFill = document.querySelector("#energyFill");
const energyValue = document.querySelector("#energyValue");
const backHomeButton = document.querySelector("#backHomeButton");

// 雙卡同場出戰 DOM 元素
const playerFieldSlot = document.querySelector("#playerFieldSlot");
const opponentFieldSlot = document.querySelector("#opponentFieldSlot");
const playerSecondCardPanel = document.querySelector("#playerSecondCardPanel");
const cardSecondName = document.querySelector("#cardSecondName");
const cardSecondHealth = document.querySelector("#cardSecondHealth");
const cardSecondDikra = document.querySelector("#cardSecondDikra");
const cardSecondChakra = document.querySelector("#cardSecondChakra");
const cardSecondPassive = document.querySelector("#cardSecondPassive");
const playerSecondDefense = document.querySelector("#playerSecondDefense");
const secondMoveList = document.querySelector("#secondMoveList");

const opponentSecondCardPanel = document.querySelector("#opponentSecondCardPanel");
const opponentSecondCardName = document.querySelector("#opponentSecondCardName");
const opponentSecondHealth = document.querySelector("#opponentSecondHealth");
const opponentSecondDikra = document.querySelector("#opponentSecondDikra");
const opponentSecondChakra = document.querySelector("#opponentSecondChakra");
const opponentSecondPassive = document.querySelector("#opponentSecondPassive");
const opponentSecondDefense = document.querySelector("#opponentSecondDefense");
const opponentSecondMoveList = document.querySelector("#opponentSecondMoveList");

const battleResultModal = document.querySelector("#battleResultModal");
const resultTitle = document.querySelector("#resultTitle");
const resultDesc = document.querySelector("#resultDesc");
const playAgainButton = document.querySelector("#playAgainButton");
const gameExitButton = document.querySelector("#gameExitButton");

const domainSelectModal = document.querySelector("#domainSelectModal");
const domainCancelBtn = document.querySelector("#domainCancelBtn");
let pendingDomainMove = null;

// 編輯器相關 DOM
const cardSelectDropdown = document.querySelector("#cardSelectDropdown");
const newCardBtn = document.querySelector("#newCardBtn");
const deleteCardBtn = document.querySelector("#deleteCardBtn");
const resetCardsBtn = document.querySelector("#resetCardsBtn");
const editCardName = document.querySelector("#editCardName");
const editCardDikra = document.querySelector("#editCardDikra");
const editCardChakra = document.querySelector("#editCardChakra");
const editCardHealth = document.querySelector("#editCardHealth");
const editCardPassive = document.querySelector("#editCardPassive");
const movesEditContainer = document.querySelector("#movesEditContainer");
const addMoveBtn = document.querySelector("#addMoveBtn");
const saveCardButton = document.querySelector("#saveCardButton");
const editorStatusText = document.querySelector("#editorStatusText");

// 卡牌背面設計 DOM
const backCardStateTag = document.querySelector("#backCardStateTag");
const backCardToggleBox = document.querySelector("#backCardToggleBox");
const enableBackCardBtn = document.querySelector("#enableBackCardBtn");
const backCardFormBody = document.querySelector("#backCardFormBody");
const removeBackCardBtn = document.querySelector("#removeBackCardBtn");
const editBackCardName = document.querySelector("#editBackCardName");
const editBackCardDikra = document.querySelector("#editBackCardDikra");
const editBackCardChakra = document.querySelector("#editBackCardChakra");
const editBackCardHealth = document.querySelector("#editBackCardHealth");
const editBackCardPassive = document.querySelector("#editBackCardPassive");
const addBackMoveBtn = document.querySelector("#addBackMoveBtn");
const backMovesEditContainer = document.querySelector("#backMovesEditContainer");

// 預覽相關 DOM
const previewCardName = document.querySelector("#previewCardName");
const previewDikra = document.querySelector("#previewDikra");
const previewChakra = document.querySelector("#previewChakra");
const previewHealth = document.querySelector("#previewHealth");
const previewPassive = document.querySelector("#previewPassive");
const previewMoveList = document.querySelector("#previewMoveList");
const previewEnergyMeter = document.querySelector("#previewEnergyMeter");
const previewFlipBtn = document.querySelector("#previewFlipBtn");

let previewShowingBack = false;

let opponentAi = "";
let energy = 0;
let playerMoves = [];
let opponentMoves = [];

// 玩家與電腦的牌組與場上狀態
let playerHandCards = [];
let opponentHandCards = [];
let activePlayerCard = null;
let opponentActiveCard = null;
let playerHP = 0;
let opponentHP = 0;
let playerMaxHP = 0;
let opponentMaxHP = 0;
let playerStackedCard = null; // 我方戰鬥牌區疊牌卡牌（雙卡同場共鬥）
let playerStackedHP = 0; // 我方疊牌卡牌血量
let playerStackedMaxHP = 0; // 我方疊牌卡牌最大血量
let opponentStackedCard = null; // 對手戰鬥牌區疊牌卡牌
let opponentStackedHP = 0; // 對手疊牌卡牌血量
let opponentStackedMaxHP = 0; // 對手疊牌卡牌最大血量
let playerDualActions = { card1Done: false, card2Done: false }; // 我方雙卡同場每局各自發一招狀態
let playerStatus = { defense: 0, damageHalf: false, stunned: false, stunnedTurns: 0 };
let opponentStatus = { defense: 0, damageHalf: false, stunned: false, stunnedTurns: 0 };
let playerCardDamageMult = 1; // 當前卡牌傷害倍率 (Z/X招削弱)
let opponentCardDamageMult = 1; // 對手當前卡牌傷害倍率 (Z/X招削弱)
let playerGlobalDamageMult = 1; // 全局傷害倍率 (姜敦硯 V招 領域展開 1/4)
let opponentGlobalDamageMult = 1; // 對手全局傷害倍率 (姜敦硯 V招 領域展開 1/4)
let playerGeilaoApproached = false; // 我方姜敦硯是否已使用 M1 靠近對方
let opponentGeilaoApproached = false; // 對手姜敦硯是否已使用 M1 靠近對方
let isNoiseActive = false; // 是否處於畫面雜訊干擾中
let opponentMovesScrambled = false; // 電腦招式排列是否被打亂
let playerGlitchTurns = 0; // 我方卡牌與招式亂碼剩餘回合數 (一局)
let opponentGlitchTurns = 0; // 對手卡牌與招式亂碼剩餘回合數 (一局)
let playerDiFlashActive = false; // 大迪克背面 100% 迪閃覺醒 (全隊傷害 x1.5)
let opponentDiFlashActive = false; // 對手大迪克背面 100% 迪閃覺醒 (全隊傷害 x1.5)
let currentTurn = "player"; // "player" or "opponent"
let starter = "player"; // 誰是這場戰鬥的先發
let isWaitingForLowerTierFirstAttack = false; // 階位禮讓鎖定：防止手速快搶先攻擊
let gameOver = false;

const defaultCards = [
  {
    name: "雷切小弟弟",
    dikra: "99999999999999",
    chakra: "400",
    health: "15000",
    hasEnergyMeter: true,
    passive: '噁心能量條集滿發動"領域展開，超究極冥王拔不出來術登登登dua郎之炮"',
    moves: [
      { key: "M1", name: "雷刀連擊", energy: 10, cooldown: 0, damage: "350", specialMechanic: "噁心能量條+10%" },
      { key: "Z", name: "嘟", energy: 5, cooldown: 0, damage: "400", specialMechanic: "噁心能量條+5%" },
      { key: "X", name: "迪克滿天飛之陣", energy: 20, cooldown: 0, damage: "700", specialMechanic: "噁心能量條+20%" },
      { key: "C", name: "三重打包", energy: 40, cooldown: 1, damage: "5000", specialMechanic: "噁心能量條+40%" },
      { key: "V", name: "領域展開，", energy: 50, cooldown: 2, unlockAfterTurns: 4, damage: "999999999999999999", specialMechanic: "(絕招) 可以選擇你要「做死、傳說對接、視獄偽境、真Dixx不斷、迪克崩壞、(Censored)」擇一發動領域" },
      { key: "F", name: "究極冥王炮", energy: 100, cooldown: 2, unlockAfterTurns: 7, damage: "17000", specialMechanic: "(絕招) 開局7回合後解鎖" },
      { key: "G", name: "爸爸堅強又金色狂風七人隊八級大，大牛比較懶又玩高鐵的工人有他", energy: 10, cooldown: 1, damage: "0", specialMechanic: "對方卡牌所有字元變成亂碼，所有攻擊的排列順序隨機互換，電腦正常運作但點下去的位置會變" },
    ],
  },
  {
    name: "黃楷程",
    dikra: "11111111111111",
    chakra: "無",
    health: "11000",
    hasEnergyMeter: false,
    passive: "切換腳切強化M1，棒子與體術連攜壓制。",
    moves: [
      { key: "M1", name: "雷切", energy: 5, cooldown: 0, damage: "10000" },
      { key: "Z", name: "切換腳切", energy: 10, cooldown: 2, damage: "0", specialMechanic: "雷切變成腳切，腳切傷害5000" },
      { key: "X", name: "後撤步雷切", energy: 15, cooldown: 1, damage: "700", specialMechanic: "加上1000防禦" },
      { key: "C", name: "棒子配合腳切組合", energy: 20, cooldown: 2, damage: "3000" },
      { key: "V", name: "阿嚕霸牆壁combo", energy: 35, cooldown: 3, unlockAfterTurns: 2, damage: "10000", specialMechanic: "開局3回合後解鎖(絕招)" },
      { key: "F", name: "領域展開，無限之切", energy: 100, cooldown: 7, unlockAfterTurns: 4, damage: "無限", specialMechanic: "開局5回合後解鎖(絕招)" },
    ],
  },
  {
    name: "八塊腹肌Driver團團長",
    dikra: "9999999999999999999",
    chakra: "無限",
    health: "19999",
    hasEnergyMeter: false,
    passive: "passive：八塊腹肌具有堅不可摧的防禦，足以扭曲時空。",
    moves: [
      { key: "M1", name: "屌切", energy: 10, cooldown: 0, damage: "500" },
      { key: "Z招", name: "起來砸你屌", energy: 15, cooldown: 0, damage: "600" },
      { key: "X招", name: "切換人格騙術色誘", energy: 20, cooldown: 1, damage: "200 (對手停止發招一局)", specialMechanic: "對手停止發招一局" },
      { key: "C招", name: "黑洞吸引", energy: 30, cooldown: 0, damage: "1100" },
      { key: "V招", name: "召喚八塊腹肌", energy: 40, cooldown: 2, damage: "0 (獲得2000防禦力)", specialMechanic: "獲得2000防禦力" },
      { key: "F招", name: "超級自爆！！！！", energy: 100, cooldown: 4, unlockAfterTurns: 6, damage: "無限", specialMechanic: "(絕招) 開局6回合後解鎖" },
    ],
  },
  {
    name: "陳豆豆",
    dikra: "0",
    chakra: "怒氣",
    health: "12000",
    hasEnergyMeter: false,
    passive: "狂怒大叫：大叫「干！」激發極致怒氣，50%機率黑閃暴擊(傷害x1.5)，並召喚Driver團長屌切連攜！",
    moves: [
      {
        key: "G",
        name: "發怒+大叫干+50%黑閃+召喚Driver團團長衝過去屌切",
        energy: 50,
        cooldown: 2,
        damage: "6000",
        specialMechanic: "(絕招) 此招式50%黑閃將會把傷害x1.5，加上八塊腹肌Driver團團長的屌切傷害",
      },
    ],
  },
  {
    name: "給佬®+姜敦硯",
    dikra: "0",
    chakra: "28328",
    health: "10000",
    hasEnergyMeter: false,
    passive: "強制掰開壓制：靠近對手後解鎖全套掰開連招，削弱對手輸出、釋放畫面雜訊干擾，存活五局後領域展開全面壓制！",
    moves: [
      {
        key: "M1",
        name: "靠近對方",
        energy: 10,
        cooldown: 0,
        damage: "0",
        specialMechanic: "先使用這招才可以解鎖其他招式",
      },
      {
        key: "Z",
        name: "衝上前掰開",
        energy: 25,
        cooldown: 0,
        damage: "3000",
        specialMechanic: "對方目前戰鬥牌打出的傷害永久減半",
      },
      {
        key: "X",
        name: "塗滿雙手精X，把人家的頭掰開",
        damage: "4000",
        cooldown: 1,
        energy: 10,
        specialMechanic: "對方目前戰鬥牌打出的傷害再次/3",
      },
      {
        key: "C",
        name: "把你耳朵掰開，塞Dixx進去",
        damage: "5000",
        cooldown: 2,
        energy: 10,
        specialMechanic: "對方螢幕出現雜訊效果直到這張牌陣亡",
      },
      {
        key: "V",
        name: "領域展開，自己掰開",
        damage: "15000",
        cooldown: 4,
        energy: 10,
        unlockAfterTurns: 4,
        specialMechanic: "(絕招) 這張牌存活四局後才解鎖，出這招後對方以後不管任何牌打出的攻擊都會變成1/4倍",
      },
      {
        key: "F",
        name: "快速下樓梯招，團長幫忙",
        damage: "0",
        cooldown: 1,
        energy: 10,
        specialMechanic: "回復血量2000",
      },
    ],
  },
  {
    name: "林走狗",
    dikra: "1000000",
    chakra: "500",
    health: "1050",
    hasEnergyMeter: false,
    passive: "血量跟狗一樣：身板脆弱如狗，但對姜敦硯具備絕對特攻，並能隨時召喚強大的Driver團長前來救援！",
    moves: [
      { key: "M1", name: "吠", damage: "800", energy: 10, cooldown: 0, unlockAfterTurns: 0, specialMechanic: "普通攻擊" },
      { key: "Z", name: "反掰開", damage: "1200", energy: 25, cooldown: 1, specialMechanic: "(絕招) 若對手是姜敦硯必殺" },
      { key: "X", name: "往你嘴裡塞迪克", damage: "500", cooldown: 1, energy: 10, specialMechanic: "對方停止出招一局" },
      { key: "C", name: "召喚團長", damage: "500", cooldown: 0, energy: 10, specialMechanic: "召喚八塊腹肌Driver團長登場並列出戰！兩張牌皆在場上不合體，每局兩張牌各可發一招！(不論團長是生是死是對方的還是我的)" },
    ],
  },
  {
    name: "Driver團合體",
    dikra: "-99999999999999999",
    chakra: "無限",
    health: "12000",
    hasEnergyMeter: false,
    passive: "Driver們的威力",
    moves: [
      {
        key: "G",
        name: "領域展開，超級自爆，林狗加成合體，給佬掰開加成，陳豆發怒100%大干黑閃",
        damage: "無限",
        energy: 10,
        cooldown: 0,
        specialMechanic: "若對方也是團合體牌，將進入剪刀石頭布的對決，贏的可以拿掉對方，免疫雷切小弟弟的超究極冥王拔不出來數雷切節刀燈燈燈dua郎之泡，本卡牌還有另一面，只有你的卡牌蒐集到了所有團員\"八塊腹肌Driver團團長、給佬+姜敦硯、林走狗、陳豆豆\"就可以翻面",
      },
    ],
    backCard: {
      name: "Driver團合體 (背面)",
      dikra: "-無限迪克拉",
      chakra: "無限",
      health: "15000",
      hasEnergyMeter: false,
      passive: "最強團體 OP 奧義",
      hasPosterArt: true,
      decorativeLines: [
        "3:超級自爆！",
        "9:發怒干！",
        "13:反掰開！",
        "14:自己掰開！",
      ],
      moves: [
        { key: "一起", name: "領域展開，DRIVE！！！！", damage: "無限", energy: 100, cooldown: 0, specialMechanic: "(絕招) 一起：領域展開，DRIVE！！！！全員究極奧義終結！" },
      ],
    },
  },
  {
    name: "盧三角",
    dikra: "67",
    chakra: "67",
    health: "6700",
    hasEnergyMeter: false,
    passive: "um",
    moves: [
      {
        key: "M1",
        name: "三角銳角攻擊",
        damage: "67^2",
        energy: 10,
        cooldown: 0,
        unlockAfterTurns: 0,
        specialMechanic: "普通攻擊",
      },
      {
        key: "Z",
        name: "三角衝刺",
        damage: "1000",
        energy: 25,
        cooldown: 0,
      },
      {
        key: "X",
        name: "三角....不搞了",
        damage: "500",
        cooldown: 1,
        energy: 10,
        specialMechanic: "對方不能發招一局",
      },
      {
        key: "C",
        name: "羅波攻擊",
        damage: "3500",
        cooldown: 2,
        energy: 10,
      },
      {
        key: "V招",
        name: "性感動作",
        damage: "2",
        cooldown: 0,
        energy: 10,
        specialMechanic: "對方不能出招一回合",
      },
      {
        key: "F",
        name: "火柴人&貓貓",
        damage: "(1+1+1+1+1+0+0+4+4+4)*70",
        cooldown: 1,
        energy: 10,
      },
    ],
  },
  {
    name: "子均大爺",
    dikra: "1+0",
    chakra: "1+0",
    health: "6000",
    hasEnergyMeter: false,
    passive: "很會嘟人",
    moves: [
      {
        key: "M1",
        name: "嘟",
        damage: "700",
        energy: 10,
        cooldown: 0,
        unlockAfterTurns: 0,
      },
      {
        key: "Z",
        name: "籃球砸你的..",
        damage: "1500",
        energy: 25,
        cooldown: 2,
        specialMechanic: "對手不發招一局",
      },
      {
        key: "X",
        name: "我要男上加男",
        damage: "1+0",
        cooldown: 4,
        energy: 10,
        specialMechanic: "目前血量*2",
      },
      {
        key: "C",
        name: "社會菁英壓力大",
        damage: "3000",
        cooldown: 1,
        energy: 10,
        specialMechanic: "給與傷害後對方血量再砍半",
      },
      {
        key: "V",
        name: "簡易嘟嘟火車",
        damage: "100000",
        cooldown: 1,
        energy: 10,
        specialMechanic: "六局後解鎖",
        unlockAfterTurns: 5,
      },
    ],
  },
  {
    name: "棒球小王子",
    dikra: "(deleted)",
    chakra: "(deleted)",
    health: "12000",
    hasEnergyMeter: false,
    passive: "只會拿來合體嘟嘟團，就這樣",
    moves: [
      {
        key: "M1",
        name: "全壘打",
        damage: "0",
        energy: 10,
        cooldown: 5,
        specialMechanic: "對方不能出招四局",
        unlockAfterTurns: 0,
      },
      {
        key: "Z",
        name: "打",
        damage: "500",
        energy: 25,
        cooldown: 0,
      },
    ],
  },
  {
    name: "嘟嘟團合體",
    dikra: "1+0",
    chakra: "無限",
    health: "無限",
    hasEnergyMeter: false,
    passive: "嘟嘟團的威力：對上Driver團合體進入剪刀石頭布對決，傷害無限！",
    members: ["李知遠", "陳子均", "盧柏睿", "江語朔"],
    hasDuduLayout: true,
    moves: [
      {
        key: "嘟吧嘟",
        name: "嘟吧嘟",
        damage: "1+0 (無限)",
        energy: 10,
        cooldown: 0,
        unlockAfterTurns: 0,
        specialMechanic: "這個卡牌只有大框框那邊可以按，傷害無限，對上Driver團合體則進入剪刀石頭布",
      },
    ],
    backCard: {
      name: "嘟嘟團合體 (背面)",
      dikra: "1+0%嘟閃",
      chakra: "究極嘟之力",
      health: "無限",
      hasEnergyMeter: false,
      passive: "究極嘟之力：領域展開，嘟嘟火車，即刻嘟死，1+0%嘟閃",
      hasDuduBackLayout: true,
      moves: [
        {
          key: "領域展開",
          name: "嘟嘟火車",
          damage: "即刻嘟死",
          energy: 10,
          cooldown: 0,
          unlockAfterTurns: 0,
          specialMechanic: "究極嘟之力，領域展開，即刻嘟死，1+0%嘟閃",
        },
      ],
    },
  },
  {
    name: "黃楷程X大迪克XGay隊友",
    dikra: "3合1",
    chakra: "無限",
    health: "無限",
    hasEnergyMeter: false,
    passive: "三人合體：只需黃楷程、大迪克、Gay隊友三張即可翻面！對上其他合體牌進入剪刀石頭布對決（勝率1/3）！",
    members: ["黃楷程", "大迪克", "Gay隊友"],
    moves: [
      {
        key: "G",
        name: "G招絕招",
        damage: "無限",
        energy: 10,
        cooldown: 0,
        unlockAfterTurns: 0,
        isRedText: true,
        specialMechanic: "【紅字絕招】G招是個絕招！對上其他合體牌進入剪刀石頭布對決（勝率1/3）！",
      },
    ],
    backCard: {
      name: "黃楷程X大迪克XGay隊友 (背面)",
      dikra: "3合1覺醒",
      chakra: "無限",
      health: "無限",
      hasEnergyMeter: false,
      passive: "三人覺醒：使出招式時，AW-PP、HErection、M249、Beehive 旋轉飛向對手並引發黃色華麗爆炸！",
      moves: [
        {
          key: "G",
          name: "四連裝旋轉轟炸",
          damage: "無限",
          energy: 10,
          cooldown: 0,
          unlockAfterTurns: 0,
          isRedText: true,
          specialMechanic: "【紅字絕招】AW-PP.jpg、HErection.jpg、M249.jpg、Beehive.jpg 一邊旋轉一邊飛往對手卡牌，引發黃色華麗爆炸！",
        },
      ],
    },
  },
  {
    name: "大迪克",
    dikra: "∞",
    chakra: "0",
    health: "10000",
    hasEnergyMeter: false,
    passive: "大迪克氣場：全隊伍傷害提升20%！大迪克在場時，隊伍所有輸出增加20%，且自身受到的傷害降低15%。",
    moves: [
      {
        key: "M1",
        name: "真屌切",
        damage: "5000",
        energy: 10,
        cooldown: 2,
        unlockAfterTurns: 0,
        specialMechanic: "揮動神聖大迪克！施展真屌切造成5000點巨大物理斬擊重創！",
      },
      {
        key: "Z",
        name: "舊電腦之力",
        damage: "40",
        energy: 25,
        cooldown: 2,
        unlockAfterTurns: 0,
        specialMechanic: "讓對方電腦卡爆五秒，五秒內所有螢幕顯示皆會延遲兩秒",
      },
      {
        key: "X",
        name: "召喚gay隊友",
        damage: "0",
        energy: 10,
        cooldown: 2,
        unlockAfterTurns: 0,
        specialMechanic: "【召喚】大聲呼喚：「Gay隊友救我！」召喚Gay隊友登場並肩出戰！（雙卡每局各發一招）",
      },
      {
        key: "C",
        name: "撞死賽伊德",
        damage: "7000",
        energy: 10,
        cooldown: 3,
        unlockAfterTurns: 1,
        specialMechanic: "存活兩局後解鎖，開車將賽伊德狂暴撞飛！造成7000點重創！",
      },
      {
        key: "V",
        name: "大叫「干你娘」VS豆豆",
        damage: "15000",
        energy: 10,
        cooldown: 2,
        unlockAfterTurns: 4,
        specialMechanic: "存活五局後解鎖，爆裂大吼「干你娘」震撼全場！造成15000點極致暴擊傷害！",
      },
      {
        key: "F",
        name: "極限拉扯",
        damage: "0",
        energy: 10,
        cooldown: 2,
        unlockAfterTurns: 0,
        specialMechanic: "極限拉扯！回復自己血量3000點",
      },
    ],
    backCard: {
      name: "大迪克 (背面)",
      dikra: "100%迪閃",
      chakra: "迪克拉繼承者",
      health: "10000",
      hasEnergyMeter: false,
      passive: "迪克拉繼承者之力：使用後本張卡牌作廢，其他所有我方卡牌打出的傷害皆要因迪閃而x1.5！",
      hasDadikeBackLayout: true,
      moves: [
        {
          key: "迪閃",
          name: "迪克拉繼承者之力",
          damage: "卡牌作廢 / 全隊傷害x1.5",
          energy: 10,
          cooldown: 0,
          unlockAfterTurns: 0,
          specialMechanic: "(絕招) 上面一個圈圈裡面寫「迪」，下面寫大大的「迪克拉繼承者之力」，再下面寫「100%迪閃」！使用後本張卡牌作廢，其他所有我方卡牌打出的傷害皆要因迪閃而x1.5！",
        },
      ],
    },
  },
  {
    name: "Gay隊友",
    dikra: "1000000",
    chakra: "不顯示",
    health: "9000",
    hasEnergyMeter: false,
    hideChakra: true,
    passive: "神偷摸魚：Gay隊友摸魚成性，體內查克拉不予顯示；在場時「G招」威力大如開車狂撞，施展「0招」必定順手牽羊偷走對手一張手牌！",
    moves: [
      {
        key: "G",
        name: "如果三角洲可以吃和開車",
        damage: "3000",
        energy: 10,
        cooldown: 0,
        unlockAfterTurns: 0,
        isBigMove: true,
        specialMechanic: "【巨大G招】如果三角洲可以吃和開車！開著三角洲戰車狂暴撞擊對手，造成3000點重創！",
      },
      {
        key: "0",
        name: "搶你非洲之心",
        damage: "100",
        energy: 10,
        cooldown: 3,
        unlockAfterTurns: 0,
        isTinyMove: true,
        specialMechanic: "【迷你0招・偷對方一張牌】神不知鬼不覺偷走對手一張手牌歸我方所有！並造成100點傷害。",
      },
    ],
  },
  {
    name: "三方勢力",
    dikra: "333333333",
    chakra: "333333333",
    health: "33333",
    hasEnergyMeter: false,
    passive: "三方勢力超階威壓：凌駕於所有普通合體牌之上的超階霸權！對上普通合體牌絕不進入剪刀石頭布對決，直接高階壓制；但位階低於覺醒合體牌（背面形態）。",
    moves: [
      {
        key: "V",
        name: "超級自爆",
        damage: "∞",
        energy: 25,
        cooldown: 1,
        unlockAfterTurns: 0,
        specialMechanic: "【Driver團勢力】超級自爆！引發毀天滅地的核裂變大爆炸，造成無限傷害！",
      },
      {
        key: "F",
        name: "嘟吧嘟",
        damage: "∞",
        cooldown: 1,
        energy: 10,
        unlockAfterTurns: 0,
        specialMechanic: "【嘟嘟團勢力】嘟吧嘟！爆發嘟嘟合體共鳴神威，造成無限傷害！",
      },
      {
        key: "G",
        name: "三角重干爆之切",
        damage: "∞",
        cooldown: 1,
        energy: 10,
        unlockAfterTurns: 0,
        specialMechanic: "【黃楷程X大迪克XGay隊友勢力】三角重干爆之切！狂暴雷切干爆，造成無限傷害！",
      },
    ],
    backCard: {
      name: "三方勢力 (背面)",
      dikra: "333333333 (覺醒)",
      chakra: "終極三合一",
      health: "33333",
      hasEnergyMeter: false,
      hasSanfangBackLayout: true,
      passive: "終極奧義領域展開：集三大合體牌之大成！頂部終極奧義DRIVE、左下1+0嘟嘟火車、右下CS2猥褻彈幕！身為最高階至尊牌（Tier 4），代表直接獲勝、打不死、不用讓對方先出招！",
      moves: [
        {
          key: "奧義",
          name: "終極奧義 DRIVE領域展開",
          damage: "∞",
          energy: 25,
          cooldown: 0,
          unlockAfterTurns: 0,
          specialMechanic: "【終極奧義】DRIVE領域展開！引爆全宇宙核裂變光芒，造成無限終極傷害！",
        },
        {
          key: "嘟嘟",
          name: "嘟嘟火車 1+0",
          damage: "即刻嘟死",
          energy: 10,
          cooldown: 0,
          unlockAfterTurns: 0,
          specialMechanic: "【究極嘟之力】嘟嘟火車狂飆！1+0%嘟閃，即刻嘟死一切！",
        },
        {
          key: "CS2",
          name: "CS2猥褻彈道掃射",
          damage: "333333333",
          energy: 10,
          cooldown: 0,
          unlockAfterTurns: 0,
          specialMechanic: "【CS2猥褻團】AW-PP 致命彈道瞄準與 HErection 密集長方形子彈陣狂暴掃射！",
        },
      ],
    },
  },
];

// 規範化卡牌屬性與特殊機制解析（尊重使用者自訂內容，不隨意覆蓋）
function normalizeCard(card) {
  if (!card) return card;
  const isRaiche = card.name && card.name.includes("雷切小弟弟");
  if (isRaiche) {
    card.hasEnergyMeter = true;
  }

  // 三方勢力 機制規範化
  if (card.name && card.name.includes("三方勢力")) {
    if (card.name.includes("背面")) {
      card.hasSanfangBackLayout = true;
    }
    if (card.dikra === "33333" && card.health === "333333333") {
      card.dikra = "333333333";
      card.health = "33333";
    }
    if (!card.passive || card.passive === "自訂被動技能效果") {
      card.passive = card.name.includes("背面")
        ? "終極奧義領域展開：集三大合體牌之大成！頂部終極奧義DRIVE、左下1+0嘟嘟火車、右下CS2猥褻彈幕！身為最高階至尊牌（Tier 4），代表直接獲勝、打不死、不用讓對方先出招！"
        : "三方勢力超階威壓：凌駕於所有普通合體牌之上的超階霸權！對上普通合體牌絕不進入剪刀石頭布對決，直接高階壓制；但位階低於覺醒合體牌（背面形態）。";
    }
    if (!card.backCard && !card.name.includes("背面")) {
      const def = defaultCards.find((c) => c && c.name === "三方勢力");
      if (def && def.backCard) {
        card.backCard = JSON.parse(JSON.stringify(def.backCard));
      }
    }
  }

  // Gay隊友機制規範化 (不顯示查克拉、G招大大的、0招小小的)
  if (card.name && (card.name.includes("Gay隊友") || card.name.includes("gay隊友")) && !card.name.includes("X")) {
    card.hideChakra = true;
    if (!card.passive) {
      card.passive = "神偷摸魚：Gay隊友摸魚成性，體內查克拉不予顯示；在場時「G招」威力大如開車狂撞，施展「0招」必定順手牽羊偷走對手一張手牌！";
    }
    if (Array.isArray(card.moves)) {
      card.moves.forEach((m) => {
        if (m.key === "G" || (m.name && m.name.includes("三角洲"))) {
          m.key = "G";
          m.isBigMove = true;
          m.specialMechanic = "【巨大G招】如果三角洲可以吃和開車！開著三角洲戰車狂暴撞擊對手，造成3000點重創！";
        } else if (m.key === "0" || (m.name && m.name.includes("非洲之心"))) {
          m.key = "0";
          m.isTinyMove = true;
          m.cooldown = 3;
          m.specialMechanic = "【迷你0招・偷對方一張牌】神不知鬼不覺偷走對手一張手牌歸我方所有！並造成100點傷害。";
        }
      });
    }
  }

  // 大迪克機制規範化（嚴格使用使用者原始自訂 6 招，絕不擅自修改）
  if (card.name && card.name.includes("大迪克") && !card.name.includes("X")) {
    if (card.name.includes("背面")) {
      card.hasDadikeBackLayout = true;
    }
    if (!card.passive) {
      card.passive = "大迪克氣場：全隊伍傷害提升20%！大迪克在場時，隊伍所有輸出增加20%，且自身受到的傷害降低15%。";
    }
    if (Array.isArray(card.moves)) {
      card.moves.forEach((m) => {
        if (m.name && m.name.includes("召喚")) {
          m.specialMechanic = "【召喚】大聲呼喚：「Gay隊友救我！」召喚Gay隊友登場並肩出戰！（雙卡每局各發一招）";
          m.damage = "0";
          m.cooldown = 2;
        } else if (m.name && m.name.includes("舊電腦")) {
          m.specialMechanic = "讓對方電腦卡爆五秒，五秒內所有螢幕顯示皆會延遲兩秒";
          m.cooldown = 2;
        } else if (m.name && m.name.includes("撞死賽伊德")) {
          m.specialMechanic = "存活兩局後解鎖，開車將賽伊德狂暴撞飛！造成7000點重創！";
          m.unlockAfterTurns = 1;
          m.cooldown = 3;
        } else if (m.name && (m.name.includes("干你娘") || m.name.includes("豆豆"))) {
          m.specialMechanic = "存活五局後解鎖，爆裂大吼「干你娘」震撼全場！造成15000點極致暴擊傷害！";
          m.unlockAfterTurns = 4;
          m.cooldown = 2;
        } else if (m.name && m.name.includes("極限拉扯")) {
          m.specialMechanic = "極限拉扯！回復自己血量3000點";
          m.cooldown = 2;
        } else if (m.name && m.name.includes("真屌切")) {
          m.cooldown = 2;
        }
      });
    }
  }

  // 陳豆豆機制修飾：尊重使用者自訂內容，絕不擅自添加生氣拳
  if (card.name && card.name.includes("陳豆豆")) {
    if (!card.passive) {
      card.passive = "狂怒大叫：大叫「干！」激發極致怒氣，50%機率黑閃暴擊(傷害x1.5)，並召喚Driver團長屌切連攜！";
    }
  }

  // 給佬®+姜敦硯 (第2版) 機制規範化
  if (card.name && (card.name.includes("給佬") || card.name.includes("姜敦硯"))) {
    if (!card.passive) {
      card.passive = "強制掰開壓制：靠近對手後解鎖全套掰開連招，削弱對手輸出、釋放畫面雜訊干擾，存活五局後領域展開全面壓制！";
    }
    if (Array.isArray(card.moves)) {
      card.moves.forEach((m) => {
        const isM1 = m.key === "M1" || m.key === "M1招" || (m.name && m.name.includes("靠近"));
        const isDomain = m.key === "V" || (m.name && m.name.includes("自己掰開"));
        if (isM1) {
          m.key = "M1";
          m.name = "靠近對方";
          m.unlockAfterTurns = 0;
          m.cooldown = 0;
        } else if (isDomain) {
          m.key = "V";
          m.name = "領域展開，自己掰開";
          m.unlockAfterTurns = 4;
        } else {
          m.unlockAfterTurns = 0;
        }
      });
    }
  }

  // 林走狗 機制規範化：尊重使用者自訂數值與技能，不強制覆蓋血量與被動
  if (card.name && card.name.includes("林走狗")) {
    if (!card.health) {
      card.health = "1050";
    }
    if (!card.passive) {
      card.passive = "血量跟狗一樣：身板脆弱如狗，但對姜敦硯具備絕對特攻，並能隨時召喚強大的Driver團長前來救援！";
    }
  }

  // 嘟嘟團合體 機制規範化
  if (card.name && card.name.includes("嘟嘟團合體")) {
    card.hasDuduLayout = true;
    if (!card.members) {
      card.members = ["李知遠", "陳子均", "盧柏睿", "江語朔"];
    }
  }

  // 徹底移除「生氣拳」，確保卡牌庫中永遠不殘留生氣拳
  if (Array.isArray(card.moves)) {
    card.moves = card.moves.filter((m) => m && m.name !== "生氣拳");
  }

  if (Array.isArray(card.moves)) {
    card.moves = card.moves.map((move) => {
      const m = { ...move };
      const sm = m.specialMechanic || "";

      // 噁心能量條數值解析：動態支援例如 "噁心能量條+10%" 或 "+40%"
      const energyMatch = sm.match(/\+(\d+)%/) || sm.match(/(\d+)%/);
      if (energyMatch) {
        m.energy = parseInt(energyMatch[1]);
      } else if (m.energy === undefined) {
        m.energy = isRaiche ? 10 : 15;
      }

      // 開局或存活回合解鎖解析（所有解鎖回合扣減一回合）
      if (sm.includes("回合") || sm.includes("局")) {
        const cnNums = { "一": 1, "二": 2, "兩": 2, "三": 3, "四": 4, "五": 5, "六": 6, "七": 7, "八": 8, "九": 9, "十": 10 };
        const turnMatch = sm.match(/(?:存活|開局|經過)?\s*([0-9]+|[一二兩三四五六七八九十]+)\s*(?:局|回合)(?:後)?(?:才)?解鎖/);
        if (turnMatch) {
          const val = turnMatch[1];
          const raw = cnNums[val] !== undefined ? cnNums[val] : parseInt(val);
          m.unlockAfterTurns = Math.max(0, raw - 1);
        }
      }

      // 絕不讓 M1 有解鎖等待回合！M1 是基礎起手普攻/靠近招式，立即可用
      const isM1 = m.key === "M1" || m.key === "M1招" || (m.name && m.name.includes("靠近"));
      if (isM1) {
        m.unlockAfterTurns = 0;
        if (card.name && card.name.includes("棒球小王子")) {
          m.cooldown = 5;
        } else if (m.cooldown === undefined) {
          m.cooldown = 0;
        }
      }

      // 冷卻解析
      if (m.cooldown === undefined) {
        m.cooldown = isM1 ? 0 : 1;
      }

      return m;
    });
  }
  return card;
}

// 從 localStorage 讀取自訂卡牌，若無則使用預設卡牌
function loadCustomCards() {
  try {
    const saved = localStorage.getItem("customCardLibrary");
    if (saved) {
      let parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        // 徹底刪除意外建立的新卡牌 (如 新卡牌 5、新卡牌 9、9)
        parsed = parsed.filter((c) => {
          if (!c || !c.name) return false;
          const name = String(c.name).trim();
          if (name === "新卡牌 9" || name === "新卡牌9" || name === "9" || name === "新卡牌 5" || name === "新卡牌5") return false;
          if (name.startsWith("新卡牌 9") || name.startsWith("新卡牌9")) return false;
          return true;
        });

        // 保留第二個版本的給佬+姜敦硯，清除多餘舊版
        const geilaoDef = defaultCards.find((c) => c.name.includes("給佬") || c.name.includes("姜敦硯"));
        const geilaoIndices = [];
        parsed.forEach((c, idx) => {
          if (c.name && (c.name.includes("給佬") || c.name.includes("姜敦硯"))) {
            geilaoIndices.push(idx);
          }
        });
        if (geilaoIndices.length > 0) {
          const keepIdx = geilaoIndices[geilaoIndices.length - 1];
          parsed = parsed.filter((c, idx) => !geilaoIndices.includes(idx) || idx === keepIdx);
          const geilaoCard = parsed.find((c) => c.name && (c.name.includes("給佬") || c.name.includes("姜敦硯")));
          if (geilaoCard && geilaoDef) {
            geilaoCard.name = "給佬®+姜敦硯";
            geilaoCard.dikra = "0";
            geilaoCard.chakra = "28328";
            geilaoCard.health = "10000";
            // 每次載入時以標準最新招式資料同步，保證 M1 立即可用、僅 V 招在場存活 5 局解鎖
            geilaoCard.moves = JSON.parse(JSON.stringify(geilaoDef.moves));
          }
        }

        // 清除任何可能殘留的生氣拳
        parsed.forEach((c) => {
          if (Array.isArray(c.moves)) {
            c.moves = c.moves.filter((m) => m && m.name !== "生氣拳");
          }
        });

        // 合併預設卡牌中尚未存在的卡牌
        defaultCards.forEach((defCard) => {
          if (!parsed.some((p) => p.name === defCard.name)) {
            parsed.push(JSON.parse(JSON.stringify(defCard)));
          }
        });

        // 若已儲存的 Driver團合體 尚未設定背面或仍為舊版多招式框框版，自動同步為海報純文字裝飾版
        const driverComboDef = defaultCards.find((c) => c.name && c.name.includes("Driver團合體"));
        const driverComboSaved = parsed.find((c) => c.name && c.name.includes("Driver團合體"));
        if (driverComboSaved && driverComboDef) {
          if (!driverComboSaved.backCard || !driverComboSaved.backCard.decorativeLines || (driverComboSaved.backCard.moves && driverComboSaved.backCard.moves.length > 1)) {
            driverComboSaved.backCard = JSON.parse(JSON.stringify(driverComboDef.backCard));
          }
        }

        // 確保棒球小王子第一招 M1 全壘打具備 5 局冷卻
        const baseballSaved = parsed.find((c) => c && c.name && c.name.includes("棒球小王子"));
        if (baseballSaved && Array.isArray(baseballSaved.moves)) {
          const m1 = baseballSaved.moves.find((m) => m.key === "M1" || (m.name && m.name.includes("全壘打")));
          if (m1) {
            m1.cooldown = 5;
          }
        }

        // 確保 嘟嘟團合體 存在並具備背面與正確結構
        const duduDef = defaultCards.find((c) => c && c.name && c.name.includes("嘟嘟團合體"));
        let duduSaved = parsed.find((c) => c && c.name && c.name.includes("嘟嘟團合體"));
        if (!duduSaved && duduDef) {
          parsed.push(JSON.parse(JSON.stringify(duduDef)));
        } else if (duduSaved && duduDef) {
          duduSaved.hasDuduLayout = true;
          duduSaved.members = ["李知遠", "陳子均", "盧柏睿", "江語朔"];
          duduSaved.backCard = JSON.parse(JSON.stringify(duduDef.backCard));
        }

        // 大迪克機制修飾與同步（若之前被 AI 錯誤覆蓋成敲擊/壓頂/神威，自動還原為使用者真正的自訂 6 招！）
        const dadikeDef = defaultCards.find((c) => c && c.name && c.name.includes("大迪克"));
        let dadikeSaved = parsed.find((c) => c && c.name && c.name.includes("大迪克"));
        if (!dadikeSaved && dadikeDef) {
          parsed.push(JSON.parse(JSON.stringify(dadikeDef)));
        } else if (dadikeSaved && dadikeDef) {
          const isWrongAiMoves = dadikeSaved.moves && dadikeSaved.moves.some(m => m.name.includes("壓頂") || m.name.includes("敲擊") || m.name.includes("神威"));
          if (isWrongAiMoves || !dadikeSaved.moves || dadikeSaved.moves.length < 5) {
            dadikeSaved.moves = JSON.parse(JSON.stringify(dadikeDef.moves));
            dadikeSaved.dikra = dadikeDef.dikra;
            dadikeSaved.chakra = dadikeDef.chakra;
            dadikeSaved.health = dadikeDef.health;
          }
          dadikeSaved.passive = dadikeDef.passive;
          if (!dadikeSaved.backCard) {
            dadikeSaved.backCard = JSON.parse(JSON.stringify(dadikeDef.backCard));
          }
          if (Array.isArray(dadikeSaved.moves)) {
            dadikeSaved.moves.forEach((m) => {
              if (m.name && m.name.includes("召喚")) {
                m.specialMechanic = "【召喚】大聲呼喚：「Gay隊友救我！」召喚Gay隊友登場並肩出戰！（雙卡每局各發一招）";
                m.damage = "0";
                m.cooldown = 2;
              } else if (m.name && m.name.includes("舊電腦")) {
                m.specialMechanic = "讓對方電腦卡爆五秒，五秒內所有螢幕顯示皆會延遲兩秒";
                m.cooldown = 2;
              } else if (m.name && m.name.includes("撞死賽伊德")) {
                m.specialMechanic = "存活兩局後解鎖，開車將賽伊德狂暴撞飛！造成7000點重創！";
                m.unlockAfterTurns = 1;
                m.cooldown = 3;
              } else if (m.name && (m.name.includes("干你娘") || m.name.includes("豆豆"))) {
                m.specialMechanic = "存活五局後解鎖，爆裂大吼「干你娘」震撼全場！造成15000點極致暴擊傷害！";
                m.unlockAfterTurns = 4;
                m.cooldown = 2;
              } else if (m.name && m.name.includes("極限拉扯")) {
                m.specialMechanic = "極限拉扯！回復自己血量3000點";
                m.cooldown = 2;
              } else if (m.name && m.name.includes("真屌切")) {
                m.cooldown = 2;
              }
            });
          }
        }

        // Gay隊友機制修飾與同步（不顯示查克拉、G招大大的、0招小小的）
        const isPureGayCard = (c) => Boolean(c && c.name && (c.name.includes("Gay隊友") || c.name.includes("gay隊友")) && !c.name.includes("X"));
        const gayDef = defaultCards.find(isPureGayCard);
        let gaySaved = parsed.find(isPureGayCard);
        if (!gaySaved && gayDef) {
          parsed.push(JSON.parse(JSON.stringify(gayDef)));
        } else if (gaySaved && gayDef) {
          gaySaved.hideChakra = true;
          if (!gaySaved.passive) gaySaved.passive = gayDef.passive;
          if (Array.isArray(gaySaved.moves)) {
            gaySaved.moves.forEach((m) => {
              if (m.key === "G" || (m.name && m.name.includes("三角洲"))) {
                m.key = "G";
                m.isBigMove = true;
                m.specialMechanic = "【巨大G招】如果三角洲可以吃和開車！開著三角洲戰車狂暴撞擊對手，造成3000點重創！";
              } else if (m.key === "0" || (m.name && m.name.includes("非洲之心"))) {
                m.key = "0";
                m.isTinyMove = true;
                m.cooldown = 3;
                m.specialMechanic = "【迷你0招・偷對方一張牌】神不知鬼不覺偷走對手一張手牌歸我方所有！並造成100點傷害。";
              }
            });
          }
        }

        // 三方勢力機制修飾與同步
        const sanfangDef = defaultCards.find((c) => c && c.name && c.name.includes("三方勢力"));
        let sanfangSaved = parsed.find((c) => c && c.name && c.name.includes("三方勢力"));
        if (!sanfangSaved && sanfangDef) {
          parsed.push(JSON.parse(JSON.stringify(sanfangDef)));
        } else if (sanfangSaved && sanfangDef) {
          if (sanfangSaved.dikra === "33333" && sanfangSaved.health === "333333333") {
            sanfangSaved.dikra = "333333333";
            sanfangSaved.health = "33333";
          }
          if (!sanfangSaved.passive || sanfangSaved.passive === "自訂被動技能效果") {
            sanfangSaved.passive = sanfangDef.passive;
          }
          if (!sanfangSaved.backCard && sanfangDef.backCard) {
            sanfangSaved.backCard = JSON.parse(JSON.stringify(sanfangDef.backCard));
          }
        }

        localStorage.setItem("customCardLibrary", JSON.stringify(parsed));
        return parsed.map(normalizeCard);
      }
    }
  } catch (e) {
    console.error("載入自訂卡牌失敗", e);
  }
  return JSON.parse(JSON.stringify(defaultCards)).map(normalizeCard);
}

let cards = loadCustomCards();
// 確保記憶體中的卡牌也徹底移除新卡牌 9 與新卡牌 5
cards = cards.filter((c) => {
  if (!c || !c.name) return false;
  const name = String(c.name).trim();
  if (name === "新卡牌 9" || name === "新卡牌9" || name === "9" || name === "新卡牌 5" || name === "新卡牌5") return false;
  if (name.startsWith("新卡牌 9") || name.startsWith("新卡牌9")) return false;
  return true;
});
saveCustomCards();

function saveCustomCards() {
  try {
    localStorage.setItem("customCardLibrary", JSON.stringify(cards));
  } catch (e) {
    console.error("儲存卡牌失敗", e);
  }
}

if (startButton) {
  startButton.addEventListener("click", () => {
    homePanel.hidden = true;
    difficultyPanel.hidden = false;
  });
}

if (viewCardsButton) {
  viewCardsButton.addEventListener("click", () => {
    homePanel.hidden = true;
    cardEditorPanel.hidden = false;
    initCardEditor();
  });
}

difficultyButtons.forEach((button) => {
  button.addEventListener("click", () => {
    opponentAi = button.dataset.ai;

    if (difficultyStatus) {
      difficultyStatus.textContent = `電腦對手智商：${opponentAi}`;
    }

    if (aiStatus) {
      aiStatus.textContent = `電腦對手智商：${opponentAi}`;
    }

    startBattleSession();

    difficultyPanel.hidden = true;
    gamePanel.hidden = false;
  });
});

let opponentEnergy = 0;
const opponentEnergyMeter = document.querySelector("#opponentEnergyMeter");
const opponentEnergyFill = document.querySelector("#opponentEnergyFill");
const opponentEnergyValue = document.querySelector("#opponentEnergyValue");

function addOpponentEnergy(amount) {
  opponentEnergy = Math.min(100, opponentEnergy + amount);
  if (opponentEnergyFill) opponentEnergyFill.style.width = `${opponentEnergy}%`;
  if (opponentEnergyValue) opponentEnergyValue.textContent = opponentEnergy >= 100 ? "滿了" : `${opponentEnergy}%`;
}

function triggerScreenShake() {
  document.body.classList.remove("screen-shake");
  void document.body.offsetWidth;
  document.body.classList.add("screen-shake");
  setTimeout(() => {
    document.body.classList.remove("screen-shake");
  }, 600);
}

// 徹底還原卡牌面板與招式文字，確保亂碼效果結束後不殘留任何亂碼！
function restoreCardPanelDisplay(target) {
  if (target === "opponent") {
    opponentGlitchTurns = 0;
    opponentMovesScrambled = false;
    const oppPanel = document.querySelector("#opponentCardPanel");
    if (oppPanel) {
      oppPanel.classList.remove("glitched-card");
      // 徹底還原所有標籤文字（避免 dt 與 energy-label 被亂碼永久竄改）
      const dtList = oppPanel.querySelectorAll("dt");
      const dtLabels = ["迪克拉", "查克拉", "防禦", "血量"];
      dtList.forEach((dt, i) => {
        if (dtLabels[i]) dt.textContent = dtLabels[i];
      });
      const energyLabel = oppPanel.querySelector(".energy-label");
      if (energyLabel) energyLabel.textContent = "噁心能量條";
      const energyVal = oppPanel.querySelector("#opponentEnergyValue");
      if (energyVal) energyVal.textContent = opponentEnergy >= 100 ? "滿了" : `${opponentEnergy}%`;
    }

    if (opponentActiveCard) {
      const oppNameEl = document.querySelector("#opponentCardName");
      if (oppNameEl) oppNameEl.textContent = opponentActiveCard.name || "";
      const oppDikraEl = document.querySelector("#opponentDikra");
      if (oppDikraEl) oppDikraEl.textContent = opponentActiveCard.dikra || "";
      const oppChakraEl = document.querySelector("#opponentChakra");
      if (oppChakraEl) oppChakraEl.textContent = opponentActiveCard.chakra || "";
      const oppDefEl = document.querySelector("#opponentDefense");
      if (oppDefEl) oppDefEl.textContent = opponentStatus.defense;
      const oppHpEl = document.querySelector("#opponentHealth");
      if (oppHpEl) oppHpEl.textContent = opponentHP;
      const oppPassiveEl = document.querySelector("#opponentPassive");
      if (oppPassiveEl) oppPassiveEl.textContent = opponentActiveCard.passive || "";

      renderOpponentMoves();
    }
  } else {
    playerGlitchTurns = 0;
    const pPanel = document.querySelector("#cardPanel");
    if (pPanel) {
      pPanel.classList.remove("glitched-card");
      const dtList = pPanel.querySelectorAll("dt");
      const dtLabels = ["迪克拉", "查克拉", "防禦", "血量"];
      dtList.forEach((dt, i) => {
        if (dtLabels[i]) dt.textContent = dtLabels[i];
      });
      const energyLabel = pPanel.querySelector(".energy-label");
      if (energyLabel) energyLabel.textContent = "噁心能量條";
      const energyVal = pPanel.querySelector("#energyValue");
      if (energyVal) energyVal.textContent = energy >= 100 ? "滿了" : `${energy}%`;
    }

    if (activePlayerCard) {
      const nameEl = document.querySelector("#cardName");
      if (nameEl) nameEl.textContent = activePlayerCard.name || "";
      const dikraEl = document.querySelector("#cardDikra");
      if (dikraEl) dikraEl.textContent = activePlayerCard.dikra || "";
      const chakraEl = document.querySelector("#cardChakra");
      if (chakraEl) chakraEl.textContent = activePlayerCard.chakra || "";
      const defEl = document.querySelector("#playerDefense");
      if (defEl) defEl.textContent = playerStatus.defense;
      const hpEl = document.querySelector("#cardHealth");
      if (hpEl) hpEl.textContent = playerHP;
      const passiveEl = document.querySelector("#cardPassive");
      if (passiveEl) passiveEl.textContent = activePlayerCard.passive || "";

      renderMoves();
    }
  }
}

// 全面解除所有干擾效果與視覺效果（開局、換局、重新開始時調用）
function clearAllBattleEffects() {
  isNoiseActive = false;
  opponentMovesScrambled = false;
  playerGlitchTurns = 0;
  opponentGlitchTurns = 0;

  document.body.classList.remove("screen-noise-active");
  document.body.classList.remove("screen-shake");

  const pPanel = document.querySelector("#cardPanel");
  if (pPanel) {
    pPanel.classList.remove("glitched-card");
    pPanel.classList.remove("card-noise-interference");
    pPanel.classList.remove("dead");
  }

  const oppPanel = document.querySelector("#opponentCardPanel");
  if (oppPanel) {
    oppPanel.classList.remove("glitched-card");
    oppPanel.classList.remove("card-noise-interference");
    oppPanel.classList.remove("dead");
  }

  const pList = document.querySelector("#moveList");
  if (pList) {
    pList.classList.remove("card-noise-interference");
  }

  const oppList = document.querySelector("#opponentMoveList");
  if (oppList) {
    oppList.classList.remove("card-noise-interference");
  }

  const cutscene = document.querySelector("#raicheUltimateCutscene");
  if (cutscene) {
    cutscene.hidden = true;
    cutscene.setAttribute("hidden", "");
  }
  const cutsceneVid = document.querySelector("#cutsceneVideo");
  if (cutsceneVid) {
    cutsceneVid.pause();
    cutsceneVid.hidden = true;
    cutsceneVid.setAttribute("hidden", "");
  }
  const cutsceneWrapper = document.querySelector("#cutsceneVideoWrapper");
  if (cutsceneWrapper) {
    cutsceneWrapper.hidden = true;
    cutsceneWrapper.setAttribute("hidden", "");
  }
  const shoutout = document.querySelector("#ultimateSkillShoutout");
  if (shoutout) {
    shoutout.hidden = true;
    shoutout.setAttribute("hidden", "");
  }
  const expOverlay = document.querySelector("#megaGreenExplosionOverlay");
  if (expOverlay) {
    expOverlay.hidden = true;
    expOverlay.setAttribute("hidden", "");
  }
  const lockdown = document.querySelector("#inputLockdownOverlay");
  if (lockdown) {
    lockdown.hidden = true;
    lockdown.setAttribute("hidden", "");
  }

  const pStackBadge = document.querySelector("#playerStackBadge");
  if (pStackBadge) pStackBadge.remove();
  const oStackBadge = document.querySelector("#oppStackBadge");
  if (oStackBadge) oStackBadge.remove();
  const cardPanelEl = document.querySelector("#cardPanel");
  if (cardPanelEl) cardPanelEl.classList.remove("stacked-card-active");
  const oppCardPanelEl = document.querySelector("#opponentCardPanel");
  if (oppCardPanelEl) oppCardPanelEl.classList.remove("stacked-card-active");

  restoreCardPanelDisplay("opponent");
  restoreCardPanelDisplay("player");
}

// 判斷招式特殊機制是否標註 (絕招)
function hasUltimateKeyword(move) {
  if (!move || !move.specialMechanic) return false;
  const sm = String(move.specialMechanic);
  return sm.includes("絕招");
}

// 螢幕上方紅色大大的喊出招式名稱特效
function triggerUltimateShoutout(moveName, onComplete) {
  const shoutoutOverlay = document.querySelector("#ultimateSkillShoutout");
  const titleEl = document.querySelector("#shoutoutMoveName");
  if (!shoutoutOverlay || !titleEl) {
    if (onComplete) onComplete();
    return;
  }

  titleEl.textContent = moveName;
  shoutoutOverlay.hidden = false;
  shoutoutOverlay.removeAttribute("hidden");
  shoutoutOverlay.style.display = "flex";
  triggerScreenShake();

  setTimeout(() => {
    shoutoutOverlay.hidden = true;
    shoutoutOverlay.setAttribute("hidden", "");
    shoutoutOverlay.style.display = "none";
    if (onComplete) onComplete();
  }, 1400);
}

// 領域展開 (Censored) 專屬：閃現 PH Icon 0.5 秒
function flashPhIcon(callback) {
  const overlay = document.querySelector("#phIconFlashOverlay");
  if (!overlay) {
    if (callback) callback();
    return;
  }

  overlay.hidden = false;
  overlay.removeAttribute("hidden");
  overlay.style.display = "flex";
  triggerScreenShake();

  setTimeout(() => {
    overlay.hidden = true;
    overlay.setAttribute("hidden", "");
    overlay.style.display = "none";
    if (callback) callback();
  }, 500);
}

// 雷切小弟弟 能量滿 終極領域展開全螢幕綠火閃電文字動畫
function playRaicheUltimateCutscene(onFinish) {
  const cutsceneOverlay = document.querySelector("#raicheUltimateCutscene");
  const textBox = document.querySelector("#cutsceneTextContainer");
  const skipBtn = document.querySelector("#cutsceneSkipBtn");
  const lightningContainer = document.querySelector(".cutscene-lightning-canvas");
  const fireContainer = document.querySelector(".cutscene-fire-fx");
  if (!cutsceneOverlay || !textBox) {
    if (onFinish) onFinish();
    return;
  }

  cutsceneOverlay.hidden = false;
  cutsceneOverlay.removeAttribute("hidden");
  textBox.innerHTML = "";

  let lightningCanvas = null;
  let lightningCtx = null;
  let lightningAnimInterval = null;

  let fireCanvas = null;
  let fireCtx = null;
  let fireAnimId = null;

  // 1. 動態綠色烈火粒子與火焰海系統
  if (fireContainer) {
    fireContainer.innerHTML = "";
    fireCanvas = document.createElement("canvas");
    fireCanvas.width = window.innerWidth;
    fireCanvas.height = window.innerHeight;
    fireCanvas.style.position = "absolute";
    fireCanvas.style.inset = "0";
    fireCanvas.style.pointerEvents = "none";
    fireCanvas.style.zIndex = "1";
    fireContainer.appendChild(fireCanvas);
    fireCtx = fireCanvas.getContext("2d");

    const flameCount = 75;
    const flames = [];
    for (let i = 0; i < flameCount; i++) {
      flames.push({
        x: Math.random() * fireCanvas.width,
        y: fireCanvas.height * (0.6 + Math.random() * 0.4),
        radius: Math.random() * 24 + 10,
        speedY: Math.random() * 4 + 3,
        speedX: (Math.random() - 0.5) * 3,
        life: Math.random() * 1,
        decay: Math.random() * 0.015 + 0.008,
        color: Math.random() < 0.25 ? "#ccffcc" : (Math.random() < 0.75 ? "#00ff00" : "#10bb20")
      });
    }

    let flameTime = 0;
    const renderFire = () => {
      if (finished || !fireCtx) return;
      fireCtx.clearRect(0, 0, fireCanvas.width, fireCanvas.height);
      flameTime += 0.04;

      const w = fireCanvas.width;
      const h = fireCanvas.height;

      // 底部洶湧綠焰波浪
      fireCtx.save();
      const grad = fireCtx.createLinearGradient(0, h, 0, h * 0.45);
      grad.addColorStop(0, "rgba(0, 255, 0, 0.75)");
      grad.addColorStop(0.35, "rgba(0, 220, 20, 0.5)");
      grad.addColorStop(0.7, "rgba(0, 120, 10, 0.25)");
      grad.addColorStop(1, "rgba(0, 0, 0, 0)");

      fireCtx.fillStyle = grad;
      fireCtx.beginPath();
      fireCtx.moveTo(0, h);
      for (let x = 0; x <= w; x += 25) {
        const wave1 = Math.sin(x * 0.012 + flameTime * 3) * 45;
        const wave2 = Math.cos(x * 0.025 - flameTime * 2.2) * 30;
        const wave3 = Math.sin(x * 0.006 + flameTime * 1.5) * 20;
        const y = h * 0.75 + wave1 + wave2 + wave3;
        fireCtx.lineTo(x, y);
      }
      fireCtx.lineTo(w, h);
      fireCtx.closePath();
      fireCtx.fill();
      fireCtx.restore();

      // 升騰燃燒的火焰粒子與火星
      flames.forEach((f) => {
        f.y -= f.speedY;
        f.x += f.speedX + Math.sin(flameTime * 2 + f.y * 0.015) * 2;
        f.life -= f.decay;
        f.radius *= 0.985;

        if (f.life <= 0 || f.y < h * 0.15) {
          f.x = Math.random() * fireCanvas.width;
          f.y = fireCanvas.height + Math.random() * 20;
          f.radius = Math.random() * 24 + 10;
          f.speedY = Math.random() * 5 + 3.5;
          f.speedX = (Math.random() - 0.5) * 3;
          f.life = 1;
        }

        fireCtx.save();
        fireCtx.globalAlpha = Math.max(0, f.life * 0.9);
        fireCtx.fillStyle = f.color;
        fireCtx.shadowColor = "#00ff00";
        fireCtx.shadowBlur = 18;
        fireCtx.beginPath();
        fireCtx.arc(f.x, f.y, Math.max(1, f.radius), 0, Math.PI * 2);
        fireCtx.fill();
        fireCtx.restore();
      });

      fireAnimId = requestAnimationFrame(renderFire);
    };

    fireAnimId = requestAnimationFrame(renderFire);
  }

  // 2. 動態綠色閃電系統
  if (lightningContainer) {
    lightningContainer.innerHTML = "";
    lightningCanvas = document.createElement("canvas");
    lightningCanvas.width = window.innerWidth;
    lightningCanvas.height = window.innerHeight;
    lightningCanvas.style.position = "absolute";
    lightningCanvas.style.inset = "0";
    lightningCanvas.style.pointerEvents = "none";
    lightningCanvas.style.zIndex = "2";
    lightningContainer.appendChild(lightningCanvas);
    lightningCtx = lightningCanvas.getContext("2d");

    const drawBolt = (x1, y1, x2, y2, displace, depth) => {
      if (depth === 0) {
        lightningCtx.beginPath();
        lightningCtx.moveTo(x1, y1);
        lightningCtx.lineTo(x2, y2);
        lightningCtx.strokeStyle = "#00ff00";
        lightningCtx.lineWidth = Math.random() * 2.5 + 1.5;
        lightningCtx.shadowColor = "#55ff55";
        lightningCtx.shadowBlur = 15;
        lightningCtx.stroke();
        return;
      }
      const midX = (x1 + x2) / 2 + (Math.random() - 0.5) * displace;
      const midY = (y1 + y2) / 2 + (Math.random() - 0.5) * displace;
      drawBolt(x1, y1, midX, midY, displace / 1.8, depth - 1);
      drawBolt(midX, midY, x2, y2, displace / 1.8, depth - 1);
      if (Math.random() < 0.28) {
        const branchX = midX + (Math.random() - 0.5) * displace * 0.8;
        const branchY = midY + (Math.random() - 0.5) * displace * 0.8;
        drawBolt(midX, midY, branchX, branchY, displace / 2, depth - 2);
      }
    };

    lightningAnimInterval = setInterval(() => {
      if (finished || !lightningCtx) return;
      lightningCtx.clearRect(0, 0, lightningCanvas.width, lightningCanvas.height);
      if (Math.random() < 0.85) {
        const startX = Math.random() * lightningCanvas.width;
        const startY = 0;
        const endX = startX + (Math.random() - 0.5) * 400;
        const endY = lightningCanvas.height;
        drawBolt(startX, startY, endX, endY, 180, 5);
      }
    }, 120);
  }

  const lines = [
    { text: "自從習得冥王炮", type: "normal", delay: 900 },
    { text: "我便努力增強", type: "normal", delay: 900 },
    { text: "我花40生的時間", type: "normal", delay: 900 },
    { text: "每天Drive、嘟、雷切、做、看好康、登dua郎", type: "normal", delay: 1300 },
    { text: "努力掌握迪克拉如自己身體", type: "normal", delay: 1000 },
    { text: "如今我的技術已晉級", type: "normal", delay: 1000 },
    { text: "接受我的終極奧義", type: "normal", delay: 1000 },
    { text: "領域展開！！", type: "highlight", delay: 1200 },
    { text: "超究極", type: "climax", delay: 550 },
    { text: "冥王", type: "climax", delay: 550 },
    { text: "雷切杰刀", type: "climax", delay: 550 },
    { text: "拔不出來術", type: "climax", delay: 650 },
    { text: "登登登dua郎之炮！！！", type: "climax", delay: 1800 }
  ];

  let currentIndex = 0;
  let timer = null;
  let finished = false;
  const videoEl = document.querySelector("#cutsceneVideo");

  const endCutscene = () => {
    if (finished) return;
    finished = true;
    if (timer) clearTimeout(timer);
    if (videoEl) {
      videoEl.pause();
      videoEl.onended = null;
      videoEl.onerror = null;
      videoEl.hidden = true;
      videoEl.setAttribute("hidden", "");
    }
    const videoWrapper = document.querySelector("#cutsceneVideoWrapper");
    if (videoWrapper) {
      videoWrapper.hidden = true;
      videoWrapper.setAttribute("hidden", "");
    }
    if (lightningAnimInterval) clearInterval(lightningAnimInterval);
    if (fireAnimId) cancelAnimationFrame(fireAnimId);
    if (lightningContainer) lightningContainer.innerHTML = "";
    if (fireContainer) fireContainer.innerHTML = "";
    cutsceneOverlay.hidden = true;
    cutsceneOverlay.setAttribute("hidden", "");
    triggerScreenShake();
    if (onFinish) onFinish();
  };

  if (skipBtn) {
    skipBtn.onclick = endCutscene;
  }

  // 文字播完後，在離開黑色背景前播放 冥王動畫1080畫質.mp4
  const playVideoPhase = () => {
    if (finished) return;
    textBox.innerHTML = "";

    if (!videoEl) {
      endCutscene();
      return;
    }

    const videoWrapper = document.querySelector("#cutsceneVideoWrapper");
    if (videoWrapper) {
      videoWrapper.hidden = false;
      videoWrapper.removeAttribute("hidden");
    }

    // 確保指向最新的高畫質影片來源
    if (videoEl.getAttribute("src") !== "冥王動畫1080畫質.mp4") {
      videoEl.src = "冥王動畫1080畫質.mp4";
    }

    videoEl.hidden = false;
    videoEl.removeAttribute("hidden");
    videoEl.currentTime = 0;

    videoEl.onended = () => {
      endCutscene();
    };

    videoEl.onerror = () => {
      console.warn("冥王動畫載入失敗，自動跳過");
      endCutscene();
    };

    const playPromise = videoEl.play();
    if (playPromise !== undefined) {
      playPromise.catch((err) => {
        console.warn("影片自動播放受阻，嘗試靜音播放:", err);
        videoEl.muted = true;
        videoEl.play().catch((e) => {
          console.error("無法播放影片，自動推進:", e);
          endCutscene();
        });
      });
    }
  };

  const showNextLine = () => {
    if (finished) return;
    if (currentIndex >= lines.length) {
      playVideoPhase();
      return;
    }

    const item = lines[currentIndex];
    const isLastLine = currentIndex === lines.length - 1;

    // 高潮字詞或最後一句單獨清空居中展示
    if (item.type.includes("climax") || item.type.includes("highlight") || isLastLine) {
      textBox.innerHTML = "";
    } else if (textBox.children && textBox.children.length >= 4) {
      if (textBox.firstChild) textBox.removeChild(textBox.firstChild);
    }

    const p = document.createElement("p");
    p.className = `cutscene-line ${item.type}${isLastLine ? " last-line" : ""}`;
    p.textContent = item.text;
    textBox.appendChild(p);

    if (item.type === "highlight" || item.type === "climax") {
      triggerScreenShake();
    }

    currentIndex++;
    timer = setTimeout(showNextLine, item.delay);
  };

  showNextLine();
}

// 5秒超華麗綠色終極連鎖大爆炸（對方卡牌上方連續核爆，全域按鍵鎖定5秒）
function playMegaGreenExplosion(targetEl, onFinish) {
  const overlay = document.querySelector("#megaGreenExplosionOverlay");
  const canvas = document.querySelector("#megaExplosionCanvas");
  const flashBg = document.querySelector(".explosion-flash-bg");
  const lockdownOverlay = document.querySelector("#inputLockdownOverlay");

  // 1. 立即鎖定全域按鍵與點擊，讓玩家不能按任何按鍵
  if (lockdownOverlay) {
    lockdownOverlay.hidden = false;
    lockdownOverlay.removeAttribute("hidden");
  }
  document.querySelectorAll("button").forEach((btn) => (btn.disabled = true));

  if (!overlay || !canvas) {
    setTimeout(() => {
      if (lockdownOverlay) {
        lockdownOverlay.hidden = true;
        lockdownOverlay.setAttribute("hidden", "");
      }
      if (onFinish) onFinish();
    }, 5000);
    return;
  }

  overlay.hidden = false;
  overlay.removeAttribute("hidden");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const ctx = canvas.getContext("2d");

  // 計算目標卡牌中心坐標（若有卡牌元素則精準鎖定該卡牌中心）
  let targetX = window.innerWidth / 2;
  let targetY = window.innerHeight * 0.35;
  if (targetEl) {
    const rect = targetEl.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      targetX = rect.left + rect.width / 2;
      targetY = rect.top + rect.height / 2;
    }
    targetEl.classList.add("card-under-mega-explosion");
  }

  const startTime = performance.now();
  const duration = 5000; // 嚴格 5 秒
  let animId = null;

  const particles = [];
  const shockwaves = [];
  const stageDetonated = [false, false, false, false, false, false];
  let supernovaDetonated = false;

  // 爆破輔助函數
  const spawnBurst = (x, y, count, baseRadius, speedMult, colors) => {
    shockwaves.push({
      x,
      y,
      radius: 12,
      maxRadius: baseRadius * 2.8,
      speed: 14 * speedMult,
      alpha: 1,
      color: colors[0] || "#00ff00",
    });

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = (Math.random() * 8.5 + 3.5) * speedMult;
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        radius: Math.random() * 8 + 3,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: 1,
        decay: Math.random() * 0.012 + 0.007,
        gravity: 0.1,
        spark: Math.random() < 0.45,
      });
    }

    triggerScreenShake();
  };

  const render = (now) => {
    const elapsed = now - startTime;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Phase 1: 0 ~ 800ms 空間塌縮光芒與聚能
    if (elapsed < 800) {
      const p = elapsed / 800;
      ctx.save();
      for (let i = 0; i < 10; i++) {
        const angle = (i * Math.PI) / 5 + elapsed * 0.007;
        const dist = (1 - p) * 260 + 20;
        ctx.beginPath();
        ctx.moveTo(targetX + Math.cos(angle) * dist, targetY + Math.sin(angle) * dist);
        ctx.lineTo(targetX, targetY);
        ctx.strokeStyle = i % 2 === 0 ? "#00ff00" : "#aaffaa";
        ctx.lineWidth = 3.5;
        ctx.shadowColor = "#00ff00";
        ctx.shadowBlur = 18;
        ctx.stroke();
      }

      ctx.beginPath();
      ctx.arc(targetX, targetY, p * 40 + 6, 0, Math.PI * 2);
      ctx.fillStyle = "#ffffff";
      ctx.shadowColor = "#39ff14";
      ctx.shadowBlur = 35;
      ctx.fill();
      ctx.restore();

      if (flashBg) flashBg.style.opacity = `${p * 0.35}`;
    }

    // Phase 2: 800ms ~ 2300ms 連環 6 波劇烈綠焰大爆炸
    const stageTimes = [800, 1050, 1300, 1550, 1800, 2050];
    stageTimes.forEach((st, idx) => {
      if (elapsed >= st && !stageDetonated[idx]) {
        stageDetonated[idx] = true;
        const offsetX = (Math.random() - 0.5) * 140;
        const offsetY = (Math.random() - 0.5) * 90;
        spawnBurst(
          targetX + offsetX,
          targetY + offsetY,
          75,
          110,
          1.25,
          ["#00ff00", "#55ff55", "#39ff14", "#ffffff", "#00e676"]
        );
        if (flashBg) {
          flashBg.style.opacity = "0.75";
          setTimeout(() => { if (flashBg) flashBg.style.opacity = "0.2"; }, 90);
        }
      }
    });

    // Phase 3: 2300ms 終極毀滅級核爆大爆炸
    if (elapsed >= 2300 && !supernovaDetonated) {
      supernovaDetonated = true;
      spawnBurst(targetX, targetY, 360, 280, 2.4, [
        "#ffffff",
        "#00ff00",
        "#76ff03",
        "#39ff14",
        "#b9f6ca",
        "#00e676",
      ]);

      if (flashBg) {
        flashBg.style.opacity = "1";
        setTimeout(() => { if (flashBg) flashBg.style.opacity = "0.35"; }, 220);
      }
      triggerScreenShake();
      setTimeout(triggerScreenShake, 250);
      setTimeout(triggerScreenShake, 550);
    }

    // 繪製巨大沖天能量光柱 (2300ms ~ 3700ms)
    if (elapsed >= 2300 && elapsed < 3700) {
      const beamP = 1 - (elapsed - 2300) / 1400;
      ctx.save();
      const beamW = beamP * 150 + 25;
      const beamGrad = ctx.createLinearGradient(targetX - beamW / 2, 0, targetX + beamW / 2, 0);
      beamGrad.addColorStop(0, "rgba(0, 255, 0, 0)");
      beamGrad.addColorStop(0.25, "rgba(0, 255, 0, 0.8)");
      beamGrad.addColorStop(0.5, "rgba(255, 255, 255, 0.98)");
      beamGrad.addColorStop(0.75, "rgba(0, 255, 0, 0.8)");
      beamGrad.addColorStop(1, "rgba(0, 255, 0, 0)");

      ctx.fillStyle = beamGrad;
      ctx.fillRect(targetX - beamW / 2, 0, beamW, canvas.height);
      ctx.restore();
    }

    // 更新並繪製衝擊波光環
    shockwaves.forEach((sw, i) => {
      ctx.save();
      ctx.beginPath();
      ctx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
      ctx.strokeStyle = sw.color;
      ctx.lineWidth = Math.max(1, (1 - sw.radius / sw.maxRadius) * 12);
      ctx.globalAlpha = Math.max(0, sw.alpha);
      ctx.shadowColor = sw.color;
      ctx.shadowBlur = 22;
      ctx.stroke();
      ctx.restore();

      sw.radius += sw.speed;
      sw.alpha -= 0.022;
      if (sw.alpha <= 0 || sw.radius >= sw.maxRadius) {
        shockwaves.splice(i, 1);
      }
    });

    // 更新並繪製能量碎片與火星粒子
    particles.forEach((p, i) => {
      ctx.save();
      ctx.beginPath();
      ctx.arc(p.x, p.y, Math.max(0.6, p.radius * p.alpha), 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.shadowColor = p.color;
      ctx.shadowBlur = p.spark ? 16 : 8;
      ctx.fill();
      ctx.restore();

      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      p.vx *= 0.985;
      p.vy *= 0.985;
      p.alpha -= p.decay;

      if (p.alpha <= 0) {
        particles.splice(i, 1);
      }
    });

    // Phase 4: 3700ms ~ 5000ms 漫天飄散翡翠餘燼火星
    if (elapsed >= 3700 && Math.random() < 0.45 && particles.length < 160) {
      particles.push({
        x: targetX + (Math.random() - 0.5) * 180,
        y: targetY + (Math.random() - 0.5) * 110,
        vx: (Math.random() - 0.5) * 2,
        vy: -Math.random() * 2.2 - 1,
        radius: Math.random() * 5 + 2,
        color: Math.random() < 0.5 ? "#00ff00" : "#aaffaa",
        alpha: 0.9,
        decay: 0.015,
        gravity: -0.015,
        spark: true,
      });
    }

    if (elapsed < duration) {
      animId = requestAnimationFrame(render);
    } else {
      // 5 秒結束：清理動畫並解鎖所有按鍵
      if (animId) cancelAnimationFrame(animId);
      overlay.hidden = true;
      overlay.setAttribute("hidden", "");
      if (flashBg) flashBg.style.opacity = "0";
      if (targetEl) targetEl.classList.remove("card-under-mega-explosion");
      if (lockdownOverlay) {
        lockdownOverlay.hidden = true;
        lockdownOverlay.setAttribute("hidden", "");
      }
      if (onFinish) onFinish();
    }
  };

  animId = requestAnimationFrame(render);
}

// 嘟嘟火車：金光閃閃、#00ff00 與 #00ffff 超時空特快列車飛馳衝擊動畫
function playDriverRedExplosionAnimation(isOpponent, onFinish) {
  const overlay = document.querySelector("#duduTrainOverlay");
  const canvas = document.querySelector("#duduTrainCanvas");
  const actor = document.querySelector("#duduTrainActor");
  const impactFlash = document.querySelector("#duduTrainImpactFlash");
  const lockdownOverlay = document.querySelector("#inputLockdownOverlay");
  if (actor) actor.style.display = "none";

  if (lockdownOverlay) {
    lockdownOverlay.hidden = false;
    lockdownOverlay.removeAttribute("hidden");
  }
  document.querySelectorAll("button").forEach((btn) => (btn.disabled = true));

  if (!overlay || !canvas) {
    if (actor) actor.style.display = "";
    if (lockdownOverlay) {
      lockdownOverlay.hidden = true;
      lockdownOverlay.setAttribute("hidden", "");
    }
    if (onFinish) onFinish();
    return;
  }

  overlay.hidden = false;
  overlay.removeAttribute("hidden");
  overlay.style.display = "block";
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const ctx = canvas.getContext("2d");

  const playerCardPanel = document.querySelector("#cardPanel") || document.querySelector("#playerCardPanel");
  const opponentCardPanel = document.querySelector("#opponentCardPanel");

  let playerPos = { x: window.innerWidth * 0.35, y: window.innerHeight * 0.72 };
  let oppPos = { x: window.innerWidth * 0.5, y: window.innerHeight * 0.28 };
  if (playerCardPanel) {
    const r = playerCardPanel.getBoundingClientRect();
    if (r.width > 0 && r.height > 0) playerPos = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  }
  if (opponentCardPanel) {
    const r = opponentCardPanel.getBoundingClientRect();
    if (r.width > 0 && r.height > 0) oppPos = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  }

  const originPos = isOpponent ? oppPos : playerPos;
  const targetPos = isOpponent ? playerPos : oppPos;
  const distToEnemy = Math.hypot(targetPos.x - originPos.x, targetPos.y - originPos.y);
  const maxBlastRadius = Math.max(distToEnemy + 360, window.innerWidth * 0.65);

  const duration = 1750;
  const startTime = performance.now();
  const particles = [];
  const rings = [];
  const redColors = ["#ff0022", "#ff2a00", "#ff4757", "#ff6b6b", "#ff9f43", "#ffffff"];

  // 初始超巨量紅色自爆粒子
  for (let i = 0; i < 200; i++) {
    const ang = Math.random() * Math.PI * 2;
    const spd = Math.random() * 22 + 5;
    particles.push({
      x: originPos.x,
      y: originPos.y,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd,
      radius: Math.random() * 14 + 4,
      color: redColors[Math.floor(Math.random() * redColors.length)],
      alpha: 1,
      decay: Math.random() * 0.012 + 0.008,
    });
  }
  for (let r = 0; r < 6; r++) {
    rings.push({
      radius: 20 + r * 35,
      speed: 18 + r * 3,
      alpha: 1,
      lineWidth: 16 - r * 2,
    });
  }

  if (impactFlash) {
    impactFlash.style.background = "radial-gradient(circle, rgba(255,40,40,0.95) 0%, rgba(200,0,20,0.75) 55%, rgba(120,0,0,0.4) 100%)";
    impactFlash.style.opacity = "1";
    setTimeout(() => {
      impactFlash.style.opacity = "0";
    }, 450);
  }
  if (typeof triggerScreenShake === "function") triggerScreenShake();

  function frame(now) {
    const elapsed = Math.max(0, now - startTime);
    const t = Math.max(0, Math.min(1, elapsed / duration));
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // 巨大紅色火球膨脹覆蓋敵人戰鬥牌
    const blastRadius = Math.max(1, maxBlastRadius * Math.pow(t, 0.45));
    const blastAlpha = Math.max(0, 1 - Math.pow(t, 1.8));
    const grad = ctx.createRadialGradient(originPos.x, originPos.y, blastRadius * 0.05, originPos.x, originPos.y, blastRadius);
    grad.addColorStop(0, `rgba(255, 255, 255, ${blastAlpha})`);
    grad.addColorStop(0.25, `rgba(255, 60, 40, ${blastAlpha * 0.95})`);
    grad.addColorStop(0.6, `rgba(220, 0, 20, ${blastAlpha * 0.85})`);
    grad.addColorStop(1, "rgba(120, 0, 0, 0)");

    ctx.save();
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(originPos.x, originPos.y, blastRadius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 紅色衝擊波光環
    for (let i = rings.length - 1; i >= 0; i--) {
      const ring = rings[i];
      ring.radius += ring.speed;
      ring.alpha -= 0.015;
      if (ring.alpha <= 0) {
        rings.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.beginPath();
      ctx.arc(originPos.x, originPos.y, ring.radius, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(255, 30, 50, ${ring.alpha})`;
      ctx.lineWidth = ring.lineWidth;
      ctx.shadowColor = "#ff0022";
      ctx.shadowBlur = 30;
      ctx.stroke();
      ctx.restore();
    }

    // 紅色爆炸火花粒子
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.97;
      p.vy *= 0.97;
      p.alpha -= p.decay;
      if (p.alpha <= 0) {
        particles.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.shadowColor = "#ff0022";
      ctx.shadowBlur = 18;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    if (elapsed < duration) {
      requestAnimationFrame(frame);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (actor) actor.style.display = "";
      overlay.hidden = true;
      overlay.setAttribute("hidden", "");
      overlay.style.display = "none";
      if (lockdownOverlay) {
        lockdownOverlay.hidden = true;
        lockdownOverlay.setAttribute("hidden", "");
      }
      document.querySelectorAll("button").forEach((btn) => (btn.disabled = false));
      if (onFinish) onFinish();
    }
  }

  requestAnimationFrame(frame);
}

function playHuangDiGayFlyingAnimation(isOpponent, onFinish) {
  const overlay = document.querySelector("#duduTrainOverlay");
  const canvas = document.querySelector("#duduTrainCanvas");
  const actor = document.querySelector("#duduTrainActor");
  const impactFlash = document.querySelector("#duduTrainImpactFlash");
  const lockdownOverlay = document.querySelector("#inputLockdownOverlay");
  if (actor) actor.style.display = "none";

  if (lockdownOverlay) {
    lockdownOverlay.hidden = false;
    lockdownOverlay.removeAttribute("hidden");
  }
  document.querySelectorAll("button").forEach((btn) => (btn.disabled = true));

  if (!overlay || !canvas) {
    if (lockdownOverlay) {
      lockdownOverlay.hidden = true;
      lockdownOverlay.setAttribute("hidden", "");
    }
    if (onFinish) onFinish();
    return;
  }

  overlay.hidden = false;
  overlay.removeAttribute("hidden");
  overlay.style.display = "block";
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const ctx = canvas.getContext("2d");

  const playerCardPanel = document.querySelector("#cardPanel") || document.querySelector("#playerCardPanel");
  const opponentCardPanel = document.querySelector("#opponentCardPanel");

  let playerPos = { x: window.innerWidth * 0.35, y: window.innerHeight * 0.72 };
  let oppPos = { x: window.innerWidth * 0.5, y: window.innerHeight * 0.28 };
  if (playerCardPanel) {
    const r = playerCardPanel.getBoundingClientRect();
    if (r.width > 0 && r.height > 0) playerPos = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  }
  if (opponentCardPanel) {
    const r = opponentCardPanel.getBoundingClientRect();
    if (r.width > 0 && r.height > 0) oppPos = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  }

  const startPos = isOpponent ? oppPos : playerPos;
  const targetPos = isOpponent ? playerPos : oppPos;
  const imageSrcs = ["AW-PP.jpg", "HErection.jpg", "M249.jpg", "Beehive.jpg"];
  const loadedImages = imageSrcs.map((src) => {
    const img = new Image();
    img.src = src;
    return img;
  });

  const flyDuration = 1400;
  const explodeDuration = 950;
  const startTime = performance.now();
  const particles = [];
  const rings = [];
  let exploded = false;

  const spawnYellowExplosion = (cx, cy) => {
    const yellowColors = ["#fff700", "#ffd700", "#ffea00", "#ffb300", "#ffffff", "#ffe066"];
    for (let i = 0; i < 120; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = Math.random() * 14 + 3;
      particles.push({
        x: cx,
        y: cy,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        radius: Math.random() * 9 + 3,
        color: yellowColors[Math.floor(Math.random() * yellowColors.length)],
        alpha: 1,
        decay: Math.random() * 0.018 + 0.012,
      });
    }
    for (let r = 0; r < 4; r++) {
      rings.push({
        x: cx,
        y: cy,
        radius: 15 + r * 20,
        maxRadius: 280 + r * 70,
        alpha: 1,
        lineWidth: 10 - r * 2,
      });
    }
    if (impactFlash) {
      impactFlash.style.background = "radial-gradient(circle, rgba(255,245,100,0.95) 0%, rgba(255,200,0,0.7) 55%, transparent 100%)";
      impactFlash.style.opacity = "1";
      setTimeout(() => {
        impactFlash.style.opacity = "0";
      }, 320);
    }
    if (typeof triggerScreenShake === "function") triggerScreenShake();
  };

  function frame(now) {
    const elapsed = now - startTime;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (elapsed < flyDuration) {
      const t = elapsed / flyDuration;
      const ease = 1 - Math.pow(1 - t, 2);
      loadedImages.forEach((img, idx) => {
        const offsetAngle = (idx - 1.5) * 0.45;
        const arc = Math.sin(t * Math.PI) * 95 * (idx % 2 === 0 ? 1 : -1);
        const cx = startPos.x + (targetPos.x - startPos.x) * ease + Math.cos(offsetAngle) * arc;
        const cy = startPos.y + (targetPos.y - startPos.y) * ease + Math.sin(offsetAngle) * arc;
        const rot = t * Math.PI * 6 * (idx % 2 === 0 ? 1 : -1);

        // 金黃色拖尾粒子
        particles.push({
          x: cx + (Math.random() - 0.5) * 16,
          y: cy + (Math.random() - 0.5) * 16,
          vx: (Math.random() - 0.5) * 2,
          vy: (Math.random() - 0.5) * 2,
          radius: Math.random() * 5 + 2,
          color: Math.random() < 0.5 ? "#ffd700" : "#fff700",
          alpha: 0.9,
          decay: 0.035,
        });

        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(rot);
        const size = 84;
        ctx.shadowColor = "#ffd700";
        ctx.shadowBlur = 18;
        if (img.complete && img.naturalWidth > 0) {
          ctx.drawImage(img, -size / 2, -size / 2, size, size);
        } else {
          ctx.fillStyle = "#ffd700";
          ctx.fillRect(-size / 2, -size / 2, size, size);
        }
        ctx.restore();
      });
    } else if (!exploded) {
      exploded = true;
      spawnYellowExplosion(targetPos.x, targetPos.y);
    }

    // 繪製黃色華麗爆炸光環
    for (let i = rings.length - 1; i >= 0; i--) {
      const ring = rings[i];
      ring.radius += 11;
      ring.alpha -= 0.025;
      if (ring.alpha <= 0) {
        rings.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.beginPath();
      ctx.arc(ring.x, ring.y, ring.radius, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(255, 225, 0, ${ring.alpha})`;
      ctx.lineWidth = ring.lineWidth;
      ctx.shadowColor = "#ffd700";
      ctx.shadowBlur = 24;
      ctx.stroke();
      ctx.restore();
    }

    // 繪製黃色爆炸粒子
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.96;
      p.vy *= 0.96;
      p.alpha -= p.decay;
      if (p.alpha <= 0) {
        particles.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.shadowColor = "#ffd700";
      ctx.shadowBlur = 14;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    if (elapsed < flyDuration + explodeDuration) {
      requestAnimationFrame(frame);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (actor) actor.style.display = "";
      overlay.hidden = true;
      overlay.setAttribute("hidden", "");
      overlay.style.display = "none";
      if (lockdownOverlay) {
        lockdownOverlay.hidden = true;
        lockdownOverlay.setAttribute("hidden", "");
      }
      document.querySelectorAll("button").forEach((btn) => (btn.disabled = false));
      if (onFinish) onFinish();
    }
  }

  requestAnimationFrame(frame);
}

function playDuduTrainFlyingAnimation(isOpponent, onFinish) {
  const overlay = document.querySelector("#duduTrainOverlay");
  const canvas = document.querySelector("#duduTrainCanvas");
  const actor = document.querySelector("#duduTrainActor");
  const impactFlash = document.querySelector("#duduTrainImpactFlash");
  const lockdownOverlay = document.querySelector("#inputLockdownOverlay");

  if (lockdownOverlay) {
    lockdownOverlay.hidden = false;
    lockdownOverlay.removeAttribute("hidden");
  }
  document.querySelectorAll("button").forEach((btn) => (btn.disabled = true));

  if (!overlay || !canvas || !actor) {
    if (lockdownOverlay) {
      lockdownOverlay.hidden = true;
      lockdownOverlay.setAttribute("hidden", "");
    }
    if (onFinish) onFinish();
    return;
  }

  overlay.hidden = false;
  overlay.removeAttribute("hidden");
  overlay.style.display = "block";
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const ctx = canvas.getContext("2d");

  // 計算我方與對方戰鬥牌中心坐標
  const playerCardPanel = document.querySelector("#cardPanel") || document.querySelector("#playerCardPanel");
  const opponentCardPanel = document.querySelector("#opponentCardPanel");

  let playerPos = { x: window.innerWidth * 0.35, y: window.innerHeight * 0.72 };
  let oppPos = { x: window.innerWidth * 0.5, y: window.innerHeight * 0.28 };

  if (playerCardPanel) {
    const r = playerCardPanel.getBoundingClientRect();
    if (r.width > 0 && r.height > 0) {
      playerPos = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    }
  }
  if (opponentCardPanel) {
    const r = opponentCardPanel.getBoundingClientRect();
    if (r.width > 0 && r.height > 0) {
      oppPos = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    }
  }

  const startPos = isOpponent ? oppPos : playerPos;
  const targetPos = isOpponent ? playerPos : oppPos;
  const targetEl = isOpponent ? playerCardPanel : opponentCardPanel;

  const dx = targetPos.x - startPos.x;
  const dy = targetPos.y - startPos.y;
  const angleRad = Math.atan2(dy, dx);
  const angleDeg = (angleRad * 180) / Math.PI;

  const duration = 1650; // 1.65 秒超華麗飛馳
  const startTime = performance.now();
  let animId = null;

  const particles = [];
  const rings = [];

  const spawnTrailParticles = (x, y) => {
    const colors = ["#ffd700", "#ffffff", "#00ff66", "#00ffff", "#ffea00", "#00e5ff"];
    for (let i = 0; i < 5; i++) {
      const pColor = colors[Math.floor(Math.random() * colors.length)];
      const trailAngle = angleRad + Math.PI + (Math.random() - 0.5) * 0.7;
      const speed = Math.random() * 5 + 2.5;
      particles.push({
        x: x + (Math.random() - 0.5) * 20,
        y: y + (Math.random() - 0.5) * 20,
        vx: Math.cos(trailAngle) * speed + (Math.random() - 0.5),
        vy: Math.sin(trailAngle) * speed + (Math.random() - 0.5),
        radius: Math.random() * 5 + 2.5,
        color: pColor,
        alpha: 1,
        decay: Math.random() * 0.02 + 0.015,
        isStar: Math.random() < 0.4,
      });
    }

    if (Math.random() < 0.3) {
      rings.push({
        x,
        y,
        radius: 10,
        color: Math.random() < 0.5 ? "#00ffff" : "#00ff66",
        alpha: 0.95,
      });
    }
  };

  const render = (now) => {
    const elapsed = now - startTime;
    const progress = Math.min(1, elapsed / duration);

    // 平滑加速衝刺曲線 (Ease In Quad -> Expo)
    const easeProgress = progress < 0.3
      ? (progress / 0.3) * (progress / 0.3) * 0.2
      : 0.2 + ((progress - 0.3) / 0.7) * 0.8;

    const currentX = startPos.x + dx * easeProgress;
    const currentY = startPos.y + dy * easeProgress;

    const trainScale = 1.35 + easeProgress * 0.45;
    actor.style.display = "flex";
    actor.style.left = `${currentX}px`;
    actor.style.top = `${currentY}px`;
    actor.style.transform = `translate(-50%, -50%) rotate(${angleDeg}deg) scale(${trainScale})`;

    spawnTrailParticles(currentX, currentY);

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    rings.forEach((r, idx) => {
      ctx.save();
      ctx.beginPath();
      ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
      ctx.strokeStyle = r.color;
      ctx.lineWidth = 3;
      ctx.globalAlpha = Math.max(0, r.alpha);
      ctx.stroke();
      ctx.restore();

      r.radius += 2.2;
      r.alpha -= 0.04;
      if (r.alpha <= 0) rings.splice(idx, 1);
    });

    particles.forEach((p, idx) => {
      ctx.save();
      ctx.fillStyle = p.color;
      ctx.globalAlpha = Math.max(0, p.alpha);

      if (p.isStar) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * 1.3, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * p.alpha, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      p.x += p.vx;
      p.y += p.vy;
      p.alpha -= p.decay;
      if (p.alpha <= 0) particles.splice(idx, 1);
    });

    if (progress < 1) {
      animId = requestAnimationFrame(render);
    } else {
      if (animId) cancelAnimationFrame(animId);

      actor.style.display = "none";

      if (impactFlash) {
        impactFlash.style.opacity = "1";
        setTimeout(() => {
          if (impactFlash) impactFlash.style.opacity = "0";
        }, 180);
      }

      triggerScreenShake();

      if (targetEl) {
        targetEl.classList.add("card-slammed-by-train");
        setTimeout(() => {
          targetEl.classList.remove("card-slammed-by-train");
        }, 900);
      }

      const burstColors = ["#ffd700", "#00ff00", "#00ffff", "#ffffff", "#ffea00", "#39ff14"];
      for (let i = 0; i < 220; i++) {
        const bColor = burstColors[Math.floor(Math.random() * burstColors.length)];
        const bSpeed = Math.random() * 22 + 5;
        const bAngle = Math.random() * Math.PI * 2;
        particles.push({
          x: targetPos.x,
          y: targetPos.y,
          vx: Math.cos(bAngle) * bSpeed,
          vy: Math.sin(bAngle) * bSpeed,
          radius: Math.random() * 12 + 4,
          color: bColor,
          alpha: 1,
          decay: Math.random() * 0.014 + 0.01,
          isStar: Math.random() < 0.4,
        });
      }

      const postStart = performance.now();
      const renderPostExplosion = (postNow) => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach((p, idx) => {
          ctx.save();
          ctx.fillStyle = p.color;
          ctx.globalAlpha = Math.max(0, p.alpha);
          if (p.isStar) {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius * 1.3 * p.alpha, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius * p.alpha, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();

          p.x += p.vx;
          p.y += p.vy;
          p.vx *= 0.96;
          p.vy *= 0.96;
          p.alpha -= p.decay;
          if (p.alpha <= 0) particles.splice(idx, 1);
        });

        if (postNow - postStart < 450) {
          requestAnimationFrame(renderPostExplosion);
        } else {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          overlay.hidden = true;
          overlay.setAttribute("hidden", "");
          if (lockdownOverlay) {
            lockdownOverlay.hidden = true;
            lockdownOverlay.setAttribute("hidden", "");
          }
          if (onFinish) onFinish();
        }
      };

      requestAnimationFrame(renderPostExplosion);
    }
  };

  animId = requestAnimationFrame(render);
}

// 三方勢力（正面與背面）招式對應三大原牌神級特效分發器：
// 1. DRIVE / 超級自爆 -> Driver團合體超華麗紅色爆炎自爆特效
// 2. 嘟嘟火車 / 嘟吧嘟 -> 嘟嘟團合體時空特快列車飛馳衝擊特效
// 3. CS2猥褻彈道 / 三角重干爆之切 -> 黃楷程X大迪克XGay隊友 武器飛轉黃色華麗爆炸特效
function playSanfangMoveAnimation(selectedMove, isOpponent, onFinish) {
  const mName = (selectedMove && selectedMove.name) || "";
  const mKey = (selectedMove && selectedMove.key) || "";

  const isDudu = mName.includes("嘟嘟") || mName.includes("火車") || mName.includes("嘟吧嘟") || mKey === "嘟嘟" || mKey === "F";
  const isCs2 = mName.includes("CS2") || mName.includes("猥褻") || mName.includes("彈道") || mName.includes("四連裝") || mName.includes("三角重干爆之切") || mName.includes("干爆") || mKey === "CS2" || mKey === "G";

  if (isDudu) {
    playDuduTrainFlyingAnimation(isOpponent, onFinish);
  } else if (isCs2) {
    playHuangDiGayFlyingAnimation(isOpponent, onFinish);
  } else {
    playDriverRedExplosionAnimation(isOpponent, onFinish);
  }
}

// 將對手（電腦）的招式順序隨機洗牌打亂
function scrambleOpponentMoves() {
  opponentMovesScrambled = true;
  if (Array.isArray(opponentMoves) && opponentMoves.length > 1) {
    for (let i = opponentMoves.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [opponentMoves[i], opponentMoves[j]] = [opponentMoves[j], opponentMoves[i]];
    }
  }
  renderOpponentMoves();
}

function startBattleSession() {
  clearAllBattleEffects(); // 重新開始一局後所有視覺與干擾效果解除
  cards = loadCustomCards(); // 確保每次開局載入最新卡牌設定
  gameOver = false;
  energy = 0;
  opponentEnergy = 0;
  playerHandCards = [];
  opponentHandCards = [];
  opponentMoves = [];
  playerMoves = [];
  activePlayerCard = null;
  opponentActiveCard = null;
  playerHP = 0;
  opponentHP = 0;
  playerMaxHP = 0;
  opponentMaxHP = 0;
  playerStackedCard = null;
  playerStackedHP = 0;
  playerStackedMaxHP = 0;
  opponentStackedCard = null;
  opponentStackedHP = 0;
  opponentStackedMaxHP = 0;
  starter = "player";
  currentTurn = "player";
  isWaitingForLowerTierFirstAttack = false;
  playerStatus = { defense: 0, damageHalf: false, stunned: false };
  opponentStatus = { defense: 0, damageHalf: false, stunned: false };
  playerCardDamageMult = 1;
  opponentCardDamageMult = 1;
  playerGlobalDamageMult = 1;
  opponentGlobalDamageMult = 1;
  playerGeilaoApproached = false;
  opponentGeilaoApproached = false;
  playerDiFlashActive = false;
  opponentDiFlashActive = false;

  if (energyFill) energyFill.style.width = "0%";
  if (energyValue) energyValue.textContent = "0%";
  if (opponentEnergyFill) opponentEnergyFill.style.width = "0%";
  if (opponentEnergyValue) opponentEnergyValue.textContent = "0%";

  if (battleResultModal) {
    battleResultModal.hidden = true;
    battleResultModal.setAttribute("hidden", "");
  }

  if (domainSelectModal) {
    domainSelectModal.hidden = true;
    domainSelectModal.setAttribute("hidden", "");
  }
  pendingDomainMove = null;

  if (drawButton) {
    drawButton.textContent = "抽牌";
    drawButton.disabled = false;
  }
  if (redrawButton) {
    redrawButton.hidden = true;
    redrawButton.setAttribute("hidden", "");
  }

  updateTurnBadge("準備抽牌與出牌");
  renderHand();
  renderOpponentHand();
  updateFieldDisplay();
}

function dealCards(isRedraw = false) {
  clearAllBattleEffects(); // 發牌開始新局時清除所有殘留干擾效果

  let availablePool = cards.map((c) => JSON.parse(JSON.stringify(c)));
  if (activePlayerCard || opponentActiveCard) {
    const activeNames = [
      activePlayerCard ? activePlayerCard.name : null,
      playerStackedCard ? playerStackedCard.name : null,
      opponentActiveCard ? opponentActiveCard.name : null,
      opponentStackedCard ? opponentStackedCard.name : null,
    ].filter(Boolean);
    availablePool = availablePool.filter((c) => !activeNames.includes(c.name));
  }

  const pool = availablePool.sort(() => Math.random() - 0.5);
  let discardedCardName = "";
  if (pool.length % 2 !== 0 && pool.length > 0) {
    const removed = pool.pop(); // 奇數時選一張不發
    discardedCardName = removed.name;
  }

  const half = Math.floor(pool.length / 2);
  playerHandCards = pool.slice(0, half);
  opponentHandCards = pool.slice(half);

  renderHand();
  renderOpponentHand();
  updateDeckCounts();
  updateBattleCardsVisual();

  if (isRedraw) {
    triggerScreenShake();
    updateTurnBadge(`🔄【重抽成功】手牌已重新洗牌發放（雙方手牌各 ${half} 張${discardedCardName ? `，【${discardedCardName}】本局輪空` : ""}）！可無限次重抽，滿意後點選卡牌上場！`);
  } else {
    if (!activePlayerCard) {
      const discardNotice = discardedCardName ? `（牌庫總數為奇數，【${discardedCardName}】本局輪空不發）` : "";
      updateTurnBadge(`所有卡牌已全數發完（雙方手牌各 ${half} 張${discardNotice}），請點選下方卡牌上場！若想更換手牌可點擊【重抽】！`);
    }
  }
}

if (drawButton) {
  drawButton.addEventListener("click", () => {
    dealCards(false);
    drawButton.textContent = "已發牌";
    drawButton.disabled = true;
    if (redrawButton) {
      redrawButton.hidden = false;
      redrawButton.removeAttribute("hidden");
      redrawButton.disabled = false;
    }
  });
}

if (redrawButton) {
  redrawButton.addEventListener("click", () => {
    dealCards(true);
  });
}

function updateDeckCounts() {
  const pCount = document.querySelector("#playerDeckCount");
  const oCount = document.querySelector("#opponentDeckCount");
  if (pCount) pCount.textContent = `(${playerHandCards.length} 張未上場)`;
  if (oCount) oCount.textContent = `(${opponentHandCards.length} 張未上場)`;
}

function renderHand() {
  if (!playerHand) return;
  playerHand.innerHTML = "";

  if (playerHandCards.length === 0) {
    playerHand.appendChild(emptyHandSlot);
    return;
  }

  playerHandCards.forEach((card, index) => {
    const button = document.createElement("button");
    button.className = "hand-card";
    button.type = "button";
    const canPlay = !activePlayerCard || playerHP <= 0;
    button.innerHTML = `${card.name}<span>血量 ${card.health}</span>${canPlay ? '<span style="color:#ffe28a;">[點擊派上戰場]</span>' : '<span style="color:#aaa;">[備戰中]</span>'}`;
    button.addEventListener("click", () => playCard(index));
    playerHand.appendChild(button);
  });
  updateDeckCounts();
  updateBattleCardsVisual();
}

function renderOpponentHand() {
  const opponentHand = document.querySelector("#opponentHand");
  if (!opponentHand) return;
  opponentHand.innerHTML = "";

  if (opponentHandCards.length === 0) {
    opponentHand.innerHTML = `<div class="empty-slot" id="opponentEmptyHandSlot">對手手牌已空</div>`;
    return;
  }

  opponentHandCards.forEach((card) => {
    const cardDiv = document.createElement("div");
    cardDiv.className = "hand-card";
    cardDiv.style.opacity = "0.85";
    cardDiv.style.filter = "brightness(0.75)";
    cardDiv.style.cursor = "default";
    cardDiv.innerHTML = `${card.name}<span>血量 ${card.health}</span><span style="color:#ccc;">[敵方備戰]</span>`;
    opponentHand.appendChild(cardDiv);
  });
  updateDeckCounts();
}

function playCard(index) {
  if (gameOver) return;

  const card = playerHandCards[index];
  if (!card) return;

  // 如果當前已有存活卡牌，支援更換卡牌上陣（原卡牌收回手牌備戰）
  if (activePlayerCard && playerHP > 0) {
    activePlayerCard.health = String(playerHP);
    const oldCard = activePlayerCard;
    playerHandCards.splice(index, 1);
    playerHandCards.push(oldCard);
    updateTurnBadge(`🔄 更換卡牌！【${oldCard.name}】退回備戰，【${card.name}】上陣！`);
  } else {
    playerHandCards.splice(index, 1);
    updateTurnBadge(`⚔️ 【${card.name}】已派上戰場！`);
  }

  activePlayerCard = card;
  const healthStr = String(card.health || "10000").replace(/,/g, "");
  playerMaxHP = healthStr.includes("無限") ? 999999999 : (parseInt(healthStr) || 10000);
  playerHP = playerMaxHP;
  playerStatus = { defense: 0, damageHalf: false, stunned: false };
  playerCardDamageMult = 1;
  playerGeilaoApproached = false;

  // 更新我方戰鬥牌面板資訊
  const nameEl = document.querySelector("#cardName");
  if (nameEl) nameEl.textContent = card.name;
  const dikraEl = document.querySelector("#cardDikra");
  if (dikraEl) dikraEl.textContent = card.dikra;
  const chakraEl = document.querySelector("#cardChakra");
  if (chakraEl) {
    chakraEl.textContent = card.chakra;
    if (chakraEl.parentElement) {
      chakraEl.parentElement.style.display = (card.hideChakra || (card.name && card.name.includes("Gay隊友") && !card.name.includes("X"))) ? "none" : "";
    }
  }
  const defEl = document.querySelector("#cardDefense");
  if (defEl) defEl.textContent = playerStatus.defense;
  const hpEl = document.querySelector("#cardHealth");
  if (hpEl) hpEl.textContent = playerHP;
  const passiveEl = document.querySelector("#cardPassive");
  if (passiveEl) passiveEl.textContent = card.passive || "";

  const cardPanelEl = document.querySelector("#cardPanel");
  if (cardPanelEl) {
    cardPanelEl.classList.remove("dead");
    cardPanelEl.hidden = false;
    cardPanelEl.removeAttribute("hidden");
    cardPanelEl.style.display = "";
  }
  if (emptyFieldSlot) {
    emptyFieldSlot.hidden = true;
    emptyFieldSlot.setAttribute("hidden", "");
    emptyFieldSlot.style.display = "none";
  }

  const energyMeter = document.querySelector("#energyMeter");
  const hasEnergy = card.hasEnergyMeter || (card.moves && card.moves.some(m => m.specialMechanic && m.specialMechanic.includes("噁心能量條")));
  if (energyMeter) {
    if (hasEnergy) {
      energyMeter.hidden = false;
      energyMeter.removeAttribute("hidden");
      energyMeter.style.display = "";
    } else {
      energyMeter.hidden = true;
      energyMeter.setAttribute("hidden", "");
      energyMeter.style.display = "none";
    }
  }

  energy = 0;
  if (energyFill) energyFill.style.width = "0%";
  if (energyValue) energyValue.textContent = "0%";
  playerMoves = createBattleMoves(card);

  // 如果對手場上沒有活著的卡牌，對手也出一張牌
  if (!opponentActiveCard || opponentHP <= 0) {
    playOpponentNextCard();
  }

  renderHand();
  updateFieldStatusTags();

  // 優先檢查階位禮讓規則：若我方階位高於對手，先鎖定回合並讓對手先攻！
  if (checkAndEnforceComboCardTurnOrder()) {
    return;
  }

  renderMoves();

  // 若回合處於玩家回合，提示玩家
  if (currentTurn === "player") {
    updateTurnBadge("我方回合：請選擇技能出招");
  } else {
    updateTurnBadge("對手回合思考中...");
    setTimeout(opponentTurn, 1000);
  }
}

// 判定是否為合體牌或超階牌（Driver團合體、嘟嘟團合體、黃楷程X大迪克XGay隊友、三方勢力等）
function isComboCard(card) {
  if (!card || !card.name) return false;
  return (
    card.name.includes("合體") ||
    card.name.includes("三方勢力") ||
    card.name.includes("黃楷程X大迪克XGay隊友") ||
    card.name.includes("CS2猥褻團") ||
    Boolean(card.hasDuduLayout) ||
    Boolean(card.hasDuduBackLayout) ||
    Boolean(card.hasPosterArt) ||
    Array.isArray(card.members)
  );
}

// 判定卡牌位階：
// 0: 普通個體牌
// 1: 普通合體牌（正面形態，如嘟嘟團合體正面、Driver團合體正面、黃楷程X大迪克XGay隊友正面）
// 2: 超階牌（三方勢力正面：高於普通合體牌，絕不進入剪刀石頭布；低於覺醒合體牌）
// 3: 覺醒合體牌（普通合體牌背面形態，如嘟嘟火車、Driver自爆、CS2猥褻團）
// 4: 終極超階牌（三方勢力背面形態：集三大合體牌之大成，凌駕於所有覺醒合體牌之上！）
function getCardTier(card) {
  if (!card || !card.name) return 0;
  // 4: 終極超階牌（三方勢力背面）
  const isSanfangBack = (card.name.includes("三方勢力") && card.name.includes("背面")) || Boolean(card.hasSanfangBackLayout);
  if (isSanfangBack) {
    return 4;
  }
  const isBack = card.name.includes("背面") || card.name.includes("CS2猥褻團") || card.isFullyInvincible || Boolean(card.hasDuduBackLayout);
  if (isBack && isComboCard(card)) {
    return 3;
  }
  if (card.name.includes("三方勢力")) {
    return 2;
  }
  if (isComboCard(card)) {
    return 1;
  }
  return 0;
}

// 階位禮讓規則：階位較高的卡牌必須先禮讓階位較低的卡牌先攻發招！
function checkAndEnforceComboCardTurnOrder() {
  if (!activePlayerCard || !opponentActiveCard || gameOver) return false;
  const playerTier = getCardTier(activePlayerCard);
  const oppTier = getCardTier(opponentActiveCard);

  const tierNames = {
    0: "普通個體牌",
    1: "普通合體牌",
    2: "超階牌",
    3: "覺醒合體牌",
    4: "終極超階牌",
  };

  // Tier 4（三方勢力背面）至高神權：不用讓對方先出招，直接掌控先攻！
  if (playerTier === 4 && oppTier !== 4) {
    starter = "player";
    currentTurn = "player";
    isWaitingForLowerTierFirstAttack = false;
    updateTurnBadge(`🌌👑💥【Tier 4 終極超階牌】三方勢力(背面) 威臨全場！【打不死・直接獲勝】！不用讓對方先出招，由我方直接掌控先攻！請選擇技能出招`);
    renderMoves();
    renderOpponentMoves();
    updateBattleCardsVisual();
    return false;
  }
  if (oppTier === 4 && playerTier !== 4) {
    starter = "opponent";
    currentTurn = "opponent";
    isWaitingForLowerTierFirstAttack = false;
    updateTurnBadge(`🌌👑💥【Tier 4 終極超階牌】對手三方勢力(背面) 威臨全場！不用禮讓，由對手直接先攻！`);
    renderMoves();
    renderOpponentMoves();
    updateBattleCardsVisual();
    setTimeout(opponentTurn, 1000);
    return true;
  }

  if (playerTier > oppTier) {
    // 我方階位較高，對手階位較低 -> 我方必定先禮讓對手先攻發招！
    starter = "opponent";
    currentTurn = "opponent";
    isWaitingForLowerTierFirstAttack = true;
    updateTurnBadge(`⚔️【階位禮讓】我方【${activePlayerCard.name}】（${tierNames[playerTier]}）階位高於對手【${opponentActiveCard.name}】（${tierNames[oppTier]}）！依戰鬥法則，由階位較低者先攻發招！`);
    renderMoves();
    renderOpponentMoves();
    updateBattleCardsVisual();

    // 硬核封鎖：立即禁用我方所有招式按鈕，防止手速快搶先出招
    const moveButtons = document.querySelectorAll("#moveList .move-button");
    moveButtons.forEach((btn) => {
      btn.disabled = true;
      btn.classList.add("cooling");
    });

    setTimeout(opponentTurn, 1000);
    return true;
  } else if (playerTier < oppTier) {
    // 對手階位較高，我方階位較低 -> 對手必定先禮讓我方先攻發招！
    starter = "player";
    isWaitingForLowerTierFirstAttack = false; // 解除階位禮讓鎖定，對手低階位已完成先攻
  currentTurn = "player";
    isWaitingForLowerTierFirstAttack = false;
    updateTurnBadge(`⚔️【階位禮讓】對手【${opponentActiveCard.name}】（${tierNames[oppTier]}）階位高於我方【${activePlayerCard.name}】（${tierNames[playerTier]}）！依戰鬥法則，由階位較低的我方先攻發招！請選擇技能出招`);
    renderMoves();
    renderOpponentMoves();
    updateBattleCardsVisual();
    return true;
  }
  return false;
}

function playOpponentNextCard() {
  if (opponentHandCards.length === 0) {
    opponentActiveCard = null;
    return;
  }

  opponentActiveCard = opponentHandCards.shift();
  const oppHealthStr = String(opponentActiveCard.health || "10000").replace(/,/g, "");
  opponentMaxHP = oppHealthStr.includes("無限") ? 999999999 : (parseInt(oppHealthStr) || 10000);
  opponentHP = opponentMaxHP;
  opponentStatus = { defense: 0, damageHalf: false, stunned: false };
  opponentCardDamageMult = 1;
  opponentGeilaoApproached = false;

  const opponentCardPanel = document.querySelector("#opponentCardPanel");
  const opponentEmptyFieldSlot = document.querySelector("#opponentEmptyFieldSlot");

  if (opponentCardPanel) {
    opponentCardPanel.classList.remove("dead");
    opponentCardPanel.hidden = false;
    opponentCardPanel.removeAttribute("hidden");
    opponentCardPanel.style.display = "";
  }
  if (opponentEmptyFieldSlot) {
    opponentEmptyFieldSlot.hidden = true;
    opponentEmptyFieldSlot.setAttribute("hidden", "");
    opponentEmptyFieldSlot.style.display = "none";
  }

  const oppNameEl = document.querySelector("#opponentCardName");
  if (oppNameEl) oppNameEl.textContent = opponentActiveCard.name;
  const oppDikraEl = document.querySelector("#opponentDikra");
  if (oppDikraEl) oppDikraEl.textContent = opponentActiveCard.dikra;
  const oppChakraEl = document.querySelector("#opponentChakra");
  if (oppChakraEl) {
    oppChakraEl.textContent = opponentActiveCard.chakra;
    if (oppChakraEl.parentElement) {
      oppChakraEl.parentElement.style.display = (opponentActiveCard.hideChakra || (opponentActiveCard.name && opponentActiveCard.name.includes("Gay隊友") && !opponentActiveCard.name.includes("X"))) ? "none" : "";
    }
  }
  const oppDefEl = document.querySelector("#opponentDefense");
  if (oppDefEl) oppDefEl.textContent = opponentStatus.defense;
  const oppHpEl = document.querySelector("#opponentHealth");
  if (oppHpEl) oppHpEl.textContent = opponentHP;
  const oppPassiveEl = document.querySelector("#opponentPassive");
  if (oppPassiveEl) oppPassiveEl.textContent = opponentActiveCard.passive || "";

  // 對手卡牌若為雷切小弟弟或具備噁心能量條
  const oppHasEnergy = opponentActiveCard.hasEnergyMeter || (opponentActiveCard.moves && opponentActiveCard.moves.some(m => m.specialMechanic && m.specialMechanic.includes("噁心能量條")));
  if (opponentEnergyMeter) {
    if (oppHasEnergy) {
      opponentEnergyMeter.hidden = false;
      opponentEnergyMeter.removeAttribute("hidden");
      opponentEnergyMeter.style.display = "";
    } else {
      opponentEnergyMeter.hidden = true;
      opponentEnergyMeter.setAttribute("hidden", "");
      opponentEnergyMeter.style.display = "none";
    }
  }
  opponentEnergy = 0;
  if (opponentEnergyFill) opponentEnergyFill.style.width = "0%";
  if (opponentEnergyValue) opponentEnergyValue.textContent = "0%";

  opponentMoves = createBattleMoves(opponentActiveCard);
  renderOpponentMoves();
  renderOpponentHand();

  // 檢查是否有一方是合體牌、一方是個體牌：只要有合體牌在場，都是先讓個體牌發招！
  if (checkAndEnforceComboCardTurnOrder()) {
    return;
  }

  // 隨機決定先發（若尚未決定）
  if (!starter) {
    starter = Math.random() > 0.5 ? "player" : "opponent";
    currentTurn = starter;
  }
}

function updateFieldDisplay() {
  const opponentCardPanel = document.querySelector("#opponentCardPanel");
  const opponentEmptyFieldSlot = document.querySelector("#opponentEmptyFieldSlot");

  if (activePlayerCard) {
    if (cardPanel) {
      cardPanel.hidden = false;
      cardPanel.removeAttribute("hidden");
      cardPanel.style.display = "";
    }
    if (emptyFieldSlot) {
      emptyFieldSlot.hidden = true;
      emptyFieldSlot.setAttribute("hidden", "");
      emptyFieldSlot.style.display = "none";
    }
  } else {
    if (cardPanel) {
      cardPanel.hidden = true;
      cardPanel.setAttribute("hidden", "");
      cardPanel.style.display = "none";
    }
    if (emptyFieldSlot) {
      emptyFieldSlot.hidden = false;
      emptyFieldSlot.removeAttribute("hidden");
      emptyFieldSlot.style.display = "";
    }
  }

  if (opponentActiveCard) {
    if (opponentCardPanel) {
      opponentCardPanel.hidden = false;
      opponentCardPanel.removeAttribute("hidden");
      opponentCardPanel.style.display = "";
    }
    if (opponentEmptyFieldSlot) {
      opponentEmptyFieldSlot.hidden = true;
      opponentEmptyFieldSlot.setAttribute("hidden", "");
      opponentEmptyFieldSlot.style.display = "none";
    }
  } else {
    if (opponentCardPanel) {
      opponentCardPanel.hidden = true;
      opponentCardPanel.setAttribute("hidden", "");
      opponentCardPanel.style.display = "none";
    }
    if (opponentEmptyFieldSlot) {
      opponentEmptyFieldSlot.hidden = false;
      opponentEmptyFieldSlot.removeAttribute("hidden");
      opponentEmptyFieldSlot.style.display = "";
    }
  }

  updateBattleCardsVisual();
}

// 建立雙卡疊牌時的完整技能清單（同時提供前排與底層兩張卡牌的所有技能）
function createStackedBattleMoves(cardA, cardB) {
  const getShortName = (card) => {
    if (!card || !card.name) return "卡牌";
    if (card.name.includes("Driver") || card.name.includes("八塊腹肌")) return "團長";
    if (card.name.includes("陳豆豆")) return "豆豆";
    if (card.name.includes("林走狗")) return "走狗";
    if (card.name.includes("雷切")) return "雷切";
    if (card.name.includes("給佬") || card.name.includes("姜敦硯")) return "姜敦硯";
    return card.name.slice(0, 3);
  };

  const nameA = getShortName(cardA);
  const nameB = getShortName(cardB);

  const movesA = createBattleMoves(cardA).map((m) => ({
    ...m,
    ownerCard: cardA,
    ownerLabel: nameA,
    cardIndex: 1,
  }));

  const movesB = createBattleMoves(cardB).map((m) => ({
    ...m,
    ownerCard: cardB,
    ownerLabel: nameB,
    cardIndex: 2,
  }));

  return [...movesA, ...movesB];
}

// 我方戰鬥牌切換前排主位與副位位置
function swapPlayerStack() {
  if (!playerStackedCard || !activePlayerCard) return;
  const tempCard = activePlayerCard;
  const tempHP = playerHP;
  const tempMaxHP = playerMaxHP;

  activePlayerCard = playerStackedCard;
  playerHP = playerStackedHP;
  playerMaxHP = playerStackedMaxHP;

  playerStackedCard = tempCard;
  playerStackedHP = tempHP;
  playerStackedMaxHP = tempMaxHP;

  // 切換行動狀態
  const tempActed = playerDualActions.card1Done;
  playerDualActions.card1Done = playerDualActions.card2Done;
  playerDualActions.card2Done = tempActed;

  playerMoves = createStackedBattleMoves(activePlayerCard, playerStackedCard);

  updateBattleCardsVisual();
  renderMoves();
  triggerScreenShake();
  updateTurnBadge(`🔄 戰鬥牌位置交換！【${activePlayerCard.name}】居於前排，【${playerStackedCard.name}】居於副位！`);
}

// 檢查是否集齊 Driver 團四位全員 (八塊腹肌Driver團團長、陳豆豆、林走狗、給佬+姜敦硯)
function checkDriverComboMembers(handCards) {
  const cards = [
    ...(Array.isArray(handCards) ? handCards : []),
    playerStackedCard,
  ].filter(Boolean);

  // 1. 八塊腹肌Driver團團長（嚴格排除 Driver團合體 本身，必須持有團長本人！）
  const hasDriver = cards.some(
    (c) =>
      c &&
      c.name &&
      (c.name.includes("八塊腹肌") || c.name.includes("團長")) &&
      !c.name.includes("合體")
  );

  // 2. 陳豆豆
  const hasChen = cards.some((c) => c && c.name && c.name.includes("陳豆豆"));

  // 3. 林走狗
  const hasLin = cards.some((c) => c && c.name && (c.name.includes("林走狗") || c.name.includes("林狗")));

  // 4. 給佬+姜敦硯
  const hasJiang = cards.some((c) => c && c.name && (c.name.includes("姜敦硯") || c.name.includes("姜敦驗") || c.name.includes("給佬")));

  const missing = [];
  if (!hasDriver) missing.push("八塊腹肌Driver團團長");
  if (!hasChen) missing.push("陳豆豆");
  if (!hasLin) missing.push("林走狗");
  if (!hasJiang) missing.push("給佬+姜敦硯");

  return {
    canFlip: missing.length === 0,
    missing,
  };
}

// 檢查是否集齊嘟嘟團四位成員 (雷切小弟弟、子均大爺、盧三角、棒球小王子)
function checkDuduComboMembers(handCards) {
  const cards = [
    ...(Array.isArray(handCards) ? handCards : []),
    playerStackedCard,
  ].filter(Boolean);

  // 1. 雷切小弟弟
  const hasRaiche = cards.some(
    (c) => c && c.name && c.name.includes("雷切小弟弟") && !c.name.includes("嘟嘟")
  );

  // 2. 子均大爺
  const hasZijun = cards.some(
    (c) =>
      c &&
      c.name &&
      (c.name.includes("子均大爺") || c.name.includes("陳子均") || c.name.includes("子均")) &&
      !c.name.includes("嘟嘟")
  );

  // 3. 盧三角
  const hasLu = cards.some(
    (c) =>
      c &&
      c.name &&
      (c.name.includes("盧三角") || c.name.includes("盧柏睿") || c.name.includes("三角")) &&
      !c.name.includes("嘟嘟")
  );

  // 4. 棒球小王子
  const hasBaseball = cards.some(
    (c) =>
      c &&
      c.name &&
      (c.name.includes("棒球小王子") || c.name.includes("棒球")) &&
      !c.name.includes("嘟嘟")
  );

  const missing = [];
  if (!hasRaiche) missing.push("雷切小弟弟");
  if (!hasZijun) missing.push("子均大爺");
  if (!hasLu) missing.push("盧三角");
  if (!hasBaseball) missing.push("棒球小王子");

  return {
    canFlip: missing.length === 0,
    missing,
  };
}

// 檢查手牌是否集齊「黃楷程X大迪克XGay隊友」翻面所需的三位成員
function checkHuangDiGayComboMembers(hand) {
  const safeHand = Array.isArray(hand) ? hand : [];
  const hasHuang = safeHand.some((c) => c && c.name && c.name.includes("黃楷程") && !c.name.includes("X"));
  const hasDi = safeHand.some((c) => c && c.name && c.name.includes("大迪克") && !c.name.includes("X"));
  const hasGay = safeHand.some((c) => c && c.name && (c.name.includes("Gay隊友") || c.name.includes("gay隊友")) && !c.name.includes("X"));

  const missing = [];
  if (!hasHuang) missing.push("黃楷程");
  if (!hasDi) missing.push("大迪克");
  if (!hasGay) missing.push("Gay隊友");

  return {
    canFlip: missing.length === 0,
    missing,
  };
}

// 檢查手牌（或堆疊牌）是否集齊三大合體牌（Driver團合體、嘟嘟團合體、黃楷程X大迪克XGay隊友）
function checkSanfangComboMembers(handCards) {
  const cards = [
    ...(Array.isArray(handCards) ? handCards : []),
    playerStackedCard,
  ].filter(Boolean);

  // 1. Driver 團合體
  const hasDriver = cards.some(
    (c) => c && c.name && c.name.includes("Driver") && c.name.includes("合體")
  );

  // 2. 嘟嘟團合體
  const hasDudu = cards.some(
    (c) => c && c.name && (c.name.includes("嘟嘟團合體") || (c.name.includes("嘟嘟") && c.name.includes("合體")))
  );

  // 3. 黃楷程X大迪克XGay隊友
  const hasHdg = cards.some(
    (c) =>
      c &&
      c.name &&
      (c.name.includes("黃楷程X大迪克XGay隊友") ||
        (c.name.includes("黃楷程") && c.name.includes("大迪克")))
  );

  const missing = [];
  if (!hasDriver) missing.push("Driver團合體");
  if (!hasDudu) missing.push("嘟嘟團合體");
  if (!hasHdg) missing.push("黃楷程X大迪克XGay隊友");

  return {
    canFlip: missing.length === 0,
    missing,
  };
}

// 雙面卡翻面切換
function flipActivePlayerCard() {
  if (!activePlayerCard || !activePlayerCard.backCard) return;

  const isDriverCard = activePlayerCard.name && activePlayerCard.name.includes("Driver");
  const isDuduCard = activePlayerCard.name && activePlayerCard.name.includes("嘟嘟團合體");
  const isHdgCard = activePlayerCard.name && activePlayerCard.name.includes("黃楷程X大迪克XGay隊友");
  const isSanfangCard = activePlayerCard.name && activePlayerCard.name.includes("三方勢力");
  const isCurrentlyFront = !activePlayerCard.name.includes("背面");

  // 若為 Driver 團合體 且準備從正面翻面至背面，必須集齊手牌所有 4 位團員！
  if (isDriverCard && isCurrentlyFront) {
    const check = checkDriverComboMembers(playerHandCards);
    if (!check.canFlip) {
      triggerScreenShake();
      updateTurnBadge(`🔒【無法翻面】合體牌翻面必須集齊所有團員（八塊腹肌Driver團團長、陳豆豆、林走狗、給佬+姜敦硯）！目前缺少：${check.missing.join("、")}！`);
      return;
    }
  }

  // 若為 嘟嘟團合體 且準備從正面翻面至背面，必須集滿「雷切小弟弟、子均大爺、盧三角、棒球小王子」！
  if (isDuduCard && isCurrentlyFront) {
    const check = checkDuduComboMembers(playerHandCards);
    if (!check.canFlip) {
      triggerScreenShake();
      updateTurnBadge(`🔒【無法翻面】嘟嘟團翻面必須集滿「雷切小弟弟、子均大爺、盧三角、棒球小王子」！目前缺少：${check.missing.join("、")}！`);
      return;
    }
  }

  // 若為 黃楷程X大迪克XGay隊友 且準備從正面翻面至背面，必須集滿「黃楷程、大迪克、Gay隊友」！
  if (isHdgCard && isCurrentlyFront) {
    const check = checkHuangDiGayComboMembers(playerHandCards);
    if (!check.canFlip) {
      triggerScreenShake();
      const missingText = check.missing.length <= 2
        ? `目前缺少：${check.missing.join("、")}！`
        : `目前缺少 ${check.missing.length} 人！`;
      updateTurnBadge(`🔒【無法翻面】黃楷程X大迪克XGay隊友翻面必須集滿「黃楷程、大迪克、Gay隊友」三張！${missingText}`);
      return;
    }
  }

  // 若為 三方勢力 且準備從正面翻面至背面，必須集滿三大合體牌！
  if (isSanfangCard && isCurrentlyFront) {
    const check = checkSanfangComboMembers(playerHandCards);
    if (!check.canFlip) {
      triggerScreenShake();
      const missingText = check.missing.length <= 2
        ? `目前缺少：${check.missing.join("、")}！`
        : `目前缺少全部 3 張合體牌！`;
      updateTurnBadge(`🔒【無法翻面】三方勢力翻面必須集滿三大合體牌（Driver團合體、嘟嘟團合體、黃楷程X大迪克XGay隊友）！${missingText}`);
      return;
    }
  }

  const oldCard = JSON.parse(JSON.stringify(activePlayerCard));
  const newFront = JSON.parse(JSON.stringify(activePlayerCard.backCard));

  delete oldCard.backCard;
  newFront.backCard = oldCard; // 形成循環關聯，可再次翻回
  activePlayerCard = newFront;

  // 若成功翻轉為背面形態
  if (isDriverCard && isCurrentlyFront) {
    activePlayerCard.isFullyInvincible = true;
    updateTurnBadge("👑🌟【最強團體 OP 奧義】Driver團所有團員全部集齊！成功翻面進化！進入【完全無敵狀態】！");
  } else if (isDriverCard && !isCurrentlyFront) {
    activePlayerCard.isFullyInvincible = false;
    updateTurnBadge("🔄 翻轉回正面基礎形態，解除完全無敵狀態。");
  } else if (isDuduCard && isCurrentlyFront) {
    updateTurnBadge("🚂🌟【究極嘟之力覺醒】集滿「雷切小弟弟、子均大爺、盧三角、棒球小王子」！嘟嘟團成功翻面！領域展開，嘟嘟火車！");
  } else if (isDuduCard && !isCurrentlyFront) {
    updateTurnBadge("🔄 嘟嘟團翻回正面基礎形態。");
  } else if (activePlayerCard.name && activePlayerCard.name.includes("大迪克") && isCurrentlyFront) {
    updateTurnBadge("⚡🌟【大迪克】覺醒翻面！顯現【迪克拉繼承者之力】！100%迪閃蓄勢待發！");
  } else if (activePlayerCard.name && activePlayerCard.name.includes("大迪克") && !isCurrentlyFront) {
    updateTurnBadge("🔄 大迪克翻回正面基礎形態。");
  } else if (isSanfangCard && isCurrentlyFront) {
    activePlayerCard.isFullyInvincible = true;
    updateTurnBadge("🌌👑💥【Tier 4 至尊神階・直接獲勝】集齊三大合體牌！三方勢力翻面覺醒！【打不死・不用讓對方先出招】！出招直接取得全場總勝利！");
  } else if (isSanfangCard && !isCurrentlyFront) {
    activePlayerCard.isFullyInvincible = false;
    updateTurnBadge("🔄 三方勢力翻回正面基礎形態。");
  } else {
    updateTurnBadge(`🔄 雙面卡翻轉！【${oldCard.name}】翻轉為【${activePlayerCard.name}】形態！`);
  }

  // 更新屬性與招式
  const hpStr = String(activePlayerCard.health || "10000");
  const newHpVal = hpStr.includes("無限") ? 999999999 : (parseInt(hpStr) || 10000);
  playerHP = newHpVal;
  playerMaxHP = newHpVal;
  playerMoves = createBattleMoves(activePlayerCard);

  updateBattleCardsVisual();
  // 先檢查階位禮讓：若翻面後我方階位高於對手，立即鎖定並禮讓對手先攻，嚴防手速快搶點！
  if (checkAndEnforceComboCardTurnOrder()) {
    triggerScreenShake();
    return;
  }
  renderMoves();
  triggerScreenShake();
}

// 更新場上雙卡出戰與雙面卡視覺（獨立雙卡展示、雙面卡翻面資訊與行動狀態標籤）
function updateBattleCardsVisual() {
  // 我方戰鬥牌面板
  const cardPanelEl = document.querySelector("#cardPanel");
  if (cardPanelEl && activePlayerCard) {
    let stackBadge = document.querySelector("#playerStackBadge");
    if (playerStackedCard) {
      if (playerFieldSlot) playerFieldSlot.classList.add("dual-active");
      if (!stackBadge) {
        stackBadge = document.createElement("div");
        stackBadge.id = "playerStackBadge";
        stackBadge.className = "stacked-card-badge";
        const titleRow = cardPanelEl.querySelector(".card-title-row");
        if (titleRow) cardPanelEl.insertBefore(stackBadge, titleRow);
        else cardPanelEl.prepend(stackBadge);
      }
      stackBadge.innerHTML = `
        <span class="stack-badge-title">🎴 雙卡出戰中（每局各發一招）</span>
        <span class="stack-badge-info">[主位: ${activePlayerCard.name}] [副位: ${playerStackedCard.name}]</span>
        <button type="button" class="stack-swap-btn" id="swapPlayerStackBtn">🔄 交換站位</button>
      `;
      const swapBtn = stackBadge.querySelector("#swapPlayerStackBtn");
      if (swapBtn) {
        swapBtn.onclick = (e) => {
          e.stopPropagation();
          swapPlayerStack();
        };
      }

      // 渲染我方第二張獨立戰鬥牌面板 (不要合體成一張牌)
      if (playerSecondCardPanel) {
        playerSecondCardPanel.hidden = false;
        playerSecondCardPanel.removeAttribute("hidden");
        playerSecondCardPanel.style.display = "";
        if (cardSecondName) {
          const action2Tag = playerDualActions.card2Done
            ? '<span class="card-action-status-badge done">✅ 本局已出招</span>'
            : '<span class="card-action-status-badge pending">⚡ 待出招</span>';
          cardSecondName.innerHTML = `${playerStackedCard.name} ${action2Tag}`;
        }
        if (cardSecondHealth) cardSecondHealth.textContent = `${playerStackedHP} / ${playerStackedMaxHP}`;
        if (cardSecondDikra) cardSecondDikra.textContent = playerStackedCard.dikra || "0";
        if (cardSecondChakra) {
          cardSecondChakra.textContent = playerStackedCard.chakra || "0";
          if (cardSecondChakra.parentElement) {
            const isHide2 = Boolean(playerStackedCard.hideChakra || (playerStackedCard.name && playerStackedCard.name.includes("Gay隊友")));
            cardSecondChakra.parentElement.style.display = isHide2 ? "none" : "";
          }
        }
        if (playerSecondDefense) playerSecondDefense.textContent = "0";
        if (cardSecondPassive) cardSecondPassive.textContent = playerStackedCard.passive || "";
      }
    } else {
      if (playerFieldSlot) playerFieldSlot.classList.remove("dual-active");
      if (playerSecondCardPanel) {
        playerSecondCardPanel.hidden = true;
        playerSecondCardPanel.setAttribute("hidden", "");
        playerSecondCardPanel.style.display = "none";
      }
      if (stackBadge) stackBadge.remove();
    }

    // 雙面卡翻轉標籤與完全無敵標籤
    let flipBadge = document.querySelector("#playerFlipBadge");
    if (activePlayerCard.backCard) {
      if (!flipBadge) {
        flipBadge = document.createElement("div");
        flipBadge.id = "playerFlipBadge";
        flipBadge.className = "stacked-card-badge";
        flipBadge.style.borderColor = "#9b59b6";
        flipBadge.style.background = "rgba(142, 68, 173, 0.25)";
        const titleRow = cardPanelEl.querySelector(".card-title-row");
        if (titleRow) cardPanelEl.insertBefore(flipBadge, titleRow);
        else cardPanelEl.prepend(flipBadge);
      }

      const isDriverCard = activePlayerCard.name && activePlayerCard.name.includes("Driver");
      const isDuduCard = activePlayerCard.name && activePlayerCard.name.includes("嘟嘟團合體");
      const isHdgCard = activePlayerCard.name && activePlayerCard.name.includes("黃楷程X大迪克XGay隊友");
      const isSanfangCard = activePlayerCard.name && activePlayerCard.name.includes("三方勢力");
      const isCurrentlyFront = !activePlayerCard.name.includes("背面");
      let flipBtnText = "🔄 翻轉卡牌";
      let btnClass = "stack-swap-btn";
      let btnTitle = "";

      if (isDriverCard && isCurrentlyFront) {
        const check = checkDriverComboMembers(playerHandCards);
        if (check.canFlip) {
          flipBtnText = "🌟 全員已齊！翻面無敵！";
          btnClass += " flip-ready-btn";
          btnTitle = "所有團員（八塊腹肌團長、陳豆豆、林走狗、給佬姜敦硯）已全部集齊！可翻面進化進入完全無敵！";
        } else {
          flipBtnText = check.missing.length > 2
            ? `🔒 翻面合體 (缺: ${check.missing.length}人)`
            : `🔒 翻面合體 (缺: ${check.missing.join("、")})`;
          btnTitle = `缺少團員：${check.missing.join("、")}`;
        }
      } else if (isDuduCard && isCurrentlyFront) {
        const check = checkDuduComboMembers(playerHandCards);
        if (check.canFlip) {
          flipBtnText = "🌟 全員已齊！翻面火車！";
          btnClass += " flip-ready-btn";
          btnTitle = "所有成員（雷切小弟弟、子均大爺、盧三角、棒球小王子）已全部集齊！可翻面發動究極嘟之力！";
        } else {
          flipBtnText = check.missing.length > 2
            ? `🔒 翻面嘟嘟 (缺: ${check.missing.length}人)`
            : `🔒 翻面 (缺: ${check.missing.join("、")})`;
          btnTitle = `缺少成員：${check.missing.join("、")}`;
        }
      } else if (isHdgCard && isCurrentlyFront) {
        const check = checkHuangDiGayComboMembers(playerHandCards);
        if (check.canFlip) {
          flipBtnText = "🌟 翻面就緒！";
          btnClass += " flip-ready-btn";
          btnTitle = "已集齊黃楷程、大迪克、Gay隊友！翻面就緒！";
        } else {
          flipBtnText = check.missing.length > 2
            ? `🔒 翻面合體 (缺: ${check.missing.length}人)`
            : `🔒 翻面合體 (缺: ${check.missing.join("、")})`;
          btnTitle = `缺少成員：${check.missing.join("、")}`;
        }
      } else if (isSanfangCard && isCurrentlyFront) {
        const check = checkSanfangComboMembers(playerHandCards);
        if (check.canFlip) {
          flipBtnText = "🌟 三團已齊！翻面終極奧義！";
          btnClass += " flip-ready-btn";
          btnTitle = "三大合體牌（Driver團合體、嘟嘟團合體、黃楷程X大迪克XGay隊友）已集齊！可翻面釋放三方勢力終極奧義！";
        } else {
          flipBtnText = check.missing.length > 2
            ? `🔒 翻面合體 (缺: 3張合體牌)`
            : `🔒 翻面合體 (缺: ${check.missing.join("、")})`;
          btnTitle = `缺少三大合體牌：${check.missing.join("、")}`;
        }
      } else if (isSanfangCard && !isCurrentlyFront) {
        flipBtnText = "🔄 翻回三方勢力正面";
        btnClass += " flip-ready-btn";
        btnTitle = "翻回正面形態";
      } else if (activePlayerCard.name && activePlayerCard.name.includes("大迪克")) {
        flipBtnText = isCurrentlyFront ? "⚡ 覺醒翻面 (迪克拉繼承者之力)" : "🔄 翻回大迪克正面";
        btnClass += " flip-ready-btn";
        btnTitle = isCurrentlyFront ? "覺醒翻面為【迪克拉繼承者之力】！100%迪閃！" : "翻回正面形態";
      }

      const invincibleTag = activePlayerCard.isFullyInvincible ? `<span class="invincible-badge">🛡️ 完全無敵</span>` : "";

      flipBadge.innerHTML = `
        <span class="stack-badge-title" style="color: #d7bde2;">🎴 雙面卡 ${invincibleTag}</span>
        <span class="stack-badge-info">[背面: ${activePlayerCard.backCard.name}]</span>
        <button type="button" class="${btnClass}" id="flipActiveCardBtn" style="background: rgba(155, 89, 182, 0.45); border-color: #bb8fce;" title="${btnTitle}">${flipBtnText}</button>
      `;
      const flipBtn = flipBadge.querySelector("#flipActiveCardBtn");
      if (flipBtn) {
        flipBtn.onclick = (e) => {
          e.stopPropagation();
          flipActivePlayerCard();
        };
      }
    } else {
      if (flipBadge) flipBadge.remove();
    }

    // 完全無敵光環樣式切換
    if (activePlayerCard.isFullyInvincible) {
      cardPanelEl.classList.add("is-invincible-active");
    } else {
      cardPanelEl.classList.remove("is-invincible-active");
    }

    // 若為海報文字模式（Driver團背面），切換 is-poster-mode 徹底拿掉上方框框
    const isPosterActive = activePlayerCard && (activePlayerCard.hasPosterArt || (activePlayerCard.name && activePlayerCard.name.includes("Driver") && activePlayerCard.name.includes("背面")));
    if (isPosterActive) {
      cardPanelEl.classList.add("is-poster-mode");
    } else {
      cardPanelEl.classList.remove("is-poster-mode");
    }

    // 若為嘟嘟團合體（正面），切換 is-dudu-mode 徹底拿掉上方框框
    const isDuduActive = activePlayerCard && activePlayerCard.name && activePlayerCard.name.includes("嘟嘟團合體") && !activePlayerCard.name.includes("背面");
    cardPanelEl.classList.toggle("is-dudu-mode", Boolean(isDuduActive));

    // 若為嘟嘟團合體（背面），切換 is-dudu-back-mode 徹底拿掉上方框框（全PPT複製）
    const isDuduBackActive = activePlayerCard && activePlayerCard.name && activePlayerCard.name.includes("嘟嘟團合體") && activePlayerCard.name.includes("背面");
    cardPanelEl.classList.toggle("is-dudu-back-mode", Boolean(isDuduBackActive));

    // 若為大迪克（背面），切換 is-dadike-back-mode 專屬滿版神聖雷光樣式
    const isDadikeBackActive = activePlayerCard && activePlayerCard.name && activePlayerCard.name.includes("大迪克") && activePlayerCard.name.includes("背面");
    cardPanelEl.classList.toggle("is-dadike-back-mode", Boolean(isDadikeBackActive));

    // 若為三方勢力（背面），切換 is-sanfang-back-mode 終極奧義三等份版面
    const isSanfangBackActive = activePlayerCard && (activePlayerCard.hasSanfangBackLayout || (activePlayerCard.name && activePlayerCard.name.includes("三方勢力") && activePlayerCard.name.includes("背面")));
    cardPanelEl.classList.toggle("is-sanfang-back-mode", Boolean(isSanfangBackActive));

    const nameEl = document.querySelector("#cardName");
    if (nameEl) {
      if (playerStackedCard) {
        const action1Tag = playerDualActions.card1Done
          ? '<span class="card-action-status-badge done">✅ 本局已出招</span>'
          : '<span class="card-action-status-badge pending">⚡ 待出招</span>';
        nameEl.innerHTML = `${activePlayerCard.name} ${action1Tag}`;
      } else {
        nameEl.textContent = activePlayerCard.name;
      }
    }
    const hpEl = document.querySelector("#cardHealth");
    if (hpEl) {
      hpEl.textContent = playerStackedCard ? `${playerHP} / ${playerMaxHP}` : playerHP;
    }
    const passiveEl = document.querySelector("#cardPassive");
    if (passiveEl) {
      passiveEl.textContent = activePlayerCard.passive || "";
    }
    const chakraEl = document.querySelector("#cardChakra");
    if (chakraEl && chakraEl.parentElement) {
      const isPlayerHide = Boolean(activePlayerCard && (activePlayerCard.hideChakra || (activePlayerCard.name && activePlayerCard.name.includes("Gay隊友"))));
      chakraEl.parentElement.style.display = isPlayerHide ? "none" : "";
    }
  }

  // 對手戰鬥牌面板
  const oppCardPanelEl = document.querySelector("#opponentCardPanel");
  if (oppCardPanelEl && opponentActiveCard) {
    let oppStackBadge = document.querySelector("#oppStackBadge");
    if (opponentStackedCard) {
      if (opponentFieldSlot) opponentFieldSlot.classList.add("dual-active");
      if (!oppStackBadge) {
        oppStackBadge = document.createElement("div");
        oppStackBadge.id = "oppStackBadge";
        oppStackBadge.className = "stacked-card-badge";
        const oppTitleRow = oppCardPanelEl.querySelector(".card-title-row");
        if (oppTitleRow) oppCardPanelEl.insertBefore(oppStackBadge, oppTitleRow);
        else oppCardPanelEl.prepend(oppStackBadge);
      }
      oppStackBadge.innerHTML = `
        <span class="stack-badge-title">🎴 對手雙卡出戰中（每局各發一招）</span>
        <span class="stack-badge-info">[主位: ${opponentActiveCard.name}] [副位: ${opponentStackedCard.name}]</span>
      `;

      // 渲染對手第二張獨立戰鬥牌面板
      if (opponentSecondCardPanel) {
        opponentSecondCardPanel.hidden = false;
        opponentSecondCardPanel.removeAttribute("hidden");
        opponentSecondCardPanel.style.display = "";
        if (opponentSecondCardName) opponentSecondCardName.textContent = opponentStackedCard.name;
        if (opponentSecondHealth) opponentSecondHealth.textContent = `${opponentStackedHP} / ${opponentStackedMaxHP}`;
        if (opponentSecondDikra) opponentSecondDikra.textContent = opponentStackedCard.dikra || "0";
        if (opponentSecondChakra) {
          opponentSecondChakra.textContent = opponentStackedCard.chakra || "0";
          if (opponentSecondChakra.parentElement) {
            const isOppHide2 = Boolean(opponentStackedCard.hideChakra || (opponentStackedCard.name && opponentStackedCard.name.includes("Gay隊友")));
            opponentSecondChakra.parentElement.style.display = isOppHide2 ? "none" : "";
          }
        }
        if (opponentSecondDefense) opponentSecondDefense.textContent = "0";
        if (opponentSecondPassive) opponentSecondPassive.textContent = opponentStackedCard.passive || "";
      }
    } else {
      if (opponentFieldSlot) opponentFieldSlot.classList.remove("dual-active");
      if (opponentSecondCardPanel) {
        opponentSecondCardPanel.hidden = true;
        opponentSecondCardPanel.setAttribute("hidden", "");
        opponentSecondCardPanel.style.display = "none";
      }
      if (oppStackBadge) oppStackBadge.remove();
    }

    // 若對手為海報模式（Driver團背面），切換 is-poster-mode 徹底拿掉上方框框
    const isOppPoster = opponentActiveCard && (opponentActiveCard.hasPosterArt || (opponentActiveCard.name && opponentActiveCard.name.includes("Driver") && opponentActiveCard.name.includes("背面")));
    oppCardPanelEl.classList.toggle("is-poster-mode", Boolean(isOppPoster));

    // 若對手為嘟嘟團合體（正面），切換 is-dudu-mode 徹底拿掉上方框框
    const isOppDudu = opponentActiveCard && opponentActiveCard.name && opponentActiveCard.name.includes("嘟嘟團合體") && !opponentActiveCard.name.includes("背面");
    oppCardPanelEl.classList.toggle("is-dudu-mode", Boolean(isOppDudu));

    // 若對手為嘟嘟團合體（背面），切換 is-dudu-back-mode
    const isOppDuduBack = opponentActiveCard && opponentActiveCard.name && opponentActiveCard.name.includes("嘟嘟團合體") && opponentActiveCard.name.includes("背面");
    oppCardPanelEl.classList.toggle("is-dudu-back-mode", Boolean(isOppDuduBack));

    // 若對手為大迪克（背面），切換 is-dadike-back-mode
    const isOppDadikeBack = opponentActiveCard && opponentActiveCard.name && opponentActiveCard.name.includes("大迪克") && opponentActiveCard.name.includes("背面");
    oppCardPanelEl.classList.toggle("is-dadike-back-mode", Boolean(isOppDadikeBack));

    // 若對手為三方勢力（背面），切換 is-sanfang-back-mode
    const isOppSanfangBack = opponentActiveCard && (opponentActiveCard.hasSanfangBackLayout || (opponentActiveCard.name && opponentActiveCard.name.includes("三方勢力") && opponentActiveCard.name.includes("背面")));
    oppCardPanelEl.classList.toggle("is-sanfang-back-mode", Boolean(isOppSanfangBack));

    const oppNameEl = document.querySelector("#opponentCardName");
    if (oppNameEl) {
      oppNameEl.textContent = opponentActiveCard.name;
    }
    const oppChakraEl = document.querySelector("#opponentChakra");
    if (oppChakraEl && oppChakraEl.parentElement) {
      const isOppHide = Boolean(opponentActiveCard && (opponentActiveCard.hideChakra || (opponentActiveCard.name && opponentActiveCard.name.includes("Gay隊友") && !opponentActiveCard.name.includes("X"))));
      oppChakraEl.parentElement.style.display = isOppHide ? "none" : "";
    }
    const oppHpEl = document.querySelector("#opponentHealth");
    if (oppHpEl) {
      oppHpEl.textContent = opponentStackedCard ? `${opponentHP} / ${opponentMaxHP}` : opponentHP;
    }
    const oppPassiveEl = document.querySelector("#opponentPassive");
    if (oppPassiveEl) {
      oppPassiveEl.textContent = opponentActiveCard.passive || "";
    }
  }
}

function updateTurnBadge(text) {
  if (!turnIndicator) return;
  turnIndicator.textContent = text;
  turnIndicator.className = "turn-badge";
  if (currentTurn === "player") {
    turnIndicator.classList.add("player-turn");
  } else if (currentTurn === "opponent") {
    turnIndicator.classList.add("opponent-turn");
  }
}

function updateFieldStatusTags() {
  const playerBuffTag = document.querySelector("#playerBuffTag");
  const opponentBuffTag = document.querySelector("#opponentBuffTag");

  if (playerBuffTag) {
    const buffs = [];
    if (playerStatus.defense > 0) buffs.push(`護甲 +${playerStatus.defense}`);
    if (playerStatus.damageHalf) buffs.push("⚠️ 下次傷害減半");
    if (playerCardDamageMult < 1) buffs.push(`⚠️ 傷害降至 ${(playerCardDamageMult * 100).toFixed(0)}%`);
    if (playerGlobalDamageMult < 1) buffs.push("🌌 領域壓制(傷害1/4)");
    if (isNoiseActive) buffs.push("📺 雜訊干擾");
    if (playerDiFlashActive) buffs.push("⚡ 100%迪閃共鳴(傷害x1.5)");
    if (playerStatus.stunned || (playerStatus.stunnedTurns && playerStatus.stunnedTurns > 0)) {
      buffs.push(playerStatus.stunnedTurns > 0 ? `被封鎖行動 (${playerStatus.stunnedTurns}局)` : "被封鎖行動");
    }
    playerBuffTag.textContent = buffs.join(" | ");
  }

  if (opponentBuffTag) {
    const buffs = [];
    if (opponentStatus.defense > 0) buffs.push(`護甲 +${opponentStatus.defense}`);
    if (opponentStatus.damageHalf) buffs.push("⚠️ 下次傷害減半");
    if (opponentCardDamageMult < 1) buffs.push(`⚠️ 傷害降至 ${(opponentCardDamageMult * 100).toFixed(0)}%`);
    if (opponentGlobalDamageMult < 1) buffs.push("🌌 領域壓制(傷害1/4)");
    if (opponentDiFlashActive) buffs.push("⚡ 100%迪閃共鳴(傷害x1.5)");
    if (isNoiseActive) buffs.push("📺 雜訊干擾");
    if (opponentStatus.stunned || (opponentStatus.stunnedTurns && opponentStatus.stunnedTurns > 0)) {
      buffs.push(opponentStatus.stunnedTurns > 0 ? `被封鎖行動 (${opponentStatus.stunnedTurns}局)` : "被封鎖行動");
    }
    opponentBuffTag.textContent = buffs.join(" | ");
  }

  const pDef = document.querySelector("#playerDefense");
  const oDef = document.querySelector("#opponentDefense");
  if (pDef) pDef.textContent = playerStatus.defense;
  if (oDef) oDef.textContent = opponentStatus.defense;
}

// Driver團背面海報藝術純文字裝飾元素生成器 (無按鈕、無框框)
function createDriverPosterElement(card) {
  const container = document.createElement("div");
  container.className = "driver-poster-box";
  const lines = (card && card.decorativeLines) || [
    "3:超級自爆！",
    "9:發怒干！",
    "13:反掰開！",
    "14:自己掰開！",
  ];
  const linesHtml = lines.map((l) => `<p class="poster-text-line">${l}</p>`).join("");
  container.innerHTML = `
    <div class="poster-side-col poster-left-text">
      <span>最</span>
      <span>強</span>
      <span>團</span>
      <span>體</span>
    </div>
    <div class="poster-center-content">
      <div class="poster-dikra-top">-無限迪克拉</div>
      ${linesHtml}
    </div>
    <div class="poster-side-col poster-right-text">
      <span>OP</span>
      <span>奧</span>
      <span>義</span>
    </div>
  `;
  return container;
}

// 嘟嘟團合體專屬卡牌面元素生成器 (名字全框、大框框嘟吧嘟按鈕、DAMAGE: 1+0 無限 無限)
function createDuduElement(card, isInteractive, move) {
  const container = document.createElement("div");
  container.className = "dudu-card-container";

  const members = (card && card.members) || ["李知遠", "陳子均", "盧柏睿", "江語朔"];
  const membersHtml = members.map((m) => `<span class="dudu-member-box">${m}</span>`).join("");

  const dikraVal = (card && card.dikra) || "1+0";

  let btnDisabledAttr = "";
  let btnExtraClass = "";
  if (!isInteractive || gameOver || (move && move.cooldownRemaining > 0)) {
    btnDisabledAttr = "disabled";
    if (move && move.cooldownRemaining > 0) {
      btnExtraClass += " cooling";
    }
  }

  container.innerHTML = `
    <div class="dudu-top-row">
      <span class="dudu-title">${(card && card.name) || "嘟嘟團合體"}</span>
      <span class="dudu-dikra">迪克拉：${dikraVal}</span>
    </div>
    <div class="dudu-members-row">
      ${membersHtml}
    </div>
    <div class="dudu-big-box-wrapper">
      <button type="button" class="dudu-big-box-btn move-button${btnExtraClass}" ${btnDisabledAttr}>
        <span class="dudu-btn-main-text">嘟吧嘟</span>
      </button>
    </div>
    <div class="dudu-bottom-section">
      <div class="dudu-damage-label">DAMAGE：1+0</div>
      <div class="dudu-stats-row">
        <span class="dudu-stat-inf">無限</span>
        <span class="dudu-stat-inf">無限</span>
      </div>
    </div>
  `;

  if (isInteractive && move) {
    const btn = container.querySelector(".dudu-big-box-btn");
    if (btn && !btn.disabled) {
      btn.addEventListener("click", () => useMove(move));
    }
  }

  return container;
}

// 嘟嘟團合體 (背面) PPT 完美直接移植元素生成器 (其他東西都不要，只能放簡報上有的)
function createDuduBackElement(card, isInteractive, move) {
  const container = document.createElement("div");
  container.className = "dudu-back-container";

  let btnDisabledAttr = "";
  let btnExtraClass = "";
  if (!isInteractive || gameOver || (move && move.cooldownRemaining > 0)) {
    btnDisabledAttr = "disabled";
    if (move && move.cooldownRemaining > 0) {
      btnExtraClass += " cooling";
    }
  }

  container.innerHTML = `
    <!-- 金色光芒：旋轉聖光射線與脈動光環 -->
    <div class="dudu-back-golden-rays" aria-hidden="true"></div>
    <div class="dudu-back-golden-aura" aria-hidden="true"></div>

    <!-- 暈邊暗角與金色光暈層 -->
    <div class="dudu-back-vignette-overlay" aria-hidden="true"></div>

    <!-- 閃亮亮光芒掃掠效果 -->
    <div class="dudu-back-shimmer-sweep" aria-hidden="true"></div>

    <!-- 閃亮亮閃爍粒子星芒 -->
    <div class="dudu-back-sparkle sp-1" aria-hidden="true">✨</div>
    <div class="dudu-back-sparkle sp-2" aria-hidden="true">✦</div>
    <div class="dudu-back-sparkle sp-3" aria-hidden="true">✧</div>
    <div class="dudu-back-sparkle sp-4" aria-hidden="true">✨</div>
    <div class="dudu-back-sparkle sp-5" aria-hidden="true">✦</div>
    <div class="dudu-back-sparkle sp-6" aria-hidden="true">✧</div>
    <div class="dudu-back-sparkle sp-7" aria-hidden="true">✨</div>
    <div class="dudu-back-sparkle sp-8" aria-hidden="true">✦</div>

    <!-- 頂部標題與領域展開 -->
    <div class="dudu-back-header">
      <div class="dudu-back-power-title">究 極 嘟 之 力</div>
      <div class="dudu-back-domain-subtitle">領域展開</div>
    </div>

    <!-- 兩側星星與圓弧裝飾 -->
    <div class="dudu-back-star star-top-left">★</div>
    <div class="dudu-back-star star-top-right">★</div>
    <div class="dudu-back-arc-left"></div>
    <div class="dudu-back-arc-right"></div>
    <div class="dudu-back-star star-bot-left">★</div>
    <div class="dudu-back-star star-bot-right">★</div>
    <div class="dudu-back-arc-u-left"></div>
    <div class="dudu-back-arc-u-right"></div>

    <!-- 中央 3D 倒角青色大按鈕 嘟嘟 - 火車 -->
    <div class="dudu-back-center-wrap">
      <button type="button" class="dudu-back-bevel-btn move-button${btnExtraClass}" id="duduBackMoveBtn" ${btnDisabledAttr}>
        <span class="dudu-back-text-left">嘟嘟</span>
        <div class="dudu-back-train-connector">
          <span class="dudu-back-ellipse"></span>
          <span class="dudu-back-bar"></span>
        </div>
        <span class="dudu-back-text-right">火車</span>
      </button>
    </div>

    <!-- 下方：即刻嘟死 -->
    <div class="dudu-back-instant-kill">即刻嘟死</div>

    <!-- 底部：1+0%嘟閃 -->
    <div class="dudu-back-flash">1+0%嘟閃</div>
  `;

  if (isInteractive && move) {
    const btn = container.querySelector(".dudu-back-bevel-btn");
    if (btn && !btn.disabled) {
      btn.addEventListener("click", () => useMove(move));
    }
  }

  return container;
}

// 大迪克 (背面) 專屬佈局元素生成器 (上面圓圈迪、下面大大的迪克拉繼承者之力、再下面100%迪閃)
function createDadikeBackElement(card, isInteractive, move) {
  const container = document.createElement("div");
  container.className = "dadike-back-container";

  let btnDisabledAttr = "";
  let btnExtraClass = "";
  if (!isInteractive || gameOver || (move && move.cooldownRemaining > 0)) {
    btnDisabledAttr = "disabled";
    if (move && move.cooldownRemaining > 0) {
      btnExtraClass += " cooling";
    }
  }

  container.innerHTML = `
    <!-- 神聖迪克拉雷電氣場與旋轉光環 -->
    <div class="dadike-back-rays" aria-hidden="true"></div>
    <div class="dadike-back-aura" aria-hidden="true"></div>
    <div class="dadike-back-shimmer" aria-hidden="true"></div>
    <div class="dadike-sparkle sp-1" aria-hidden="true">⚡</div>
    <div class="dadike-sparkle sp-2" aria-hidden="true">✨</div>
    <div class="dadike-sparkle sp-3" aria-hidden="true">✦</div>
    <div class="dadike-sparkle sp-4" aria-hidden="true">⚡</div>

    <!-- 大迪克背面專屬可點擊按鈕 -->
    <button type="button" class="dadike-back-btn move-button${btnExtraClass}" ${btnDisabledAttr}>
      <!-- 1. 上面一個圈圈裡面寫"迪" -->
      <div class="dadike-circle-wrapper">
        <div class="dadike-circle-ring">
          <span class="dadike-circle-char">迪</span>
        </div>
      </div>

      <!-- 2. 下面寫大大的"迪克拉繼承者之力" -->
      <div class="dadike-power-title">
        迪克拉繼承者之力
      </div>

      <!-- 3. 再下面寫"100%迪閃" -->
      <div class="dadike-flash-subtitle">
        ⚡ 100%迪閃 ⚡
      </div>

      <!-- 戰鬥說明提示 -->
      <div class="dadike-desc-pill">
        使用後本卡牌作廢・所有我方卡牌打出之傷害皆因迪閃而 ×1.5
      </div>
    </button>
  `;

  if (isInteractive && move) {
    const btn = container.querySelector(".dadike-back-btn");
    if (btn && !btn.disabled) {
      btn.addEventListener("click", () => useMove(move));
    }
  }

  return container;
}

// 三方勢力 (背面) 終極奧義 3等份版面元素生成器
// 上方: 終極奧義 領 展 / 域 開 DRIVE (超大字)
// 左下: 1+0 (大字) 嘟嘟火車 (更大字框在火車頭) 1+0 (大字)
// 右下: CS2 猥褻團 AW-PP+彈道+幾何結構 HErection+長方形子彈
function createSanfangBackElement(card, isInteractive, moves) {
  const container = document.createElement("div");
  container.className = "sanfang-back-container";

  const moveList = Array.isArray(moves) ? moves : (card.moves || []);
  const moveDrive = moveList.find((m) => m && (m.name.includes("DRIVE") || m.name.includes("自爆") || m.key === "奧義" || m.key === "V")) || moveList[0] || { name: "終極奧義 DRIVE領域展開", damage: "∞", cooldownRemaining: 0 };
  const moveDudu = moveList.find((m) => m && (m.name.includes("嘟嘟") || m.name.includes("火車") || m.key === "嘟嘟" || m.key === "F")) || moveList[1] || { name: "嘟嘟火車 1+0", damage: "即刻嘟死", cooldownRemaining: 0 };
  const moveCs2 = moveList.find((m) => m && (m.name.includes("CS2") || m.name.includes("猥褻") || m.name.includes("干爆") || m.key === "CS2" || m.key === "G")) || moveList[2] || { name: "CS2猥褻彈道掃射", damage: "333333333", cooldownRemaining: 0 };

  const canAct = isInteractive && !gameOver && playerHP > 0 && currentTurn === "player" && !(playerStatus.stunned || (playerStatus.stunnedTurns && playerStatus.stunnedTurns > 0));

  const isDriveCooling = moveDrive && moveDrive.cooldownRemaining > 0;
  const isDuduCooling = moveDudu && moveDudu.cooldownRemaining > 0;
  const isCs2Cooling = moveCs2 && moveCs2.cooldownRemaining > 0;

  const driveDisabled = !canAct || isDriveCooling ? "disabled" : "";
  const duduDisabled = !canAct || isDuduCooling ? "disabled" : "";
  const cs2Disabled = !canAct || isCs2Cooling ? "disabled" : "";

  container.innerHTML = `
    <!-- 上方區塊: 終極奧義 領 展 / 域 開 DRIVE (超大字) -->
    <button type="button" class="sanfang-section-btn sanfang-top-section ${canAct && !isDriveCooling ? "is-clickable" : ""}" id="sanfangMoveDriveBtn" ${driveDisabled} title="${moveDrive.name} (傷害: ${moveDrive.damage})">
      ${isDriveCooling ? `<span class="sanfang-cooling-badge">冷卻中 (${moveDrive.cooldownRemaining}局)</span>` : ""}
      <div class="sanfang-ultimate-title">終極奧義</div>
      <div class="sanfang-domain-grid">
        <span class="domain-char char-ling">領</span>
        <span class="domain-char char-zhan">展</span>
        <span class="domain-char char-yu">域</span>
        <span class="domain-char char-kai">開</span>
      </div>
      <div class="drive-huge-text">DRIVE</div>
    </button>

    <!-- 下方二等分區塊 (左下嘟嘟火車 1+0, 右下CS2猥褻團) -->
    <div class="sanfang-bottom-row">
      <!-- 左下方區塊: 1+0 / 嘟嘟火車 (框在火車頭) / 1+0 -->
      <button type="button" class="sanfang-section-btn sanfang-bottom-left ${canAct && !isDuduCooling ? "is-clickable" : ""}" id="sanfangMoveDuduBtn" ${duduDisabled} title="${moveDudu.name} (傷害: ${moveDudu.damage})">
        ${isDuduCooling ? `<span class="sanfang-cooling-badge">冷卻中 (${moveDudu.cooldownRemaining}局)</span>` : ""}
        <div class="sanfang-big-num">1+0</div>
        <div class="train-head-frame">
          <span class="train-chimney-smoke">☁️</span>
          <div class="dudu-train-huge-text">嘟嘟火車</div>
          <div class="train-cowcatcher"></div>
          <div class="train-wheels-row">
            <span class="train-wheel"></span>
            <span class="train-wheel"></span>
            <span class="train-wheel"></span>
          </div>
        </div>
        <div class="sanfang-big-num">1+0</div>
      </button>

      <!-- 右下方區塊: CS2 猥褻團 / AW-PP+彈道+幾何 / HErection+長方形子彈 -->
      <button type="button" class="sanfang-section-btn sanfang-bottom-right ${canAct && !isCs2Cooling ? "is-clickable" : ""}" id="sanfangMoveCs2Btn" ${cs2Disabled} title="${moveCs2.name} (傷害: ${moveCs2.damage})">
        ${isCs2Cooling ? `<span class="sanfang-cooling-badge">冷卻中 (${moveCs2.cooldownRemaining}局)</span>` : ""}
        <div class="cs2-header-badge">
          <span class="cs2-title">CS2</span>
          <span class="weixie-title">猥褻團</span>
        </div>
        
        <!-- AW-PP.jpg 縮圖 + 發光彈道軌跡 + 長方形在上兩球在右下左下幾何結構 -->
        <div class="cs2-row cs2-awp-row">
          <img src="AW-PP.jpg" class="sanfang-thumb-img" alt="AW-PP" />
          <div class="awp-trajectory-beam">
            <span class="trajectory-dash-line"></span>
            <span class="trajectory-arrow">➔</span>
          </div>
          <div class="dick-geometry-container" title="長方形在上，球在右下與左下">
            <div class="geo-rect-shaft"></div>
            <div class="geo-balls-pair">
              <div class="geo-ball ball-left"></div>
              <div class="geo-ball ball-right"></div>
            </div>
          </div>
        </div>

        <!-- HErection.jpg 縮圖 + 很多長方形子彈 -->
        <div class="cs2-row cs2-herection-row">
          <img src="HErection.jpg" class="sanfang-thumb-img" alt="HErection" />
          <div class="bullets-barrage-container" title="密集長方形子彈陣列">
            <span class="bullet-rect"></span>
            <span class="bullet-rect"></span>
            <span class="bullet-rect"></span>
            <span class="bullet-rect"></span>
            <span class="bullet-rect"></span>
            <span class="bullet-rect"></span>
            <span class="bullet-rect"></span>
            <span class="bullet-rect"></span>
          </div>
        </div>
      </button>
    </div>
  `;

  if (canAct) {
    const driveBtn = container.querySelector("#sanfangMoveDriveBtn");
    if (driveBtn && !driveBtn.disabled) {
      driveBtn.addEventListener("click", () => useMove(moveDrive));
    }
    const duduBtn = container.querySelector("#sanfangMoveDuduBtn");
    if (duduBtn && !duduBtn.disabled) {
      duduBtn.addEventListener("click", () => useMove(moveDudu));
    }
    const cs2Btn = container.querySelector("#sanfangMoveCs2Btn");
    if (cs2Btn && !cs2Btn.disabled) {
      cs2Btn.addEventListener("click", () => useMove(moveCs2));
    }
  }

  return container;
}

// 剪刀石頭布 (Rock-Paper-Scissors) 命運對決系統
function triggerRockPaperScissors(attackerSide, callback, options = {}) {
  const playerWinChance = typeof options.playerWinChance === "number" ? options.playerWinChance : null;
  const overlay = document.querySelector("#rpsOverlay");
  if (!overlay) {
    const win = Math.random() < (playerWinChance !== null ? playerWinChance : 0.5);
    callback(win ? "player" : "opponent");
    return;
  }

  const choicesContainer = overlay.querySelector("#rpsChoices");
  const resultArea = overlay.querySelector("#rpsResultArea");
  const playerHand = overlay.querySelector("#rpsPlayerHand");
  const oppHand = overlay.querySelector("#rpsOppHand");
  const resultMsg = overlay.querySelector("#rpsResultMsg");
  const buttons = choicesContainer.querySelectorAll(".rps-btn");

  const handIcons = {
    rock: "✊",
    scissors: "✌️",
    paper: "🖐️",
  };
  const handNames = {
    rock: "石頭",
    scissors: "剪刀",
    paper: "布",
  };

  overlay.removeAttribute("hidden");
  overlay.hidden = false;
  overlay.style.display = "flex";
  resultArea.style.display = "none";
  buttons.forEach((btn) => (btn.disabled = false));

  const clickHandler = (e) => {
    const btn = e.currentTarget;
    const playerChoice = btn.getAttribute("data-choice");
    buttons.forEach((b) => (b.disabled = true));

    // 電腦出拳決定（若指定勝率則依機率決定結果）
    const choices = ["rock", "scissors", "paper"];
    let oppChoice;
    if (playerWinChance !== null) {
      const losesTo = { rock: "scissors", scissors: "paper", paper: "rock" };
      const beats = { rock: "paper", scissors: "rock", paper: "scissors" };
      oppChoice = Math.random() < playerWinChance ? losesTo[playerChoice] : beats[playerChoice];
    } else {
      oppChoice = choices[Math.floor(Math.random() * choices.length)];
    }

    resultArea.style.display = "block";
    playerHand.textContent = handIcons[playerChoice];
    oppHand.textContent = handIcons[oppChoice];

    // 判斷勝負
    if (playerChoice === oppChoice) {
      resultMsg.innerHTML = `<span style="color:#fdcb6e;">🤝 平手（雙方皆出【${handNames[playerChoice]}】）！命運尚未分曉，再來一次！</span>`;
      setTimeout(() => {
        resultArea.style.display = "none";
        buttons.forEach((b) => (b.disabled = false));
      }, 1400);
    } else if (
      (playerChoice === "rock" && oppChoice === "scissors") ||
      (playerChoice === "scissors" && oppChoice === "paper") ||
      (playerChoice === "paper" && oppChoice === "rock")
    ) {
      resultMsg.innerHTML = `<span style="color:#2ed573;">🎉【我方獲勝！】我方【${handNames[playerChoice]}】擊敗對手【${handNames[oppChoice]}】！直接拿掉對方！</span>`;
      triggerScreenShake();
      cleanup();
      setTimeout(() => {
        overlay.hidden = true;
        overlay.style.display = "none";
        callback("player");
      }, 1600);
    } else {
      resultMsg.innerHTML = `<span style="color:#ff4757;">💥【對手獲勝！】對手【${handNames[oppChoice]}】擊敗我方【${handNames[playerChoice]}】！對手直接拿掉我方！</span>`;
      triggerScreenShake();
      cleanup();
      setTimeout(() => {
        overlay.hidden = true;
        overlay.style.display = "none";
        callback("opponent");
      }, 1600);
    }
  };

  function cleanup() {
    buttons.forEach((b) => {
      b.removeEventListener("click", clickHandler);
    });
  }

  cleanup();
  buttons.forEach((b) => {
    b.addEventListener("click", clickHandler);
  });
}

function renderMoves() {
  if (!moveList) return;

  // 若我方被封鎖，自動跳過我方回合並換對手出招，避免按鈕被鎖死無法推進
  if (playerStatus.stunned || (playerStatus.stunnedTurns && playerStatus.stunnedTurns > 0)) {
    if (playerStatus.stunnedTurns > 1) {
      playerStatus.stunnedTurns--;
      playerStatus.stunned = true;
    } else {
      playerStatus.stunnedTurns = 0;
      playerStatus.stunned = false;
    }
    updateFieldStatusTags();
    const remainNotice = playerStatus.stunnedTurns > 0 ? `（還剩 ${playerStatus.stunnedTurns} 局不能出招）` : "";
    updateTurnBadge(`⚠️ 我方被封鎖停止發招一局！${remainNotice}自動跳過我方回合...`);
    if (starter === "opponent") decrementCooldowns();
    currentTurn = "opponent";
    renderOpponentMoves();
    setTimeout(opponentTurn, 1000);
    return;
  }

  moveList.innerHTML = "";
  if (secondMoveList) secondMoveList.innerHTML = "";

  // 若當前卡牌為 嘟嘟團合體 (正面具有專屬全框大按鈕佈局)
  const isDuduCard = activePlayerCard && activePlayerCard.name && activePlayerCard.name.includes("嘟嘟團合體") && !activePlayerCard.name.includes("背面");
  if (isDuduCard) {
    const duduMove = playerMoves.find((m) => m.name && m.name.includes("嘟吧嘟")) || playerMoves[0];
    const isInteractive = !gameOver && playerHP > 0 && currentTurn === "player" && !(playerStatus.stunned || (playerStatus.stunnedTurns && playerStatus.stunnedTurns > 0));
    moveList.appendChild(createDuduElement(activePlayerCard, isInteractive, duduMove));
    return;
  }

  // 若當前卡牌為 嘟嘟團合體 (背面，PPT 直接移植)
  const isDuduBackCard = activePlayerCard && activePlayerCard.name && activePlayerCard.name.includes("嘟嘟團合體") && activePlayerCard.name.includes("背面");
  if (isDuduBackCard) {
    const duduMove = playerMoves.find((m) => m.name && m.name.includes("嘟嘟火車")) || playerMoves[0] || { name: "嘟嘟火車", cooldownRemaining: 0 };
    const isInteractive = !gameOver && playerHP > 0 && currentTurn === "player" && !(playerStatus.stunned || (playerStatus.stunnedTurns && playerStatus.stunnedTurns > 0));
    moveList.appendChild(createDuduBackElement(activePlayerCard, isInteractive, duduMove));
    return;
  }

  // 若當前卡牌為 大迪克 (背面，圓圈迪 + 迪克拉繼承者之力 + 100%迪閃)
  const isDadikeBackCard = activePlayerCard && activePlayerCard.name && activePlayerCard.name.includes("大迪克") && activePlayerCard.name.includes("背面");
  if (isDadikeBackCard) {
    const dadikeMove = playerMoves.find((m) => m.name && m.name.includes("迪克拉繼承者之力")) || playerMoves[0] || { name: "迪克拉繼承者之力", cooldownRemaining: 0 };
    const isInteractive = !gameOver && playerHP > 0 && currentTurn === "player" && !(playerStatus.stunned || (playerStatus.stunnedTurns && playerStatus.stunnedTurns > 0));
    moveList.appendChild(createDadikeBackElement(activePlayerCard, isInteractive, dadikeMove));
    return;
  }

  // 若當前卡牌為 三方勢力 (背面，終極奧義 3等份版面)
  const isSanfangBackCard = activePlayerCard && activePlayerCard.name && activePlayerCard.name.includes("三方勢力") && activePlayerCard.name.includes("背面");
  if (isSanfangBackCard) {
    const isInteractive = !gameOver && playerHP > 0 && currentTurn === "player" && !(playerStatus.stunned || (playerStatus.stunnedTurns && playerStatus.stunnedTurns > 0));
    moveList.appendChild(createSanfangBackElement(activePlayerCard, isInteractive, playerMoves));
    return;
  }

  // 若當前卡牌為 Driver團背面 (具有海報純文字裝飾)
  const isPosterCard = activePlayerCard && (activePlayerCard.hasPosterArt || (activePlayerCard.name && activePlayerCard.name.includes("Driver") && activePlayerCard.name.includes("背面")));
  if (isPosterCard) {
    moveList.appendChild(createDriverPosterElement(activePlayerCard));
  }

  const isPlayerGeilao = activePlayerCard && (activePlayerCard.name.includes("給佬") || activePlayerCard.name.includes("姜敦硯"));

  playerMoves.forEach((move) => {
    const button = document.createElement("button");
    const isUltimateDrive = move.name.includes("DRIVE") || move.key === "一起";
    const ownerCard = move.ownerCard || (move.cardIndex === 2 ? playerStackedCard : activePlayerCard);
    const isGayCard = Boolean(ownerCard && ownerCard.name && (ownerCard.name.includes("Gay隊友") || ownerCard.name.includes("gay隊友")) && !ownerCard.name.includes("X"));
    const isBig = isGayCard && (move.isBigMove || move.key === "G" || (move.name && move.name.includes("三角洲")));
    const isTiny = isGayCard && (move.isTinyMove || move.key === "0" || (move.name && move.name.includes("非洲之心")));
    let extraClass = "";
    if (isUltimateDrive) extraClass += " ultimate-drive-button";
    if (isBig) extraClass += " move-btn-giant";
    if (isTiny) extraClass += " move-btn-tiny";
    button.className = `move-button${extraClass}`;
    button.type = "button";

    const isM1 = move.key === "M1" || move.key === "M1招" || (move.name && move.name.includes("靠近"));
    const isGeilaoLocked = isPlayerGeilao && !playerGeilaoApproached && !isM1;
    const isSurvivalLocked = !isM1 && move.unlockRemaining > 0;

    let isActed = false;
    let targetContainer = moveList;
    if (playerStackedCard) {
      if (move.cardIndex === 2) {
        if (secondMoveList) targetContainer = secondMoveList;
        isActed = playerDualActions.card2Done;
      } else {
        isActed = playerDualActions.card1Done;
      }
    }

    let lockTag = "";
    if (isActed) {
      lockTag = ` <span class="cd-tag">✅ 本局已出招</span>`;
    } else if (isSurvivalLocked && isGeilaoLocked) {
      lockTag = ` <span class="lock-tag">🔒 需先出 M1（且在場存活剩餘 ${move.unlockRemaining} 局）</span>`;
    } else if (isSurvivalLocked) {
      lockTag = ` <span class="lock-tag">🔒 存活剩餘 ${move.unlockRemaining} 局解鎖</span>`;
    } else if (isGeilaoLocked) {
      lockTag = ` <span class="lock-tag">🔒 需先出 M1「靠近對方」</span>`;
    } else if (move.cooldownRemaining > 0) {
      lockTag = ` <span class="cd-tag">⏳ CD: ${move.cooldownRemaining} 回合</span>`;
    }

    let ownerPrefix = "";
    if (playerStackedCard && move.ownerLabel) {
      const isDriver = move.ownerLabel.includes("團長");
      const badgeCls = isDriver ? "owner-driver" : "owner-lin";
      ownerPrefix = `<span class="move-owner-badge ${badgeCls}">[${move.ownerLabel}]</span>`;
    }

    button.innerHTML = `<span>${ownerPrefix}${move.key}：${move.name}${lockTag}</span><span class="move-energy">${formatMoveMeta(move, move.ownerCard || activePlayerCard)}</span>`;

    const lockRemaining = Math.max(move.cooldownRemaining || 0, isM1 ? 0 : (move.unlockRemaining || 0));

    if (gameOver || playerHP <= 0 || currentTurn !== "player" || lockRemaining > 0 || isGeilaoLocked || isActed) {
      button.classList.add("cooling");
      button.disabled = true;
      if (isActed) {
        button.style.setProperty("--cooldown-left", "100%");
      } else if (move.cooldownRemaining > 0) {
        button.style.setProperty("--cooldown-left", `${getMoveLockPercent(move)}%`);
      } else if (isGeilaoLocked || isSurvivalLocked) {
        button.style.setProperty("--cooldown-left", "100%");
      } else {
        button.style.setProperty("--cooldown-left", "100%");
      }
    } else {
      button.addEventListener("click", () => useMove(move));
    }

    targetContainer.appendChild(button);
  });

  // 檢查是否所有招式都在冷卻或未解鎖中：若無招可出，自動進入防守蓄力並切換回合，避免介面卡死
  const hasAvailableMove = playerMoves.some((move) => {
    let isActed = false;
    if (playerStackedCard) {
      isActed = move.cardIndex === 2 ? playerDualActions.card2Done : playerDualActions.card1Done;
    }
    if (isActed) return false;
    const isGaySummon = move.name && move.name.includes("召喚gay隊友");
    if (isGaySummon && playerStackedCard) return false; // 若副位已有卡牌，召喚不可再出
    const isM1 = move.key === "M1" || move.key === "M1招" || (move.name && move.name.includes("靠近"));
    const isGeilaoLocked = isPlayerGeilao && !playerGeilaoApproached && !isM1;
    const lockRemaining = Math.max(move.cooldownRemaining || 0, isM1 ? 0 : (move.unlockRemaining || 0));
    return !lockRemaining && !isGeilaoLocked;
  });

  if (!hasAvailableMove && !gameOver && playerHP > 0 && currentTurn === "player") {
    // 若雙卡中已有一張出招完，另一張沒招，直接切換到對手回合
    if (playerStackedCard && (playerDualActions.card1Done || playerDualActions.card2Done)) {
      updateTurnBadge("我方雙卡本局行動完畢，準備交給對手回合...");
    } else {
      updateTurnBadge("⏳ 所有招式正在冷卻中！本回合進入蓄力防守狀態，準備交給對手回合...");
    }
    setTimeout(() => {
      if (!gameOver && currentTurn === "player") {
        if (starter === "opponent") decrementCooldowns();
        currentTurn = "opponent";
        updateTurnBadge("我方回合結束，換對手回合！");
        renderMoves();
        renderOpponentMoves();
        updateBattleCardsVisual();
        setTimeout(opponentTurn, 1000);
      }
    }, 1200);
  }

  if (playerGlitchTurns > 0) {
    applyGlitchEffectToTarget("player", playerGlitchTurns);
  }
}

function renderOpponentMoves() {
  const opponentMoveList = document.querySelector("#opponentMoveList");
  if (!opponentMoveList || !opponentActiveCard) return;

  opponentMoveList.innerHTML = "";
  if (opponentSecondMoveList) opponentSecondMoveList.innerHTML = "";

  // 若對手當前卡牌為 嘟嘟團合體 (正面)
  const isOppDudu = opponentActiveCard && opponentActiveCard.name && opponentActiveCard.name.includes("嘟嘟團合體") && !opponentActiveCard.name.includes("背面");
  if (isOppDudu) {
    const duduMove = opponentMoves.find((m) => m.name && m.name.includes("嘟吧嘟")) || opponentMoves[0];
    opponentMoveList.appendChild(createDuduElement(opponentActiveCard, false, duduMove));
    return;
  }

  // 若對手當前卡牌為 嘟嘟團合體 (背面)
  const isOppDuduBack = opponentActiveCard && opponentActiveCard.name && opponentActiveCard.name.includes("嘟嘟團合體") && opponentActiveCard.name.includes("背面");
  if (isOppDuduBack) {
    const duduMove = opponentMoves.find((m) => m.name && m.name.includes("嘟嘟火車")) || opponentMoves[0] || { name: "嘟嘟火車", cooldownRemaining: 0 };
    opponentMoveList.appendChild(createDuduBackElement(opponentActiveCard, false, duduMove));
    return;
  }

  // 若對手當前卡牌為 大迪克 (背面)
  const isOppDadikeBack = opponentActiveCard && opponentActiveCard.name && opponentActiveCard.name.includes("大迪克") && opponentActiveCard.name.includes("背面");
  if (isOppDadikeBack) {
    const dadikeMove = opponentMoves.find((m) => m.name && m.name.includes("迪克拉繼承者之力")) || opponentMoves[0] || { name: "迪克拉繼承者之力", cooldownRemaining: 0 };
    opponentMoveList.appendChild(createDadikeBackElement(opponentActiveCard, false, dadikeMove));
    return;
  }

  // 若對手當前卡牌為 三方勢力 (背面)
  const isOppSanfangBack = opponentActiveCard && opponentActiveCard.name && opponentActiveCard.name.includes("三方勢力") && opponentActiveCard.name.includes("背面");
  if (isOppSanfangBack) {
    opponentMoveList.appendChild(createSanfangBackElement(opponentActiveCard, false, opponentMoves));
    return;
  }

  const isOppGeilao = opponentActiveCard && (opponentActiveCard.name.includes("給佬") || opponentActiveCard.name.includes("姜敦硯"));

  opponentMoves.forEach((move) => {
    const item = document.createElement("div");
    const isUltimateDrive = move.name && (move.name.includes("DRIVE") || move.key === "一起");
    const ownerCard = move.ownerCard || (move.cardIndex === 2 ? opponentStackedCard : opponentActiveCard);
    const isGayCard = Boolean(ownerCard && ownerCard.name && (ownerCard.name.includes("Gay隊友") || ownerCard.name.includes("gay隊友")) && !ownerCard.name.includes("X"));
    const isBig = isGayCard && (move.isBigMove || move.key === "G" || (move.name && move.name.includes("三角洲")));
    const isTiny = isGayCard && (move.isTinyMove || move.key === "0" || (move.name && move.name.includes("非洲之心")));
    let extraClass = "";
    if (isUltimateDrive) extraClass += " ultimate-drive-button";
    if (isBig) extraClass += " move-btn-giant";
    if (isTiny) extraClass += " move-btn-tiny";
    item.className = `move-button library-move${extraClass}`;

    const isM1 = move.key === "M1" || move.key === "M1招" || (move.name && move.name.includes("靠近"));
    const isGeilaoLocked = isOppGeilao && !opponentGeilaoApproached && !isM1;
    const isSurvivalLocked = !isM1 && move.unlockRemaining > 0;

    let lockTag = "";
    if (isSurvivalLocked && isGeilaoLocked) {
      lockTag = ` <span class="lock-tag">🔒 需先出 M1（且在場存活剩餘 ${move.unlockRemaining} 局）</span>`;
    } else if (isSurvivalLocked) {
      lockTag = ` <span class="lock-tag">🔒 存活剩餘 ${move.unlockRemaining} 局解鎖</span>`;
    } else if (isGeilaoLocked) {
      lockTag = ` <span class="lock-tag">🔒 需先出 M1「靠近對方」</span>`;
    } else if (move.cooldownRemaining > 0) {
      lockTag = ` <span class="cd-tag">⏳ CD: ${move.cooldownRemaining} 回合</span>`;
    }

    let ownerPrefix = "";
    if (opponentStackedCard && move.ownerLabel) {
      const isDriver = move.ownerLabel.includes("團長");
      const badgeCls = isDriver ? "owner-driver" : "owner-lin";
      ownerPrefix = `<span class="move-owner-badge ${badgeCls}">[${move.ownerLabel}]</span>`;
    }

    item.innerHTML = `<span>${ownerPrefix}${move.key}：${move.name}${lockTag}</span><span class="move-energy">${formatMoveMeta(move, move.ownerCard || opponentActiveCard)}</span>`;

    const lockRemaining = Math.max(move.cooldownRemaining || 0, isM1 ? 0 : (move.unlockRemaining || 0));
    if (lockRemaining > 0 || isGeilaoLocked) {
      item.classList.add("cooling");
      item.style.setProperty("--cooldown-left", `${getMoveLockPercent(move)}%`);
    } else if (currentTurn === "player" || opponentStatus.stunned) {
      item.style.opacity = "0.7";
    }

    let targetOppContainer = opponentMoveList;
    if (opponentStackedCard && move.cardIndex === 2 && opponentSecondMoveList) {
      targetOppContainer = opponentSecondMoveList;
    }

    targetOppContainer.appendChild(item);
  });

  if (opponentGlitchTurns > 0) {
    applyGlitchEffectToTarget("opponent", opponentGlitchTurns);
  }
}

function useMove(selectedMove) {
  if (gameOver || playerHP <= 0 || opponentHP <= 0) return;

  // 🛡️ 階位禮讓硬核防禦：若我方階位高於對手，無論手速多快，在對手先攻出招前絕對嚴禁發招！（Tier 4 不用禮讓）
  const pTier = getCardTier(activePlayerCard);
  const oTier = getCardTier(opponentActiveCard);
  if (pTier === 4) {
    isWaitingForLowerTierFirstAttack = false; // Tier 4 不用讓對方先出招，直接掌控先攻發招
  } else if (pTier > oTier && (isWaitingForLowerTierFirstAttack || currentTurn !== "player")) {
    triggerScreenShake();
    updateTurnBadge(`🔒【階位禮讓】我方階位高於對手！依戰鬥法則，必須先禮讓對手先攻！請等待對手攻擊完畢！`);
    currentTurn = "opponent";
    renderMoves();
    return;
  }

  if (currentTurn !== "player") return;

  // 雙卡同場出招防護：若該卡牌本局已出過招，阻止重複發招
  if (playerStackedCard) {
    if (selectedMove.cardIndex === 2 && playerDualActions.card2Done) {
      updateTurnBadge(`⚠️【${playerStackedCard.name}】本回合已出過招！請由另一張牌出招！`);
      return;
    }
    if (selectedMove.cardIndex === 1 && playerDualActions.card1Done) {
      updateTurnBadge(`⚠️【${activePlayerCard.name}】本回合已出過招！請由另一張牌出招！`);
      return;
    }
  }

  const isM1Move = selectedMove.key === "M1" || selectedMove.key === "M1招" || (selectedMove.name && selectedMove.name.includes("靠近"));

  // 檢查招式是否在冷卻中（任何招式包含 M1 若有冷卻局數，皆嚴格阻止施展）
  if (selectedMove.cooldownRemaining > 0) {
    updateTurnBadge(`⏳【${selectedMove.name}】正在冷卻中！還需 ${selectedMove.cooldownRemaining} 回合才能發動！`);
    return;
  }

  // 檢查招式是否尚未解鎖（開局或存活局數限制，M1 絕不鎖定）
  if (!isM1Move && selectedMove.unlockRemaining > 0) {
    updateTurnBadge(`🔒 該招式尚未解鎖！還需存活 ${selectedMove.unlockRemaining} 局才能發動！`);
    return;
  }

  // 給佬®+姜敦硯 必須先使用 M1 靠近對方
  const isPlayerGeilaoCheck = activePlayerCard && (activePlayerCard.name.includes("給佬") || activePlayerCard.name.includes("姜敦硯"));
  if (isPlayerGeilaoCheck && !playerGeilaoApproached && !isM1Move) {
    updateTurnBadge("🔒 請先使用 M1【靠近對方】解鎖全套連招！");
    return;
  }

  // 檢查是否被封鎖
  if (playerStatus.stunned) {
    playerStatus.stunned = false; // 解除封鎖
    if (playerGlitchTurns > 0) {
      playerGlitchTurns--;
      if (playerGlitchTurns === 0) removeGlitchEffectFromTarget("player");
    }
    updateFieldStatusTags();
    if (starter === "opponent") decrementCooldowns();
    currentTurn = "opponent";
    updateTurnBadge("我方被色誘停止發招，換對手回合！");
    renderMoves();
    renderOpponentMoves();
    setTimeout(opponentTurn, 1000);
    return;
  }

  // 雷切小弟弟的領域展開有選單，必須等在彈窗選擇發動後才出現紅色大字幕
  const isRaicheDomainMove = activePlayerCard && activePlayerCard.name && activePlayerCard.name.includes("雷切小弟弟") &&
    selectedMove.name && selectedMove.name.includes("領域展開");

  if (hasUltimateKeyword(selectedMove) && !isRaicheDomainMove) {
    triggerUltimateShoutout(selectedMove.name, () => {
      executePlayerMove(selectedMove);
    });
  } else {
    executePlayerMove(selectedMove);
  }
}

function executePlayerMove(selectedMove) {
  // 記錄雙卡行動狀態
  if (playerStackedCard) {
    if (selectedMove.cardIndex === 2) {
      playerDualActions.card2Done = true;
    } else {
      playerDualActions.card1Done = true;
    }
  }

  // 只有「雷切小弟弟」的領域展開才可以用選的（擇一發動做死、傳說對接、視獄偽境、真Dixx不斷、迪克崩壞、(Censored)）
  const isRaicheCard = activePlayerCard && activePlayerCard.name && activePlayerCard.name.includes("雷切小弟弟");
  if (isRaicheCard && selectedMove.name && selectedMove.name.includes("領域展開")) {
    if (domainSelectModal) {
      pendingDomainMove = selectedMove;
      domainSelectModal.hidden = false;
      domainSelectModal.removeAttribute("hidden");
      return;
    }
  }

  // 雷切小弟弟 G招：爸爸堅強又金色狂風...（對手全字元亂碼一局）
  if (isRaicheCard && ((selectedMove.key && selectedMove.key.toUpperCase() === "G") || (selectedMove.name && selectedMove.name.includes("爸爸堅強")))) {
    applyGlitchEffectToTarget("opponent", 1);
    scrambleOpponentMoves(); // 對方是電腦，將他招式的排列打亂！
    if (activePlayerCard.hasEnergyMeter) {
      addEnergy(selectedMove.energy || 10);
      if (energy >= 100) {
        energy = 0;
        if (energyFill) energyFill.style.width = "0%";
        if (energyValue) energyValue.textContent = "0%";
        playRaicheUltimateCutscene(() => {
          const targetCardEl = document.querySelector("#opponentCardPanel");
          playMegaGreenExplosion(targetCardEl, () => {
            updateTurnBadge('💥【雷切小弟弟】終極奧義核爆！【領域展開，超究極冥王拔不出來術登登登dua郎之炮】！全場灰飛煙滅！');
            applyDamage("opponent", 999999999, playerStatus, opponentStatus);
            selectedMove.cooldownRemaining = selectedMove.cooldown !== undefined ? selectedMove.cooldown : 1;
            selectedMove.justUsed = true;
            if (starter === "opponent") decrementCooldowns();
            if (opponentHP <= 0) {
              handleOpponentCardDefeated();
              return;
            }
            currentTurn = "opponent";
            renderMoves();
            renderOpponentMoves();
            setTimeout(opponentTurn, 1000);
          });
        });
        return;
      }
    }
    selectedMove.cooldownRemaining = selectedMove.cooldown !== undefined ? selectedMove.cooldown : 1;
    selectedMove.justUsed = true; // 正在進行的回合出招，當輪結束不計入冷卻完成
    if (starter === "opponent") decrementCooldowns();
    if (playerGlitchTurns > 0) {
      playerGlitchTurns--;
      if (playerGlitchTurns === 0) removeGlitchEffectFromTarget("player");
    }
    updateFieldStatusTags();
    updateTurnBadge("🌀【雷切小弟弟】施展 G 招！對手卡牌與所有招式字元全數陷入亂碼一局，按鍵順序全面打亂！");
    currentTurn = "opponent";
    renderMoves();
    renderOpponentMoves();
    setTimeout(opponentTurn, 1000);
    return;
  }

  // 對「黃楷程」Z招與M1招式機制處理
  const isPlayerHuang = (activePlayerCard && activePlayerCard.name.includes("黃楷程")) ||
    (playerStackedCard && playerStackedCard.name.includes("黃楷程"));
  if (isPlayerHuang) {
    if (selectedMove.key === "Z" || selectedMove.key === "Z招" || selectedMove.name === "切換腳切") {
      const kickMatch = (selectedMove.specialMechanic && selectedMove.specialMechanic.match(/腳切傷害\s*(\d+)/)) || [null, "5000"];
      const kickDamage = kickMatch[1] || "5000";
      const m1Move = playerMoves.find((m) => m.key === "M1");
      if (m1Move) {
        m1Move.name = "腳切";
        m1Move.damage = kickDamage;
      }
      selectedMove.cooldownRemaining = selectedMove.cooldown !== undefined ? selectedMove.cooldown : 2;
      selectedMove.justUsed = true;
      updateTurnBadge(`🥋【黃楷程】切換為「腳切」姿態！M1 傷害提升至 ${kickDamage}！`);
      renderMoves();
      if (starter === "opponent") decrementCooldowns();
      if (playerGlitchTurns > 0) {
        playerGlitchTurns--;
        if (playerGlitchTurns === 0) removeGlitchEffectFromTarget("player");
      }
      currentTurn = "opponent";
      setTimeout(opponentTurn, 1000);
      return;
    } else if (selectedMove.key === "M1" && selectedMove.name === "腳切") {
      setTimeout(() => {
        const m1 = playerMoves.find((m) => m.key === "M1");
        if (m1) {
          const cardRef = (activePlayerCard && activePlayerCard.name.includes("黃楷程")) ? activePlayerCard : playerStackedCard;
          const origM1 = (cardRef && cardRef.moves && cardRef.moves.find((m) => m.key === "M1")) || { damage: "10000" };
          m1.name = "雷切";
          m1.damage = origM1.damage || "10000";
          renderMoves();
        }
      }, 0);
    }
  }

  // 計算傷害與特殊效果
  let damage = parseDamageValue(selectedMove.damage);

  // 陳豆豆招式機制：50% 黑閃 (x1.5) + 八塊腹肌Driver團團長「屌切」傷害 (+500)
  const isChenDouDouSkill = (activePlayerCard && activePlayerCard.name && activePlayerCard.name.includes("陳豆豆")) ||
    (selectedMove.specialMechanic && selectedMove.specialMechanic.includes("黑閃"));

  if (isChenDouDouSkill && (selectedMove.name.includes("黑閃") || selectedMove.name.includes("發怒") || (selectedMove.specialMechanic && selectedMove.specialMechanic.includes("黑閃")))) {
    const isBlackFlash = Math.random() < 0.5;
    const baseDmg = parseDamageValue(selectedMove.damage) || 6000;
    const driverCutDmg = 500; // 八塊腹肌Driver團團長屌切傷害

    if (isBlackFlash) {
      const flashDmg = Math.floor(baseDmg * 1.5);
      damage = flashDmg + driverCutDmg;
      triggerScreenShake();
      updateTurnBadge(`⚡🖤【陳豆豆】狂暴大叫「干！」觸發 50% 黑閃暴擊（傷害 x1.5 = ${flashDmg}）！召喚八塊腹肌Driver團長衝出屌切(+${driverCutDmg})！共造成 ${damage} 點毀滅傷害！`);
    } else {
      damage = baseDmg + driverCutDmg;
      triggerScreenShake();
      updateTurnBadge(`🔥【陳豆豆】狂暴大叫「干！」召喚八塊腹肌Driver團長衝出補上屌切(+${driverCutDmg})！共造成 ${damage} 點重擊！`);
    }
  }

  if (selectedMove.name === "後撤步雷切") playerStatus.defense += 1000;
  if (selectedMove.name === "召喚八塊腹肌") {
    playerStatus.defense += 2000; // 獲得2000防禦力
  }

  // 支援自訂特殊機制關鍵字自動生效
  if (selectedMove.specialMechanic) {
    const sm = selectedMove.specialMechanic;
    if (sm.includes("防禦") || sm.includes("腹肌") || sm.includes("護甲")) {
      const defMatch = sm.match(/\d+/);
      const defVal = defMatch ? parseInt(defMatch[0]) : 1000;
      playerStatus.defense += defVal;
    }
    if (sm.includes("減半")) {
      opponentStatus.damageHalf = true;
    }
  }

  // 給佬®+姜敦硯 特殊招式機制 (玩家施展)
  const isPlayerGeilao = activePlayerCard && (activePlayerCard.name.includes("給佬") || activePlayerCard.name.includes("姜敦硯"));

  if (isPlayerGeilao) {
    if (selectedMove.key === "M1" || selectedMove.name === "靠近對方") {
      playerGeilaoApproached = true;
      updateTurnBadge("🏃‍♂️【給佬®+姜敦硯】成功靠近對方！全套掰開連招正式解鎖！");
    } else if (selectedMove.key === "Z" || (selectedMove.specialMechanic && selectedMove.specialMechanic.includes("傷害永久減半"))) {
      opponentCardDamageMult *= 0.5;
      triggerScreenShake();
      updateTurnBadge(`🥋【給佬®+姜敦硯】衝上前掰開！造成 ${damage} 傷害！對手當前戰鬥牌傷害永久減半（現為 ${(opponentCardDamageMult * 100).toFixed(0)}%）！`);
    } else if (selectedMove.key === "X" || (selectedMove.specialMechanic && (selectedMove.specialMechanic.includes("/3") || selectedMove.specialMechanic.includes("再次")))) {
      opponentCardDamageMult *= (1 / 3);
      triggerScreenShake();
      updateTurnBadge(`👐【給佬®+姜敦硯】塗滿雙手精X掰開對手的頭！造成 ${damage} 傷害！對手當前牌傷害再次除以 3（現為 ${(opponentCardDamageMult * 100).toFixed(0)}%）！`);
    } else if (selectedMove.key === "C" || (selectedMove.specialMechanic && selectedMove.specialMechanic.includes("雜訊"))) {
      isNoiseActive = true;
      // 任何視覺效果只賦予對方（對手側），我方畫面絕不加全螢幕雜訊
      const oppPanel = document.querySelector("#opponentCardPanel");
      if (oppPanel) oppPanel.classList.add("card-noise-interference");
      const oppList = document.querySelector("#opponentMoveList");
      if (oppList) oppList.classList.add("card-noise-interference");
      // 如果對方是電腦，則將他招式的排列打亂！
      scrambleOpponentMoves();
      triggerScreenShake();
      updateTurnBadge(`🔊【給佬®+姜敦硯】把你耳朵掰開塞Dixx進去！造成 ${damage} 傷害！對手（電腦）受到強烈雜訊干擾，招式排列被徹底打亂！`);
    } else if (selectedMove.key === "V" || selectedMove.name.includes("自己掰開")) {
      opponentGlobalDamageMult = 0.25;
      triggerScreenShake();
      updateTurnBadge(`🌌【給佬®+姜敦硯】領域展開，自己掰開！造成 ${damage} 毀滅傷害！對手以後不管換任何牌，打出的攻擊傷害永久降為 1/4！`);
    } else if (selectedMove.key === "F" || (selectedMove.specialMechanic && selectedMove.specialMechanic.includes("回復血量2000"))) {
      const healAmount = Math.min(2000, playerMaxHP - playerHP);
      playerHP += healAmount;
      const plyHPText = document.querySelector("#cardHealth");
      if (plyHPText) plyHPText.textContent = playerHP;
      updateTurnBadge(`🏃‍♂️【給佬®+姜敦硯】快速下樓梯逃跑，Driver團長掩護！回復了 ${healAmount} 點生命值！`);
    }
  }

  // 👑 Tier 4 終極超階牌 / Tier 2 超階牌 特異對決機制
  const playerTier = getCardTier(activePlayerCard);
  const oppTier = getCardTier(opponentActiveCard);

  if (activePlayerCard && activePlayerCard.name && activePlayerCard.name.includes("三方勢力")) {
    damage = 999999999;
  }

  // --- Tier 4 終極超階牌特異對決判定（代表直接獲勝、打不死、不用讓對方先出招） ---
  if (playerTier === 4 || oppTier === 4) {
    if (playerTier === 4 && oppTier < 4) {
      selectedMove.cooldownRemaining = selectedMove.cooldown !== undefined ? selectedMove.cooldown : 0;
      selectedMove.justUsed = true;
      playSanfangMoveAnimation(selectedMove, false, () => {
        triggerScreenShake();
        updateTurnBadge(`👑🌌💥【三方勢力 (背面)】Tier 4 至尊神威爆發！【直接獲勝・打不死】！全場直接判勝！`);
        opponentHP = 0;
        opponentHandCards = []; // 對手全手牌直接蒸發
        if (opponentStackedCard) opponentStackedCard = null;
        renderMoves();
        renderOpponentMoves();
        updateBattleCardsVisual();
        showBattleResult(true, "👑🌌💥【Tier 4 至尊神威】三方勢力 (背面) 領域展開！代表直接獲勝！取得全場總勝利！");
      });
      return;
    }
    if (playerTier < 4 && oppTier === 4) {
      triggerScreenShake();
      updateTurnBadge(`🛡️🌌✨ 對手【${opponentActiveCard.name}】身為 Tier 4 終極超階牌【打不死】！完全免疫我方一切攻擊與必殺！受到 0 點傷害！`);
      selectedMove.cooldownRemaining = selectedMove.cooldown !== undefined ? selectedMove.cooldown : 0;
      selectedMove.justUsed = true;
      if (starter === "opponent") decrementCooldowns();
      renderMoves();
      renderOpponentMoves();
      currentTurn = "opponent";
      setTimeout(opponentTurn, 1000);
      return;
    }
    if (playerTier === 4 && oppTier === 4) {
      selectedMove.cooldownRemaining = selectedMove.cooldown !== undefined ? selectedMove.cooldown : 0;
      selectedMove.justUsed = true;
      playSanfangMoveAnimation(selectedMove, false, () => {
        triggerScreenShake();
        updateTurnBadge(`💥💥 Tier 4 宿命相碰！我方【${activePlayerCard.name}】先手引爆【${selectedMove.name}】！直接取得全場總勝利！`);
        opponentHP = 0;
        opponentHandCards = [];
        if (opponentStackedCard) opponentStackedCard = null;
        renderMoves();
        renderOpponentMoves();
        updateBattleCardsVisual();
        showBattleResult(true, "💥💥 Tier 4 宿命相碰先手制勝！直接取得全場總勝利！");
      });
      return;
    }
  }

  if (playerTier === 2 || oppTier === 2) {
    // 1. 三方勢力 vs 覺醒合體牌（Tier 2 vs Tier 3）
    if (playerTier === 2 && oppTier === 3) {
      triggerScreenShake();
      updateTurnBadge(`🛡️✨ 對手覺醒合體牌【${opponentActiveCard.name}】位階高於三方勢力，處於完全無敵狀態！三方勢力無法對其造成傷害！`);
      selectedMove.cooldownRemaining = selectedMove.cooldown !== undefined ? selectedMove.cooldown : 0;
      selectedMove.justUsed = true;
      if (starter === "opponent") decrementCooldowns();
      renderMoves();
      renderOpponentMoves();
      currentTurn = "opponent";
      setTimeout(opponentTurn, 1000);
      return;
    }
    if (playerTier === 3 && oppTier === 2) {
      selectedMove.cooldownRemaining = selectedMove.cooldown !== undefined ? selectedMove.cooldown : 0;
      selectedMove.justUsed = true;
      if (starter === "opponent") decrementCooldowns();
      playSanfangMoveAnimation(selectedMove, false, () => {
        updateTurnBadge(`👑💥 覺醒合體牌神威！我方覺醒合體牌【${activePlayerCard.name}】位階凌駕於三方勢力之上，直接將對手【${opponentActiveCard.name}】瞬間抹殺！`);
        opponentHP = 0;
        handleOpponentCardDefeated();
        renderMoves();
        renderOpponentMoves();
      });
      return;
    }

    // 2. 三方勢力 vs 普通合體牌（Tier 2 vs Tier 1）
    if (playerTier === 2 && oppTier === 1) {
      selectedMove.cooldownRemaining = selectedMove.cooldown !== undefined ? selectedMove.cooldown : 0;
      selectedMove.justUsed = true;
      if (starter === "opponent") decrementCooldowns();
      playSanfangMoveAnimation(selectedMove, false, () => {
        updateTurnBadge(`👑💥【三方勢力】超階威壓！三方勢力位階高於普通合體牌，絕不進入剪刀石頭布！直接將對手【${opponentActiveCard.name}】瞬間抹殺！`);
        opponentHP = 0;
        handleOpponentCardDefeated();
        renderMoves();
        renderOpponentMoves();
      });
      return;
    }
    if (playerTier === 1 && oppTier === 2) {
      damage = 11111;
      updateTurnBadge(`🛡️【三方勢力】超階威壓！我方普通合體牌【${activePlayerCard.name}】的攻擊遭超階壓制削弱，僅能造成 11111 點微量傷害！不進入剪刀石頭布對決！`);
      applyDamage("opponent", 11111, playerStatus, opponentStatus);
      selectedMove.cooldownRemaining = selectedMove.cooldown !== undefined ? selectedMove.cooldown : 0;
      selectedMove.justUsed = true;
      if (starter === "opponent") decrementCooldowns();
      if (playerGlitchTurns > 0) {
        playerGlitchTurns--;
        if (playerGlitchTurns === 0) {
          updateTurnBadge("✨ 亂碼雜訊消散，我方卡牌字元與攻擊按鈕排列順序完全恢復正常！");
        }
      }
      renderMoves();
      renderOpponentMoves();
      updateBattleCardsVisual();
      updatePlayerInfo();
      currentTurn = "opponent";
      setTimeout(opponentTurn, 1000);
      return;
    }

    // 3. 三方勢力 vs 三方勢力（Tier 2 vs Tier 2）
    if (playerTier === 2 && oppTier === 2) {
      selectedMove.cooldownRemaining = selectedMove.cooldown !== undefined ? selectedMove.cooldown : 0;
      selectedMove.justUsed = true;
      if (starter === "opponent") decrementCooldowns();
      updateTurnBadge(`💥💥 三方勢力宿命相碰！我方【${activePlayerCard.name}】先手引爆【${selectedMove.name}】！直接將對手瞬間抹殺！`);
      opponentHP = 0;
      handleOpponentCardDefeated();
      renderMoves();
      renderOpponentMoves();
      return;
    }
  }

  // 檢查是否為合體牌之間的世紀命運對決！
  const isPlayerDudu = activePlayerCard && activePlayerCard.name && activePlayerCard.name.includes("嘟嘟團合體");
  const isOppDriver = opponentActiveCard && opponentActiveCard.name && opponentActiveCard.name.includes("Driver") && opponentActiveCard.name.includes("合體");
  const isPlayerDriver = activePlayerCard && activePlayerCard.name && activePlayerCard.name.includes("Driver") && activePlayerCard.name.includes("合體");
  const isOppDudu = opponentActiveCard && opponentActiveCard.name && opponentActiveCard.name.includes("嘟嘟團合體");
  const isPlayerHdg = activePlayerCard && activePlayerCard.name && activePlayerCard.name.includes("黃楷程X大迪克XGay隊友");
  const isOppHdg = opponentActiveCard && opponentActiveCard.name && opponentActiveCard.name.includes("黃楷程X大迪克XGay隊友");
  const isPlayerOtherFusion = isPlayerDudu || isPlayerDriver;
  const isOppOtherFusion = isOppDudu || isOppDriver;

  const isHdgVsOtherFusion = (isPlayerHdg && isOppOtherFusion) || (isOppHdg && isPlayerOtherFusion);
  if ((isPlayerDudu && isOppDriver) || (isPlayerDriver && isOppDudu) || isHdgVsOtherFusion) {
    const isFusionBack = (card) => Boolean(card && card.name && (card.name.includes("背面") || card.isFullyInvincible || (card.backCard && card.backCard.name && card.backCard.name.includes("黃楷程X大迪克XGay隊友"))));
    const isPlayerBack = isFusionBack(activePlayerCard);
    const isOppBack = isFusionBack(opponentActiveCard);

    if (isPlayerBack && !isOppBack) {
      selectedMove.cooldownRemaining = selectedMove.cooldown !== undefined ? selectedMove.cooldown : 0;
      selectedMove.justUsed = true;
      if (starter === "opponent") decrementCooldowns();
      updateTurnBadge(`👑💥 合體牌背面壓制！【${activePlayerCard.name}】直接擊潰正面合體牌【${opponentActiveCard.name}】！無須猜拳直接獲勝！`);
      opponentHP = 0;
      handleOpponentCardDefeated();
      renderMoves();
      renderOpponentMoves();
      return;
    }
    if (!isPlayerBack && isOppBack) {
      selectedMove.cooldownRemaining = selectedMove.cooldown !== undefined ? selectedMove.cooldown : 0;
      selectedMove.justUsed = true;
      if (starter === "opponent") decrementCooldowns();
      updateTurnBadge(`💥 合體牌背面壓制！對手背面合體牌【${opponentActiveCard.name}】直接擊潰我方【${activePlayerCard.name}】！`);
      playerHP = 0;
      handlePlayerCardDefeated();
      renderMoves();
      renderOpponentMoves();
      return;
    }

    const rpsOptions = {};
    if (isPlayerHdg && isOppOtherFusion) {
      rpsOptions.playerWinChance = 1 / 3;
    } else if (isOppHdg && isPlayerOtherFusion) {
      rpsOptions.playerWinChance = 2 / 3;
    }
    triggerRockPaperScissors("player", (rpsWinner) => {
      selectedMove.cooldownRemaining = selectedMove.cooldown !== undefined ? selectedMove.cooldown : 0;
      selectedMove.justUsed = true;
      if (starter === "opponent") decrementCooldowns();

      if (rpsWinner === "player") {
        updateTurnBadge(`🏆💥 命運剪刀石頭布【我方獲勝】！【${activePlayerCard.name}】猜拳擊潰對手【${opponentActiveCard.name}】！直接將對手抹殺退場！`);
        opponentHP = 0;
        handleOpponentCardDefeated();
      } else {
        updateTurnBadge(`💥 命運剪刀石頭布【對手獲勝】！對手【${opponentActiveCard.name}】猜拳擊潰我方【${activePlayerCard.name}】！直接將我方抹殺退場！`);
        playerHP = 0;
        handlePlayerCardDefeated();
      }
      renderMoves();
      renderOpponentMoves();
    }, rpsOptions);
    return;
  }

  // Driver團合體 (背面) 超華麗紅色自爆（覆蓋敵人戰鬥牌）
  if (isPlayerDriver && activePlayerCard.name && activePlayerCard.name.includes("背面")) {
    damage = 999999999;
    playDriverRedExplosionAnimation(false, () => {
      updateTurnBadge("💥🔥【Driver團合體 (背面)】發動超華麗紅色自爆！巨大紅蓮爆炎覆蓋對手戰鬥牌！造成無限 (999,999,999) 點毀滅傷害！");
      applyDamage("opponent", 999999999, playerStatus, opponentStatus);
      selectedMove.cooldownRemaining = selectedMove.cooldown !== undefined ? selectedMove.cooldown : 0;
      selectedMove.justUsed = true;
      if (starter === "opponent") decrementCooldowns();
      updateFieldStatusTags();
      if (opponentHP <= 0) handleOpponentCardDefeated();
      renderMoves();
      renderOpponentMoves();
    });
    return;
  }

  // 黃楷程X大迪克XGay隊友 僅限 (背面) 攻擊時觸發：旋轉飛彈 + 黃色華麗爆炸
  const isPlayerHdgBack = Boolean(isPlayerHdg && (activePlayerCard.name.includes("背面") || activePlayerCard.name.includes("CS2猥褻團")));
  if (isPlayerHdgBack) {
    damage = 999999999;
    playHuangDiGayFlyingAnimation(false, () => {
      updateTurnBadge("💥✨【黃楷程X大迪克XGay隊友 (背面)】發射 AW-PP、HErection、M249、Beehive 旋轉飛往對手！引發黃色華麗爆炸！造成無限 (999,999,999) 點毀滅傷害！");
      applyDamage("opponent", 999999999, playerStatus, opponentStatus);
      selectedMove.cooldownRemaining = selectedMove.cooldown !== undefined ? selectedMove.cooldown : 0;
      selectedMove.justUsed = true;
      if (starter === "opponent") decrementCooldowns();
      updateFieldStatusTags();
      if (opponentHP <= 0) handleOpponentCardDefeated();
      renderMoves();
      renderOpponentMoves();
    });
    return;
  }

  // 嘟嘟團合體 特殊機制 (傷害無限)
  if (isPlayerDudu) {
    damage = 999999999;
    const isDuduTrainMove = activePlayerCard.name.includes("背面") ||
      (selectedMove && selectedMove.name && (selectedMove.name.includes("嘟嘟火車") || selectedMove.name.includes("火車")));

    if (isDuduTrainMove) {
      playDuduTrainFlyingAnimation(false, () => {
        updateTurnBadge("🚂💨💥💥💥【嘟嘟團合體 (背面)】爆發【究極嘟之力】！【領域展開，嘟嘟火車】！觸發 1+0% 嘟閃！【即刻嘟死】！造成無限 (999,999,999) 點毀滅傷害！");
        applyDamage("opponent", 999999999, playerStatus, opponentStatus);
        selectedMove.cooldownRemaining = selectedMove.cooldown !== undefined ? selectedMove.cooldown : 0;
        selectedMove.justUsed = true;
        if (starter === "opponent") decrementCooldowns();
        if (playerGlitchTurns > 0) {
          playerGlitchTurns--;
          if (playerGlitchTurns === 0) removeGlitchEffectFromTarget("player");
        }
        updateFieldStatusTags();
        if (opponentHP <= 0) {
          handleOpponentCardDefeated();
          return;
        }
        currentTurn = "opponent";
        renderMoves();
        renderOpponentMoves();
        setTimeout(opponentTurn, 1000);
      });
      return;
    } else {
      triggerScreenShake();
      updateTurnBadge("🚂💨💥💥💥【嘟嘟團合體】全員合體出擊！發動【嘟吧嘟】！造成無限 (999,999,999) 點毀天滅地極致巨量傷害！");
    }
  }

  // Driver團合體 (最強團體 OP 奧義) 招式機制
  const isDriverCombo = activePlayerCard && activePlayerCard.name && activePlayerCard.name.includes("Driver團合體");
  if (isDriverCombo) {
    damage = 999999999; // Driver團合體出招必為無限級毀滅傷害！
    if (selectedMove.name.includes("DRIVE") || selectedMove.key === "一起") {
      triggerScreenShake();
      updateTurnBadge("🔥🌌【最強團體 OP 奧義】全員集結！一起發動【領域展開，DRIVE！！！！】！震撼天地，造成無限毀滅核爆！");
    } else if (selectedMove.name.includes("自爆")) {
      triggerScreenShake();
      updateTurnBadge(`💣💥【Driver團合體】全員合體大自爆！發動【${selectedMove.name}】！造成無限毀滅核爆重創！`);
    } else if (selectedMove.name.includes("發怒干")) {
      damage = 8000;
      triggerScreenShake();
      updateTurnBadge("💢⚡【Driver團合體】陳豆豆狂暴大叫「干！」觸發 100% 黑閃暴擊！重創對手 8000 點傷害！");
    } else if (selectedMove.name.includes("自己掰開")) {
      opponentGlobalDamageMult = 0.25;
      triggerScreenShake();
      updateTurnBadge("👐✨【Driver團合體】給佬姜敦硯【自己掰開！】造成 15000 傷害！對手往後所有牌傷害全面降為 1/4！");
    } else if (selectedMove.name.includes("反掰開")) {
      damage = 5000;
      triggerScreenShake();
      updateTurnBadge("🐕💥【Driver團合體】林走狗凶猛咆哮【反掰開！】！造成 5000 點傷害！");
    } else {
      triggerScreenShake();
      updateTurnBadge(`💥【Driver團合體】發動【${selectedMove.name}】！造成無限毀滅傷害！`);
    }
  }

  // 盧三角 特殊招式機制 (玩家施展)
  const isPlayerLu = (activePlayerCard && activePlayerCard.name && activePlayerCard.name.includes("盧三角")) ||
    (playerStackedCard && playerStackedCard.name && playerStackedCard.name.includes("盧三角"));
  if (isPlayerLu) {
    if (selectedMove.name.includes("三角銳角攻擊")) {
      triggerScreenShake();
      updateTurnBadge(`📐【盧三角】發動【三角銳角攻擊】(67^2)！幾何銳角精準切割，造成 ${damage} (4489) 點高額暴擊傷害！`);
    } else if (selectedMove.name.includes("三角衝刺")) {
      triggerScreenShake();
      updateTurnBadge(`🔺💨【盧三角】高速啟動【三角衝刺】！造成 ${damage} 點極速衝撞重擊！`);
    } else if (selectedMove.name.includes("不搞了")) {
      opponentStatus.stunned = true;
      triggerScreenShake();
      updateTurnBadge(`🔺【盧三角】施展【三角....不搞了】！造成 ${damage} 傷害！對手滿臉問號直接傻眼，不能發招一局！`);
    } else if (selectedMove.name.includes("羅波攻擊")) {
      triggerScreenShake();
      updateTurnBadge(`🥕【盧三角】大力投擲巨型【羅波攻擊】！造成 ${damage} 點沉重打擊！`);
    } else if (selectedMove.name.includes("性感動作")) {
      opponentStatus.stunned = true;
      triggerScreenShake();
      updateTurnBadge(`💃【盧三角】突然擺出極度魅惑的【性感動作】！造成 ${damage} 點精神暴擊！對手完全看呆，停止出招一回合！`);
    } else if (selectedMove.name.includes("火柴人") || selectedMove.name.includes("貓貓")) {
      triggerScreenShake();
      updateTurnBadge(`🐱【盧三角】召喚【火柴人&貓貓】！(1+1+1+1+1+0+0+4+4+4)*70 算式連攜爆發，造成 ${damage} 點連續重創！`);
    }
  }

  // 子均大爺 特殊招式機制 (玩家施展)
  const isPlayerZijun = (activePlayerCard && activePlayerCard.name && activePlayerCard.name.includes("子均大爺")) ||
    (playerStackedCard && playerStackedCard.name && playerStackedCard.name.includes("子均大爺"));
  if (isPlayerZijun) {
    if (selectedMove.name.includes("嘟") && !selectedMove.name.includes("火車")) {
      triggerScreenShake();
      updateTurnBadge(`👉【子均大爺】施展【嘟】！精準嘟人，造成 ${damage} 點傷害！`);
    } else if (selectedMove.name.includes("籃球砸你的")) {
      opponentStatus.stunned = true;
      triggerScreenShake();
      updateTurnBadge(`🏀💥【子均大爺】大力施展【籃球砸你的..】！造成 ${damage} 傷害！對手被籃球迎面暴打直接暈眩，停止發招一局！`);
    } else if (selectedMove.name.includes("我要男上加男")) {
      playerHP = playerHP * 2;
      playerMaxHP = Math.max(playerMaxHP, playerHP);
      triggerScreenShake();
      const plyHPText = document.querySelector("#cardHealth");
      if (plyHPText) plyHPText.textContent = playerStackedCard ? `${playerHP} (+${playerStackedHP} 疊牌)` : playerHP;
      updateTurnBadge(`♂️🔥【子均大爺】基情大喊「我要男上加男！」全身熱血沸騰！目前血量翻倍（現為 ${playerHP} HP）！造成 ${damage} 點傷害！`);
      updateBattleCardsVisual();
    } else if (selectedMove.name.includes("社會菁英壓力大")) {
      triggerScreenShake();
      updateTurnBadge(`💼💥【子均大爺】釋放【社會菁英壓力大】！造成 ${damage} 傷害後，排山倒海的菁英壓力將對手現有血量直接砍半！`);
    } else if (selectedMove.name.includes("簡易嘟嘟火車")) {
      triggerScreenShake();
      updateTurnBadge(`🚂💨💨【子均大爺】六局存活爆發！開動【簡易嘟嘟火車】！嘟嘟嘟狂暴輾壓！造成 ${damage} (100,000) 點毀天滅地極致巨量傷害！`);
    }
  }

  // 棒球小王子 特殊招式機制 (玩家施展)
  const isPlayerBaseball = (activePlayerCard && activePlayerCard.name && activePlayerCard.name.includes("棒球小王子")) ||
    (playerStackedCard && playerStackedCard.name && playerStackedCard.name.includes("棒球小王子"));
  if (isPlayerBaseball) {
    if (selectedMove.name.includes("全壘打") || (selectedMove.specialMechanic && selectedMove.specialMechanic.includes("四局"))) {
      selectedMove.cooldown = 5;
      opponentStatus.stunnedTurns = 4;
      opponentStatus.stunned = true;
      triggerScreenShake();
      updateTurnBadge("⚾💥💥💥【棒球小王子】揮動球棒轟出驚天【全壘打】！球直接把對手轟飛！對手陷入深度暈眩，連續四局不能出招！（剩餘 4 局，全壘打進入 5 局冷卻）");
    } else if (selectedMove.name.includes("打")) {
      triggerScreenShake();
      updateTurnBadge(`⚾【棒球小王子】揮動球棒施展【打】！精準擊中對手，造成 ${damage} 點傷害！`);
    }
  }

  // 林走狗 特殊招式機制 (玩家施展)
  const isPlayerLin = (activePlayerCard && activePlayerCard.name.includes("林走狗")) ||
    (playerStackedCard && playerStackedCard.name.includes("林走狗"));
  const isLinSummonMove = selectedMove.name === "召喚團長" || (selectedMove.name.includes("召喚") && selectedMove.name.includes("團長") && !selectedMove.name.includes("屌切"));
  if (isPlayerLin || (selectedMove.specialMechanic && selectedMove.specialMechanic.includes("姜敦硯必殺")) || isLinSummonMove) {
    if (selectedMove.name === "反掰開" || (selectedMove.specialMechanic && selectedMove.specialMechanic.includes("姜敦硯必殺"))) {
      const isOppGeilao = (opponentActiveCard && (opponentActiveCard.name.includes("給佬") || opponentActiveCard.name.includes("姜敦硯"))) ||
        (opponentStackedCard && (opponentStackedCard.name.includes("給佬") || opponentStackedCard.name.includes("姜敦硯")));
      if (isOppGeilao) {
        damage = 999999999999999;
        triggerScreenShake();
        updateTurnBadge("🐕💥【林走狗】施展【反掰開】！對手正是姜敦硯！觸發特攻絕對必殺！直接將姜敦硯瞬間抹殺！");
      } else {
        updateTurnBadge(`🐕【林走狗】施展【反掰開】！造成 ${damage} 傷害！（對手不是姜敦硯，未觸發必殺）`);
      }
    } else if (isLinSummonMove) {
      if (playerStackedCard) {
        updateTurnBadge("🐕💪🥞【林走狗】大聲吠叫！八塊腹肌Driver團長已在場疊牌共鬥！造成 500 傷害！");
      } else {
        // 1. 若備戰區存在 Driver 團長，將其移出（嚴格排除 Driver團合體，避免誤刪合體牌）
        const isLeaderCard = (c) => c && c.name && (c.name.includes("八塊腹肌") || c.name.includes("Driver團長") || c.name.includes("團長")) && !c.name.includes("合體");
        const oppDriverIdx = opponentHandCards.findIndex(isLeaderCard);
        if (oppDriverIdx !== -1) {
          opponentHandCards.splice(oppDriverIdx, 1);
        }
        const myDriverIdx = playerHandCards.findIndex(isLeaderCard);
        if (myDriverIdx !== -1) {
          playerHandCards.splice(myDriverIdx, 1);
        }

        // 2. 若敵方場上戰鬥牌正是 Driver 團長，直接強行奪取至我方！
        if (opponentActiveCard && isLeaderCard(opponentActiveCard)) {
          opponentActiveCard = null;
          if (opponentHandCards.length > 0) {
            playOpponentNextCard();
          } else {
            const opponentCardPanel = document.querySelector("#opponentCardPanel");
            const opponentEmptyFieldSlot = document.querySelector("#opponentEmptyFieldSlot");
            if (opponentCardPanel) {
              opponentCardPanel.hidden = true;
              opponentCardPanel.setAttribute("hidden", "");
              opponentCardPanel.style.display = "none";
            }
            if (opponentEmptyFieldSlot) {
              opponentEmptyFieldSlot.hidden = false;
              opponentEmptyFieldSlot.removeAttribute("hidden");
              opponentEmptyFieldSlot.style.display = "";
            }
          }
        }

        // 3. 取得 Driver 團長卡牌模板並實例化（嚴格排除 Driver團合體）
        const driverDef = defaultCards.find(isLeaderCard) || cards.find(isLeaderCard);
        if (driverDef) {
          const summonedDriver = JSON.parse(JSON.stringify(driverDef));
          summonedDriver.health = String(summonedDriver.health || "19999");

          // 4. 雙卡同時留在戰鬥牌區，不要合體成一張牌！
          // 林走狗保持為主位戰鬥牌 (Card 1)
          // 召喚的團長作為並肩出戰的第二張戰鬥牌 (Card 2)
          playerStackedCard = summonedDriver;
          const healthStr = String(summonedDriver.health || "19999").replace(/,/g, "");
          playerStackedMaxHP = parseInt(healthStr) || 19999;
          playerStackedHP = playerStackedMaxHP;

          // 生成雙卡出戰招式清單（同時提供林走狗與團長的所有技能）
          playerMoves = createStackedBattleMoves(activePlayerCard, playerStackedCard);

          // 林走狗剛施展「召喚團長」，林走狗本回合已出招
          playerDualActions.card1Done = true;
          // 團長剛登場，待出招！
          playerDualActions.card2Done = false;

          updateBattleCardsVisual();
          renderHand();
          renderOpponentHand();
          renderMoves();
          updateDeckCounts();
          triggerScreenShake();
          updateTurnBadge("🐕💪【林走狗】大聲吠叫召喚！八塊腹肌Driver團團長（血量 19999）登場並列出戰！兩張牌皆在場上！輪到【Driver團長】出招！（雙卡每局各發一招）");
        }
      }
    }
  }

  // 大迪克 特殊招式機制 (玩家施展，包含召喚 Gay隊友)
  const isPlayerDadike = (activePlayerCard && activePlayerCard.name && activePlayerCard.name.includes("大迪克")) ||
    (playerStackedCard && playerStackedCard.name && playerStackedCard.name.includes("大迪克"));
  const isGaySummonMove = selectedMove.name && selectedMove.name.includes("召喚gay隊友");

  if (isPlayerDadike || isGaySummonMove) {
    if (isGaySummonMove) {
      if (playerStackedCard) {
        updateTurnBadge("👬✨【大迪克】Gay隊友已在場並肩出戰！造成 0 傷害！");
      } else {
        const isGayCard = (c) =>
          Boolean(
            c &&
            c.name &&
            (c.name.includes("Gay隊友") || c.name.includes("gay隊友")) &&
            !c.name.includes("X")
          );
        const oppGayIdx = opponentHandCards.findIndex(isGayCard);
        if (oppGayIdx !== -1) opponentHandCards.splice(oppGayIdx, 1);
        const myGayIdx = playerHandCards.findIndex(isGayCard);
        if (myGayIdx !== -1) playerHandCards.splice(myGayIdx, 1);

        const gayDef = defaultCards.find(isGayCard) || cards.find(isGayCard);
        if (gayDef) {
          const summonedGay = JSON.parse(JSON.stringify(gayDef));
          summonedGay.health = String(summonedGay.health || "9000");
          summonedGay.hideChakra = true;

          playerStackedCard = summonedGay;
          playerStackedMaxHP = 9000;
          playerStackedHP = 9000;

          playerMoves = createStackedBattleMoves(activePlayerCard, playerStackedCard);

          playerDualActions.card1Done = true;
          playerDualActions.card2Done = false;

          updateBattleCardsVisual();
          renderHand();
          renderOpponentHand();
          renderMoves();
          updateDeckCounts();
          triggerScreenShake();
          updateTurnBadge("👬✨【大迪克】大聲呼喚：「Gay隊友救我！」Gay隊友（血量 9000，不顯示查克拉）強勢登場並列出戰！兩張牌皆在場上！輪到【Gay隊友】出招！（雙卡每局各發一招）");
        }
      }
    } else if (selectedMove.name && selectedMove.name.includes("真屌切")) {
      triggerScreenShake();
      updateTurnBadge(`🗡️💥【大迪克】揮動神聖大迪克！施展【真屌切】！強烈刀光重重斬擊對手！造成 ${damage} (5000) 點巨大物理重創！`);
    } else if (selectedMove.name && selectedMove.name.includes("舊電腦之力")) {
      triggerScreenShake();
      const battlePanel = document.querySelector("#battleContainer") || document.body;
      if (battlePanel) {
        battlePanel.style.filter = "blur(1px) contrast(1.15)";
        battlePanel.style.transition = "filter 0.4s ease";
        setTimeout(() => { battlePanel.style.filter = ""; }, 5000);
      }
      updateTurnBadge(`💻💥【大迪克】釋放【舊電腦之力】！造成 ${damage} (40) 點傷害！讓對方電腦卡爆 5 秒（畫面產生延遲）！`);
    } else if (selectedMove.name && selectedMove.name.includes("撞死賽伊德")) {
      triggerScreenShake();
      updateTurnBadge(`🚗💨💥💥【大迪克】油門踩到底！發動【撞死賽伊德】！開著戰車直接狂暴撞飛對手！造成 ${damage} (7000) 點重創！`);
    } else if (selectedMove.name && (selectedMove.name.includes("干你娘") || selectedMove.name.includes("豆豆"))) {
      triggerScreenShake();
      updateTurnBadge(`🤬⚡💥💥💥【大迪克】爆裂大吼【干你娘】VS豆豆震撼全場！音波如核爆破空！造成 ${damage} (15000) 點極致暴擊傷害！`);
    } else if (selectedMove.name && selectedMove.name.includes("極限拉扯")) {
      const healAmt = Math.min(3000, playerMaxHP - playerHP);
      playerHP += healAmt;
      const plyHPText = document.querySelector("#cardHealth");
      if (plyHPText) plyHPText.textContent = playerStackedCard ? `${playerHP} / ${playerMaxHP}` : playerHP;
      updateTurnBadge(`🔄🩹【大迪克】施展【極限拉扯】！極限拉扯走位，為自己回復了 ${healAmt} 點生命值！`);
    } else if (selectedMove.name && selectedMove.name.includes("大迪克壓頂")) {
      opponentStatus.damageHalf = true;
      triggerScreenShake();
      updateTurnBadge(`🐘💥【大迪克】泰山壓頂重重壓制對手！造成 ${damage} 點重創！使對手下一招傷害減半！`);
    } else if (selectedMove.name && selectedMove.name.includes("大迪克敲擊")) {
      triggerScreenShake();
      updateTurnBadge(`💥【大迪克】揮動巨大迪克迎頭重擊！造成 ${damage} 點沉重打擊！`);
    } else if (selectedMove.name && selectedMove.name.includes("大迪克神威")) {
      triggerScreenShake();
      updateTurnBadge(`⚡🌟【大迪克】釋放無上神威！神聖巨光引發天地劇烈震動！造成 ${damage} 點極致暴擊重創！`);
    }
  }

  // Gay隊友 特殊招式機制 (玩家施展：G招開車撞擊、0招偷對方一張牌)
  const isPlayerGay = (activePlayerCard && (activePlayerCard.name.includes("Gay隊友") || activePlayerCard.name.includes("gay隊友"))) ||
    (playerStackedCard && (playerStackedCard.name.includes("Gay隊友") || playerStackedCard.name.includes("gay隊友")));

  if (isPlayerGay) {
    if (selectedMove.key === "G" || (selectedMove.name && selectedMove.name.includes("三角洲"))) {
      triggerScreenShake();
      updateTurnBadge(`🚗💥💥💥【Gay隊友】開動巨大三角洲戰車【如果三角洲可以吃和開車】！狂暴衝撞對手！造成 ${damage} (3000) 點重創！`);
    } else if (selectedMove.key === "0" || (selectedMove.name && selectedMove.name.includes("非洲之心"))) {
      triggerScreenShake();
      if (opponentHandCards && opponentHandCards.length > 0) {
        const randIdx = Math.floor(Math.random() * opponentHandCards.length);
        const stolenCard = opponentHandCards.splice(randIdx, 1)[0];
        playerHandCards.push(stolenCard);
        renderHand();
        renderOpponentHand();
        updateDeckCounts();
        updateTurnBadge(`🃏💨🤏【Gay隊友】施展迷你0招【搶你非洲之心】！偷走對手一張手牌【${stolenCard.name}】歸我方所有！並造成 ${damage} (100) 點傷害！`);
      } else {
        updateTurnBadge(`🃏💨🤏【Gay隊友】施展迷你0招【搶你非洲之心】！對手手牌已空未偷到手牌，但造成了 ${damage} (100) 點傷害！`);
      }
    }
  }

  // 判斷是否為「切換人格騙術色誘」或「往你嘴裡塞迪克」招式（對手停止發招一局，施招者連續出招）
  const isCharm = selectedMove.name === "切換人格騙術色誘" ||
    selectedMove.name === "往你嘴裡塞迪克" ||
    (selectedMove.specialMechanic && (selectedMove.specialMechanic.includes("停止") || selectedMove.specialMechanic.includes("色誘")));

  // 大迪克背面：迪克拉繼承者之力 (100% 迪閃，使用後本卡牌作廢，其他所有我方卡牌打出之傷害皆因迪閃而 x1.5)
  if (selectedMove.name && selectedMove.name.includes("迪克拉繼承者之力")) {
    playerDiFlashActive = true;
    triggerScreenShake();
    updateFieldStatusTags();

    updateTurnBadge("⚡🌟【大迪克 (背面)】釋放【迪克拉繼承者之力】！100%迪閃共鳴覺醒！我方所有卡牌打出之傷害永久 ×1.5！大迪克燃盡力量，本卡牌作廢！");

    selectedMove.cooldownRemaining = 0;
    selectedMove.justUsed = true;
    if (starter === "opponent") decrementCooldowns();

    // 本張卡牌作廢：生命值歸 0 退場
    playerHP = 0;
    const hpText = document.querySelector("#cardHealth");
    if (hpText) hpText.textContent = "0 (已作廢)";

    renderMoves();
    updateBattleCardsVisual();

    setTimeout(() => {
      handlePlayerCardDefeated();
    }, 1200);
    return;
  }

  if (isCharm) {
    applyDamage("opponent", damage, playerStatus, opponentStatus);
    selectedMove.cooldownRemaining = selectedMove.cooldown !== undefined ? selectedMove.cooldown : 1;
    selectedMove.justUsed = true;
    decrementCooldowns();
    if (playerGlitchTurns > 0) {
      playerGlitchTurns--;
      if (playerGlitchTurns === 0) removeGlitchEffectFromTarget("player");
    }
    updateFieldStatusTags();

    if (opponentHP <= 0) {
      handleOpponentCardDefeated();
      return;
    }

    isWaitingForLowerTierFirstAttack = false; // 解除階位禮讓鎖定，對手低階位已完成先攻
  currentTurn = "player";
    if (selectedMove.name === "往你嘴裡塞迪克") {
      updateTurnBadge("🐕🌭【林走狗】往對手嘴裡塞迪克！造成 500 傷害！對手被塞滿無法出招一局，我方連續出招！");
    } else {
      updateTurnBadge("💖【Driver團長】騙術色誘成功！對手停止發招一局，我方連續出招！");
    }
    renderMoves();
    renderOpponentMoves();
    return;
  }

  applyDamage("opponent", damage, playerStatus, opponentStatus);

  // 大迪克壓頂：對手下一招傷害減半
  if (selectedMove.name && selectedMove.name.includes("大迪克壓頂")) {
    opponentStatus.damageHalf = true;
    updateFieldStatusTags();
    triggerScreenShake();
    updateTurnBadge(`🐘💥【大迪克】施展【大迪克壓頂】！泰山壓頂重創對手造成 ${damage} 傷害！對手下一招傷害減半！`);
  } else if (selectedMove.name && selectedMove.name.includes("大迪克敲擊")) {
    triggerScreenShake();
    updateTurnBadge(`💥【大迪克】施展【大迪克敲擊】！揮動巨大迪克迎頭重擊！造成 ${damage} 點沉重打擊！`);
  } else if (selectedMove.name && selectedMove.name.includes("大迪克神威")) {
    triggerScreenShake();
    updateTurnBadge(`⚡🌟【大迪克】釋放【大迪克神威】！天地劇烈震動！造成 ${damage} 點毀滅性暴擊重創！`);
  }

  // 子均大爺 社會菁英壓力大：傷害後對方現有血量再砍半
  if (selectedMove.name && selectedMove.name.includes("社會菁英壓力大")) {
    opponentHP = Math.max(1, Math.floor(opponentHP / 2));
    const oppHPText = document.querySelector("#opponentHealth");
    if (oppHPText) oppHPText.textContent = opponentStackedCard ? `${opponentHP} (+${opponentStackedHP} 疊牌)` : opponentHP;
    updateBattleCardsVisual();
  }

  updateFieldStatusTags();

  // 能量機制（包含雷切小弟弟或自訂帶有「噁心能量條」的卡牌）
  const hasEnergy = activePlayerCard && (activePlayerCard.hasEnergyMeter || (selectedMove.specialMechanic && selectedMove.specialMechanic.includes("噁心能量條")));
  if (hasEnergy) {
    addEnergy(selectedMove.energy || 15);
    // 能量條集滿斬殺效果 (被動生效: 領域展開，超究極冥王拔不出來術登登登dua郎之炮)
    if (energy >= 100) {
      energy = 0;
      if (energyFill) energyFill.style.width = "0%";
      if (energyValue) energyValue.textContent = "0%";
      playRaicheUltimateCutscene(() => {
        const targetCardEl = document.querySelector("#opponentCardPanel");
        playMegaGreenExplosion(targetCardEl, () => {
          updateTurnBadge('💥【雷切小弟弟】終極奧義核爆！【領域展開，超究極冥王拔不出來術登登登dua郎之炮】！全場灰飛煙滅！');
          applyDamage("opponent", 999999999, playerStatus, opponentStatus);
          selectedMove.cooldownRemaining = selectedMove.cooldown !== undefined ? selectedMove.cooldown : 0;
          selectedMove.justUsed = true;
          if (starter === "opponent") decrementCooldowns();
          if (opponentHP <= 0) {
            handleOpponentCardDefeated();
            return;
          }
          currentTurn = "opponent";
          renderMoves();
          renderOpponentMoves();
          setTimeout(opponentTurn, 1000);
        });
      });
      return;
    }
  }

  selectedMove.cooldownRemaining = selectedMove.cooldown !== undefined ? selectedMove.cooldown : 0;
  selectedMove.justUsed = true; // 當前進行的回合剛出招，結束時不算一輪冷卻

  if (starter === "opponent") {
    decrementCooldowns();
  }

  // 若我方處於亂碼狀態，此局出招後立即解除
  if (playerGlitchTurns > 0) {
    playerGlitchTurns--;
    if (playerGlitchTurns === 0) {
      removeGlitchEffectFromTarget("player");
    }
  }

  // 檢查對手卡牌是否死亡
  if (opponentHP <= 0) {
    handleOpponentCardDefeated();
    return;
  }

  // 雙卡同場出招機制：檢查是否兩張牌都已各自出招
  if (playerStackedCard) {
    const hasCard1Available = playerMoves.filter((m) => m.cardIndex === 1).some((m) => !m.cooldownRemaining && !m.unlockRemaining);
    const hasCard2Available = playerMoves.filter((m) => m.cardIndex === 2).some((m) => !m.cooldownRemaining && !m.unlockRemaining);

    const card1Finished = playerDualActions.card1Done || !hasCard1Available;
    const card2Finished = playerDualActions.card2Done || !hasCard2Available;

    if (!card1Finished || !card2Finished) {
      const waitingName = !card1Finished ? activePlayerCard.name : playerStackedCard.name;
      const doneName = card1Finished ? activePlayerCard.name : playerStackedCard.name;
      updateTurnBadge(`⚡【${doneName}】已出招！輪到【${waitingName}】出招！（雙卡每局各發一招）`);
      renderMoves();
      renderOpponentMoves();
      updateBattleCardsVisual();
      return;
    }
  }

  currentTurn = "opponent";
  updateTurnBadge("我方回合出招完畢，對手回合思考中...");
  renderMoves();
  renderOpponentMoves();
  updateBattleCardsVisual();

  setTimeout(opponentTurn, 1000);
}

function triggerOpponentTurn() {
  setTimeout(opponentTurn, 1000);
}

function opponentTurn() {
  if (gameOver || opponentHP <= 0 || playerHP <= 0) return;

  // 檢查對手是否被封鎖
  if (opponentStatus.stunned || (opponentStatus.stunnedTurns && opponentStatus.stunnedTurns > 0)) {
    if (opponentStatus.stunnedTurns > 1) {
      opponentStatus.stunnedTurns--;
      opponentStatus.stunned = true;
    } else {
      opponentStatus.stunnedTurns = 0;
      opponentStatus.stunned = false; // 解除封鎖
    }
    if (opponentGlitchTurns > 0) {
      opponentGlitchTurns--;
      if (opponentGlitchTurns === 0) removeGlitchEffectFromTarget("opponent");
    }
    updateFieldStatusTags();
    if (starter === "player") decrementCooldowns();
    isWaitingForLowerTierFirstAttack = false; // 解除階位禮讓鎖定，對手低階位已完成先攻
  currentTurn = "player";
    const remainNotice = opponentStatus.stunnedTurns > 0 ? `（對手還剩 ${opponentStatus.stunnedTurns} 局不能出招）` : "";
    updateTurnBadge(`對手被封鎖停止發招一局！${remainNotice}輪到我方`);
    renderMoves();
    renderOpponentMoves();
    return;
  }

  const isOppGeilao = opponentActiveCard && (opponentActiveCard.name.includes("給佬") || opponentActiveCard.name.includes("姜敦硯"));
  let availableMoves = opponentMoves.filter((m) => {
    if (m.name && m.name.includes("召喚gay隊友") && opponentStackedCard) return false; // 若已有副位卡牌，電腦不再重複召喚
    if ((m.cooldownRemaining || 0) > 0) return false;
    const isM1 = m.key === "M1" || m.key === "M1招" || (m.name && m.name.includes("靠近"));
    if (isM1) return true;
    return (m.unlockRemaining || 0) === 0;
  });
  if (isOppGeilao && !opponentGeilaoApproached) {
    availableMoves = availableMoves.filter((m) => m.key === "M1" || m.key === "M1招" || (m.name && m.name.includes("靠近")));
  }

  if (availableMoves.length === 0) {
    if (opponentGlitchTurns > 0) {
      opponentGlitchTurns--;
      if (opponentGlitchTurns === 0) removeGlitchEffectFromTarget("opponent");
    }
    if (starter === "player") {
      decrementCooldowns();
    }
    isWaitingForLowerTierFirstAttack = false; // 解除階位禮讓鎖定，對手低階位已完成先攻
  currentTurn = "player";
    playerDualActions.card1Done = false;
    playerDualActions.card2Done = false;
    const oppName = opponentActiveCard ? opponentActiveCard.name : "對手";
    updateTurnBadge(`⏳ 對手【${oppName}】所有招式冷卻中，進入蓄力防守狀態！輪到我方出招！`);
    renderMoves();
    renderOpponentMoves();
    updateBattleCardsVisual();
    return;
  }

  let move = null;
  if (opponentMovesScrambled || opponentGlitchTurns > 0) {
    // 招式排列被打亂且受到干擾干擾：電腦思考失常，無法以最優戰術出招，改為依被打亂後的順序隨機/首招出牌
    move = availableMoves[0] || availableMoves[Math.floor(Math.random() * availableMoves.length)];
  } else if (opponentAi === "低") {
    move = availableMoves[Math.floor(Math.random() * availableMoves.length)];
  } else if (opponentAi === "普通") {
    move = availableMoves.find((m) => parseDamageValue(m.damage) >= playerHP) || availableMoves[Math.floor(Math.random() * availableMoves.length)];
  } else {
    move = availableMoves.find((m) => parseDamageValue(m.damage) >= playerHP);
    if (!move && opponentHP < opponentMaxHP * 0.4) {
      move = availableMoves.find((m) => m.name === "後撤步雷切" || m.name === "召喚八塊腹肌" || m.name === "快速下樓梯招，團長幫忙");
    }
    const isTargetGeilao = activePlayerCard && (activePlayerCard.name.includes("給佬") || activePlayerCard.name.includes("姜敦硯"));
    if (!move && isTargetGeilao) move = availableMoves.find((m) => m.name === "反掰開");
    if (!move) move = availableMoves.find((m) => m.name === "切換人格騙術色誘" || m.name === "往你嘴裡塞迪克");
    if (!move && opponentHandCards.length === 0) move = availableMoves.find((m) => m.name === "召喚團長");
    if (!move) move = availableMoves.sort((a, b) => parseDamageValue(b.damage) - parseDamageValue(a.damage))[0];
  }

  if (move) {
    const isOppRaicheDomain = opponentActiveCard && opponentActiveCard.name && opponentActiveCard.name.includes("雷切小弟弟") &&
      move.name && move.name.includes("領域展開");

    if (hasUltimateKeyword(move) && !isOppRaicheDomain) {
      triggerUltimateShoutout(move.name, () => {
        executeOpponentMove(move);
      });
    } else {
      executeOpponentMove(move);
    }
  }
}

function executeOpponentMove(move) {
  if (move) {
    // 電腦大迪克召喚 Gay隊友
    if (move.name && move.name.includes("召喚gay隊友")) {
      if (opponentStackedCard) {
        updateTurnBadge("👬✨ 對手【大迪克】Gay隊友已在場並肩出戰！造成 0 點傷害。");
      } else {
        const isGayCard = (c) =>
          Boolean(
            c &&
            c.name &&
            (c.name.includes("Gay隊友") || c.name.includes("gay隊友")) &&
            !c.name.includes("X")
          );
        const myGayIdx = playerHandCards.findIndex(isGayCard);
        if (myGayIdx !== -1) playerHandCards.splice(myGayIdx, 1);
        const oppGayIdx = opponentHandCards.findIndex(isGayCard);
        if (oppGayIdx !== -1) opponentHandCards.splice(oppGayIdx, 1);

        const gayDef = defaultCards.find(isGayCard) || cards.find(isGayCard);
        if (gayDef) {
          const oppSummonedGay = JSON.parse(JSON.stringify(gayDef));
          oppSummonedGay.health = String(oppSummonedGay.health || "9000");
          oppSummonedGay.hideChakra = true;

          opponentStackedCard = oppSummonedGay;
          opponentStackedMaxHP = 9000;
          opponentStackedHP = 9000;

          opponentMoves = createStackedBattleMoves(opponentActiveCard, opponentStackedCard);
          updateBattleCardsVisual();
          renderHand();
          renderOpponentHand();
          renderOpponentMoves();
          updateDeckCounts();
          triggerScreenShake();
          updateTurnBadge("👬✨ 對手【大迪克】大聲呼喚：「Gay隊友救我！」Gay隊友（血量 9000，不顯示查克拉）登場並肩出戰！（雙卡每局各發一招）");
        }
      }
      move.cooldownRemaining = 2;
      move.justUsed = true;
      if (starter === "player") decrementCooldowns();
      isWaitingForLowerTierFirstAttack = false; // 解除階位禮讓鎖定，對手低階位已完成先攻
  currentTurn = "player";
      renderMoves();
      renderOpponentMoves();
      updateBattleCardsVisual();
      return;
    }

    const isOppRaicheCard = opponentActiveCard && opponentActiveCard.name && opponentActiveCard.name.includes("雷切小弟弟");
    const isOppGeilao = opponentActiveCard && (opponentActiveCard.name.includes("給佬") || opponentActiveCard.name.includes("姜敦硯"));

    // 電腦使用雷切小弟弟 V招：領域展開（隨機抽 6 種領域）
    if (isOppRaicheCard && move.name && move.name.includes("領域展開")) {
      const domains = ["做死", "傳說對接", "視獄偽境", "真Dixx不斷", "迪克崩壞", "(Censored)"];
      const chosenDomain = domains[Math.floor(Math.random() * domains.length)];
      const isCensored = chosenDomain.toLowerCase().includes("censored");

      const proceedOppDomain = () => {
        triggerUltimateShoutout(`領域展開：${chosenDomain}`, () => {
          triggerScreenShake();
          updateTurnBadge(`🌌 對手【雷切小弟弟】展開領域【${chosenDomain}】！直接將我方瞬間湮滅！`);
          applyDamage("player", 999999999, opponentStatus, playerStatus);
          move.cooldownRemaining = move.cooldown !== undefined ? move.cooldown : 2;
          move.justUsed = true;
          if (starter === "player") decrementCooldowns();
          if (opponentGlitchTurns > 0) {
            opponentGlitchTurns--;
            if (opponentGlitchTurns === 0) removeGlitchEffectFromTarget("opponent");
          }
          updateFieldStatusTags();
          if (playerHP <= 0) {
            handlePlayerCardDefeated();
            return;
          }
          isWaitingForLowerTierFirstAttack = false; // 解除階位禮讓鎖定，對手低階位已完成先攻
  currentTurn = "player";
          renderMoves();
          renderOpponentMoves();
        });
      };

      if (isCensored) {
        flashPhIcon(proceedOppDomain);
      } else {
        proceedOppDomain();
      }
      return;
    }

    // 電腦使用雷切小弟弟 G招：爸爸堅強又金色狂風...（我方全字元亂碼一局）
    if (isOppRaicheCard && ((move.key && move.key.toUpperCase() === "G") || (move.name && move.name.includes("爸爸堅強")))) {
      applyGlitchEffectToTarget("player", 1);
      if (opponentActiveCard.hasEnergyMeter) {
        addOpponentEnergy(move.energy || 10);
        if (opponentEnergy >= 100) {
          opponentEnergy = 0;
          if (opponentEnergyFill) opponentEnergyFill.style.width = "0%";
          if (opponentEnergyValue) opponentEnergyValue.textContent = "0%";
          playRaicheUltimateCutscene(() => {
            const targetCardEl = document.querySelector("#cardPanel");
            playMegaGreenExplosion(targetCardEl, () => {
              updateTurnBadge('💥 對手【雷切小弟弟】終極奧義核爆！發動【領域展開，超究極冥王拔不出來術登登登dua郎之炮】！');
              applyDamage("player", 999999999, opponentStatus, playerStatus);
              move.cooldownRemaining = move.cooldown !== undefined ? move.cooldown : 1;
              move.justUsed = true;
              if (starter === "player") decrementCooldowns();
              if (playerHP <= 0) {
                handlePlayerCardDefeated();
                return;
              }
              isWaitingForLowerTierFirstAttack = false; // 解除階位禮讓鎖定，對手低階位已完成先攻
  currentTurn = "player";
              renderMoves();
              renderOpponentMoves();
            });
          });
          return;
        }
      }
      move.cooldownRemaining = move.cooldown !== undefined ? move.cooldown : 1;
      move.justUsed = true;
      if (starter === "player") decrementCooldowns();
      if (opponentGlitchTurns > 0) {
        opponentGlitchTurns--;
        if (opponentGlitchTurns === 0) removeGlitchEffectFromTarget("opponent");
      }
      updateFieldStatusTags();
      updateTurnBadge("🌀 對手【雷切小弟弟】施展 G 招！我方卡牌與所有招式字元全數陷入亂碼一局，按鍵排列錯位！");
      isWaitingForLowerTierFirstAttack = false; // 解除階位禮讓鎖定，對手低階位已完成先攻
  currentTurn = "player";
      renderMoves();
      renderOpponentMoves();
      return;
    }

    // 對「黃楷程」Z招與M1特殊切換處理（電腦施展時）
    const isOppHuang = (opponentActiveCard && opponentActiveCard.name.includes("黃楷程")) ||
      (opponentStackedCard && opponentStackedCard.name.includes("黃楷程"));
    if (isOppHuang) {
      if (move.key === "Z" || move.name === "切換腳切") {
        const kickMatch = (move.specialMechanic && move.specialMechanic.match(/腳切傷害\s*(\d+)/)) || [null, "5000"];
        const kickDamage = kickMatch[1] || "5000";
        const oppM1 = opponentMoves.find((m) => m.key === "M1");
        if (oppM1) {
          oppM1.name = "腳切";
          oppM1.damage = kickDamage;
        }
        move.cooldownRemaining = move.cooldown !== undefined ? move.cooldown : 2;
        move.justUsed = true;
        updateTurnBadge(`🥋 對手【黃楷程】切換為「腳切」姿態！M1 傷害提升至 ${kickDamage}！`);
        renderOpponentMoves();
        if (starter === "player") decrementCooldowns();
        if (opponentGlitchTurns > 0) {
          opponentGlitchTurns--;
          if (opponentGlitchTurns === 0) removeGlitchEffectFromTarget("opponent");
        }
        isWaitingForLowerTierFirstAttack = false; // 解除階位禮讓鎖定，對手低階位已完成先攻
  currentTurn = "player";
        renderMoves();
        return;
      } else if (move.key === "M1" && move.name === "腳切") {
        setTimeout(() => {
          const m1 = opponentMoves.find((m) => m.key === "M1");
          if (m1) {
            const cardRef = (opponentActiveCard && opponentActiveCard.name.includes("黃楷程")) ? opponentActiveCard : opponentStackedCard;
            const origM1 = (cardRef && cardRef.moves && cardRef.moves.find((m) => m.key === "M1")) || { damage: "10000" };
            m1.name = "雷切";
            m1.damage = origM1.damage || "10000";
            renderOpponentMoves();
          }
        }, 0);
      }
    }

    let damage = parseDamageValue(move.damage);

    // 電腦陳豆豆招式機制：50% 黑閃 (x1.5) + 八塊腹肌Driver團團長「屌切」傷害 (+500)
    const isOppChenDouDouSkill = (opponentActiveCard && opponentActiveCard.name && opponentActiveCard.name.includes("陳豆豆")) ||
      (move.specialMechanic && move.specialMechanic.includes("黑閃"));

    if (isOppChenDouDouSkill && (move.name.includes("黑閃") || move.name.includes("發怒") || (move.specialMechanic && move.specialMechanic.includes("黑閃")))) {
      const isBlackFlash = Math.random() < 0.5;
      const baseDmg = parseDamageValue(move.damage) || 6000;
      const driverCutDmg = 500; // 八塊腹肌Driver團團長屌切傷害

      if (isBlackFlash) {
        const flashDmg = Math.floor(baseDmg * 1.5);
        damage = flashDmg + driverCutDmg;
        triggerScreenShake();
        updateTurnBadge(`⚡🖤 對手【陳豆豆】大叫「干！」觸發 50% 黑閃暴擊（傷害 x1.5 = ${flashDmg}）！召喚Driver團長衝出屌切(+${driverCutDmg})！造成 ${damage} 點毀滅傷害！`);
      } else {
        damage = baseDmg + driverCutDmg;
        triggerScreenShake();
        updateTurnBadge(`🔥 對手【陳豆豆】大叫「干！」召喚八塊腹肌Driver團長衝出補上屌切(+${driverCutDmg})！造成 ${damage} 點傷害！`);
      }
    }

    const isOppCharm = move.name === "切換人格騙術色誘" ||
      move.name === "往你嘴裡塞迪克" ||
      (move.specialMechanic && (move.specialMechanic.includes("停止") || move.specialMechanic.includes("色誘")));

    if (move.name === "後撤步雷切") opponentStatus.defense += 1000;
    if (move.name === "召喚八塊腹肌") {
      opponentStatus.defense += 2000;
    }

    // 電腦自訂特殊機制生效
    if (move.specialMechanic) {
      const sm = move.specialMechanic;
      if (sm.includes("防禦") || sm.includes("腹肌") || sm.includes("護甲")) {
        const defMatch = sm.match(/\d+/);
        opponentStatus.defense += defMatch ? parseInt(defMatch[0]) : 1000;
      }
      if (sm.includes("減半")) {
        playerStatus.damageHalf = true;
      }
    }

    // 👑 Tier 4 終極超階牌 / Tier 2 超階牌 特異對決機制
    const playerTier = getCardTier(activePlayerCard);
    const oppTier = getCardTier(opponentActiveCard);

    if (opponentActiveCard && opponentActiveCard.name && opponentActiveCard.name.includes("三方勢力")) {
      damage = 999999999;
    }

    // --- Tier 4 終極超階牌特異對決判定（代表直接獲勝、打不死、不用讓對方先出招） ---
    if (playerTier === 4 || oppTier === 4) {
      if (oppTier === 4 && playerTier < 4) {
        move.cooldownRemaining = move.cooldown !== undefined ? move.cooldown : 0;
        move.justUsed = true;
        playSanfangMoveAnimation(move, true, () => {
          updateTurnBadge(`👑🌌💥 對手【${opponentActiveCard.name}】Tier 4 至尊神威爆發！【直接獲勝・打不死】！對手直接取得全場勝利！`);
          playerHP = 0;
          playerHandCards = [];
          if (playerStackedCard) playerStackedCard = null;
          renderMoves();
          renderOpponentMoves();
          updateBattleCardsVisual();
          showBattleResult(false, "對手 Tier 4 三方勢力(背面) 降臨！全場直接判負！");
        });
        return;
      }
      if (oppTier < 4 && playerTier === 4) {
        triggerScreenShake();
        updateTurnBadge(`🛡️🌌✨ 我方【${activePlayerCard.name}】身為 Tier 4 終極超階牌【打不死】！完全免疫對手一切傷害與必殺！受到 0 點傷害！`);
        move.cooldownRemaining = move.cooldown !== undefined ? move.cooldown : 0;
        move.justUsed = true;
        if (starter === "player") decrementCooldowns();
        renderMoves();
        renderOpponentMoves();
        isWaitingForLowerTierFirstAttack = false; // 解除階位禮讓鎖定，對手低階位已完成先攻
        currentTurn = "player";
        checkTurnStart();
        return;
      }
      if (oppTier === 4 && playerTier === 4) {
        move.cooldownRemaining = move.cooldown !== undefined ? move.cooldown : 0;
        move.justUsed = true;
        playSanfangMoveAnimation(move, true, () => {
          updateTurnBadge(`💥💥 Tier 4 宿命相碰！對手【${opponentActiveCard.name}】先手引爆【${move.name}】！直接取得全場勝利！`);
          playerHP = 0;
          playerHandCards = [];
          if (playerStackedCard) playerStackedCard = null;
          renderMoves();
          renderOpponentMoves();
          updateBattleCardsVisual();
          showBattleResult(false, "Tier 4 宿命相碰對手先手制勝！戰鬥失敗！");
        });
        return;
      }
    }

    if (playerTier === 2 || oppTier === 2) {
      // 1. 三方勢力 vs 覺醒合體牌（Tier 2 vs Tier 3）
      if (oppTier === 2 && playerTier === 3) {
        triggerScreenShake();
        updateTurnBadge(`🛡️✨ 我方覺醒合體牌【${activePlayerCard.name}】位階高於三方勢力，處於完全無敵狀態！對手三方勢力無法對我方造成傷害！`);
        move.cooldownRemaining = move.cooldown !== undefined ? move.cooldown : 0;
        move.justUsed = true;
        if (starter === "player") decrementCooldowns();
        renderMoves();
        renderOpponentMoves();
        isWaitingForLowerTierFirstAttack = false; // 解除階位禮讓鎖定，對手低階位已完成先攻
        currentTurn = "player";
        checkTurnStart();
        return;
      }
      if (oppTier === 3 && playerTier === 2) {
        move.cooldownRemaining = move.cooldown !== undefined ? move.cooldown : 0;
        move.justUsed = true;
        if (starter === "player") decrementCooldowns();
        playSanfangMoveAnimation(move, true, () => {
          updateTurnBadge(`👑💥 覺醒合體牌神威！對手覺醒合體牌【${opponentActiveCard.name}】位階凌駕於三方勢力之上，直接將我方【${activePlayerCard.name}】瞬間抹殺！`);
          playerHP = 0;
          handlePlayerCardDefeated();
          renderMoves();
          renderOpponentMoves();
        });
        return;
      }

      // 2. 三方勢力 vs 普通合體牌（Tier 2 vs Tier 1）
      if (oppTier === 2 && playerTier === 1) {
        move.cooldownRemaining = move.cooldown !== undefined ? move.cooldown : 0;
        move.justUsed = true;
        if (starter === "player") decrementCooldowns();
        playSanfangMoveAnimation(move, true, () => {
          updateTurnBadge(`👑💥 對手【三方勢力】超階威壓！三方勢力位階高於普通合體牌，絕不進入剪刀石頭布！直接將我方【${activePlayerCard.name}】瞬間抹殺！`);
          playerHP = 0;
          handlePlayerCardDefeated();
          renderMoves();
          renderOpponentMoves();
        });
        return;
      }
      if (oppTier === 1 && playerTier === 2) {
        damage = 11111;
        updateTurnBadge(`🛡️【三方勢力】超階威壓！對手普通合體牌【${opponentActiveCard.name}】的攻擊遭超階壓制削弱，僅能對我方造成 11111 點微量傷害！不進入剪刀石頭布對決！`);
        applyDamage("player", 11111, opponentStatus, playerStatus);
        move.cooldownRemaining = move.cooldown !== undefined ? move.cooldown : 0;
        move.justUsed = true;
        if (starter === "player") decrementCooldowns();
        if (opponentGlitchTurns > 0) {
          opponentGlitchTurns--;
        }
        renderMoves();
        renderOpponentMoves();
        updateBattleCardsVisual();
        updatePlayerInfo();
        isWaitingForLowerTierFirstAttack = false; // 解除階位禮讓鎖定，對手低階位已完成先攻
  currentTurn = "player";
        checkTurnStart();
        return;
      }

      // 3. 三方勢力 vs 三方勢力（Tier 2 vs Tier 2）
      if (oppTier === 2 && playerTier === 2) {
        move.cooldownRemaining = move.cooldown !== undefined ? move.cooldown : 0;
        move.justUsed = true;
        if (starter === "player") decrementCooldowns();
        updateTurnBadge(`💥💥 三方勢力宿命相碰！對手【${opponentActiveCard.name}】先手引爆【${move.name}】！直接將我方瞬間抹殺！`);
        playerHP = 0;
        handlePlayerCardDefeated();
        renderMoves();
        renderOpponentMoves();
        return;
      }
    }

    // 檢查是否為 嘟嘟團合體 與 Driver團合體 的世紀命運對決！
    const isOppDudu = opponentActiveCard && opponentActiveCard.name && opponentActiveCard.name.includes("嘟嘟團合體");
    const isPlayerDriver = activePlayerCard && activePlayerCard.name && activePlayerCard.name.includes("Driver") && activePlayerCard.name.includes("合體");
    const isOppDriver = opponentActiveCard && opponentActiveCard.name && opponentActiveCard.name.includes("Driver") && opponentActiveCard.name.includes("合體");
    const isPlayerDudu = activePlayerCard && activePlayerCard.name && activePlayerCard.name.includes("嘟嘟團合體");
    const isPlayerHdg = activePlayerCard && activePlayerCard.name && activePlayerCard.name.includes("黃楷程X大迪克XGay隊友");
    const isOppHdg = opponentActiveCard && opponentActiveCard.name && opponentActiveCard.name.includes("黃楷程X大迪克XGay隊友");
    const isPlayerOtherFusion = isPlayerDudu || isPlayerDriver;
    const isOppOtherFusion = isOppDudu || isOppDriver;
    const isHdgVsOtherFusion = (isPlayerHdg && isOppOtherFusion) || (isOppHdg && isPlayerOtherFusion);

    if ((isOppDudu && isPlayerDriver) || (isOppDriver && isPlayerDudu) || isHdgVsOtherFusion) {
      const isFusionBack = (card) => Boolean(card && card.name && (card.name.includes("背面") || card.isFullyInvincible || (card.backCard && card.backCard.name && card.backCard.name.includes("黃楷程X大迪克XGay隊友"))));
      const isPlayerBack = isFusionBack(activePlayerCard);
      const isOppBack = isFusionBack(opponentActiveCard);

      if (isOppBack && !isPlayerBack) {
        move.cooldownRemaining = move.cooldown !== undefined ? move.cooldown : 0;
        move.justUsed = true;
        if (starter === "player") decrementCooldowns();
        updateTurnBadge(`💥 合體牌背面壓制！對手背面合體牌【${opponentActiveCard.name}】直接擊潰我方【${activePlayerCard.name}】！`);
        playerHP = 0;
        handlePlayerCardDefeated();
        renderMoves();
        renderOpponentMoves();
        return;
      }
      if (!isOppBack && isPlayerBack) {
        move.cooldownRemaining = move.cooldown !== undefined ? move.cooldown : 0;
        move.justUsed = true;
        if (starter === "player") decrementCooldowns();
        updateTurnBadge(`👑💥 合體牌背面壓制！我方背面合體牌【${activePlayerCard.name}】直接反殺對手正面合體牌【${opponentActiveCard.name}】！`);
        opponentHP = 0;
        handleOpponentCardDefeated();
        renderMoves();
        renderOpponentMoves();
        return;
      }

      const rpsOptions = {};
      if (isPlayerHdg && isOppOtherFusion) {
        rpsOptions.playerWinChance = 1 / 3;
      } else if (isOppHdg && isPlayerOtherFusion) {
        rpsOptions.playerWinChance = 2 / 3;
      }
      triggerRockPaperScissors("opponent", (rpsWinner) => {
        move.cooldownRemaining = move.cooldown !== undefined ? move.cooldown : 0;
        move.justUsed = true;
        if (starter === "player") decrementCooldowns();

        if (rpsWinner === "player") {
          updateTurnBadge(`🏆💥 命運剪刀石頭布【我方獲勝】！我方【${activePlayerCard.name}】成功反殺對手【${opponentActiveCard.name}】！直接將對手抹殺退場！`);
          opponentHP = 0;
          handleOpponentCardDefeated();
        } else {
          updateTurnBadge(`💥 命運剪刀石頭布【對手獲勝】！對手【${opponentActiveCard.name}】猜拳擊潰我方【${activePlayerCard.name}】！直接將我方抹殺退場！`);
          playerHP = 0;
          handlePlayerCardDefeated();
        }
        renderMoves();
        renderOpponentMoves();
      }, rpsOptions);
      return;
    }

    // 對手 Driver團合體 (背面) 超華麗紅色自爆（覆蓋我方戰鬥牌）
    if (isOppDriver && opponentActiveCard.name && opponentActiveCard.name.includes("背面")) {
      damage = 999999999;
      playDriverRedExplosionAnimation(true, () => {
        updateTurnBadge("💥🔥 對手【Driver團合體 (背面)】發動超華麗紅色自爆！巨大紅蓮爆炎覆蓋我方戰鬥牌！造成無限 (999,999,999) 點毀滅傷害！");
        applyDamage("player", 999999999, opponentStatus, playerStatus);
        move.cooldownRemaining = move.cooldown !== undefined ? move.cooldown : 0;
        move.justUsed = true;
        if (starter === "player") decrementCooldowns();
        updateFieldStatusTags();
        if (playerHP <= 0) handlePlayerCardDefeated();
        renderMoves();
        renderOpponentMoves();
      });
      return;
    }

    // 對手 黃楷程X大迪克XGay隊友 僅限 (背面) 攻擊時觸發：旋轉飛彈 + 黃色華麗爆炸
    const isOppHdgBack = Boolean(isOppHdg && (opponentActiveCard.name.includes("背面") || opponentActiveCard.name.includes("CS2猥褻團")));
    if (isOppHdgBack) {
      damage = 999999999;
      playHuangDiGayFlyingAnimation(true, () => {
        updateTurnBadge("💥✨ 對手【黃楷程X大迪克XGay隊友 (背面)】發射 AW-PP、HErection、M249、Beehive 旋轉飛往我方！引發黃色華麗爆炸！造成無限 (999,999,999) 點毀滅傷害！");
        applyDamage("player", 999999999, opponentStatus, playerStatus);
        move.cooldownRemaining = move.cooldown !== undefined ? move.cooldown : 0;
        move.justUsed = true;
        if (starter === "player") decrementCooldowns();
        updateFieldStatusTags();
        if (playerHP <= 0) handlePlayerCardDefeated();
        renderMoves();
        renderOpponentMoves();
      });
      return;
    }

    // 對手 嘟嘟團合體 特殊機制 (傷害無限)
    if (isOppDudu) {
      damage = 999999999;
      const isOppDuduTrainMove = opponentActiveCard.name.includes("背面") ||
        (move && move.name && (move.name.includes("嘟嘟火車") || move.name.includes("火車")));

      if (isOppDuduTrainMove) {
        playDuduTrainFlyingAnimation(true, () => {
          updateTurnBadge("🚂💨💥💥💥 對手【嘟嘟團合體 (背面)】爆發【究極嘟之力】！【領域展開，嘟嘟火車】！觸發 1+0% 嘟閃！【即刻嘟死】！造成無限 (999,999,999) 點毀滅傷害！");
          applyDamage("player", 999999999, opponentStatus, playerStatus);
          move.cooldownRemaining = move.cooldown !== undefined ? move.cooldown : 0;
          move.justUsed = true;
          if (starter === "player") decrementCooldowns();
          if (opponentGlitchTurns > 0) {
            opponentGlitchTurns--;
            if (opponentGlitchTurns === 0) removeGlitchEffectFromTarget("opponent");
          }
          updateFieldStatusTags();
          if (playerHP <= 0) {
            handlePlayerCardDefeated();
            return;
          }
          isWaitingForLowerTierFirstAttack = false; // 解除階位禮讓鎖定，對手低階位已完成先攻
  currentTurn = "player";
          renderMoves();
          renderOpponentMoves();
        });
        return;
      } else {
        triggerScreenShake();
        updateTurnBadge("🚂💨💥💥💥 對手【嘟嘟團合體】全員合體出擊！發動【嘟吧嘟】！造成無限 (999,999,999) 點毀天滅地極致巨量傷害！");
      }
    }

    // 電腦為 Driver團合體 (最強團體 OP 奧義) 時的招式機制
    const isOppDriverCombo = opponentActiveCard && opponentActiveCard.name && opponentActiveCard.name.includes("Driver團合體");
    if (isOppDriverCombo) {
      if (move.name.includes("DRIVE") || move.key === "一起") {
        damage = 999999999999999;
        triggerScreenShake();
        updateTurnBadge("🔥🌌 對手【最強團體 OP 奧義】全員集結！一起發動【領域展開，DRIVE！！！！】！全場灰飛煙滅，造成無限毀滅重創！");
      } else if (move.name.includes("超級自爆")) {
        damage = 999999999999999;
        triggerScreenShake();
        updateTurnBadge("💣💥 對手【Driver團合體】八塊腹肌團長發動【超級自爆！】引爆全場！造成無限毀滅傷害！");
      } else if (move.name.includes("發怒干")) {
        damage = 8000;
        triggerScreenShake();
        updateTurnBadge("💢⚡ 對手【Driver團合體】陳豆豆狂暴大叫「干！」觸發 100% 黑閃暴擊！造成 8000 點重擊！");
      } else if (move.name.includes("自己掰開")) {
        playerStatus.damageHalf = true;
        triggerScreenShake();
        updateTurnBadge("👐✨ 對手【Driver團合體】給佬姜敦硯【自己掰開！】造成 15000 傷害！我方牌傷害永久大幅削弱！");
      } else if (move.name.includes("反掰開")) {
        damage = 5000;
        triggerScreenShake();
        updateTurnBadge("🐕💥 對手【Driver團合體】林走狗咆哮反擊【反掰開！】！造成 5000 點傷害！");
      }
    }

    // 電腦為 盧三角 時的招式機制
    const isOppLu = (opponentActiveCard && opponentActiveCard.name && opponentActiveCard.name.includes("盧三角")) ||
      (opponentStackedCard && opponentStackedCard.name && opponentStackedCard.name.includes("盧三角"));
    if (isOppLu) {
      if (move.name.includes("三角銳角攻擊")) {
        triggerScreenShake();
        updateTurnBadge(`📐 對手【盧三角】發動【三角銳角攻擊】(67^2)！幾何銳角精準切割，造成 ${damage} (4489) 點高額暴擊傷害！`);
      } else if (move.name.includes("三角衝刺")) {
        triggerScreenShake();
        updateTurnBadge(`🔺💨 對手【盧三角】高速啟動【三角衝刺】！造成 ${damage} 點極速衝撞重擊！`);
      } else if (move.name.includes("不搞了")) {
        playerStatus.stunned = true;
        triggerScreenShake();
        updateTurnBadge(`🔺 對手【盧三角】施展【三角....不搞了】！造成 ${damage} 傷害！我方滿臉問號直接傻眼，不能發招一局！`);
      } else if (move.name.includes("羅波攻擊")) {
        triggerScreenShake();
        updateTurnBadge(`🥕 對手【盧三角】大力投擲巨型【羅波攻擊】！造成 ${damage} 點沉重打擊！`);
      } else if (move.name.includes("性感動作")) {
        playerStatus.stunned = true;
        triggerScreenShake();
        updateTurnBadge(`💃 對手【盧三角】突然擺出極度魅惑的【性感動作】！造成 ${damage} 點精神暴擊！我方完全看呆，停止出招一回合！`);
      } else if (move.name.includes("火柴人") || move.name.includes("貓貓")) {
        triggerScreenShake();
        updateTurnBadge(`🐱 對手【盧三角】召喚【火柴人&貓貓】！(1+1+1+1+1+0+0+4+4+4)*70 算式連攜爆發，造成 ${damage} 點連續重創！`);
      }
    }

    // 電腦為 子均大爺 時的招式機制
    const isOppZijun = (opponentActiveCard && opponentActiveCard.name && opponentActiveCard.name.includes("子均大爺")) ||
      (opponentStackedCard && opponentStackedCard.name && opponentStackedCard.name.includes("子均大爺"));
    if (isOppZijun) {
      if (move.name.includes("嘟") && !move.name.includes("火車")) {
        triggerScreenShake();
        updateTurnBadge(`👉 對手【子均大爺】施展【嘟】！精準嘟人，造成 ${damage} 點傷害！`);
      } else if (move.name.includes("籃球砸你的")) {
        playerStatus.stunned = true;
        triggerScreenShake();
        updateTurnBadge(`🏀💥 對手【子均大爺】大力施展【籃球砸你的..】！造成 ${damage} 傷害！我方被籃球砸中直接暈眩，停止發招一局！`);
      } else if (move.name.includes("我要男上加男")) {
        opponentHP = opponentHP * 2;
        opponentMaxHP = Math.max(opponentMaxHP, opponentHP);
        triggerScreenShake();
        const oppHPText = document.querySelector("#opponentHealth");
        if (oppHPText) oppHPText.textContent = opponentStackedCard ? `${opponentHP} (+${opponentStackedHP} 疊牌)` : opponentHP;
        updateTurnBadge(`♂️🔥 對手【子均大爺】基情大喊「我要男上加男！」全身熱血沸騰！目前血量翻倍（現為 ${opponentHP} HP）！造成 ${damage} 點傷害！`);
        updateBattleCardsVisual();
      } else if (move.name.includes("社會菁英壓力大")) {
        triggerScreenShake();
        updateTurnBadge(`💼💥 對手【子均大爺】釋放【社會菁英壓力大】！造成 ${damage} 傷害後，排山倒海的菁英壓力將我方現有血量直接砍半！`);
      } else if (move.name.includes("簡易嘟嘟火車")) {
        triggerScreenShake();
        updateTurnBadge(`🚂💨💨 對手【子均大爺】開動【簡易嘟嘟火車】！嘟嘟嘟狂暴輾壓！造成 ${damage} (100,000) 點毀天滅地極致巨量傷害！`);
      }
    }

    // 電腦為 棒球小王子 時的招式機制
    const isOppBaseball = (opponentActiveCard && opponentActiveCard.name && opponentActiveCard.name.includes("棒球小王子")) ||
      (opponentStackedCard && opponentStackedCard.name && opponentStackedCard.name.includes("棒球小王子"));
    if (isOppBaseball) {
      if (move.name.includes("全壘打") || (move.specialMechanic && move.specialMechanic.includes("四局"))) {
        move.cooldown = 5;
        playerStatus.stunnedTurns = 4;
        playerStatus.stunned = true;
        triggerScreenShake();
        updateTurnBadge("⚾💥💥💥 對手【棒球小王子】揮動球棒轟出驚天【全壘打】！球直接把我方轟飛！我方陷入深度暈眩，連續四局不能出招！（剩餘 4 局，全壘打進入 5 局冷卻）");
      } else if (move.name.includes("打")) {
        triggerScreenShake();
        updateTurnBadge(`⚾ 對手【棒球小王子】揮動球棒施展【打】！造成 ${damage} 點傷害！`);
      }
    }

    // 電腦為林走狗時的招式機制
    const isOppLin = (opponentActiveCard && opponentActiveCard.name.includes("林走狗")) ||
      (opponentStackedCard && opponentStackedCard.name.includes("林走狗"));
    const isOppLinSummonMove = move.name === "召喚團長" || (move.name.includes("召喚") && move.name.includes("團長") && !move.name.includes("屌切"));
    if (isOppLin || (move.specialMechanic && move.specialMechanic.includes("姜敦硯必殺")) || isOppLinSummonMove) {
      if (move.name === "反掰開" || (move.specialMechanic && move.specialMechanic.includes("姜敦硯必殺"))) {
        const isTargetGeilao = (activePlayerCard && (activePlayerCard.name.includes("給佬") || activePlayerCard.name.includes("姜敦硯"))) ||
          (playerStackedCard && (playerStackedCard.name.includes("給佬") || playerStackedCard.name.includes("姜敦硯")));
        if (isTargetGeilao) {
          damage = 999999999999999;
          triggerScreenShake();
          updateTurnBadge("🐕💥 對手【林走狗】施展【反掰開】！我方正是姜敦硯！觸發特攻絕對必殺！直接將姜敦硯瞬間抹殺！");
        } else {
          updateTurnBadge(`🐕 對手【林走狗】施展【反掰開】！造成 ${damage} 傷害！（可惜我方不是姜敦硯，未觸發必殺）`);
        }
      } else if (isOppLinSummonMove) {
        if (opponentStackedCard) {
          updateTurnBadge("🐕💪🥞 對手【林走狗】大聲吠叫！八塊腹肌Driver團長已在場疊牌共鬥！造成 500 傷害！");
        } else {
          // 1. 若備戰區存在 Driver 團長，移出（嚴格排除 Driver團合體，避免誤刪合體牌）
          const isLeaderCard = (c) => c && c.name && (c.name.includes("八塊腹肌") || c.name.includes("Driver團長") || c.name.includes("團長")) && !c.name.includes("合體");
          const pDriverIdx = playerHandCards.findIndex(isLeaderCard);
          if (pDriverIdx !== -1) {
            playerHandCards.splice(pDriverIdx, 1);
          }
          const oppDriverIdx = opponentHandCards.findIndex(isLeaderCard);
          if (oppDriverIdx !== -1) {
            opponentHandCards.splice(oppDriverIdx, 1);
          }

          // 2. 若我方當前戰鬥牌正是 Driver 團長，直接被敵方搶走！
          if (activePlayerCard && isLeaderCard(activePlayerCard)) {
            activePlayerCard = null;
            if (playerHandCards.length > 0) {
              deployCard(playerHandCards[0], 0);
            } else {
              const cardPanelEl = document.querySelector("#cardPanel");
              if (cardPanelEl) {
                cardPanelEl.hidden = true;
                cardPanelEl.setAttribute("hidden", "");
                cardPanelEl.style.display = "none";
              }
              if (emptyFieldSlot) {
                emptyFieldSlot.hidden = false;
                emptyFieldSlot.removeAttribute("hidden");
                emptyFieldSlot.style.display = "";
              }
            }
          }

          // 3. 取得 Driver 團長卡牌模板並實例化（嚴格排除 Driver團合體）
          const driverDef = defaultCards.find(isLeaderCard) || cards.find(isLeaderCard);
          if (driverDef) {
            const summonedDriver = JSON.parse(JSON.stringify(driverDef));
            summonedDriver.health = String(summonedDriver.health || "19999");

            // 4. 雙卡同時留在戰鬥牌區，不要合體成一張牌！
            opponentStackedCard = summonedDriver;
            const oppHealthStr = String(summonedDriver.health || "19999").replace(/,/g, "");
            opponentStackedMaxHP = parseInt(oppHealthStr) || 19999;
            opponentStackedHP = opponentStackedMaxHP;

            // 生成對手雙卡出戰招式清單
            opponentMoves = createStackedBattleMoves(opponentActiveCard, opponentStackedCard);

            updateBattleCardsVisual();
            renderHand();
            renderOpponentHand();
            renderOpponentMoves();
            updateDeckCounts();
            updateFieldStatusTags();
            triggerScreenShake();
            updateTurnBadge("🐕💪 對手【林走狗】大聲吠叫召喚！八塊腹肌Driver團團長（血量 19999）登場並列出戰！兩張牌皆在場上！造成 500 傷害！");
          }
        }
      }
    }

    // 電腦為給佬®+姜敦硯時的招式機制
    if (isOppGeilao) {
      if (move.key === "M1" || move.name === "靠近對方") {
        opponentGeilaoApproached = true;
        updateTurnBadge("🏃‍♂️ 對手【給佬®+姜敦硯】靠近我方！全套掰開連招正式解鎖！");
      } else if (move.key === "Z" || (move.specialMechanic && move.specialMechanic.includes("傷害永久減半"))) {
        playerCardDamageMult *= 0.5;
        triggerScreenShake();
        updateTurnBadge(`🥋 對手【給佬®+姜敦硯】衝上前掰開！造成 ${damage} 傷害！我方當前牌傷害永久減半（現為 ${(playerCardDamageMult * 100).toFixed(0)}%）！`);
      } else if (move.key === "X" || (move.specialMechanic && (move.specialMechanic.includes("/3") || move.specialMechanic.includes("再次")))) {
        playerCardDamageMult *= (1 / 3);
        triggerScreenShake();
        updateTurnBadge(`👐 對手【給佬®+姜敦硯】塗滿雙手精X掰開我方頭部！造成 ${damage} 傷害！我方當前牌傷害再次除以 3（現為 ${(playerCardDamageMult * 100).toFixed(0)}%）！`);
      } else if (move.key === "C" || (move.specialMechanic && move.specialMechanic.includes("雜訊"))) {
        isNoiseActive = true;
        document.body.classList.add("screen-noise-active");
        const pPanel = document.querySelector("#cardPanel");
        if (pPanel) pPanel.classList.add("card-noise-interference");
        triggerScreenShake();
        updateTurnBadge(`🔊 對手【給佬®+姜敦硯】把我方耳朵掰開塞Dixx進去！造成 ${damage} 傷害！螢幕陷入強烈雜訊干擾，直到該牌陣亡！`);
      } else if (move.key === "V" || move.name.includes("自己掰開")) {
        playerGlobalDamageMult = 0.25;
        triggerScreenShake();
        updateTurnBadge(`🌌 對手【給佬®+姜敦硯】領域展開，自己掰開！造成 ${damage} 毀滅傷害！我方往後任何牌的所有傷害永久變為 1/4！`);
      } else if (move.key === "F" || (move.specialMechanic && move.specialMechanic.includes("回復血量2000"))) {
        const oppHeal = Math.min(2000, opponentMaxHP - opponentHP);
        opponentHP += oppHeal;
        const oppHPText = document.querySelector("#opponentHealth");
        if (oppHPText) oppHPText.textContent = opponentHP;
        updateTurnBadge(`🏃‍♂️ 對手【給佬®+姜敦硯】快速下樓梯招，Driver團長掩護！回復了 ${oppHeal} 點生命值！`);
      }
    }

    applyDamage("player", damage, opponentStatus, playerStatus);

    // 電腦使用大迪克招式
    if (move.name && move.name.includes("真屌切")) {
      triggerScreenShake();
      updateTurnBadge(`🗡️💥 對手【大迪克】施展【真屌切】！強烈刀光斬擊！造成 ${damage} (5000) 點巨大重創！`);
    } else if (move.name && move.name.includes("舊電腦之力")) {
      triggerScreenShake();
      updateTurnBadge(`💻💥 對手【大迪克】釋放【舊電腦之力】！造成 ${damage} (40) 點傷害！讓我方電腦卡爆 5 秒！`);
    } else if (move.name && move.name.includes("撞死賽伊德")) {
      triggerScreenShake();
      updateTurnBadge(`🚗💨💥💥 對手【大迪克】發動【撞死賽伊德】！開著戰車直接狂暴撞飛我方！造成 ${damage} (7000) 點重創！`);
    } else if (move.name && (move.name.includes("干你娘") || move.name.includes("豆豆"))) {
      triggerScreenShake();
      updateTurnBadge(`🤬⚡💥💥💥 對手【大迪克】爆裂大吼【干你娘】VS豆豆！音波極致暴擊！造成 ${damage} (15000) 點毀滅傷害！`);
    } else if (move.name && move.name.includes("極限拉扯")) {
      const oppHeal = Math.min(3000, opponentMaxHP - opponentHP);
      opponentHP += oppHeal;
      const oppHpText = document.querySelector("#opponentHealth");
      if (oppHpText) oppHpText.textContent = opponentStackedCard ? `${opponentHP} / ${opponentMaxHP}` : opponentHP;
      updateTurnBadge(`🔄🩹 對手【大迪克】施展【極限拉扯】！為自己回復了 ${oppHeal} 點血量！`);
    } else if (move.name && move.name.includes("大迪克壓頂")) {
      playerStatus.damageHalf = true;
      updateFieldStatusTags();
      triggerScreenShake();
      updateTurnBadge(`🐘💥 對手【大迪克】施展【大迪克壓頂】！泰山壓頂重創我方造成 ${damage} 傷害！我方下一招傷害減半！`);
    } else if (move.name && move.name.includes("大迪克敲擊")) {
      triggerScreenShake();
      updateTurnBadge(`💥 對手【大迪克】施展【大迪克敲擊】！揮動巨大迪克重擊！造成 ${damage} 點沉重打擊！`);
    } else if (move.name && move.name.includes("大迪克神威")) {
      triggerScreenShake();
      updateTurnBadge(`⚡🌟 對手【大迪克】釋放【大迪克神威】！天地劇烈震動！造成 ${damage} 點毀滅性暴擊重創！`);
    } else if (move.key === "G" || (move.name && move.name.includes("三角洲"))) {
      triggerScreenShake();
      updateTurnBadge(`🚗💥💥💥 對手【Gay隊友】開動巨大戰車【如果三角洲可以吃和開車】！造成 ${damage} (3000) 點狂暴重創！`);
    } else if (move.key === "0" || (move.name && move.name.includes("非洲之心"))) {
      triggerScreenShake();
      if (playerHandCards && playerHandCards.length > 0) {
        const randIdx = Math.floor(Math.random() * playerHandCards.length);
        const stolenCard = playerHandCards.splice(randIdx, 1)[0];
        opponentHandCards.push(stolenCard);
        renderHand();
        renderOpponentHand();
        updateDeckCounts();
        updateTurnBadge(`🃏💨🤏 對手【Gay隊友】施展迷你0招【搶你非洲之心】！偷走了我方一張手牌【${stolenCard.name}】！並造成 ${damage} (100) 點傷害！`);
      } else {
        updateTurnBadge(`🃏💨🤏 對手【Gay隊友】施展迷你0招【搶你非洲之心】！我方手牌已空未被偷牌，受到 ${damage} (100) 點傷害！`);
      }
    } else if (move.name && move.name.includes("迪克拉繼承者之力")) {
      opponentDiFlashActive = true;
      triggerScreenShake();
      updateFieldStatusTags();

      updateTurnBadge("⚡🌟 對手【大迪克 (背面)】釋放【迪克拉繼承者之力】！100%迪閃共鳴覺醒！對手所有卡牌打出之傷害永久 ×1.5！對手大迪克燃盡力量作廢退場！");

      move.cooldownRemaining = 0;
      move.justUsed = true;
      if (starter === "player") decrementCooldowns();

      opponentHP = 0;
      const oppHpText = document.querySelector("#opponentHealth");
      if (oppHpText) oppHpText.textContent = "0 (已作廢)";

      renderOpponentMoves();
      updateBattleCardsVisual();

      setTimeout(() => {
        handleOpponentCardDefeated();
      }, 1200);
      return;
    }

    // 電腦 子均大爺 社會菁英壓力大：傷害後我方現有血量再砍半
    if (move.name && move.name.includes("社會菁英壓力大")) {
      playerHP = Math.max(1, Math.floor(playerHP / 2));
      const plyHPText = document.querySelector("#cardHealth");
      if (plyHPText) plyHPText.textContent = playerStackedCard ? `${playerHP} (+${playerStackedHP} 疊牌)` : playerHP;
      updateBattleCardsVisual();
    }

    // 電腦使用雷切小弟弟或噁心能量條機制
    const oppHasEnergy = opponentActiveCard && (opponentActiveCard.hasEnergyMeter || (move.specialMechanic && move.specialMechanic.includes("噁心能量條")));
    if (oppHasEnergy) {
      addOpponentEnergy(move.energy || 15);
      if (opponentEnergy >= 100) {
        opponentEnergy = 0;
        if (opponentEnergyFill) opponentEnergyFill.style.width = "0%";
        if (opponentEnergyValue) opponentEnergyValue.textContent = "0%";
        playRaicheUltimateCutscene(() => {
          const targetCardEl = document.querySelector("#cardPanel");
          playMegaGreenExplosion(targetCardEl, () => {
            updateTurnBadge('💥 對手【雷切小弟弟】終極奧義核爆！發動【領域展開，超究極冥王拔不出來術登登登dua郎之炮】！');
            applyDamage("player", 999999999, opponentStatus, playerStatus);
            move.cooldownRemaining = move.cooldown !== undefined ? move.cooldown : 0;
            move.justUsed = true;
            if (starter === "player") decrementCooldowns();
            if (playerHP <= 0) {
              handlePlayerCardDefeated();
              return;
            }
            isWaitingForLowerTierFirstAttack = false; // 解除階位禮讓鎖定，對手低階位已完成先攻
  currentTurn = "player";
            renderMoves();
            renderOpponentMoves();
          });
        });
        return;
      }
    }

    move.cooldownRemaining = move.cooldown !== undefined ? move.cooldown : 0;
    move.justUsed = true;
    updateFieldStatusTags();

    // 檢查玩家卡牌是否陣亡
    if (playerHP <= 0) {
      handlePlayerCardDefeated();
      return;
    }

    // 若電腦使用色誘或塞迪克，電腦自己也要發招（連續追擊），跳過玩家回合！
    if (isOppCharm) {
      if (opponentGlitchTurns > 0) {
        opponentGlitchTurns--;
        if (opponentGlitchTurns === 0) removeGlitchEffectFromTarget("opponent");
      }
      move.cooldownRemaining = move.cooldown !== undefined ? move.cooldown : 1;
      move.justUsed = true;
      decrementCooldowns();
      currentTurn = "opponent";
      if (move.name === "往你嘴裡塞迪克") {
        updateTurnBadge("🐕🌭 對手【林走狗】往我方嘴裡塞迪克！造成 500 傷害！我方被塞滿無法出招一局，對手連續追擊！");
      } else {
        updateTurnBadge("💖 對手【Driver團長】騙術色誘成功！我方停止發招一局，對手連續追擊！");
      }
      renderMoves();
      renderOpponentMoves();
      setTimeout(opponentTurn, 1000);
      return;
    }
  }

  if (starter === "player") {
    decrementCooldowns();
  }

  // 檢查玩家卡牌是否陣亡
  if (playerHP <= 0) {
    handlePlayerCardDefeated();
    return;
  }

  // 若對手處於亂碼狀態，此局出招後立即解除
  if (opponentGlitchTurns > 0) {
    opponentGlitchTurns--;
    if (opponentGlitchTurns === 0) {
      removeGlitchEffectFromTarget("opponent");
    }
  }

  isWaitingForLowerTierFirstAttack = false; // 解除階位禮讓鎖定，對手低階位已完成先攻
  currentTurn = "player";
  playerDualActions.card1Done = false;
  playerDualActions.card2Done = false;
  if (playerStackedCard) {
    updateTurnBadge(`我方回合：【${activePlayerCard.name}】與【${playerStackedCard.name}】準備出招（兩張牌每局各發一招）`);
  } else {
    updateTurnBadge("我方回合：請選擇技能出招");
  }
  renderMoves();
  renderOpponentMoves();
  updateBattleCardsVisual();
}

function handlePlayerCardDefeated() {
  if (playerStackedCard) return; // 若戰鬥牌區仍有疊牌，絕不觸發全滅判定

  const cardPanelEl = document.querySelector("#cardPanel");
  if (cardPanelEl) cardPanelEl.classList.add("dead");

  // 若當前卡牌為姜敦硯，陣亡時解除對手的雜訊效果與被打亂狀態
  if (activePlayerCard && (activePlayerCard.name.includes("給佬") || activePlayerCard.name.includes("姜敦硯"))) {
    if (!opponentActiveCard || (!opponentActiveCard.name.includes("給佬") && !opponentActiveCard.name.includes("姜敦硯"))) {
      isNoiseActive = false;
      opponentMovesScrambled = false;
      document.body.classList.remove("screen-noise-active");
      const oppPanel = document.querySelector("#opponentCardPanel");
      if (oppPanel) oppPanel.classList.remove("card-noise-interference");
      if (cardPanelEl) cardPanelEl.classList.remove("card-noise-interference");
      const oppList = document.querySelector("#opponentMoveList");
      if (oppList) oppList.classList.remove("card-noise-interference");
      if (opponentActiveCard && Array.isArray(opponentActiveCard.moves)) {
        opponentMoves = JSON.parse(JSON.stringify(opponentActiveCard.moves));
        renderOpponentMoves();
      }
    }
  }

  // 一張卡牌死了不代表你輸了：檢查手牌中是否還有其他備戰卡牌
  if (playerHandCards.length > 0) {
    updateTurnBadge("當前卡牌已陣亡！請從我方手牌選擇下一張卡牌上陣！");
    renderHand();
    renderMoves();
  } else {
    // 真正全軍覆沒才算輸
    showBattleResult(false, "我方所有卡牌皆已陣亡！再接再厲！");
  }
}

function handleOpponentCardDefeated() {
  if (opponentStackedCard) return; // 若對手戰鬥牌區仍有疊牌，絕不觸發陣亡換牌

  const opponentCardPanel = document.querySelector("#opponentCardPanel");
  if (opponentCardPanel) opponentCardPanel.classList.add("dead");

  // 若對手卡牌為姜敦硯，陣亡時解除我方的雜訊效果
  if (opponentActiveCard && (opponentActiveCard.name.includes("給佬") || opponentActiveCard.name.includes("姜敦硯"))) {
    if (!activePlayerCard || (!activePlayerCard.name.includes("給佬") && !activePlayerCard.name.includes("姜敦硯"))) {
      isNoiseActive = false;
      document.body.classList.remove("screen-noise-active");
      if (opponentCardPanel) opponentCardPanel.classList.remove("card-noise-interference");
      const pPanel = document.querySelector("#cardPanel");
      if (pPanel) pPanel.classList.remove("card-noise-interference");
      const pList = document.querySelector("#moveList");
      if (pList) pList.classList.remove("card-noise-interference");
    }
  }

  if (opponentHandCards.length > 0) {
    updateTurnBadge("對手卡牌已陣亡！對手正在派上下一張卡牌...");
    renderOpponentMoves();
    setTimeout(() => {
      playOpponentNextCard();
      isWaitingForLowerTierFirstAttack = false; // 解除階位禮讓鎖定，對手低階位已完成先攻
  currentTurn = "player";
      updateTurnBadge("對手新卡牌已上陣！輪到我方回合");
      renderMoves();
    }, 1200);
  } else {
    // 對手所有卡牌死亡，獲勝！
    showBattleResult(true, "太神了！你擊敗了對手的所有卡牌，取得全場勝利！");
  }
}

function showBattleResult(isVictory, descText) {
  gameOver = true;
  if (!battleResultModal) return;

  const resultTitle = document.querySelector("#resultTitle");
  const resultDesc = document.querySelector("#resultDesc");
  const resultEyebrow = document.querySelector("#resultEyebrow");

  if (isVictory) {
    resultEyebrow.textContent = "VICTORY";
    resultTitle.textContent = "你贏了！";
    resultTitle.className = "modal-title win";
  } else {
    resultEyebrow.textContent = "DEFEAT";
    resultTitle.textContent = "戰鬥失敗";
    resultTitle.className = "modal-title lose";
  }

  if (resultDesc) resultDesc.textContent = descText;
  battleResultModal.hidden = false;
}

if (playAgainButton) {
  playAgainButton.addEventListener("click", () => {
    clearAllBattleEffects();
    startBattleSession();
  });
}

if (gameExitButton) {
  gameExitButton.addEventListener("click", () => {
    clearAllBattleEffects();
    if (battleResultModal) battleResultModal.hidden = true;
    gamePanel.hidden = true;
    difficultyPanel.hidden = false;
  });
}

// 領域展開彈窗互動 (雷切小弟弟 V招)
if (domainSelectModal) {
  domainSelectModal.querySelectorAll(".domain-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const chosenDomain = btn.dataset.domain || btn.textContent.trim();
      domainSelectModal.hidden = true;
      domainSelectModal.setAttribute("hidden", "");

      if (!pendingDomainMove) return;

      const domainMove = pendingDomainMove;
      pendingDomainMove = null;

      const isCensored = chosenDomain.toLowerCase().includes("censored");

      const executeDomainAttack = () => {
        // 發動後才出現霸氣清晰紅色大字幕
        triggerUltimateShoutout(`領域展開：${chosenDomain}`, () => {
          triggerScreenShake();
          updateTurnBadge(`🌌【雷切小弟弟】展開領域【${chosenDomain}】！時空湮滅，直接將對手瞬間抹殺！`);
          applyDamage("opponent", 999999999999999999, playerStatus, opponentStatus);

          domainMove.cooldownRemaining = domainMove.cooldown !== undefined ? domainMove.cooldown : 3;
          domainMove.justUsed = true;

          if (starter === "opponent") decrementCooldowns();
          if (playerGlitchTurns > 0) {
            playerGlitchTurns--;
            if (playerGlitchTurns === 0) removeGlitchEffectFromTarget("player");
          }
          updateFieldStatusTags();

          if (opponentHP <= 0) {
            handleOpponentCardDefeated();
            return;
          }

          currentTurn = "opponent";
          updateTurnBadge("對手回合思考中...");
          renderMoves();
          renderOpponentMoves();
          setTimeout(opponentTurn, 1000);
        });
      };

      // 當選擇 (Censored) 時，畫面閃現 PH Icon.jpg 0.5 秒
      if (isCensored) {
        flashPhIcon(executeDomainAttack);
      } else {
        executeDomainAttack();
      }
    });
  });
}

if (domainCancelBtn) {
  domainCancelBtn.addEventListener("click", () => {
    if (domainSelectModal) {
      domainSelectModal.hidden = true;
      domainSelectModal.setAttribute("hidden", "");
    }
    pendingDomainMove = null;
  });
}

// 亂碼與按鍵位置打亂效果 (雷切小弟弟 G招：所有字元全變亂碼，不管是數字中文還是符號，持續一局)
const glitchChars = [
  "█", "▞", "▓", "§", "#", "?", "!", "%", "&", "@", "Ø", "Ж", "¥", "µ", "★", "✦", "$", "*", "░", "▒",
  "⚡", "⚔", "☠", "☣", "Δ", "Ω", "Ψ", "Ξ", "λ", "π", "◬", "◈", "◇", "◆", "¤", "¶", "‡", "†"
];

function scrambleString(str) {
  if (!str) return "";
  // 所有字元都要變成亂碼，不管是數字、中文、符號還是英文字母
  return str
    .split("")
    .map((c) => {
      if (c === "\n" || c === "\r") return c;
      return glitchChars[Math.floor(Math.random() * glitchChars.length)];
    })
    .join("");
}

function scrambleAllTextNodes(element) {
  if (!element) return;
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT, null, false);
  let node;
  while ((node = walker.nextNode())) {
    if (node.nodeValue && node.nodeValue.trim().length > 0) {
      node.nodeValue = scrambleString(node.nodeValue);
    }
  }
}

function applyGlitchEffectToTarget(target, turns = 1) {
  if (target === "opponent") {
    if (opponentGlitchTurns === 0) opponentGlitchTurns = turns;
    const oppPanel = document.querySelector("#opponentCardPanel");
    if (oppPanel) {
      oppPanel.classList.add("glitched-card");
      scrambleAllTextNodes(oppPanel);
    }

    const list = document.querySelector("#opponentMoveList");
    if (list) {
      scrambleAllTextNodes(list);
      // 所有招式按鈕順序隨機互換
      if (list.children.length > 1) {
        const items = Array.from(list.children);
        for (let i = items.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          list.appendChild(items[j]);
        }
      }
    }
  } else {
    if (playerGlitchTurns === 0) playerGlitchTurns = turns;
    const pPanel = document.querySelector("#cardPanel");
    if (pPanel) {
      pPanel.classList.add("glitched-card");
      scrambleAllTextNodes(pPanel);
    }

    const list = document.querySelector("#moveList");
    if (list) {
      scrambleAllTextNodes(list);
      // 所有招式按鈕在畫面的排列順序隨機互換 (點下去的位置會變，但功能依舊正常)
      if (list.children.length > 1) {
        const items = Array.from(list.children);
        for (let i = items.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          list.appendChild(items[j]);
        }
      }
    }
  }
}

function removeGlitchEffectFromTarget(target) {
  // G 招效果結束：徹底還原卡牌與招式的所有字元與排版，絕不殘留任何亂碼！
  restoreCardPanelDisplay(target);
  updateFieldDisplay();
}

function decrementCooldowns() {
  playerMoves.forEach((move) => {
    // 正在進行的回合結束不算一輪（剛出招的當輪結算不扣減）
    if (move.justUsed) {
      move.justUsed = false;
    } else if (move.cooldownRemaining > 0) {
      move.cooldownRemaining -= 1;
    }

    // 剛派上場的當輪結算不算一輪存活
    if (move.justDeployed) {
      move.justDeployed = false;
    } else if (move.unlockRemaining > 0) {
      move.unlockRemaining -= 1;
    }
  });

  opponentMoves.forEach((move) => {
    if (move.justUsed) {
      move.justUsed = false;
    } else if (move.cooldownRemaining > 0) {
      move.cooldownRemaining -= 1;
    }

    if (move.justDeployed) {
      move.justDeployed = false;
    } else if (move.unlockRemaining > 0) {
      move.unlockRemaining -= 1;
    }
  });
}

function parseDamageValue(damageStr) {
  if (typeof damageStr === "number") return damageStr;
  if (!damageStr) return 0;
  damageStr = String(damageStr).trim();
  // 支援 ∞ (無窮大符號) 與 "無限"
  if (damageStr.includes("∞") || damageStr.includes("無限") || damageStr.includes("999999")) return 999999999;

  // 支援數學運算式，如 67^2, (1+1+1+1+1+0+0+4+4+4)*70
  try {
    const expr = damageStr.replace(/\^/g, "**");
    // 安全過濾：只允許數字、加減乘除次方、括號、小數點與空白
    if (/^[0-9+\-*/().\s*]+$/.test(expr)) {
      const val = Function(`"use strict"; return (${expr});`)();
      if (!isNaN(val) && isFinite(val)) {
        return Math.floor(val);
      }
    }
  } catch (e) { }

  return parseInt(damageStr) || 0;
}

function applyDamage(target, amount, attackerStatus, defenderStatus) {
  let finalDamage = amount;

  // Tier 4（三方勢力背面）至尊神權：【打不死】！受到任何傷害強制為 0，絕對不死！
  if (target === "player" && getCardTier(activePlayerCard) === 4) {
    triggerScreenShake();
    updateTurnBadge("🛡️🌌✨【三方勢力 (背面)】身為 Tier 4 終極至尊牌【打不死】！完全免疫對手一切傷害與必殺！受到 0 點傷害！");
    return;
  }
  if (target === "opponent" && getCardTier(opponentActiveCard) === 4) {
    triggerScreenShake();
    updateTurnBadge("🛡️🌌✨ 對手【三方勢力 (背面)】身為 Tier 4 終極至尊牌【打不死】！完全免疫我方一切傷害！造成 0 點傷害！");
    return;
  }

  // 完全無敵防護檢驗（除非對手也為進化翻面後的 Driver 團合體牌）
  if (target === "player") {
    if (activePlayerCard && activePlayerCard.isFullyInvincible) {
      const isOppEvolvedCombo = opponentActiveCard && opponentActiveCard.name && opponentActiveCard.name.includes("Driver") && opponentActiveCard.isFullyInvincible;
      if (!isOppEvolvedCombo) {
        finalDamage = 0;
        triggerScreenShake();
        updateTurnBadge("🛡️✨【Driver團合體】處於【完全無敵狀態】！免疫對手一切傷害與必殺！受到 0 點傷害！");
        return;
      }
    }
  } else if (target === "opponent") {
    if (opponentActiveCard && opponentActiveCard.isFullyInvincible) {
      const isPlayerEvolvedCombo = activePlayerCard && activePlayerCard.name && activePlayerCard.name.includes("Driver") && activePlayerCard.isFullyInvincible;
      if (!isPlayerEvolvedCombo) {
        finalDamage = 0;
        triggerScreenShake();
        updateTurnBadge("🛡️✨ 對手【Driver團合體】處於【完全無敵狀態】！免疫我方一切攻擊！造成 0 點傷害！");
        return;
      }
    }
  }

  // 姜敦硯機制：弱化倍率與全局領域壓制倍率
  if (target === "opponent") {
    // 玩家攻擊對手
    finalDamage = Math.floor(finalDamage * playerCardDamageMult * playerGlobalDamageMult);
  } else {
    // 對手攻擊玩家
    finalDamage = Math.floor(finalDamage * opponentCardDamageMult * opponentGlobalDamageMult);
  }

  // 大迪克被動技能：大迪克氣場（全隊伍輸出提升20%，自身受到傷害降低15%）
  if (target === "opponent") {
    const isPlayerDadike = (activePlayerCard && activePlayerCard.name && activePlayerCard.name.includes("大迪克")) ||
                           (playerStackedCard && playerStackedCard.name && playerStackedCard.name.includes("大迪克"));
    if (isPlayerDadike) {
      finalDamage = Math.floor(finalDamage * 1.2);
    }
    const isOppDadike = (opponentActiveCard && opponentActiveCard.name && opponentActiveCard.name.includes("大迪克")) ||
                        (opponentStackedCard && opponentStackedCard.name && opponentStackedCard.name.includes("大迪克"));
    if (isOppDadike) {
      finalDamage = Math.floor(finalDamage * 0.85);
    }
  } else {
    const isOppDadike = (opponentActiveCard && opponentActiveCard.name && opponentActiveCard.name.includes("大迪克")) ||
                        (opponentStackedCard && opponentStackedCard.name && opponentStackedCard.name.includes("大迪克"));
    if (isOppDadike) {
      finalDamage = Math.floor(finalDamage * 1.2);
    }
    const isPlayerDadike = (activePlayerCard && activePlayerCard.name && activePlayerCard.name.includes("大迪克")) ||
                           (playerStackedCard && playerStackedCard.name && playerStackedCard.name.includes("大迪克"));
    if (isPlayerDadike) {
      finalDamage = Math.floor(finalDamage * 0.85);
    }
  }

  // 迪克拉繼承者之力：100% 迪閃共鳴（其他所有我方卡牌打出的傷害皆因迪閃而 x1.5）
  if (target === "opponent") {
    if (playerDiFlashActive) {
      finalDamage = Math.floor(finalDamage * 1.5);
    }
  } else {
    if (opponentDiFlashActive) {
      finalDamage = Math.floor(finalDamage * 1.5);
    }
  }

  // 檢查減半效果
  if (attackerStatus.damageHalf) {
    finalDamage = Math.floor(finalDamage / 2);
    attackerStatus.damageHalf = false;
  }

  // 減去防禦（防禦會吸收傷害）
  const absorbedByDefense = Math.min(defenderStatus.defense, finalDamage);
  finalDamage = Math.max(0, finalDamage - defenderStatus.defense);
  defenderStatus.defense = Math.max(0, defenderStatus.defense - absorbedByDefense);

  if (target === "opponent") {
    opponentHP = Math.max(0, opponentHP - finalDamage);
    if (opponentHP <= 0 && opponentStackedCard) {
      const fallenName = opponentActiveCard.name;
      opponentActiveCard = opponentStackedCard;
      opponentHP = opponentStackedHP;
      opponentMaxHP = opponentStackedMaxHP;
      opponentStackedCard = null;
      opponentStackedHP = 0;
      opponentMoves = createBattleMoves(opponentActiveCard);
      updateBattleCardsVisual();
      renderOpponentMoves();
      triggerScreenShake();
      updateTurnBadge(`💥 對手前排【${fallenName}】承受重創退場！底層【${opponentActiveCard.name}】（血量 ${opponentHP}）接續作戰！`);
    } else {
      updateBattleCardsVisual();
    }
    const oppHPText = document.querySelector("#opponentHealth");
    if (oppHPText) oppHPText.textContent = opponentStackedCard ? `${opponentHP} (+${opponentStackedHP} 疊牌)` : opponentHP;
    const oppDefText = document.querySelector("#opponentDefense");
    if (oppDefText) oppDefText.textContent = opponentStatus.defense;
  } else {
    playerHP = Math.max(0, playerHP - finalDamage);
    if (playerHP <= 0 && playerStackedCard) {
      const fallenName = activePlayerCard.name;
      activePlayerCard = playerStackedCard;
      playerHP = playerStackedHP;
      playerMaxHP = playerStackedMaxHP;
      playerStackedCard = null;
      playerStackedHP = 0;
      playerMoves = createBattleMoves(activePlayerCard);
      updateBattleCardsVisual();
      renderMoves();
      triggerScreenShake();
      updateTurnBadge(`💥 我方前排【${fallenName}】承受重創退場！底層【${activePlayerCard.name}】（血量 ${playerHP}）接續出戰！`);
    } else {
      updateBattleCardsVisual();
    }
    const plyHPText = document.querySelector("#cardHealth");
    if (plyHPText) plyHPText.textContent = playerStackedCard ? `${playerHP} (+${playerStackedHP} 疊牌)` : playerHP;
    const plyDefText = document.querySelector("#playerDefense");
    if (plyDefText) plyDefText.textContent = playerStatus.defense;
  }
}

function addEnergy(amount) {
  energy = Math.min(100, energy + amount);
  if (energyFill) energyFill.style.width = `${energy}%`;
  if (energyValue) energyValue.textContent = energy >= 100 ? "滿了" : `${energy}%`;
}

if (backHomeButton) {
  backHomeButton.addEventListener("click", () => {
    if (cardEditorPanel) cardEditorPanel.hidden = true;
    homePanel.hidden = false;
  });
}

// ---------------- 卡牌設計器 (Card Editor) 核心邏輯 ---------------- //
let currentEditingIndex = 0;
let editingCardData = null;

function initCardEditor() {
  cards = loadCustomCards();
  renderCardSelectOptions();
  selectCardForEditing(0);
}

function renderCardSelectOptions() {
  if (!cardSelectDropdown) return;
  cardSelectDropdown.innerHTML = "";
  cards.forEach((card, index) => {
    const option = document.createElement("option");
    option.value = index;
    option.textContent = `${index + 1}. ${card.name}`;
    cardSelectDropdown.appendChild(option);
  });
  cardSelectDropdown.value = currentEditingIndex;
}

if (cardSelectDropdown) {
  cardSelectDropdown.addEventListener("change", (e) => {
    selectCardForEditing(parseInt(e.target.value) || 0);
  });
}

if (newCardBtn) {
  newCardBtn.addEventListener("click", () => {
    const newCard = {
      name: `新卡牌 ${cards.length + 1}`,
      dikra: "1000000",
      chakra: "500",
      health: "12000",
      hasEnergyMeter: false,
      passive: "自訂被動技能效果",
      moves: [
        { key: "M1", name: "普通攻擊", damage: "500", energy: 10, cooldown: 0 },
        { key: "Z招", name: "必殺連擊", damage: "1200", energy: 25, cooldown: 1 },
      ],
    };
    cards.push(newCard);
    saveCustomCards();
    currentEditingIndex = cards.length - 1;
    renderCardSelectOptions();
    selectCardForEditing(currentEditingIndex);
    showEditorStatus("已建立新卡牌，請開始編輯！");
  });
}

if (deleteCardBtn) {
  deleteCardBtn.addEventListener("click", () => {
    if (cards.length <= 1) {
      alert("牌庫至少需保留一張卡牌，無法刪除！");
      return;
    }
    const targetCard = cards[currentEditingIndex];
    const targetName = targetCard ? targetCard.name : "此卡牌";
    if (confirm(`確定要刪除卡牌【${targetName}】嗎？此動作無法復原。`)) {
      cards.splice(currentEditingIndex, 1);
      saveCustomCards();
      currentEditingIndex = Math.max(0, currentEditingIndex - 1);
      renderCardSelectOptions();
      selectCardForEditing(currentEditingIndex);
      showEditorStatus(`已成功刪除卡牌【${targetName}】！`);
    }
  });
}

if (resetCardsBtn) {
  resetCardsBtn.addEventListener("click", () => {
    if (confirm("確定要重設為預設卡牌嗎？所有自訂卡牌將被重置。")) {
      cards = JSON.parse(JSON.stringify(defaultCards));
      saveCustomCards();
      currentEditingIndex = 0;
      renderCardSelectOptions();
      selectCardForEditing(0);
      showEditorStatus("已重置為官方預設卡牌！");
    }
  });
}

function selectCardForEditing(index) {
  if (!cards[index]) return;
  currentEditingIndex = index;
  editingCardData = JSON.parse(JSON.stringify(cards[index]));

  previewShowingBack = false;

  // 填入正面基本欄位
  if (editCardName) editCardName.value = editingCardData.name || "";
  if (editCardDikra) editCardDikra.value = editingCardData.dikra || "";
  if (editCardChakra) editCardChakra.value = editingCardData.chakra || "";
  if (editCardHealth) editCardHealth.value = editingCardData.health || "";
  if (editCardPassive) editCardPassive.value = editingCardData.passive || "";

  renderMovesForm();
  renderBackCardUI();
  updateLivePreview();
}

function renderMovesForm() {
  if (!movesEditContainer || !editingCardData) return;
  movesEditContainer.innerHTML = "";

  editingCardData.moves.forEach((move, moveIndex) => {
    const moveCard = document.createElement("div");
    moveCard.className = "move-card-edit";

    const hasSpecial = move.specialMechanic !== undefined && move.specialMechanic !== null;

    moveCard.innerHTML = `
      <div class="move-card-header">
        <span class="move-badge-title">招式 ${moveIndex + 1}</span>
        ${editingCardData.moves.length > 1 ? `<button class="delete-move-btn" type="button" title="刪除招式" data-index="${moveIndex}">✕</button>` : ""}
      </div>
      <div class="move-fields-row">
        <div class="form-field">
          <label>按鍵</label>
          <input type="text" class="editor-input move-key-input" value="${move.key || ""}" placeholder="如: M1, Z" data-index="${moveIndex}" />
        </div>
        <div class="form-field">
          <label>攻擊名稱</label>
          <input type="text" class="editor-input move-name-input" value="${move.name || ""}" placeholder="如: 雷切" data-index="${moveIndex}" />
        </div>
        <div class="form-field">
          <label>傷害</label>
          <input type="text" class="editor-input move-damage-input" value="${move.damage || ""}" placeholder="如: 700 或 無限" data-index="${moveIndex}" />
        </div>
        <div class="form-field">
          <label>冷卻(回合)</label>
          <input type="number" min="0" max="99" class="editor-input move-cooldown-input" value="${move.cooldown !== undefined ? move.cooldown : (move.key === 'M1' ? 0 : 1)}" placeholder="0" data-index="${moveIndex}" />
        </div>
      </div>
      
      <!-- 特殊機制區塊（加號自訂） -->
      <div class="special-mechanic-wrapper">
        ${hasSpecial
        ? `
          <div class="mechanic-field-box">
            <div class="mechanic-header">
              <label>特殊機制設定 (填寫後我會幫你編寫與修飾生效程式碼)</label>
              <button type="button" class="remove-mechanic-btn" data-index="${moveIndex}">✕ 移除特殊機制</button>
            </div>
            <input type="text" class="editor-input move-special-input" value="${move.specialMechanic}" placeholder="例如: 噁心能量條、召喚腹肌防禦、停止對手一局、反彈傷害" data-index="${moveIndex}" />
          </div>
        `
        : `
          <div class="special-mechanic-toggle">
            <button class="add-mechanic-btn" type="button" data-index="${moveIndex}">+ 加入特殊機制</button>
            <span style="font-size: 0.78rem; color: #888;">(沒按加號/沒填等於無特殊機制)</span>
          </div>
        `
      }
      </div>
    `;

    movesEditContainer.appendChild(moveCard);
  });

  // 綁定動態事件
  bindMoveEvents();
}

function bindMoveEvents() {
  // 刪除招式
  document.querySelectorAll(".delete-move-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = parseInt(btn.dataset.index);
      editingCardData.moves.splice(idx, 1);
      renderMovesForm();
      updateLivePreview();
    });
  });

  // 加入特殊機制 (+)
  document.querySelectorAll(".add-mechanic-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = parseInt(btn.dataset.index);
      editingCardData.moves[idx].specialMechanic = "噁心能量條";
      renderMovesForm();
      updateLivePreview();
    });
  });

  // 移除特殊機制
  document.querySelectorAll(".remove-mechanic-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = parseInt(btn.dataset.index);
      delete editingCardData.moves[idx].specialMechanic;
      renderMovesForm();
      updateLivePreview();
    });
  });

  // 即時監聽輸入
  document.querySelectorAll(".move-key-input").forEach((input) => {
    input.addEventListener("input", (e) => {
      const idx = parseInt(e.target.dataset.index);
      editingCardData.moves[idx].key = e.target.value;
      updateLivePreview();
    });
  });

  document.querySelectorAll(".move-name-input").forEach((input) => {
    input.addEventListener("input", (e) => {
      const idx = parseInt(e.target.dataset.index);
      editingCardData.moves[idx].name = e.target.value;
      updateLivePreview();
    });
  });

  document.querySelectorAll(".move-damage-input").forEach((input) => {
    input.addEventListener("input", (e) => {
      const idx = parseInt(e.target.dataset.index);
      editingCardData.moves[idx].damage = e.target.value;
      updateLivePreview();
    });
  });

  document.querySelectorAll(".move-cooldown-input").forEach((input) => {
    input.addEventListener("input", (e) => {
      const idx = parseInt(e.target.dataset.index);
      editingCardData.moves[idx].cooldown = Math.max(0, parseInt(e.target.value) || 0);
      updateLivePreview();
    });
  });

  document.querySelectorAll(".move-special-input").forEach((input) => {
    input.addEventListener("input", (e) => {
      const idx = parseInt(e.target.dataset.index);
      editingCardData.moves[idx].specialMechanic = e.target.value;
      updateLivePreview();
    });
  });
}

// =========================================
// 卡牌背面設計邏輯 (若沒點擊按鈕絕不自動加入背面)
// =========================================
function renderBackCardUI() {
  const hasBack = Boolean(editingCardData && editingCardData.backCard);

  if (hasBack) {
    if (backCardToggleBox) backCardToggleBox.hidden = true;
    if (backCardFormBody) {
      backCardFormBody.hidden = false;
      backCardFormBody.removeAttribute("hidden");
    }
    if (backCardStateTag) {
      backCardStateTag.textContent = "【目前：雙面卡 (已啟用背面)】";
      backCardStateTag.classList.add("is-double");
    }
    if (previewFlipBtn) {
      previewFlipBtn.hidden = false;
      previewFlipBtn.removeAttribute("hidden");
    }

    // 填入背面表單
    if (editBackCardName) editBackCardName.value = editingCardData.backCard.name || "";
    if (editBackCardDikra) editBackCardDikra.value = editingCardData.backCard.dikra || "";
    if (editBackCardChakra) editBackCardChakra.value = editingCardData.backCard.chakra || "";
    if (editBackCardHealth) editBackCardHealth.value = editingCardData.backCard.health || "";
    if (editBackCardPassive) editBackCardPassive.value = editingCardData.backCard.passive || "";

    renderBackMovesForm();
  } else {
    if (backCardToggleBox) {
      backCardToggleBox.hidden = false;
      backCardToggleBox.removeAttribute("hidden");
    }
    if (backCardFormBody) backCardFormBody.hidden = true;
    if (backCardStateTag) {
      backCardStateTag.textContent = "【目前：單面卡】";
      backCardStateTag.classList.remove("is-double");
    }
    if (previewFlipBtn) previewFlipBtn.hidden = true;
    previewShowingBack = false;

    // 清空背面欄位
    if (editBackCardName) editBackCardName.value = "";
    if (editBackCardDikra) editBackCardDikra.value = "";
    if (editBackCardChakra) editBackCardChakra.value = "";
    if (editBackCardHealth) editBackCardHealth.value = "";
    if (editBackCardPassive) editBackCardPassive.value = "";
    if (backMovesEditContainer) backMovesEditContainer.innerHTML = "";
  }
}

function renderBackMovesForm() {
  if (!backMovesEditContainer || !editingCardData || !editingCardData.backCard) return;
  backMovesEditContainer.innerHTML = "";

  const backMoves = editingCardData.backCard.moves || [];
  backMoves.forEach((move, moveIndex) => {
    const moveCard = document.createElement("div");
    moveCard.className = "move-card-edit";

    const hasSpecial = move.specialMechanic !== undefined && move.specialMechanic !== null;

    moveCard.innerHTML = `
      <div class="move-card-header">
        <span class="move-badge-title" style="color: #ffc857;">背面招式 ${moveIndex + 1}</span>
        ${backMoves.length > 1 ? `<button class="delete-back-move-btn" type="button" title="刪除招式" data-index="${moveIndex}">✕</button>` : ""}
      </div>
      <div class="move-fields-row">
        <div class="form-field">
          <label>按鍵</label>
          <input type="text" class="editor-input back-move-key-input" value="${move.key || ""}" placeholder="如: M1, Z" data-index="${moveIndex}" />
        </div>
        <div class="form-field">
          <label>攻擊名稱</label>
          <input type="text" class="editor-input back-move-name-input" value="${move.name || ""}" placeholder="背面攻擊名" data-index="${moveIndex}" />
        </div>
        <div class="form-field">
          <label>傷害</label>
          <input type="text" class="editor-input back-move-damage-input" value="${move.damage || ""}" placeholder="如: 1000" data-index="${moveIndex}" />
        </div>
        <div class="form-field">
          <label>冷卻(回合)</label>
          <input type="number" min="0" max="99" class="editor-input back-move-cooldown-input" value="${move.cooldown !== undefined ? move.cooldown : (move.key === 'M1' ? 0 : 1)}" placeholder="0" data-index="${moveIndex}" />
        </div>
      </div>
      
      <div class="special-mechanic-wrapper">
        ${hasSpecial
        ? `
          <div class="mechanic-field-box">
            <div class="mechanic-header">
              <label>特殊機制設定</label>
              <button type="button" class="remove-back-mechanic-btn" data-index="${moveIndex}">✕ 移除特殊機制</button>
            </div>
            <input type="text" class="editor-input back-move-special-input" value="${move.specialMechanic}" placeholder="填入特殊機制" data-index="${moveIndex}" />
          </div>
        `
        : `
          <div class="special-mechanic-toggle">
            <button class="add-back-mechanic-btn" type="button" data-index="${moveIndex}">+ 加入特殊機制</button>
            <span style="font-size: 0.78rem; color: #888;">(沒填等於無特殊機制)</span>
          </div>
        `
      }
      </div>
    `;

    backMovesEditContainer.appendChild(moveCard);
  });

  bindBackMoveEvents();
}

function bindBackMoveEvents() {
  document.querySelectorAll(".delete-back-move-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = parseInt(btn.dataset.index);
      if (editingCardData && editingCardData.backCard && editingCardData.backCard.moves) {
        editingCardData.backCard.moves.splice(idx, 1);
        renderBackMovesForm();
        updateLivePreview();
      }
    });
  });

  document.querySelectorAll(".add-back-mechanic-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = parseInt(btn.dataset.index);
      if (editingCardData && editingCardData.backCard && editingCardData.backCard.moves) {
        editingCardData.backCard.moves[idx].specialMechanic = "自訂機制";
        renderBackMovesForm();
        updateLivePreview();
      }
    });
  });

  document.querySelectorAll(".remove-back-mechanic-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = parseInt(btn.dataset.index);
      if (editingCardData && editingCardData.backCard && editingCardData.backCard.moves) {
        delete editingCardData.backCard.moves[idx].specialMechanic;
        renderBackMovesForm();
        updateLivePreview();
      }
    });
  });

  document.querySelectorAll(".back-move-key-input").forEach((input) => {
    input.addEventListener("input", (e) => {
      const idx = parseInt(e.target.dataset.index);
      if (editingCardData && editingCardData.backCard) {
        editingCardData.backCard.moves[idx].key = e.target.value;
        updateLivePreview();
      }
    });
  });

  document.querySelectorAll(".back-move-name-input").forEach((input) => {
    input.addEventListener("input", (e) => {
      const idx = parseInt(e.target.dataset.index);
      if (editingCardData && editingCardData.backCard) {
        editingCardData.backCard.moves[idx].name = e.target.value;
        updateLivePreview();
      }
    });
  });

  document.querySelectorAll(".back-move-damage-input").forEach((input) => {
    input.addEventListener("input", (e) => {
      const idx = parseInt(e.target.dataset.index);
      if (editingCardData && editingCardData.backCard) {
        editingCardData.backCard.moves[idx].damage = e.target.value;
        updateLivePreview();
      }
    });
  });

  document.querySelectorAll(".back-move-cooldown-input").forEach((input) => {
    input.addEventListener("input", (e) => {
      const idx = parseInt(e.target.dataset.index);
      if (editingCardData && editingCardData.backCard) {
        editingCardData.backCard.moves[idx].cooldown = Math.max(0, parseInt(e.target.value) || 0);
        updateLivePreview();
      }
    });
  });

  document.querySelectorAll(".back-move-special-input").forEach((input) => {
    input.addEventListener("input", (e) => {
      const idx = parseInt(e.target.dataset.index);
      if (editingCardData && editingCardData.backCard) {
        editingCardData.backCard.moves[idx].specialMechanic = e.target.value;
        updateLivePreview();
      }
    });
  });
}

// 點擊「➕ 設計背面 (啟用雙面卡)」按鈕
if (enableBackCardBtn) {
  enableBackCardBtn.addEventListener("click", () => {
    if (!editingCardData) return;
    editingCardData.backCard = {
      name: editingCardData.name ? `${editingCardData.name} (背面)` : "背面形態",
      dikra: editingCardData.dikra || "0",
      chakra: editingCardData.chakra || "0",
      health: editingCardData.health || "10000",
      hasEnergyMeter: false,
      passive: "",
      moves: [
        { key: "M1", name: "普通攻擊", damage: "500", cooldown: 0, energy: 10 },
        { key: "Z", name: "特殊連擊", damage: "1200", cooldown: 1, energy: 20 },
      ],
    };
    previewShowingBack = true;
    renderBackCardUI();
    updateLivePreview();
    showEditorStatus("已啟用背面設計！現在可以自由為背面設定專屬屬性與招式。");
  });
}

// 點擊「✕ 移除背面 (恢復單面卡)」按鈕
if (removeBackCardBtn) {
  removeBackCardBtn.addEventListener("click", () => {
    if (!editingCardData) return;
    delete editingCardData.backCard;
    previewShowingBack = false;
    renderBackCardUI();
    updateLivePreview();
    showEditorStatus("已移除卡牌背面，已還原為普通單面卡！");
  });
}

// 點擊「新增背面招式」按鈕
if (addBackMoveBtn) {
  addBackMoveBtn.addEventListener("click", () => {
    if (!editingCardData || !editingCardData.backCard) return;
    if (!editingCardData.backCard.moves) editingCardData.backCard.moves = [];
    const defaultKeys = ["M1", "Z招", "X招", "C招", "V招", "F招", "G招"];
    const nextKey = defaultKeys[editingCardData.backCard.moves.length] || `招式${editingCardData.backCard.moves.length + 1}`;
    editingCardData.backCard.moves.push({
      key: nextKey,
      name: "新背面招式",
      damage: "600",
      cooldown: 1,
      energy: 10,
    });
    renderBackMovesForm();
    updateLivePreview();
  });
}

// 監聽背面基本屬性輸入
[editBackCardName, editBackCardDikra, editBackCardChakra, editBackCardHealth, editBackCardPassive].forEach((input) => {
  if (input) {
    input.addEventListener("input", () => {
      if (!editingCardData || !editingCardData.backCard) return;
      editingCardData.backCard.name = editBackCardName.value;
      editingCardData.backCard.dikra = editBackCardDikra.value;
      editingCardData.backCard.chakra = editBackCardChakra.value;
      editingCardData.backCard.health = editBackCardHealth.value;
      editingCardData.backCard.passive = editBackCardPassive.value;
      updateLivePreview();
    });
  }
});

// 即時預覽翻轉按鈕切換
if (previewFlipBtn) {
  previewFlipBtn.addEventListener("click", () => {
    if (!editingCardData || !editingCardData.backCard) return;
    previewShowingBack = !previewShowingBack;
    updateLivePreview();
  });
}

// 新增招式按鈕
if (addMoveBtn) {
  addMoveBtn.addEventListener("click", () => {
    if (!editingCardData) return;
    const defaultKeys = ["M1", "Z招", "X招", "C招", "V招", "F招", "G招"];
    const nextKey = defaultKeys[editingCardData.moves.length] || `招式${editingCardData.moves.length + 1}`;
    editingCardData.moves.push({
      key: nextKey,
      name: "新攻擊",
      damage: "500",
      cooldown: 1,
      energy: 10,
    });
    renderMovesForm();
    updateLivePreview();
  });
}

// 監聽基本屬性輸入
[editCardName, editCardDikra, editCardChakra, editCardHealth, editCardPassive].forEach((input) => {
  if (input) {
    input.addEventListener("input", () => {
      if (!editingCardData) return;
      editingCardData.name = editCardName.value;
      editingCardData.dikra = editCardDikra.value;
      editingCardData.chakra = editCardChakra.value;
      editingCardData.health = editCardHealth.value;
      editingCardData.passive = editCardPassive.value;
      updateLivePreview();
    });
  }
});

// 即時預覽更新 (支援正面與背面切換預覽)
function updateLivePreview() {
  if (!editingCardData) return;

  const hasBack = Boolean(editingCardData.backCard);
  const targetCard = (previewShowingBack && hasBack) ? editingCardData.backCard : editingCardData;

  if (previewFlipBtn) {
    if (hasBack) {
      previewFlipBtn.hidden = false;
      previewFlipBtn.removeAttribute("hidden");
      if (previewShowingBack) {
        previewFlipBtn.textContent = "🔄 查看正面 (目前: 背面)";
        previewFlipBtn.classList.add("showing-back");
      } else {
        previewFlipBtn.textContent = "🔄 查看背面 (目前: 正面)";
        previewFlipBtn.classList.remove("showing-back");
      }
    } else {
      previewFlipBtn.hidden = true;
    }
  }

  const sideLabel = (previewShowingBack && hasBack) ? " [背面形態]" : "";
  if (previewCardName) previewCardName.textContent = (targetCard.name || "未命名卡牌") + sideLabel;
  if (previewDikra) previewDikra.textContent = targetCard.dikra || "-";
  if (previewChakra) {
    previewChakra.textContent = targetCard.chakra || "-";
    if (previewChakra.parentElement) {
      const isHide = Boolean(targetCard.hideChakra || (targetCard.name && targetCard.name.includes("Gay隊友")));
      previewChakra.parentElement.style.display = isHide ? "none" : "";
    }
  }
  if (previewHealth) previewHealth.textContent = targetCard.health || "-";
  if (previewPassive) previewPassive.textContent = targetCard.passive || "";

  // 判斷是否需要能量條預覽
  const hasEnergy = targetCard.hasEnergyMeter || (targetCard.moves && targetCard.moves.some((m) => m.specialMechanic && m.specialMechanic.includes("噁心能量條")));
  if (previewEnergyMeter) {
    previewEnergyMeter.hidden = !hasEnergy;
  }

  if (previewMoveList) {
    previewMoveList.innerHTML = "";

    // 若預覽目標為具有海報文字裝飾的卡牌（Driver團背面）
    const isPosterCard = Boolean(targetCard.hasPosterArt || (targetCard.name && targetCard.name.includes("Driver") && (previewShowingBack || targetCard.name.includes("背面"))));
    const isDuduCard = Boolean(targetCard.name && targetCard.name.includes("嘟嘟團合體") && (!previewShowingBack && !targetCard.name.includes("背面")));
    const isDuduBackCard = Boolean(targetCard.name && targetCard.name.includes("嘟嘟團合體") && (previewShowingBack || targetCard.name.includes("背面")));
    const isDadikeBackCard = Boolean(targetCard.name && targetCard.name.includes("大迪克") && (previewShowingBack || targetCard.name.includes("背面")));
    const isSanfangBackCard = Boolean(targetCard.name && targetCard.name.includes("三方勢力") && (previewShowingBack || targetCard.name.includes("背面")));
    const previewCardEl = document.querySelector("#editorPreviewCard");
    if (previewCardEl) {
      previewCardEl.classList.toggle("is-poster-mode", isPosterCard);
      previewCardEl.classList.toggle("is-dudu-mode", isDuduCard);
      previewCardEl.classList.toggle("is-dudu-back-mode", isDuduBackCard);
      previewCardEl.classList.toggle("is-dadike-back-mode", isDadikeBackCard);
      previewCardEl.classList.toggle("is-sanfang-back-mode", isSanfangBackCard);
    }
    if (isPosterCard) {
      previewMoveList.appendChild(createDriverPosterElement(targetCard));
    } else if (isDuduCard) {
      const duduMove = (targetCard.moves && targetCard.moves[0]) || { name: "嘟吧嘟", cooldownRemaining: 0 };
      previewMoveList.appendChild(createDuduElement(targetCard, false, duduMove));
      return;
    } else if (isDuduBackCard) {
      const duduMove = (targetCard.moves && targetCard.moves[0]) || { name: "嘟嘟火車", cooldownRemaining: 0 };
      previewMoveList.appendChild(createDuduBackElement(targetCard, false, duduMove));
      return;
    } else if (isDadikeBackCard) {
      const dadikeMove = (targetCard.moves && targetCard.moves[0]) || { name: "迪克拉繼承者之力", cooldownRemaining: 0 };
      previewMoveList.appendChild(createDadikeBackElement(targetCard, false, dadikeMove));
      return;
    } else if (isSanfangBackCard) {
      previewMoveList.appendChild(createSanfangBackElement(targetCard, false, targetCard.moves));
      return;
    }

    const moves = targetCard.moves || [];
    moves.forEach((move) => {
      const item = document.createElement("div");
      const isUltimateDrive = move.name.includes("DRIVE") || move.key === "一起";
      const isGayCard = Boolean(targetCard && targetCard.name && (targetCard.name.includes("Gay隊友") || targetCard.name.includes("gay隊友")) && !targetCard.name.includes("X"));
      const isBig = isGayCard && (move.isBigMove || move.key === "G" || (move.name && move.name.includes("三角洲")));
      const isTiny = isGayCard && (move.isTinyMove || move.key === "0" || (move.name && move.name.includes("非洲之心")));
      let extraClass = "";
      if (isUltimateDrive) extraClass += " ultimate-drive-button";
      if (isBig) extraClass += " move-btn-giant";
      if (isTiny) extraClass += " move-btn-tiny";
      item.className = `move-button library-move${extraClass}`;
      const specialTag = move.specialMechanic ? ` <span style="color:#ffe28a; font-size:0.75rem;">[${move.specialMechanic}]</span>` : "";
      const cdTag = move.cooldown ? ` (CD: ${move.cooldown})` : " (無CD)";
      item.innerHTML = `<span>${move.key}：${move.name}${cdTag}${specialTag}</span><span class="move-energy">${move.damage}</span>`;
      previewMoveList.appendChild(item);
    });
  }
}

// 儲存卡牌 (嚴格保證：若使用者沒按設計背面，絕不自動加入背面)
if (saveCardButton) {
  saveCardButton.addEventListener("click", () => {
    if (!editingCardData) return;

    // 自動判斷正面是否包含噁心能量條特殊機制
    const hasEnergy = editingCardData.moves.some((m) => m.specialMechanic && m.specialMechanic.includes("噁心能量條"));
    editingCardData.hasEnergyMeter = hasEnergy || editingCardData.hasEnergyMeter;

    // 嚴格檢查背面：若使用者沒有點擊「設計背面」按鈕啟用，絕不自動加入背面
    if (!editingCardData.backCard) {
      delete editingCardData.backCard;
    } else {
      // 確保背面招式與屬性規格化
      editingCardData.backCard = normalizeCard(editingCardData.backCard);
    }

    // 確保每招基本冷卻設定與特殊機制規格化
    editingCardData = normalizeCard(editingCardData);

    cards[currentEditingIndex] = JSON.parse(JSON.stringify(editingCardData));
    saveCustomCards();
    renderCardSelectOptions();
    showEditorStatus("儲存成功！卡牌資料已更新，隨時可以在對戰中使用。你可以告訴我，我會幫你編寫特殊機制的詳細生效效果！");
  });
}

function showEditorStatus(msg) {
  if (!editorStatusText) return;
  editorStatusText.textContent = msg;
  editorStatusText.style.color = "#5af5b1";
  setTimeout(() => {
    if (editorStatusText) editorStatusText.textContent = "";
  }, 5000);
}

function formatMoveMeta(move, card) {
  if (!card || !card.hasEnergyMeter) {
    return `${move.damage}`;
  }
  const energyStr = move.energy > 999999 ? "+無限%" : `+${move.energy}%`;
  return `${move.damage} | ${energyStr}`;
}

function createBattleMoves(card) {
  const isGeilao = card && card.name && (card.name.includes("給佬") || card.name.includes("姜敦硯"));
  return card.moves.map((move) => {
    const isM1 = move.key === "M1" || move.key === "M1招" || (move.name && move.name.includes("靠近"));
    const isDomain = move.key === "V" || (move.name && move.name.includes("自己掰開"));
    let unlockTurns = move.unlockAfterTurns !== undefined ? move.unlockAfterTurns : 0;
    if (isGeilao) {
      if (isM1) {
        unlockTurns = 0;
      } else if (isDomain) {
        unlockTurns = 4;
      } else {
        unlockTurns = 0;
      }
    } else if (isM1) {
      unlockTurns = 0;
    }
    return {
      ...move,
      cooldownRemaining: 0,
      unlockRemaining: unlockTurns,
      justDeployed: unlockTurns > 0, // 標記剛上場，第一輪結算不計入已存活
      justUsed: false,
    };
  });
}

function getMoveLockPercent(move) {
  if (move.cooldownRemaining > 0) {
    return (move.cooldownRemaining / (move.cooldown || 1)) * 100;
  }

  if (move.unlockRemaining > 0) {
    return (move.unlockRemaining / (move.unlockAfterTurns || 1)) * 100;
  }

  return 0;
}
