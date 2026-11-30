// 카카오톡 공유 공통 (11/30): 결과 화면(동현님 ResultPage)의 카카오 SDK 불러오기 · 배너 올리기를 그대로 옮겨 옴
//   추모관 방(MemorialRoomPage)의 [카카오톡 공유]가 씀
//   VITE_KAKAO_JS_KEY 가 없거나 SDK 를 못 불러오면 null → 부르는 쪽이 모바일 공유창 / 링크 복사로 대신함
//   배너 캐시 열쇠는 결과 화면과 같아서, 한쪽에서 올려 둔 배너를 다른 쪽도 같이 씀
export const KAKAO_JS_KEY = import.meta.env.VITE_KAKAO_JS_KEY || '';

// 카카오 JavaScript SDK 불러오기 + 초기화 (한 번만)
export function loadKakaoSdk() {
  if (typeof window === 'undefined' || !KAKAO_JS_KEY) return Promise.resolve(null);
  if (window.Kakao) {
    if (!window.Kakao.isInitialized()) window.Kakao.init(KAKAO_JS_KEY);
    return Promise.resolve(window.Kakao);
  }
  return new Promise((resolve) => {
    const existing = document.getElementById('kakao-js-sdk');
    if (existing) {
      existing.addEventListener('load', () => {
        if (window.Kakao && !window.Kakao.isInitialized()) window.Kakao.init(KAKAO_JS_KEY);
        resolve(window.Kakao || null);
      }, { once: true });
      return;
    }
    const s = document.createElement('script');
    s.id = 'kakao-js-sdk';
    s.src = 'https://t1.kakaocdn.net/kakao_js_sdk/2.7.4/kakao.min.js';
    s.async = true;
    s.onload = () => {
      if (window.Kakao && !window.Kakao.isInitialized()) window.Kakao.init(KAKAO_JS_KEY);
      resolve(window.Kakao || null);
    };
    s.onerror = () => resolve(null);
    document.head.appendChild(s);
  });
}

// 카카오톡 공유 카드 배너: 로컬 테스트 중엔 카카오가 localhost 그림을 못 읽어서 카카오 CDN 에 올린 주소를 씀
//   카카오에 올린 그림은 보관 기간이 있어서 7일이 지나면 다시 올림 (결과 화면과 같은 규칙)
const BANNER_CACHE_KEY = 'kakaoShareBannerUrl_v2';
const BANNER_CACHE_MS = 7 * 24 * 60 * 60 * 1000;
let bannerUploadPromise = null;
export async function getKakaoBannerUrl(kakao, fallbackUrl) {
  try {
    const cached = JSON.parse(localStorage.getItem(BANNER_CACHE_KEY) || 'null');
    if (cached?.url && Date.now() - (cached.at || 0) < BANNER_CACHE_MS) return cached.url;
  } catch { /* 깨진 값이면 다시 올림 */ }
  if (!kakao?.Share?.uploadImage) return fallbackUrl;
  if (!bannerUploadPromise) {
    bannerUploadPromise = fetch('/share-banner.jpg')
      .then((res) => (res.ok ? res.blob() : null))
      .then((blob) => {
        if (!blob) return null;
        const file = new File([blob], 'share-banner.jpg', { type: 'image/jpeg' });
        return kakao.Share.uploadImage({ file: [file] });
      })
      .then((res) => {
        const url = res?.infos?.original?.url || null;
        if (url) {
          try { localStorage.setItem(BANNER_CACHE_KEY, JSON.stringify({ url, at: Date.now() })); } catch { /* 무시 */ }
        }
        return url;
      })
      .catch(() => null)
      .finally(() => { bannerUploadPromise = null; });
  }
  return (await bannerUploadPromise) || fallbackUrl;
}
