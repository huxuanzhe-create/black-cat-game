import React from 'react';
import { motion, AnimatePresence } from 'framer-motion'; 
import { Search, Monitor, Package, ShieldCheck, ChevronRight, AlertTriangle, Eye, ArrowRight, Truck, MapPin, Bird, Lock, Mail, Gift, Trash2, Share2, RefreshCw, ArrowLeft, Home, X, Heart, ShieldAlert, Award, BookOpen } from 'lucide-react'; 
 
// ==================== 第一关图片引入 ====================
// @ts-ignore
import firstStageBg1 from '../assets/第一关/1.png';
// @ts-ignore
import firstStageBg2 from '../assets/第一关/2.png';
// @ts-ignore
import firstStageBg3 from '../assets/第一关/3.png';
// @ts-ignore
import firstStageBg4 from '../assets/第一关/4.png';
 
// ==================== 第二关图片引入 ====================
// @ts-ignore
import secondStageBg1 from '../assets/第二关/1.png';
// @ts-ignore
import secondStageBg2 from '../assets/第二关/2.png';
// @ts-ignore
import secondStageBg3 from '../assets/第二关/3.png';
// @ts-ignore
import secondStageBg4 from '../assets/第二关/4.png';
 
// ==================== 第三关图片引入 ====================
// @ts-ignore
import thirdStageBg1 from '../assets/第三关/1.png';
// @ts-ignore
import thirdStageBg2 from '../assets/第三关/2.png';
// @ts-ignore
import thirdStageBg3 from '../assets/第三关/3.png';
// @ts-ignore
import thirdStageBg4 from '../assets/第三关/4.png';
 
// ==================== 大结局/结算页面图片引入 ====================
// @ts-ignore
import endStageBg from '../assets/jie suan jie mian.png';
 
type SceneId = 'START' | 'GALLERY' | '1-1' | '1-2' | '1-3' | '1-4' | '2-1' | '2-2' | '2-3' | '2-4' | '3-1' | '3-2' | '3-3' | '3-4' | 'END' | 'SUSPENDED';
 
interface Scene {
  id: SceneId;
  title?: string;
  imageDesc: string;
  imageUrl?: string;
  text: string;
  hint?: string;
  hasTimer?: boolean; 
  timerDuration?: number; 
  timeoutNextId?: SceneId; 
  isCostStar?: boolean; 
  hasXrayMinigame?: boolean; 
  options: {
    label: string;
    nextId: SceneId;
    icon?: React.ReactNode;
  }[];
  bgColor: string;
}
 
