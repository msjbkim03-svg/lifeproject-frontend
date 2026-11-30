// 공유 링크 주소 공통 (11/30): 결과 화면 카톡 공유 · 추모관 링크 복사가 같이 씀
//   localhost(로컬 테스트)에서 누르면 받은 사람은 열 수 없는 주소라서, .env.local 의 VITE_SHARE_ORIGIN(배포 주소)으로 바꿔 만듦
//   배포 주소에서 누르면 지금 주소 그대로
//   예: shareUrl('/memorial/123') → 'http://43.202.181.12/memorial/123'
const SHARE_ORIGIN = (import.meta.env.VITE_SHARE_ORIGIN || '').replace(/\/+$/, '');

export const isLocalHost = () => /^(localhost|127\.0\.0\.1|\[::1\])$/i.test(window.location.hostname);

export const shareOrigin = () => (isLocalHost() && SHARE_ORIGIN ? SHARE_ORIGIN : window.location.origin);

export const shareUrl = (path = window.location.pathname + window.location.search) => shareOrigin() + path;
