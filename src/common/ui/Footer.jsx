// 공통 푸터 (11/30 동현님: 시안 01 '기본 3단' 적용) - 브랜드 / 바로가기 / 데이터 출처
// App.jsx 에서 모든 화면 맨 아래에 붙임. 게임에 집중하는 화면(출생 추첨 · 인생 진행 · 엔딩 크레딧 · 작업용 화면)에서는 숨김
// 색은 테마 변수(--glass · --ink …)라 라이트/다크 둘 다 맞음
import { Link, useLocation } from 'react-router-dom';
import StarIcon from './StarIcon';
import './ui.css';

// 푸터를 숨길 화면: 출생 · 진행 · 마을 테스트 · 엔딩 크레딧(/result/번호, ?detail=1 이 없을 때)
function hidden(path, search) {
  if (path === '/birth' || path === '/play' || path === '/village-test') return true;
  if (/^\/result\/[^/]+$/.test(path) && !new URLSearchParams(search).has('detail')) return true;
  return false;
}

function Footer() {
  const { pathname, search } = useLocation();
  if (hidden(pathname, search)) return null;
  const isLogin = !!localStorage.getItem('token');

  return (
    <footer className="site-foot">
      <div className="site-foot-in">
        <div className="site-foot-brand">
          <Link to="/" className="site-foot-logo"><StarIcon size={18} />환승인생</Link>
          <p>다음 생은 어디서 태어날까?<br />아시아 한 사람의 일생을 처음부터 끝까지 살아 보는 시뮬레이터</p>
        </div>
        <nav className="site-foot-nav" aria-label="바로가기">
          <Link to="/">새로 태어나기</Link>
          <Link to="/memorial">추모관</Link>
          {isLogin ? <Link to="/life/lives">전생 기록</Link> : <Link to="/login">로그인</Link>}
          {isLogin ? <Link to="/quest">퀘스트</Link> : <Link to="/join">회원가입</Link>}
          {isLogin && <Link to="/my">마이페이지</Link>}
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>맨 위로 ↑</button>
        </nav>
        <div className="site-foot-src">
          <b>데이터 출처</b>
          <span>유엔 세계인구전망 2024 · 세계은행 공개 통계 · 각국 역사 자료</span>
          <span>게임 속 인물과 사건은 통계를 바탕으로 만든 가상의 이야기예요.</span>
          <span className="site-foot-copy">© 2026 환승인생 팀</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
