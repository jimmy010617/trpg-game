import type { PlayerStats, BossDungeon } from '../game/types';

interface BossSelectionScreenProps {
  player: PlayerStats;
  bossDungeons: BossDungeon[];
  bossCooldowns: Record<string, number>; // 보스 쿨타임 (밀리초)
  onSelectBossDungeon: (bossDungeonId: string) => void;
  onExit: () => void;
}

const BossSelectionScreen = ({
  player,
  bossDungeons,
  bossCooldowns,
  onSelectBossDungeon,
  onExit,
}: BossSelectionScreenProps) => {
  const canEnterBossDungeon = (bossDungeon: BossDungeon) => {
    if (player.level < bossDungeon.requiredLevel) return false;
    const cooldown = bossCooldowns[bossDungeon.id] || 0;
    return cooldown <= Date.now();
  };

  const getBossCooldownText = (bossDungeon: BossDungeon) => {
    const cooldown = bossCooldowns[bossDungeon.id] || 0;
    if (cooldown <= Date.now()) return null;
    const remaining = Math.ceil((cooldown - Date.now()) / 1000 / 60); // 분 단위
    const hours = Math.floor(remaining / 60);
    const minutes = remaining % 60;
    return `${hours}시간 ${minutes}분`;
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
        <h2 className="text-2xl font-bold mb-2 text-center text-slate-800">보스 던전 선택</h2>
        <p className="text-sm text-center text-gray-500 mb-5 font-medium">
          현재 레벨: <span className="font-bold text-red-500">{player.level}</span>
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-5">
          {bossDungeons.map((bossDungeon) => {
            const canEnter = canEnterBossDungeon(bossDungeon);
            const cooldownText = getBossCooldownText(bossDungeon);
            return (
              <button
                key={bossDungeon.id}
                onClick={() => canEnter && onSelectBossDungeon(bossDungeon.id)}
                disabled={!canEnter}
                className={`
                  relative p-4 rounded-xl border-2 transition-all duration-200
                  ${canEnter
                    ? 'border-red-400 hover:border-red-600 hover:bg-red-50 cursor-pointer hover:-translate-y-0.5 hover:shadow-md'
                    : 'border-gray-200 bg-gray-50 cursor-not-allowed opacity-70'
                  }
                `}
              >
                <div className="text-3xl mb-1.5">{bossDungeon.icon}</div>
                <h3 className="text-lg font-bold mb-1 text-slate-700">{bossDungeon.name}</h3>
                <p className="text-xs text-gray-500 mb-2.5 leading-relaxed">{bossDungeon.description}</p>
                <div className="text-[11px] text-gray-400 font-medium">
                  필요 레벨: <span className="font-bold text-slate-500">{bossDungeon.requiredLevel}</span>
                </div>
                {!canEnter && player.level >= bossDungeon.requiredLevel && cooldownText && (
                  <div className="absolute top-2 right-2 text-orange-600 text-[10px] font-bold bg-orange-50 px-2 py-0.5 rounded-full">
                    쿨타임: {cooldownText}
                  </div>
                )}
                {!canEnter && player.level < bossDungeon.requiredLevel && (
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

export default BossSelectionScreen;