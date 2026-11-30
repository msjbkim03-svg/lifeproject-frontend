// 공통 푸터 (11/30 동현님: 시안 09 '머리띠 패널' 적용) - 머리띠(로고 + 새로 태어나기) / 이 게임은 / 바로가기 / 데이터 출처
// 바로가기의 '퀘스트'는 뺌 (11/30: 시대 없이 들어가면 메인으로 튕김, 새로 태어나기가 퀘스트로 바로 감)
// App.jsx 에서 모든 화면 맨 아래에 붙임. 게임에 집중하는 화면(출생 추첨 · 인생 진행 · 엔딩 크레딧 · 작업용 화면)에서는 숨김
// 색은 테마 변수(--glass · --ink …)라 라이트/다크 둘 다 맞음
import { Link, useLocation, useNavigate } from 'react-router-dom';
import client from '../../api/api';
import StarIcon from './StarIcon';
import { DECADES } from './decades';
import './ui.css';

// 푸터를 숨길 화면: 출생 · 진행 · 마을 테스트 · 엔딩 크레딧(/result/번호, ?detail=1 이 없을 때)
function hidden(path, search) {
  if (path === '/birth' || path === '/play' || path === '/village-test') return true;
  if (/^\/result\/[^/]+$/.test(path) && !new URLSearchParams(search).has('detail')) return true;
  return false;
}

function Footer() {
  const { pathname, search } = useLocation();
  const navigate = useNavigate();
  if (hidden(pathname, search)) return null;
  const isLogin = !!localStorage.getItem('token');

  // 새로 태어나기 (11/30 동현님): 메인을 거치지 않고 무작위 시대로 바로 퀘스트 설정(/quest)
  //   퀘스트 화면은 시대(decade)가 없으면 메인으로 돌려보내서 같이 넘김, 비회원은 퀘스트 화면이 알아서 출생(/birth)으로 보냄
  //   진행 중인 인생이 있으면 먼저 확인 (새로 태어나면 그 인생은 포기됨 - 메인 [태어나기]와 같음)
  const goBirth = async () => {
    const decade = DECADES[Math.floor(Math.random() * DECADES.length)];
    const guestToken = localStorage.getItem('guestToken');
    if (isLogin || guestToken) {
      try {
        await client.get('/api/engine/current', { params: { guestToken } }); // 200 = 진행 중인 인생 있음
        if (!window.confirm('진행 중인 인생이 있어요. 새로 태어나면 그 인생은 끝나요. 새로 태어날까요?')) return;
      } catch {
        // 404 = 진행 중인 인생 없음 → 바로 진행
      }
    }
    navigate('/quest', { state: { decade } });
  };

  return (
    <footer className="site-foot">
      <div className="site-foot-in">
        {/* 머리띠: 로고 + 새로 태어나기 */}
        <div className="site-foot-band">
          <Link to="/" className="site-foot-logo"><StarIcon size={18} />환승인생</Link>
          <button type="button" className="site-foot-start" onClick={goBirth}>새로 태어나기</button>
        </div>
        <div className="site-foot-body">
          <div className="site-foot-col">
            <b>이 게임은</b>
            <p>다음 생은 어디서 태어날까? 아시아 한 사람의 일생을 처음부터 끝까지 살아 보는 시뮬레이터</p>
          </div>
          <nav className="site-foot-col" aria-label="바로가기">
            <b>바로가기</b>
            <div className="site-foot-links">
              <Link to="/memorial">추모관</Link>
              {isLogin ? <Link to="/life/lives">전생 기록</Link> : <Link to="/login">로그인</Link>}
              {!isLogin && <Link to="/join">회원가입</Link>}
              {isLogin && <Link to="/my">마이페이지</Link>}
              <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>맨 위로 ↑</button>
            </div>
          </nav>
          <div className="site-foot-col site-foot-src">
            <b>데이터 출처</b>
            <span>유엔 세계인구전망 2024 · 세계은행 공개 통계 · 각국 역사 자료</span>
            <span>게임 속 인물과 사건은 통계를 바탕으로 만든 가상의 이야기예요.</span>
            <span className="site-foot-copy">© 2026 환승인생 팀</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
