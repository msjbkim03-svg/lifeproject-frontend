import Figure from "../../engine/village/Figure";
import { lookOf } from "../../engine/village/costumeData";
import s from "./MemorialRoom.module.css";

// 추모관 초상 (영정 액자) - 방 왼쪽 카드 · 목록 카드가 같이 씀
// 마을 캐릭터 그림(Figure)을 세상을 떠난 나이의 모습 + 그 생에 입은 코스튬(C21)으로
// 예: <MemorialPortrait gender="F" age={82} costume={{ hair: "HAIR_02", top: null, hat: null }} />
function MemorialPortrait({ gender, age, costume, className = "" }) {
  return (
    <div className={`${s.portraitBox} ${className}`}>
      {/* 탈것은 액자 밖으로 나가서 빼고 머리 · 옷 · 모자만 (엔딩 크레딧과 같게, 11/30) */}
      <Figure look={lookOf({ gender, age, costume: costume && typeof costume === "object" ? { ...costume, ride: null } : costume })} />
    </div>
  );
}

export default MemorialPortrait;
