import type { Dungeon, PlayerStats } from '../game/types';

interface DungeonSelectionScreenProps {
  player: PlayerStats;
  dungeons: Dungeon[];
  onSelectDungeon: (dungeonId: string) => void;
  onExit: () => void;
}

const DungeonSelectionScreen = ({
  player,
  dungeons,
  onSelectDungeon,
  onExit,
}: DungeonSelectionScreenProps) => {
  const canEnterDungeon = (dungeon: Dungeon) => {
    return player.level >= dungeon.requiredLevel;
  };

  return (
    <>
      {/* 배경 오버레이 (상점과 동일 스타일) */}
      <div 
        className="fixed inset-0 z-40 bg-[rgba(0,0,0,0.5)] backdrop-blur-sm" 
        onClick={onExit}
      ></div>

      {/* 모달 컨텐츠 컨테이너 */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* 내부 클릭 시 닫기 방지 (너비 줄임, 여백 축소) */}
        <div 
          className="relative w-full max-w-3xl rounded-xl bg-white p-6 shadow-xl font-stat max-h-[90vh] overflow-y-auto custom-scrollbar"
          onClick={(e) => e.stopPropagation()}
        >
        <h2 className="text-2xl font-bold mb-2 text-center text-slate-800">던전 선택</h2>
        <p className="text-sm text-center text-gray-500 mb-5 font-medium">
          현재 레벨: <span className="font-bold text-blue-600">{player.level}</span>
        </p>

        {/* 간격 축소 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-5">
          {dungeons.map((dungeon) => {
            const canEnter = canEnterDungeon(dungeon);
            return (
              <button
                key={dungeon.id}
                onClick={() => canEnter && onSelectDungeon(dungeon.id)}
                disabled={!canEnter}
                className={`
                  relative p-4 rounded-xl border-2 transition-all duration-200
                  ${canEnter
                    ? 'border-blue-400 hover:border-blue-600 hover:bg-blue-50 cursor-pointer hover:-translate-y-0.5 hover:shadow-md'
                    : 'border-gray-200 bg-gray-50 cursor-not-allowed opacity-70'
                  }
                `}
              >
                <div className="text-3xl mb-1.5">{dungeon.icon}</div>
                <h3 className="text-lg font-bold mb-1 text-slate-700">{dungeon.name}</h3>
                <p className="text-xs text-gray-500 mb-2.5 leading-relaxed">{dungeon.description}</p>
                <div className="text-[11px] text-gray-400 font-medium">
                  필요 레벨: <span className="font-bold text-slate-500">{dungeon.requiredLevel}</span>
                </div>
                {!canEnter && (
                  <div className="absolute top-2 right-2 text-red-500 text-[10px] font-bold bg-red-50 px-2 py-0.5 rounded-full">
                    레벨 부족
                  </div>
                )}
              </button>
            );
          })}
        </div>

        <div className="flex justify-center">
          <button
            onClick={onExit}
            className="px-8 py-2.5 bg-slate-700 text-sm font-bold tracking-wide text-white rounded-lg hover:bg-slate-800 transition-colors shadow-sm"
          >
            취소
          </button>
        </div>
        </div>
      </div>
    </>
  );
};

export default DungeonSelectionScreen;