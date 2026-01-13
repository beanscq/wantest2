import React, { useState, useEffect, useCallback } from 'react';

const SLOT_SIZE = 7;
const TILE_WIDTH = 64;
const TILE_HEIGHT = 80;

enum TileType {
  LOGIC = '⚖️',
  FACT = '🔍',
  THEORY = '📖',
  EMOTION = '🌹',
  DOUBT = '❓',
  SECRET = '🕯️',
  TRUTH = '💎'
}

interface MatchTile {
  id: string;
  type: TileType;
  layer: number;
  x: number;
  y: number;
  isBlocked: boolean;
}

interface LogicMatchProps {
  onComplete: (success: boolean) => void;
  characterName: string;
  characterAvatar: string;
}

const LogicMatch: React.FC<LogicMatchProps> = ({ onComplete, characterName, characterAvatar }) => {
  const [tiles, setTiles] = useState<MatchTile[]>([]);
  const [slots, setSlots] = useState<MatchTile[]>([]);
  const [gameState, setGameState] = useState<'playing' | 'win' | 'lose'>('playing');
  const [message, setMessage] = useState(`${characterName}的思路层层叠叠，试着理清它们。`);

  useEffect(() => {
    const newTiles: MatchTile[] = [];
    const types = Object.values(TileType);
    
    const cardPool: TileType[] = [];
    types.forEach(type => {
      for (let i = 0; i < 9; i++) cardPool.push(type);
    });
    
    for (let i = cardPool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [cardPool[i], cardPool[j]] = [cardPool[j], cardPool[i]];
    }

    let poolIdx = 0;
    for (let layer = 0; layer < 4; layer++) {
      const rows = 4 - layer;
      const cols = 4 - layer;
      const offsetX = layer * 20;
      const offsetY = layer * 20;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if (poolIdx >= cardPool.length) break;
          newTiles.push({
            id: `tile-${layer}-${r}-${c}`,
            type: cardPool[poolIdx++],
            layer,
            x: c * (TILE_WIDTH + 4) + offsetX + 40,
            y: r * (TILE_HEIGHT + 4) + offsetY + 100,
            isBlocked: false
          });
        }
      }
    }
    setTiles(checkBlockage(newTiles));
  }, []);

  const checkBlockage = (allTiles: MatchTile[]) => {
    return allTiles.map(t => {
      const isBlocked = allTiles.some(other => 
        other.layer > t.layer && 
        Math.abs(other.x - t.x) < TILE_WIDTH * 0.8 && 
        Math.abs(other.y - t.y) < TILE_HEIGHT * 0.8
      );
      return { ...t, isBlocked };
    });
  };

  const handleTileClick = (tile: MatchTile) => {
    if (tile.isBlocked || slots.length >= SLOT_SIZE || gameState !== 'playing') return;

    const newSlots = [...slots, tile];
    const newTiles = tiles.filter(t => t.id !== tile.id);
    
    const typeCount = newSlots.filter(s => s.type === tile.type).length;
    
    if (typeCount === 3) {
      setTimeout(() => {
        setSlots(prev => prev.filter(s => s.type !== tile.type));
        setMessage(getDebateQuote(tile.type));
        
        if (newTiles.length === 0) {
          setGameState('win');
          setTimeout(() => onComplete(true), 2000);
        }
      }, 300);
    } else {
      setSlots(newSlots);
      if (newSlots.length === SLOT_SIZE) {
        setGameState('lose');
        setTimeout(() => onComplete(false), 2000);
      }
    }

    setTiles(checkBlockage(newTiles));
  };

  const getDebateQuote = (type: TileType) => {
    const quotes = {
      [TileType.LOGIC]: "“你的因果链条在这里断裂了，${characterName}。”",
      [TileType.FACT]: "“事实胜于雄辩，你看清了吗？”",
      [TileType.THEORY]: "“书本上的死理，救不了现在的局势。”",
      [TileType.EMOTION]: "“承认吧，你的心跳比你的言语更诚实。”",
      [TileType.DOUBT]: "“如果一切都是假设，那你的坚持又算什么？”",
      [TileType.SECRET]: "“剥开这层伪装，剩下的才是真实的你。”",
      [TileType.TRUTH]: "“真相，往往藏在最混乱的逻辑终点。”",
    };
    return quotes[type].replace('${characterName}', characterName) || "继续拆解他的防御...";
  };

  return (
    <div className="h-screen w-full bg-slate-950 flex flex-col items-center justify-between p-6 text-white overflow-hidden relative font-sans">
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500 rounded-full blur-[120px]"></div>
      </div>

      <div className="w-full max-w-lg z-10 flex flex-col items-center">
        <div className="flex items-center space-x-4 mb-4">
           <div className="w-16 h-16 rounded-full border-2 border-indigo-500/50 p-1 overflow-hidden">
             <img src={characterAvatar} className="w-full h-full object-cover rounded-full" />
           </div>
           <div>
             <h3 className="text-xl font-serif italic text-indigo-200">{characterName}</h3>
             <p className="text-[10px] text-slate-500 uppercase tracking-widest">Logic Defense Level: High</p>
           </div>
        </div>
        
        <div className="bg-slate-900/80 backdrop-blur-md px-6 py-3 rounded-2xl border border-white/5 shadow-xl text-center w-full">
           <p className="text-sm italic text-indigo-100 animate-in fade-in slide-in-from-top-2 duration-500">
             {message}
           </p>
        </div>
      </div>

      <div className="flex-1 w-full max-w-xl relative mt-8">
        {tiles.map(tile => (
          <button
            key={tile.id}
            onClick={() => handleTileClick(tile)}
            disabled={tile.isBlocked}
            style={{ 
              left: tile.x, 
              top: tile.y, 
              zIndex: tile.layer * 10 
            }}
            className={`absolute w-16 h-20 rounded-xl border-2 transition-all duration-300 flex flex-col items-center justify-center
              ${tile.isBlocked 
                ? 'bg-slate-800 border-slate-700 brightness-50 grayscale' 
                : 'bg-gradient-to-br from-slate-700 to-slate-800 border-white/20 shadow-lg hover:border-indigo-400 hover:-translate-y-1 active:scale-90 cursor-pointer'}
            `}
          >
            <span className="text-2xl mb-1">{tile.type}</span>
            <span className="text-[8px] text-white/30 uppercase tracking-tighter">
              {Object.keys(TileType).find(key => TileType[key as any] === tile.type)}
            </span>
            {!tile.isBlocked && <div className="absolute top-0 left-0 w-full h-1/2 bg-white/5 rounded-t-xl" />}
          </button>
        ))}
      </div>

      <div className="w-full max-w-lg mb-8 z-20">
        <div className="relative p-3 bg-slate-900/90 backdrop-blur-xl rounded-2xl border-2 border-slate-800 shadow-2xl flex items-center justify-start space-x-2 min-h-[100px]">
          {slots.map((slot, idx) => (
            <div 
              key={`${slot.id}-${idx}`}
              className="w-14 h-16 bg-slate-800 rounded-lg border border-white/10 flex items-center justify-center text-xl animate-in zoom-in duration-200"
            >
              {slot.type}
            </div>
          ))}
          {Array.from({ length: SLOT_SIZE - slots.length }).map((_, i) => (
            <div key={i} className="w-14 h-16 border-2 border-dashed border-slate-800 rounded-lg" />
          ))}
          
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-0.5 bg-slate-800 rounded-full border border-slate-700">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Thought Slot</span>
          </div>
        </div>
      </div>

      {gameState !== 'playing' && (
        <div className="absolute inset-0 z-50 bg-slate-950/90 backdrop-blur-xl flex flex-col items-center justify-center p-12 text-center animate-in fade-in duration-500">
           <div className="space-y-6 max-w-sm">
              <h2 className="text-6xl font-serif italic">
                {gameState === 'win' ? '逻辑贯穿' : '思绪乱麻'}
              </h2>
              <p className="text-indigo-200/70 italic leading-relaxed">
                {gameState === 'win' 
                  ? `“${characterName}推了推眼镜，他从未想过，有人能在他如此缜密的防御中找到通往真相的唯一路径。”`
                  : `“${characterName}叹了口气，收起教案。在这种混乱的推演中，你已经彻底迷失了方向。”`}
              </p>
           </div>
        </div>
      )}
    </div>
  );
};

export default LogicMatch;
