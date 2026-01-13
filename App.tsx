
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Scene, CharacterId, AffectionState, GameSaveData, RebuttalType, MiniGameType } from './types';
import { GAME_SCRIPT } from './data/script';
import { CHARACTER_PROFILES, BACKGROUNDS } from './constants';
import LogicMatch from './components/LogicMatch';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<'menu' | 'playing' | 'ending' | 'minigame'>('menu');
  const [currentSceneId, setCurrentSceneId] = useState<string>('start');
  const [affection, setAffection] = useState<AffectionState>({
    wenfu: 0,
    songyu: 0,
    laoge: 0,
    yichen: 0
  });
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [typingIndex, setTypingIndex] = useState(0);
  const [playerName, setPlayerName] = useState('玩家');
  const [showSaveLoad, setShowSaveLoad] = useState(false);
  const [endingId, setEndingId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [logicMatchPlayed, setLogicMatchPlayed] = useState(false);

  const currentScene = useMemo(() => GAME_SCRIPT[currentSceneId], [currentSceneId]);

  const fullText = currentScene.text;

  useEffect(() => {
    if (gameState === 'playing' || gameState === 'minigame') {
      setTypingIndex(0);
      setDisplayedText('');
      setIsTyping(true);
    }
  }, [currentSceneId, gameState]);

  useEffect(() => {
    if (isTyping && typingIndex <= fullText.length) {
      const timer = setTimeout(() => {
        if (typingIndex < fullText.length) {
          setDisplayedText(fullText.slice(0, typingIndex + 1));
          setTypingIndex(typingIndex + 1);
        } else {
          setIsTyping(false);
        }
      }, 30);
      return () => clearTimeout(timer);
    }
  }, [isTyping, typingIndex, fullText]);

  const handleChoice = (choice: any) => {
    if (isTyping) {
      setDisplayedText(fullText);
      setTypingIndex(fullText.length);
      setIsTyping(false);
      return;
    }

    if (choice.affectionImpact) {
      setAffection(prev => {
        const next = { ...prev };
        Object.entries(choice.affectionImpact).forEach(([char, val]) => {
          (next as any)[char] += val;
        });
        return next;
      });
    }

    if (choice.nextSceneId === 'trigger_ending') {
      determineEnding();
      return;
    }

    let nextScene = choice.nextSceneId;
    
    if (logicMatchPlayed) {
      if (nextScene === 'logic_match_laoge_tutorial' || nextScene === 'logic_match_laoge') {
        nextScene = 'logic_match_laoge_complete';
      } else if (nextScene === 'logic_match_wenfu_tutorial' || nextScene === 'logic_match_wenfu') {
        nextScene = 'logic_match_wenfu_complete';
      } else if (nextScene === 'logic_match_songyu_tutorial' || nextScene === 'logic_match_songyu') {
        nextScene = 'logic_match_songyu_complete';
      } else if (nextScene === 'logic_match_yichen_tutorial' || nextScene === 'logic_match_yichen') {
        nextScene = 'logic_match_yichen_complete';
      } else if (nextScene === 'laoge_response_emotion') {
        nextScene = 'laoge_response_emotion_skip';
      } else if (nextScene === 'library_wenfu_study') {
        nextScene = 'library_wenfu_study_skip';
      } else if (nextScene === 'songyu_logic') {
        nextScene = 'songyu_logic_skip';
      } else if (nextScene === 'songyu_emotion') {
        nextScene = 'songyu_emotion_skip';
      } else if (nextScene === 'yichen_logic') {
        nextScene = 'yichen_logic_skip';
      } else if (nextScene === 'yichen_destiny') {
        nextScene = 'yichen_destiny_skip';
      }
    }

    setCurrentSceneId(nextScene);
  };

  const handleMiniGameComplete = (success: boolean) => {
    if (success) {
      setAffection(prev => ({
        ...prev,
        [currentScene.miniGameTarget as string]: prev[currentScene.miniGameTarget as keyof AffectionState] + 5
      }));
    }
    setLogicMatchPlayed(true);
    setCurrentSceneId(currentScene.nextSceneId || 'start');
  };

  const determineEnding = () => {
    const { wenfu, songyu, laoge, yichen } = affection;
    const maxVal = Math.max(wenfu, songyu, laoge, yichen);
    
    if (maxVal < 15) {
      setEndingId('friendship');
    } else if (wenfu === maxVal && wenfu > 20) {
      setEndingId('wenfu_end');
    } else if (songyu === maxVal && songyu > 15) {
      setEndingId('songyu_end');
    } else if (laoge === maxVal && laoge > 15) {
      setEndingId('laoge_end');
    } else if (yichen === maxVal && yichen > 20) {
      setEndingId('yichen_end');
    } else {
      setEndingId('friendship');
    }
    setGameState('ending');
  };

  const saveGame = () => {
    const data: GameSaveData = {
      currentSceneId,
      affection,
      playerName,
      timestamp: Date.now()
    };
    localStorage.setItem('debate_game_save', JSON.stringify(data));
    localStorage.setItem('debate_game_logic_match_played', JSON.stringify(logicMatchPlayed));
    alert('存档成功！');
  };

  const loadGame = () => {
    const saved = localStorage.getItem('debate_game_save');
    if (saved) {
      const data: GameSaveData = JSON.parse(saved);
      setCurrentSceneId(data.currentSceneId);
      setAffection(data.affection);
      setPlayerName(data.playerName);
      setGameState('playing');
      setShowSaveLoad(false);
      
      const logicMatchPlayedSaved = localStorage.getItem('debate_game_logic_match_played');
      if (logicMatchPlayedSaved) {
        setLogicMatchPlayed(JSON.parse(logicMatchPlayedSaved));
      }
    } else {
      alert('没有找到存档。');
    }
  };

  const renderCharacter = () => {
    if (!currentScene.character) return null;
    const profile = CHARACTER_PROFILES[currentScene.character];
    return (
      <div className="absolute bottom-0 left-0 w-1/2 md:w-2/5 h-[85vh] md:h-[95vh] flex items-end justify-center pointer-events-none fade-in z-10">
        <img 
          src={profile.portrait} 
          alt={profile.name}
          className="object-contain object-bottom h-full drop-shadow-[0_0_30px_rgba(0,0,0,0.5)]"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
        />
      </div>
    );
  };

  if (gameState === 'menu') {
    return (
      <div className="relative w-full h-screen flex flex-col items-center justify-center bg-cover bg-center" style={{ backgroundImage: `url(${BACKGROUNDS.FB_BUILDING})` }}>
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
        <div className="relative z-10 text-center px-4">
          <h1 className="text-6xl md:text-8xl text-white font-cursive mb-4 drop-shadow-lg tracking-widest">完蛋，我被辩手包围了！</h1>
          <p className="text-lg md:text-xl text-blue-200 mb-12 tracking-widest font-serif">—— 逻辑的尽头，是心动的开始 ——</p>
          <div className="flex flex-col gap-4 items-center">
            <button 
              onClick={() => { setGameState('playing'); setCurrentSceneId('start'); }}
              className="px-12 py-3 bg-blue-700 hover:bg-blue-600 text-white rounded-full text-xl transition-all hover:scale-105 border border-blue-400 shadow-xl w-64"
            >
              开启辩论生涯
            </button>
            <button 
              onClick={loadGame}
              className="px-12 py-3 bg-gray-800/80 hover:bg-gray-700 text-white rounded-full text-xl transition-all hover:scale-105 border border-gray-500 shadow-xl w-64"
            >
              继续逻辑推演
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (gameState === 'ending') {
    const renderEnding = () => {
      switch (endingId) {
        case 'wenfu_end':
          return {
            title: '【逻辑的浪漫】',
            text: '深夜的模拟法庭，温福缓缓走近。“你是我严苛逻辑中唯一的变数，是我无法推导却想要证明的定理。往后的日子，余生请多指教。”',
            bg: BACKGROUNDS.COURT
          };
        case 'songyu_end':
          return {
            title: '【直球的真心】',
            text: '夕阳下的跑道，颂宇大口喘着气。“以后你的矿泉水瓶盖我开，你的辩论赛我陪跑，你的人生...我想参与到底！”',
            bg: BACKGROUNDS.CAMPUS_GATE
          };
        case 'laoge_end':
          return {
            title: '【霸道的温柔】',
            text: '天台上，牢歌拨弄着红色指甲油。“在台上你是我的对手，但在台下...你只能属于我一个人。听懂了吗？”',
            bg: BACKGROUNDS.ROOFTOP
          };
        case 'yichen_end':
          return {
            title: '【注定的相遇】',
            text: '梧桐树下，一宸淡淡一笑。“我算准了所有胜负概率，推演过千万种未来，却唯独没算到会败给你。”',
            bg: BACKGROUNDS.TEA_ROOM
          };
        default:
          return {
            title: '【青春不散场】',
            text: 'FB楼的灯火依旧。我们或许没能在一起，但辩论队的日常还在继续。这是属于我们的，不散场的青春。',
            bg: BACKGROUNDS.FB_BUILDING
          };
      }
    };
    const end = renderEnding();
    return (
      <div className="w-full h-screen relative flex items-center justify-center bg-cover bg-center" style={{ backgroundImage: `url(${end.bg})` }}>
        <div className="absolute inset-0 bg-black/70" />
        <div className="relative z-10 p-12 bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl max-w-2xl text-center fade-in">
          <h2 className="text-5xl text-blue-300 font-cursive mb-6">{end.title}</h2>
          <p className="text-xl text-white leading-relaxed mb-10">{end.text}</p>
          <button 
            onClick={() => setGameState('menu')}
            className="px-8 py-2 bg-white/20 hover:bg-white/30 text-white rounded-lg transition-colors border border-white/40"
          >
            返回主页
          </button>
        </div>
      </div>
    );
  }

  if (currentScene.isMiniGame && currentScene.miniGameType === MiniGameType.LogicMatch) {
    const characterProfile = CHARACTER_PROFILES[currentScene.miniGameTarget!];
    return (
      <LogicMatch 
        onComplete={handleMiniGameComplete}
        characterName={characterProfile.name}
        characterAvatar={characterProfile.portrait}
      />
    );
  }

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black flex flex-col">
      {/* Background with transition */}
      <div 
        key={currentScene.background}
        className="absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ease-in-out" 
        style={{ backgroundImage: `url(${currentScene.background})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/30 pointer-events-none" />

      {/* Top Bar */}
      <div className="absolute top-0 w-full p-4 flex justify-between items-start z-40">
        <div className="bg-black/60 backdrop-blur-md p-3 rounded-lg border border-white/10 text-white shadow-2xl">
          <p className="text-gray-300 font-bold text-xs uppercase tracking-widest font-pixel">{currentScene.chapterName || '辩论进行中'}</p>
          <p className="text-base md:text-lg font-pixel-large">📍 {currentScene.location || '洗脚利物浦大学'}</p>
        </div>
        
        <button 
          onClick={() => setShowSaveLoad(!showSaveLoad)}
          className="p-3 bg-black/60 backdrop-blur-md rounded-lg text-white hover:bg-white/20 transition-colors border border-white/10 shadow-lg"
        >
          系统菜单
        </button>
      </div>

      {/* Save/Load Panel */}
      {showSaveLoad && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-4">
          <div className="bg-gray-900 p-6 md:p-8 rounded-2xl border border-white/20 w-full max-w-sm flex flex-col gap-4 shadow-2xl">
            <h3 className="text-xl text-white font-bold mb-2">系统菜单</h3>
            <button onClick={saveGame} className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-500 transition-colors">快速存档</button>
            <button onClick={loadGame} className="w-full py-3 bg-green-600 text-white rounded-lg hover:bg-green-500 transition-colors">读取进度</button>
            <button onClick={() => setShowSaveLoad(false)} className="w-full py-3 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-colors">返回游戏</button>
            <div className="mt-4 pt-4 border-t border-white/10">
              <p className="text-gray-400 text-xs text-center mb-2">当前好感度概览</p>
              <div className="grid grid-cols-2 gap-2">
                {Object.entries(affection).map(([k, v]) => (
                  <div key={k} className="text-xs text-white flex justify-between px-2 py-1.5 bg-white/5 rounded">
                    <span className="capitalize">{k}:</span>
                    <span className="font-bold text-blue-400">{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Character Portrait */}
      {renderCharacter()}

      {/* MiniGame Rebuttal Statement (Floating above dialogue) */}
      {currentScene.isMiniGame && (
        <div className="absolute top-16 left-1/2 -translate-x-1/2 w-full max-w-xl px-4 z-40 fade-in">
          <div className="p-4 bg-red-900/90 border-2 border-red-500 rounded-xl text-white shadow-[0_0_30px_rgba(239,68,68,0.4)] backdrop-blur-md">
            <p className="text-xs font-bold text-red-300 uppercase mb-1 tracking-tighter font-pixel">正在进行：快速反驳</p>
            <p className="text-lg italic font-serif leading-tight">"{currentScene.miniGameStatement}"</p>
          </div>
        </div>
      )}

      {/* Choices Floating Center (Classic VN Style) */}
      {!isTyping && (currentScene.choices || []).length > 0 && (
        <div className="absolute inset-0 z-40 flex flex-col items-center justify-center gap-4 px-4 pb-48 fade-in">
          {currentScene.choices?.map((choice, idx) => (
            <button
              key={idx}
              onClick={() => handleChoice(choice)}
              className={`w-full max-w-md py-3.5 px-6 rounded-xl text-lg font-bold transition-all border-2 shadow-2xl hover:scale-[1.02] active:scale-95 font-pixel
                ${choice.rebuttalType === RebuttalType.Logic ? 'bg-blue-900/90 border-blue-400 text-blue-50' : 
                  choice.rebuttalType === RebuttalType.Emotion ? 'bg-orange-900/90 border-orange-400 text-orange-50' :
                  choice.rebuttalType === RebuttalType.Special ? 'bg-purple-900/90 border-purple-400 text-purple-50' :
                  'bg-gray-900/90 border-gray-400 text-white'}`}
            >
              {choice.isImportant && <span className="mr-2 text-yellow-400">★</span>}
              {choice.text}
            </button>
          ))}
        </div>
      )}

      {/* Dialogue Area */}
      <div className="absolute bottom-0 right-0 w-2/3 md:w-3/4 pl-4 md:pl-6 pr-4 md:pr-8 flex flex-col items-end z-30">
        {isLoading && (
          <div className="w-full max-w-3xl mb-4 text-center">
            <div className="inline-block px-6 py-3 bg-black/60 backdrop-blur-md rounded-lg border border-pink-400/50 text-pink-400 font-pixel loading-pulse">
              🌌 解析量子信号中...
            </div>
          </div>
        )}
        <div 
          className="w-full max-w-3xl galgame-dialogue rounded-2xl relative transition-all duration-300"
          onClick={() => {
            if (isTyping) {
              setIsTyping(false);
            } else if (!currentScene.choices) {
              let nextScene = currentScene.nextSceneId;
              if (logicMatchPlayed && nextScene) {
                if (nextScene === 'logic_match_laoge_tutorial' || nextScene === 'logic_match_laoge') {
                  nextScene = 'logic_match_laoge_complete';
                } else if (nextScene === 'logic_match_wenfu_tutorial' || nextScene === 'logic_match_wenfu') {
                  nextScene = 'logic_match_wenfu_complete';
                } else if (nextScene === 'logic_match_songyu_tutorial' || nextScene === 'logic_match_songyu') {
                  nextScene = 'logic_match_songyu_complete';
                } else if (nextScene === 'logic_match_yichen_tutorial' || nextScene === 'logic_match_yichen') {
                  nextScene = 'logic_match_yichen_complete';
                } else if (nextScene === 'laoge_response_emotion') {
                  nextScene = 'laoge_response_emotion_skip';
                } else if (nextScene === 'library_wenfu_study') {
                  nextScene = 'library_wenfu_study_skip';
                } else if (nextScene === 'songyu_logic') {
                  nextScene = 'songyu_logic_skip';
                } else if (nextScene === 'songyu_emotion') {
                  nextScene = 'songyu_emotion_skip';
                } else if (nextScene === 'yichen_logic') {
                  nextScene = 'yichen_logic_skip';
                } else if (nextScene === 'yichen_destiny') {
                  nextScene = 'yichen_destiny_skip';
                }
              }
              handleChoice({ nextSceneId: nextScene });
            }
          }}
        >
          {/* Speaker Name - Floating above */}
          <div className="absolute -top-3 left-6 galgame-name-tag px-6 py-1.5 rounded-full">
            <span className="text-gray-800 font-bold text-sm md:text-base tracking-wide font-pixel">
              {currentScene.speakerName || (currentScene.character ? CHARACTER_PROFILES[currentScene.character].name : '???')}
            </span>
          </div>

          {/* Dialogue Text Container */}
          <div className="pt-6 pb-5 px-8 md:px-10 min-h-[120px] md:min-h-[140px] flex flex-col justify-center cursor-pointer">
            <div className="overflow-y-auto max-h-[160px] md:max-h-[200px] scrollbar-hide">
              <p className="text-base md:text-xl text-gray-800 leading-relaxed font-pixel-large text-left whitespace-pre-wrap break-words">
                {displayedText}
                {isTyping && <span className="inline-block w-1.5 h-5 bg-pink-400 ml-1 animate-pulse align-middle" />}
              </p>
            </div>
          </div>

          {/* Next Indicator */}
          {!isTyping && !currentScene.choices && (
            <div className="absolute bottom-3 right-6 text-pink-400/70 text-xs md:text-sm flex items-center gap-1 animate-pulse font-pixel">
              点击继续 <span className="text-base">▶</span>
            </div>
          )}
        </div>
      </div>

      {/* Decorative Footer Info */}
      <div className="fixed bottom-2 right-4 text-[10px] text-gray-500 uppercase tracking-widest opacity-40 select-none z-10 hidden md:block">
        Logic_Engine_v2.5 // Buffer_Optimized // Multi_Ending_System
      </div>
    </div>
  );
};

export default App;
