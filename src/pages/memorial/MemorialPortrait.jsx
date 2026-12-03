import Figure from "../../engine/village/Figure";
import { lookOf } from "../../engine/village/costumeData";
import s from "./MemorialRoom.module.css";

// 추모관 초상 (영정 액자) - 방 왼쪽 카드 · 목록 카드가 같이 씀
// 마을 캐릭터 그림(Figure)을 세상을 떠난 나이의 모습 + 그 생에 입은 코스튬(C21)으로
// 예: <MemorialPortrait gender="F" age={82} costume={{ hair: "HAIR_02", top: null, hat: null }} />
// showRide = true 면 탈것까지 그림 (추모관 목록 카드 · 방 왼쪽 초상, 12/03) → 액자에 들어가게 그림을 작게
function MemorialPortrait({ gender, age, costume, className = "", showRide = false }) {
  const wear = costume && typeof costume === "object" ? costume : null;
  const withRide = showRide && !!wear?.ride;
  return (
    <div className={`${s.portraitBox} ${withRide ? s.portraitRide : ""} ${className}`}>
      {/* 기본은 탈것을 빼고 머리 · 옷 · 모자만 (엔딩 크레딧과 같게, 11/30) */}
      <Figure look={lookOf({ gender, age, costume: wear && !withRide ? { ...wear, ride: null } : costume })} />
    </div>
  );
}

export default MemorialPortrait;