const SCENES: Record<SceneId, Scene> = {
  'START': {
    id: 'START',
    title: '黑猫警长・国门缉私大冒险',
    imageDesc: 'Q 版黑猫警长敬礼立绘，海岸码头背景',
    imageUrl: '', 
    text: '全民反走私 青春护国门！检测不法走私，守护国门生态，正义之战一触即发！',
    bgColor: 'bg-transparent',
    options: [
      { label: '开始游戏', nextId: '1-1', icon: <ArrowRight className="w-4 h-4 md:w-5 md:h-5" /> },
      { label: '成就画廊', nextId: 'GALLERY', icon: <Monitor className="w-4 h-4 md:w-5 md:h-5" /> },
    ]
  },
  'GALLERY': {
    id: 'GALLERY',
    title: '成就荣誉室',
    imageDesc: '记忆中的正义瞬间，查获走私案件的回顾',
    text: '每一张画卷和勋章都记录着守护国门安全的点滴。',
    bgColor: 'bg-zinc-900',
    imageUrl: 'https://images.unsplash.com/photo-1541963463532-d68292c34b19?auto=format&fit=crop&q=80&w=1500', 
    options: [
      { label: '返回主页', nextId: 'START', icon: <ChevronRight className="w-5 h-5" /> }
    ]
  },
  "1-1": {
    id: "1-1",
    title: '海边谜案',
    imageDesc: '深夜海边码头，月光下的集装箱，黑猫警长执勤中',
    imageUrl: firstStageBg1, 
    text: "渔民突发报警：深夜码头惊现无牌集装箱，形迹极度可疑，疑似有走私货物上岸！",
    bgColor: 'bg-indigo-900',
    hasTimer: true, 
    timerDuration: 10,
    timeoutNextId: '1-3', 
    options: [ 
      { label: '突击开箱检验', nextId: '1-2', icon: <Package className="w-4 h-4 md:w-5 md:h-5" /> },
      { label: '隐蔽调取监控', nextId: '1-3', icon: <Eye className="w-4 h-4 md:w-5 md:h-5" /> },
    ]
  },
  '1-2': {
    id: '1-2',
    title: '海边谜案・密箱透视',
    imageDesc: '开箱发现无标香水，底层藏着违禁品',
    imageUrl: firstStageBg2, 
    text: '你决定立刻封锁现场展开箱体突审！请开启高科技 X 光透视扫描仪，揪出暗格里的违禁品。',
    bgColor: 'bg-slate-800',
    hasXrayMinigame: true, 
    options: [
      { label: '完成查处', nextId: '1-4', icon: <Search className="w-4 h-4 md:w-5 md:h-5" /> }
    ]
  },
  '1-3': {
    id: '1-3',
    imageDesc: '监控显示无牌小船卸货，看到一只耳的身影',
    imageUrl: firstStageBg3, 
    text: '调取监控稍有延迟！虽然锁定了目标，但由于错失第一围剿时间，走私头目一只耳已逃离，只剩下接头马仔！',
    hint: '反转：行动慢了一步，扣除 1 点警誉值！',
    isCostStar: true, 
    bgColor: 'bg-zinc-900',
    options: [
      { label: '带队跟进抓捕', nextId: '1-4', icon: <Monitor className="w-4 h-4 md:w-5 md:h-5" /> }
    ]
  },
  '1-4': {
    id: '1-4',
    title: '第一关・结算',
    imageDesc: '成功查获走私品，逮捕犯罪分子，国门安全警钟鸣响',
    imageUrl: firstStageBg4, 
    text: '恭喜成功突破第一防线！顺利锁定藏匿于伪装香水箱底层的违禁品，成功重创走私团伙前哨！',
    hint: '反走私知识点：高度伪装与暗格夹带是走私香水等消费品最常用的不法手段。',
    bgColor: 'bg-emerald-900',
    options: [
      { label: '推进边境拦截', nextId: '2-1', icon: <ArrowRight className="w-4 h-4 md:w-5 md:h-5" /> },
      { label: '返回主页', nextId: 'START', icon: <ArrowLeft className="w-4 h-4 md:w-5 md:h-5" /> }
    ]
  },
  '2-1': {
    id: '2-1',
    title: '边境拦截',
    imageDesc: '森林边境线，可疑货车试图闯关',
    imageUrl: secondStageBg1, 
    text: '紧急雷达报警！森林边境哨卡有一辆蒙着厚帆布的改装货车企图强行冲卡！车内可能藏有非法走私的跨境濒危物种！',
    bgColor: 'bg-green-900',
    hasTimer: true, 
    timerDuration: 7, 
    timeoutNextId: '2-3',
    options: [
      { label: '设卡强行拦截', nextId: '2-2', icon: <Truck className="w-4 h-4 md:w-5 md:h-5" /> },
      { label: '秘密追踪观察', nextId: '2-3', icon: <MapPin className="w-4 h-4 md:w-5 md:h-5" /> },
    ]
  },
  '2-2': {
    id: '2-2',
    title: '边境拦截・活体搜查',
    imageDesc: '货车内藏有保护动物，被识破伪装',
    imageUrl: secondStageBg2, 
    text: '拦截成功！果品外箱纯属障眼法，里面密密麻麻塞满了没有任何检验检疫合规证件的珍稀濒危物种！',
    bgColor: 'bg-orange-950',
    options: [
      { label: '依法全面扣押', nextId: '2-4', icon: <Lock className="w-4 h-4 md:w-5 md:h-5" /> }
    ]
  },
  '2-3': {
    id: '2-3',
    imageDesc: '货车与食猴鹰接头场景',
    imageUrl: secondStageBg3, 
    text: '跟踪稍显被动！货车在境外密林中与走私巨枭"食猴鹰"完成了接头倒手，对后续跨境拦截造成了巨大的外交与执法困难！',
    hint: '反转：决策不够果断导致证据有转移风险，扣除 1 点警誉值！',
    isCostStar: true, 
    bgColor: 'bg-zinc-900',
    options: [
      { label: '全面收网强攻', nextId: '2-4', icon: <ShieldCheck className="w-4 h-4 md:w-5 md:h-5" /> }
    ]
  },
  '2-4': {
    id: '2-4',
    title: '第二关・结算',
    imageDesc: '保护濒危物种，抓获走私份子，森林英雄诞生',
    imageUrl: secondStageBg4, 
    text: '干得漂亮！野生动物保护保卫战大获全胜！成功解救濒危生物，有效掐断了境外不法异宠流入链条。',
    hint: '反走私知识点：任何私自跨境运输、无证携带野生濒危物种及其制品的行为均触犯刑法。',
    bgColor: 'bg-teal-900',
    options: [
      { label: '切断邮包陷阱', nextId: '3-1', icon: <ArrowRight className="w-4 h-4 md:w-5 md:h-5" /> },
      { label: '返回主页', nextId: 'START', icon: <ArrowLeft className="w-4 h-4 md:w-5 md:h-5" /> }
    ]
  },
  '3-1': {
    id: '3-1',
    title: '邮包陷阱',
    imageDesc: '森林邮局，国际邮递包裹申报为"玩具"',
    imageUrl: thirdStageBg1, 
    text: '在最后的中枢国际物流园，一个从境外发来的国际邮包引起了智能红外设备的报警。标签纸上写着普通"塑料玩具"，但密度与核心重量严重超标！',
    bgColor: 'bg-blue-900',
    options: [
      { label: '按原标签"玩具"放行', nextId: '3-2', icon: <Gift className="w-4 h-4 md:w-5 md:h-5" /> },
      { label: '转交CT开箱二次核验', nextId: '3-3', icon: <Mail className="w-4 h-4 md:w-5 md:h-5" /> },
    ]
  },
  '3-2': {
    id: '3-2',
    title: '坏结局・重大疏漏',
    imageDesc: '小动物不适、危险邮包场景',
    imageUrl: thirdStageBg2, 
    text: '⚠️由于你一时大意选择放行，该包裹内藏匿的劣质洋垃圾与非法电子废物在核心腹地扩散，造成严重的二次生态污染！',
    isCostStar: true, 
    bgColor: 'bg-rose-950',
    options: [
      { label: '立刻启动紧急追查源头', nextId: '3-4', icon: <Search className="w-4 h-4 md:w-5 md:h-5" /> }
    ]
  },
  '3-3': {
    id: '3-3',
    title: '好结局・金睛火眼',
    imageDesc: '查获走私电子产品、假货',
    imageUrl: thirdStageBg3, 
    text: '✅正义制裁！经过精密破拆，该邮包外壳内部夹带了大量未经检验合规的走私精密电子元件与有害固态废料！',
    bgColor: 'bg-slate-900',
    options: [
      { label: '依法扣押清缴', nextId: '3-4', icon: <Trash2 className="w-4 h-4 md:w-5 md:h-5" /> }
    ]
  },
  '3-4': {
    id: '3-4',
    title: '第三关・结算',
    imageDesc: '成功破获走私案，森林恢复宁静，正义之战全胜',
    imageUrl: thirdStageBg4, 
    text: '全线大捷！所有的跨境虚假申报邮包、生态毒瘤全数被黑猫警长斩断于国门之外！',
    hint: '反走私知识点：通过国际邮件渠道寄递物品必须如实申报品名、依法配合海关纳税，伪报瞒报均属走私。',
    bgColor: 'bg-indigo-950',
    options: [
      { label: '查阅正义终章', nextId: 'END', icon: <ChevronRight className="w-4 h-4 md:w-5 md:h-5" /> },
      { label: '返回主页', nextId: 'START', icon: <ArrowLeft className="w-4 h-4 md:w-5 md:h-5" /> }
    ]
  },
  'END': {
    id: 'END',
    title: '正义永恒・和平勋章',
    imageDesc: '黑猫警长敬礼，守护国门安全',
    imageUrl: endStageBg, 
    text: '致敬！在你的铁腕决策与过硬侦查下，走私集团被一网打尽，黑猫警长成功守护了国门的安宁与纯净！',
    hint: '国门安全，有赖每一位公民的如实申报与依法坚守。',
    bgColor: 'bg-blue-800',
    options: [
      { label: '重新返回总部', nextId: 'START', icon: <RefreshCw className="w-4 h-4 md:w-5 md:h-5" /> }
    ]
  },
  'SUSPENDED': {
    id: 'SUSPENDED',
    title: '警队通知：停职反省',
    imageDesc: '警队警告标识，黑屏暗淡场景',
    text: '🚨 由于你在多次重大緝私反走私决断中出现严重失误或拖延，导致核心证据链断裂。黑猫警长已被总部责令停职反省，请重新学习反走私法，整顿后再次出发！',
    bgColor: 'bg-red-950',
    options: [
      { label: '重修反走私法 (重新开始)', nextId: 'START', icon: <RefreshCw className="w-4 h-4 md:w-5 md:h-5" /> }
    ]
  }
};
 
const ENCYCLOPEDIA_DATA = [
  { id: 'item1', title: '濒危异宠・箭毒蛙', desc: '不法分子常通过跨境邮件将其谎报为"塑料玩具"。外来物种不仅携带未知病毒，一旦扩散还会彻底摧毁本土脆弱的生态平衡。', icon: '🐸' },
  { id: 'item2', title: '洋垃圾与固体废物', desc: '通常假借"副产品"或"再生资源"名义走私闯关。这些工业废料无法降解，内含超标重金属，会对土壤和地下水造成不可逆污染。', icon: '🛢️' },
  { id: 'item3', title: '虚假申报高精芯片', desc: '走私分子通过将精密电子元件藏匿在普通日用品包装箱、特制夹层中进行偷逃税款。我国对其有严格的申报和进出口许可证管理管理体制。', icon: '💾' }
];
 
const springTransition = { type: "spring", damping: 26, stiffness: 280 };
 
export default function GameScene() {
  const [currentId, setCurrentId] = React.useState<SceneId>('START');
  const [history, setHistory] = React.useState<SceneId[]>([]);
  const [unlockedCgs, setUnlockedCgs] = React.useState<Set<SceneId>>(new Set(['START']));
  const [stars, setStars] = React.useState<number>(3); 
  const [countdown, setCountdown] = React.useState<number | null>(null); 
  
  const [shakeTrigger, setShakeTrigger] = React.useState<boolean>(false);
  const [redFlashTrigger, setRedFlashTrigger] = React.useState<boolean>(false);
 
  const [scannerPos, setScannerPos] = React.useState({ x: 50, y: 50 });
  const [isFoundContraband, setIsFoundContraband] = React.useState<boolean>(false);
 
  const [galleryTab, setGalleryTab] = React.useState<0 | 1 | 2>(0);
  const [flippedCard, setFlippedCard] = React.useState<string | null>(null);
  const [displayedText, setDisplayedText] = React.useState<string>('');
 
  const [savedState, setSavedState] = React.useState<{ id: SceneId; history: SceneId[]; stars: number } | null>(null);
  const [viewingCg, setViewingCg] = React.useState<SceneId | null>(null);
  const [homeModalLevel, setHomeModalLevel] = React.useState<0 | 1 | 2>(0);
  const [exitWithSave, setExitWithSave] = React.useState<boolean | null>(null);
  const [showContinueModal, setShowContinueModal] = React.useState<boolean>(false);
 
  const scene = SCENES[currentId];
  const isStartScreen = currentId === 'START';
  const isGalleryView = currentId === 'GALLERY';
 
  React.useEffect(() => {
    setDisplayedText('');
    let index = 0;
    const rawText = scene.text;
    if (!rawText) return;
 
    const interval = setInterval(() => {
      setDisplayedText((prev) => prev + rawText.charAt(index));
      index++;
      if (index >= rawText.length) {
        clearInterval(interval);
      }
    }, 25); 
 
    return () => clearInterval(interval);
  }, [currentId]);
 
  React.useEffect(() => {
    if (scene.hasTimer && scene.timerDuration && scene.timeoutNextId) {
      setCountdown(scene.timerDuration);
      const timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev === null || prev <= 1) {
            clearInterval(timer);
            triggerStarDamage();
            handleNavigate(scene.timeoutNextId!);
            return null;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    } else {
      setCountdown(null);
    }
  }, [currentId]);
 
  React.useEffect(() => {
    const saved = localStorage.getItem('black-cat-save');
    const unlocked = localStorage.getItem('black-cat-unlocked');
    if (saved) setSavedState(JSON.parse(saved));
    if (unlocked) setUnlockedCgs(new Set(JSON.parse(unlocked)));
  }, []);
 
  const triggerStarDamage = () => {
    setShakeTrigger(true);
    setRedFlashTrigger(true);
    setTimeout(() => setShakeTrigger(false), 500);
    setTimeout(() => setRedFlashTrigger(false), 600);
  };
 
  const saveToLocal = (state: any, unlocked: any[]) => {
    if (state) localStorage.setItem('black-cat-save', JSON.stringify(state));
    localStorage.setItem('black-cat-unlocked', JSON.stringify(unlocked));
  };
 
  const handleNavigate = (nextId: SceneId) => {
    const nextScene = SCENES[nextId];
    
    if (nextId === 'START') {
      setHistory([]);
      setStars(3);
      setIsFoundContraband(false);
    } else if (nextId === 'GALLERY') {
      // ignore
    } else {
      let currentStars = stars;
      if (nextScene?.isCostStar) {
        currentStars = stars - 1;
        setStars(currentStars);
        triggerStarDamage();
      }
 
      if (currentStars <= 0) {
        setCurrentId('SUSPENDED');
        return;
      }
 
      setIsFoundContraband(false);
 
      const newUnlocked = new Set(unlockedCgs).add(nextId);
      setUnlockedCgs(newUnlocked);
      saveToLocal({ id: nextId, history: [...history, currentId], stars: currentStars }, Array.from(newUnlocked));
      setHistory(prev => [...prev, currentId]);
    }
    setCurrentId(nextId);
  };
 
  const handleStartGame = () => {
    if (savedState) {
      setShowContinueModal(true);
    } else {
      setStars(3);
      handleNavigate('1-1');
    }
  };
 
  const handleBack = () => {
    if (history.length === 0) return;
    const newHistory = [...history];
    const prevId = newHistory.pop();
    if (prevId) {
      setHistory(newHistory);
      setCurrentId(prevId);
      if (SCENES[prevId].isCostStar) {
        setStars(prev => Math.min(3, prev + 1));
      }
    }
  };
 
  const resetHomeModal = () => {
    setHomeModalLevel(0);
    setExitWithSave(null);
  };
 
  const confirmExitAction = () => {
    if (exitWithSave) {
      const state = { id: currentId, history: [...history], stars };
      setSavedState(state);
      saveToLocal(state, Array.from(unlockedCgs));
    } else {
      setSavedState(null);
      localStorage.removeItem('black-cat-save');
    }
    handleNavigate('START');
    resetHomeModal();
  };
 
  const handleXrayMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isFoundContraband) return; 
    const bounds = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - bounds.left) / bounds.width) * 100;
    const y = ((e.clientY - bounds.top) / bounds.height) * 100;
    setScannerPos({ x, y });
 
    if (x > 35 && x < 65 && y > 45 && y < 80) {
      setIsFoundContraband(true);
    }
  };
 
  const handleXrayTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (isFoundContraband) return; 
    const bounds = e.currentTarget.getBoundingClientRect();
    const touch = e.touches[0];
    const x = ((touch.clientX - bounds.left) / bounds.width) * 100;
    const y = ((touch.clientY - bounds.top) / bounds.height) * 100;
    if (x >= 0 && x <= 100 && y >= 0 && y <= 100) {
      setScannerPos({ x, y });
      if (x > 35 && x < 65 && y > 45 && y < 80) {
        setIsFoundContraband(true);
      }
    }
  };
 
  const galleryScenes = Object.values(SCENES).filter(s => s.id !== 'START' && s.id !== 'GALLERY' && s.id !== 'SUSPENDED');
 
  return (
    <div className={`h-[100dvh] w-full ${scene.bgColor} flex flex-col font-retro relative overflow-hidden transition-colors duration-500`}>
      
      <AnimatePresence>
        {redFlashTrigger && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: [0, 0.7, 0] }} 
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0 bg-red-600/40 z-[99] pointer-events-none"
          />
        )}
      </AnimatePresence>
 
      <motion.div 
        animate={shakeTrigger ? { x: [-12, 12, -10, 10, -5, 5, 0], y: [-6, 6, -4, 4, 0] } : {}}
        transition={{ duration: 0.4 }}
        className="absolute inset-0 w-full h-full flex flex-col"
      >
        <div className="absolute inset-0 z-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentId + (scene.imageUrl || '')}
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="w-full h-full"
            >
              {scene.imageUrl ? (
                <img src={scene.imageUrl} alt={scene.imageDesc} className="w-full h-full object-cover" />
              ) : (
                <div className={`w-full h-full ${scene.bgColor} flex items-center justify-center`} />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
 
        <div className="absolute top-0 left-0 w-full h-[65%] bg-gradient-to-b from-black/40 to-transparent z-1 pointer-events-none" />
        
        {!isStartScreen && !isGalleryView && currentId !== 'SUSPENDED' && (
          <div className="absolute top-4 left-4 right-4 z-50 flex flex-row items-center justify-between pointer-events-none">
            <motion.div 
              initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-2 bg-black/60 backdrop-blur-md px-3.5 py-2 rounded-full border border-white/10 pointer-events-auto shadow-lg"
            >
              <ShieldAlert className="w-4 h-4 text-yellow-400 animate-pulse" />
              <span className="text-white text-xs font-bold tracking-wider mr-1">警誉值:</span>
              <div className="flex gap-1">
                {[1, 2, 3].map((starIdx) => (
                  <Heart 
                    key={starIdx} 
                    className={`w-4 h-4 transition-all duration-300 ${starIdx <= stars ? 'text-red-500 fill-red-500 scale-110' : 'text-zinc-600 scale-90'}`} 
                  />
                ))}
              </div>
            </motion.div>
 
            {countdown !== null && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
                className="bg-red-950/80 backdrop-blur-md border border-red-500/40 px-4 py-1.5 rounded-full flex items-center gap-2 pointer-events-auto shadow-2xl"
              >
                <div className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                <span className="text-red-400 font-mono text-xs md:text-sm font-bold tracking-widest">
                  火速决断! {countdown}s
                </span>
              </motion.div>
            )}
          </div>
        )}
 
        {/* X光扫描区域 */}
        {!isStartScreen && !isGalleryView && scene.hasXrayMinigame && (
          <div className="absolute top-[16%] left-1/2 -translate-x-1/2 w-[90%] max-w-md aspect-[4/3] bg-zinc-950 rounded-2xl border-4 border-black shadow-2xl z-40 overflow-hidden flex flex-col">
            <div className="bg-zinc-900 border-b border-zinc-800 px-4 py-2 flex items-center justify-between text-zinc-400 text-xs">
              <span className="flex items-center gap-1"><Search className="w-3.5 h-3.5 text-cyan-400" /> 高精密集装箱 X-Ray 探测窗</span>
              <span className="text-[10px] bg-zinc-800 px-2 py-0.5 rounded text-zinc-300">拖动移动透视区</span>
            </div>
            
            <div 
              className="flex-1 bg-zinc-900 relative cursor-crosshair overflow-hidden"
              onMouseMove={handleXrayMouseMove}
              onTouchMove={handleXrayTouchMove}
            >
              <div className="absolute inset-0 bg-zinc-950/95" />
 
              {!isFoundContraband && (
                <div 
                  className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none border-2 border-cyan-400 rounded-full shadow-[0_0_40px_rgba(34,211,238,0.4)]"
                  style={{
                    left: `${scannerPos.x}%`,
                    top: `${scannerPos.y}%`,
                    width: '90px',
                    height: '90px',
                    background: 'radial-gradient(circle, transparent 40%, rgba(9,9,11,0.95) 100%)'
                  }}
                />
              )}
 
              <div 
                className="absolute left-1/2 top-[65%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center transition-opacity"
                style={{ opacity: isFoundContraband ? 1 : 0.05 }}
              >
                <div className={`p-3 rounded-xl border ${isFoundContraband ? 'bg-red-950/80 border-red-500' : 'bg-cyan-950/60 border-cyan-700'}`}>
                  <Bird className={`w-10 h-10 ${isFoundContraband ? 'text-red-400' : 'text-cyan-400'}`} />
                </div>
                <span className="text-[10px] text-red-400 font-bold mt-1 tracking-wider bg-black/60 px-1.5 py-0.5 rounded">
                  [ 发现违禁夹带: 濒危穿山甲 ]
                </span>
              </div>
 
              <div className="absolute inset-0 border border-white/[0.02] pointer-events-none bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:20px_20px]" />
 
              {isFoundContraband && (
                <motion.div initial={{ scale: 2, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-xs">
                  <div className="border-4 border-emerald-500 text-emerald-500 font-bold text-lg md:text-xl px-6 py-2 rounded-xl rotate-[-12deg] tracking-widest uppercase animate-bounce">
                    已取证锁定
                  </div>
                </motion.div>
              )}
            </div>
 
            <div className="p-2 bg-zinc-900 border-t border-zinc-800 flex justify-center">
              <div className={`px-6 py-1.5 rounded-full text-xs font-bold tracking-widest ${isFoundContraband ? 'text-emerald-400' : 'text-zinc-500'}`}>
                {isFoundContraband ? '✅ 隐藏走私暗格已无处遁形' : '🔍 请拖动/移动上方探测镜寻找违禁暗格'}
              </div>
            </div>
          </div>
        )}
 
        {/* 底部信息框 */}
        <div className="absolute bottom-0 left-0 w-full min-h-[35%] md:h-[35%] backdrop-blur-xl bg-black/50 z-1 px-4 md:px-8 py-5 md:py-4 flex flex-col justify-center items-center text-center border-t border-white/10">
          <div className="flex-1 flex flex-col justify-center items-center gap-1 md:gap-2 w-full max-w-3xl">
            <ShieldCheck className="w-8 h-8 md:w-11 md:h-11 text-yellow-400 drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]" />
            <h1 className="font-retro text-lg md:text-2xl lg:text-3xl text-yellow-400 retro-text-shadow tracking-wide mt-0.5">
              {scene.title || "暂未设定主题"}
            </h1>
            
            <p className="font-sans text-xs sm:text-sm md:text-lg text-zinc-200 opacity-95 tracking-wider mt-0.5 px-2 leading-relaxed min-h-[3.5rem] md:min-h-[4.5rem]">
              {displayedText}
              <span className="animate-pulse inline-block w-1.5 h-4 bg-yellow-400 ml-0.5" />
            </p>
          </div>
 
          <div className="w-full max-w-md flex flex-row gap-3 md:gap-5 justify-center mt-3 md:mt-5 mb-1">
            {scene.options?.map((option, index) => {
              const isDisabled = scene.hasXrayMinigame && !isFoundContraband && option.label === '完成查处';
              return (
                <motion.button
                  whileHover={isDisabled ? {} : { scale: 1.03 }}
                  whileTap={isDisabled ? {} : { scale: 0.95 }}
                  key={index}
                  disabled={isDisabled}
                  onClick={() => {
                    if (isStartScreen && option.label === '开始游戏') {
                      handleStartGame();
                    } else {
                      handleNavigate(option.nextId);
                    }
                  }}
                  className={`cartoon-border flex-1 flex items-center justify-center gap-1 md:gap-2 px-3 py-2.5 md:px-6 md:py-4 font-retro rounded-xl md:rounded-2xl transition-all text-xs sm:text-sm md:text-lg font-bold shadow-md ${isDisabled ? 'bg-zinc-700 text-zinc-500 cursor-not-allowed opacity-40 shadow-none' : 'bg-yellow-400 text-black hover:bg-yellow-300 shadow-[0_4px_14px_0_rgba(250,204,21,0.39)] cursor-pointer'}`}
                >
                  <span>{option.label}</span>
                  <span className="flex items-center justify-center scale-90 md:scale-100">
                    {option.icon}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>
 
        {!isStartScreen && !isGalleryView && (
          <div className="absolute top-16 left-4 right-4 z-50 flex justify-between pointer-events-none">
            <motion.button
              whileHover={{ scale: 1.05, backgroundColor: "rgba(0, 0, 0, 0.6)" }} whileTap={{ scale: 0.9 }}
              onClick={handleBack}
              className="pointer-events-auto flex items-center gap-1.5 bg-black/40 text-white px-3 py-1.5 rounded-full border border-white/20 backdrop-blur-md shadow-lg text-[10px] md:text-xs cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>上一步</span>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05, backgroundColor: "rgba(0, 0, 0, 0.6)" }} whileTap={{ scale: 0.9 }}
              onClick={() => setHomeModalLevel(1)}
              className="pointer-events-auto flex items-center gap-1.5 bg-black/40 text-white px-3 py-1.5 rounded-full border border-white/20 backdrop-blur-md shadow-lg text-[10px] md:text-xs cursor-pointer"
            >
              <Home className="w-3.5 h-3.5" />
              <span>安全退出</span>
            </motion.button>
          </div>
        )}
      </motion.div>
 
      {/* ==================== 荣誉陈列室大厅 ==================== */}
      {isGalleryView && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-0 z-[60] bg-zinc-950 flex flex-col overflow-y-auto">
          <div className="p-4 md:p-10 flex flex-col h-full max-w-6xl mx-auto w-full relative z-10">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4 pt-4">
              <h2 className="text-xl md:text-4xl lg:text-5xl font-medium text-white retro-text-shadow flex items-center gap-2">
                <Award className="w-6 h-6 md:w-9 md:h-9 text-yellow-400" />
                国门荣誉陈列室
              </h2>
              <div className="flex flex-row gap-2 w-full sm:w-auto">
                <button 
                  onClick={() => {
                    localStorage.removeItem('black-cat-unlocked');
                    localStorage.removeItem('black-cat-save');
                    setUnlockedCgs(new Set(['START']));
                    setStars(3);
                    alert('进度已深度重置！');
                  }}
                  className="flex-1 sm:flex-none bg-red-950/60 text-red-400 px-3 py-2 rounded-full border border-red-900/50 text-[11px] md:text-sm font-medium transition-all"
                >
                  全面格式化
                </button>
                <button onClick={() => handleNavigate('START')} className="flex-1 sm:flex-none bg-zinc-800 text-white px-4 py-2 rounded-full border border-zinc-600 text-[11px] md:text-sm uppercase tracking-wider flex items-center justify-center gap-1">
                  <ArrowLeft className="w-3.5 h-3.5" /> 返回总部
                </button>
              </div>
            </div>
 
            <div className="flex border-b border-zinc-800 mb-6 bg-zinc-900/80 p-1 rounded-xl max-w-md">
              <button onClick={() => setGalleryTab(0)} className={`flex-1 py-2 rounded-lg text-xs md:text-sm font-bold transition-all flex items-center justify-center gap-1.5 ${galleryTab === 0 ? 'bg-yellow-400 text-black shadow' : 'text-zinc-400 hover:text-zinc-200'}`}>
                <Monitor className="w-4 h-4" /> 剧情画廊
              </button>
              <button onClick={() => setGalleryTab(1)} className={`flex-1 py-2 rounded-lg text-xs md:text-sm font-bold transition-all flex items-center justify-center gap-1.5 ${galleryTab === 1 ? 'bg-yellow-400 text-black shadow' : 'text-zinc-400 hover:text-zinc-200'}`}>
                <Award className="w-4 h-4" /> 荣誉警章 ({unlockedCgs.has('END') ? '2' : unlockedCgs.has('1-3') || unlockedCgs.has('2-3') ? '1' : '0'}/2)
              </button>
              <button onClick={() => setGalleryTab(2)} className={`flex-1 py-2 rounded-lg text-xs md:text-sm font-bold transition-all flex items-center justify-center gap-1.5 ${galleryTab === 2 ? 'bg-yellow-400 text-black shadow' : 'text-zinc-400 hover:text-zinc-200'}`}>
                <BookOpen className="w-4 h-4" /> 科普图鉴
              </button>
            </div>
 
            {/* ==================== 剧情画廊 Tab ==================== */}
            {galleryTab === 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6 pb-20">
                {galleryScenes.map((s) => {
                  const isUnlocked = unlockedCgs.has(s.id);
                  return (
                    <div
                      key={s.id}
                      onClick={() => {
                        // ✅ 严格阻断：未解锁不允许任何点击响应
                        if (!isUnlocked) return;
                        setViewingCg(s.id);
                      }}
                      className={`aspect-[9/16] rounded-xl md:rounded-2xl border-2 md:border-4 border-black overflow-hidden relative shadow-xl bg-zinc-900 transition-all ${
                        isUnlocked
                          ? 'cursor-pointer hover:-translate-y-1 hover:shadow-yellow-400/20 hover:shadow-2xl'
                          : 'cursor-not-allowed select-none'
                      }`}
                    >
                      {/* 背景图层：始终存在，未解锁时强力模糊，彻底隐藏内容 */}
                      <div
                        className={`absolute inset-0 transition-all duration-300 ${
                          !isUnlocked ? 'blur-2xl scale-110 brightness-50' : ''
                        }`}
                      >
                        {s.imageUrl ? (
                          <img
                            src={s.imageUrl}
                            alt={isUnlocked ? s.imageDesc : '未解锁'}
                            className="w-full h-full object-cover"
                            // 未解锁时禁用图片拖拽和右键
                            draggable={false}
                            onContextMenu={(e) => { if (!isUnlocked) e.preventDefault(); }}
                          />
                        ) : (
                          <div className="w-full h-full bg-indigo-950" />
                        )}
                      </div>
 
                      {/* 已解锁：渐变遮罩 + 标题 */}
                      {isUnlocked && (
                        <>
                          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/20 to-transparent pointer-events-none z-10" />
                          <div className="absolute bottom-0 left-0 right-0 p-2.5 md:p-4 pointer-events-none z-20">
                            <span className="text-[11px] md:text-sm text-white font-medium block leading-tight">
                              {s.title || s.imageDesc}
                            </span>
                          </div>
                        </>
                      )}
 
                      {/* 未解锁：深色半透明遮罩 + 锁图标 + 提示文字，完全覆盖模糊的背景 */}
                      {!isUnlocked && (
                        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/75 backdrop-blur-sm">
                          {/* 锁图标容器，带发光效果 */}
                          <div className="p-3 md:p-4 rounded-full bg-zinc-900/90 border-2 border-zinc-700 mb-2 md:mb-3 shadow-lg shadow-black/50">
                            <Lock className="w-5 h-5 md:w-7 md:h-7 text-zinc-400" />
                          </div>
                          <span className="text-[10px] md:text-xs text-zinc-300 font-bold tracking-wider">
                            未解锁
                          </span>
                          <span className="text-[9px] md:text-[10px] text-zinc-600 mt-1 tracking-wide px-2 text-center leading-tight">
                            完成对应剧情后解锁
                          </span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
 
            {galleryTab === 1 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl">
                <div className={`p-5 rounded-2xl border-2 flex items-center gap-4 transition-all ${unlockedCgs.has('END') ? 'bg-zinc-900 border-yellow-500/50' : 'bg-zinc-900/40 border-zinc-800 opacity-40'}`}>
                  <div className="text-4xl bg-zinc-800 p-3 rounded-xl">🥇</div>
                  <div>
                    <h4 className="text-white text-base font-bold flex items-center gap-2">
                      火眼金睛大警长 
                      {unlockedCgs.has('END') && <span className="text-[10px] bg-yellow-400 text-black px-1.5 py-0.2 rounded font-sans font-medium">已达成</span>}
                    </h4>
                    <p className="text-zinc-400 text-xs mt-1">达成条件：成功侦破全部边境缉私案并查看大结局。</p>
                  </div>
                </div>
                <div className={`p-5 rounded-2xl border-2 flex items-center gap-4 transition-all ${unlockedCgs.has('1-3') || unlockedCgs.has('2-3') ? 'bg-zinc-900 border-orange-500/50' : 'bg-zinc-900/40 border-zinc-800 opacity-40'}`}>
                  <div className="text-4xl bg-zinc-800 p-3 rounded-xl">🩹</div>
                  <div>
                    <h4 className="text-white text-base font-bold flex items-center gap-2">
                      屡败屡战探员
                      {(unlockedCgs.has('1-3') || unlockedCgs.has('2-3')) && <span className="text-[10px] bg-orange-500 text-white px-1.5 py-0.2 rounded font-sans font-medium">已达成</span>}
                    </h4>
                    <p className="text-zinc-400 text-xs mt-1">达成条件：在探案旅途中遭遇任何一次反转并扣除警誉值。</p>
                  </div>
                </div>
              </div>
            )}
 
            {galleryTab === 2 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pb-20">
                {ENCYCLOPEDIA_DATA.map((item) => {
                  const isFlipped = flippedCard === item.id;
                  return (
                    <div key={item.id} onClick={() => setFlippedCard(isFlipped ? null : item.id)} className="w-full h-48 [perspective:1000px] cursor-pointer">
                      <motion.div animate={{ rotateY: isFlipped ? 180 : 0 }} transition={{ duration: 0.6, ease: "easeInOut" }} className="w-full h-full relative [transform-style:preserve-3d] rounded-2xl border-2 border-zinc-800 shadow-xl">
                        <div className="absolute inset-0 bg-zinc-900 rounded-2xl [backface-visibility:hidden] p-5 flex flex-col justify-between">
                          <div className="flex justify-between items-start">
                            <span className="text-3xl bg-zinc-800 p-2.5 rounded-xl">{item.icon}</span>
                            <span className="text-[10px] text-zinc-500 uppercase font-mono tracking-widest border border-zinc-800 px-2 py-0.5 rounded-full">反走私科普</span>
                          </div>
                          <div>
                            <h3 className="text-white font-bold text-lg">{item.title}</h3>
                            <p className="text-zinc-500 text-xs mt-1 flex items-center gap-1">点击翻转查看硬核危害科普 <ChevronRight className="w-3 h-3" /></p>
                          </div>
                        </div>
                        <div className="absolute inset-0 bg-yellow-400 text-black rounded-2xl [backface-visibility:hidden] [transform:rotateY(180deg)] p-5 flex flex-col justify-between">
                          <div>
                            <h4 className="font-bold text-base border-b border-black/20 pb-1 flex items-center gap-1">🔬 生态与法律风险告知</h4>
                            <p className="font-sans text-xs font-medium tracking-wide leading-relaxed mt-2 text-zinc-900">{item.desc}</p>
                          </div>
                          <span className="text-[9px] font-bold text-zinc-700 tracking-wider self-end">守卫国门・人人有责</span>
                        </div>
                      </motion.div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </motion.div>
      )}
 
      {/* ==================== 弹窗及辅助层 ==================== */}
      <AnimatePresence>
        {showContinueModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[110] flex items-center justify-center bg-black/60 backdrop-blur-md p-4">
            <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} transition={springTransition} className="bg-white rounded-[2rem] p-6 border-4 border-black shadow-[6px_6px_0px_#000] max-w-sm w-full">
              <h2 className="text-xl font-bold text-center mb-5 text-black">检测到已有警队进度</h2>
              <div className="space-y-3">
                <button onClick={() => { setShowContinueModal(false); if (savedState) { setHistory(savedState.history); setStars(savedState.stars || 3); setCurrentId(savedState.id); } }} className="w-full py-3 bg-yellow-400 text-black font-bold text-xs rounded-xl border-2 border-black flex items-center justify-center gap-2">
                  <RefreshCw className="w-4 h-4" /> 承接之前缉私进度 (HP: {savedState?.stars || 3})
                </button>
                <button onClick={() => { setShowContinueModal(false); setSavedState(null); localStorage.removeItem('black-cat-save'); setStars(3); handleNavigate('1-1'); }} className="w-full py-3 bg-zinc-100 text-black font-bold text-xs rounded-xl border-2 border-black flex items-center justify-center gap-2">
                  <Package className="w-4 h-4" /> 开启全新特遣行动 (重置)
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
 
        {homeModalLevel > 0 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[110] flex items-center justify-center bg-black/60 backdrop-blur-md p-4">
            <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} transition={springTransition} className="bg-white rounded-[2rem] p-6 border-4 border-black shadow-[6px_6px_0px_#000] max-w-sm w-full text-center">
              {homeModalLevel === 1 ? (
                <>
                  <RefreshCw className="w-10 h-10 text-blue-500 mx-auto mb-4 bg-blue-50 p-2 rounded-full" />
                  <h2 className="text-xl font-bold mb-4 text-black">保存当前缉私档案？</h2>
                  <div className="space-y-2">
                    <button onClick={() => { setExitWithSave(true); setHomeModalLevel(2); }} className="w-full py-2.5 bg-yellow-400 font-bold text-xs rounded-xl border-2 border-black">归档进度并退出</button>
                    <button onClick={() => { setExitWithSave(false); setHomeModalLevel(2); }} className="w-full py-2.5 bg-red-50 text-red-600 font-bold text-xs rounded-xl border-2 border-red-600">强退 (放弃本次数据)</button>
                    <button onClick={resetHomeModal} className="w-full text-xs text-zinc-400 pt-1 hover:underline">取消返回</button>
                  </div>
                </>
              ) : (
                <>
                  <AlertTriangle className="w-10 h-10 text-red-500 mx-auto mb-3 animate-pulse" />
                  <h2 className="text-xl font-bold mb-2 text-black">确认最终退出？</h2>
                  <p className="text-xs text-zinc-400 mb-5">{exitWithSave ? "点击确认将安全同步本地数据快照。" : "警示：未同步的关卡前沿进度将直接报废！"}</p>
                  <div className="grid grid-cols-2 gap-3">
                    <button onClick={confirmExitAction} className="py-2.5 bg-black text-white font-bold text-xs rounded-xl">退出</button>
                    <button onClick={() => setHomeModalLevel(1)} className="py-2.5 bg-zinc-200 text-black font-bold text-xs rounded-xl">调整</button>
                  </div>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
 
        {/* ==================== CG 大图弹窗：双重校验，未解锁绝对无法打开 ==================== */}
        {viewingCg && unlockedCgs.has(viewingCg) && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setViewingCg(null)}
            className="fixed inset-0 z-[120] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, y: 16 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={springTransition}
              className="max-w-xs md:max-w-md w-full flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="aspect-[9/16] w-full max-h-[72vh] rounded-[2rem] border-4 border-black overflow-hidden bg-zinc-950 shadow-2xl">
                {SCENES[viewingCg].imageUrl && (
                  <img
                    src={SCENES[viewingCg].imageUrl}
                    alt="CG Large"
                    className="w-full h-full object-cover"
                  />
                )}
              </div>
              <div className="mt-4 text-center text-white w-full">
                <p className="text-xs md:text-sm font-light opacity-90 mb-3 italic">
                  " {SCENES[viewingCg].text} "
                </p>
                <button
                  onClick={() => setViewingCg(null)}
                  className="bg-yellow-400 text-black px-6 py-2 rounded-xl font-bold text-xs border-2 border-black"
                >
                  收回陈列室
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
 
      <div className="absolute inset-0 pointer-events-none opacity-[0.02] z-[200] bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
    </div>
  );
}
 