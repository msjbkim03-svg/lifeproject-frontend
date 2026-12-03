import { useEffect, useMemo, useState } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigate, useParams } from "react-router-dom";
import client from "../../api/api";
import Button from "../../common/ui/Button";
import Panel from "../../common/ui/Panel";
import { buildFilm } from "../../engine/film/filmPlan";
import MemorialSide from "./MemorialSide";
import { TABS, toRoom } from "./memorialData";
import { formatErrorMsg } from "../../utils/bannedMsg";
import { isLocalHost, shareUrl } from "../../utils/shareUrl";
import { KAKAO_JS_KEY, getKakaoBannerUrl, loadKakaoSdk } from "../../utils/kakaoShare";
import s from "./MemorialRoom.module.css";

// 추모관 방 틀 (B01)  주소가 /memorial/:lifeId 로 시작하면 항상 이 화면이 먼저 그려짐
//   왼쪽: MemorialSide (사람 카드 + 촛불)
//   오른쪽: 탭 줄 + <Outlet /> 자리에 주소에 맞는 탭 화면
//     /memorial/1 → 방,  /video → 영상,  /album → 사진첩,  /guest → 방명록,  /last → 마지막 순간
// 방 정보(GET /api/memorials/{lifeId})는 여기서 한 번만 받아서 context 로 탭들에 넘겨 줌
function MemorialRoomPage() {
  const { lifeId } = useParams();
  const navi = useNavigate();
  const location = useLocation();
  const isLogin = !!localStorage.getItem("token");

  const [room, setRoom] = useState(null);
  const [loadError, setLoadError] = useState(false);
  const [notice, setNotice] = useState(""); // 화면 안 안내 문구
  const [noticeErr, setNoticeErr] = useState(false);
  const [film, setFilm] = useState(null);   // 엔딩 영상 재료 { result, film, wear } (못 받으면 false) → 영상·사진첩 탭

  // 1. 방 불러오기
  //    view: true 면 조회수 +1 (처음 들어올 때만, 방명록 쓰고 다시 불러올 때는 안 올림)
  const load = (view = false) => {
    client.get(`/api/memorials/${lifeId}`, { params: { view } })
      .then((resp) => { setRoom(toRoom(resp.data)); setLoadError(false); })
      .catch(() => setLoadError(true));
  };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => load(true), [lifeId]);

  // 카카오 SDK · 공유 배너는 미리 준비 (버튼을 누른 뒤 기다리면 PC 브라우저가 공유 창(팝업)을 막을 수 있음, 결과 화면과 같은 방식)
  useEffect(() => {
    if (!KAKAO_JS_KEY) return;
    loadKakaoSdk().then((k) => { if (k?.Share && isLocalHost()) getKakaoBannerUrl(k, null); });
  }, []);


  // 1-2. 엔딩 영상 재료 (팀원 C22 엔딩 영상과 같은 재료) → 영상 탭은 영상 그대로, 사진첩은 영상 속 장면
  useEffect(() => {
    let alive = true;
    client.get(`/api/memorials/${lifeId}/film`)
      .then((resp) => { if (alive) setFilm(resp.data); })
      .catch(() => { if (alive) setFilm(false); });
    return () => { alive = false; };
  }, [lifeId]);

  // 1-3. 영상 순서표 (장면 목록) - 팀원 buildFilm 을 한 번만 돌려서 초상 · 방 · 사진첩 · 영상 탭이 같이 씀
  //   영상 재료가 조금 이상해서 buildFilm 이 에러를 내도 방 전체가 하얀 화면이 되지 않게
  //   → 실패하면 null (장면 칸만 비고 방 · 방명록 · 마지막 순간은 그대로 보임)
  const plan = useMemo(() => {
    if (!film?.result || !film?.film) return null;
    try {
      return buildFilm(film.result, { ...film.film, wear: film.wear });
    } catch (e) {
      console.warn("추모관 영상 순서표를 만들지 못했어요.", e);
      return null;
    }
  }, [film]);

  // 401 이면 로그인 화면으로
  //   background = 지금 화면 → 로그인 팝업이 뜨고, 로그인하면 이 추모관으로 돌아옴
  const goLogin = () => navi("/login", { state: { message: "로그인하고 다시 해 주세요.", background: location } });

  // 추모관 열기 (내 끝난 인생, 마지막 한마디)
  // 성공하면 { ok: true }, 실패하면 { ok: false, error: 안내 문구 } → MemorialSide 가 열기 칸 안(입력칸 아래)에 보여 줌
  const openRoom = async (message) => {
    try {
      await client.post(`/api/memorials/${lifeId}/open`, { message });
      load();
      return { ok: true, error: "" };
    } catch (e) {
      if (e.response?.status === 401) { goLogin(); return { ok: false, error: "" }; }
      return { ok: false, error: formatErrorMsg(e, "추모관을 열지 못했어요.") };
    }
  };

  // 본인 추모관 글 닫기(삭제) — 달린 방명록·촛불 기록도 함께 삭제
  const closeRoom = async () => {
    try {
      await client.delete(`/api/memorials/${lifeId}/open`);
      setNoticeErr(false); setNotice("추모관을 닫았어요.");
      load();
    } catch (e) {
      if (e.response?.status === 401) return goLogin();
      setNotice(e.response?.data?.message ?? "추모관을 닫지 못했어요.");
    }
  };

  // 2. 촛불 켜기 (회원당 1개)
  const lightCandle = async () => {
    if (!isLogin) return goLogin();
    try {
      const resp = await client.post(`/api/memorials/${lifeId}/candle`);
      setRoom({ ...room, myCandle: true, tributeCount: resp.data.tributeCount ?? room.tributeCount + 1 });
    } catch (e) {
      if (e.response?.status === 401) return goLogin();
      const msg = e.response?.data?.message;
      if (e.response?.status === 400 && msg === "이미 촛불을 켰어요.") {
        setRoom({ ...room, myCandle: true });
      } else {
        setNotice(msg || "촛불을 켜지 못했어요. 잠시 뒤 다시 해 주세요.");
      }
    }
  };

  // 3. 방명록 남기기 (성공하면 true → 방명록 탭이 입력칸을 비움)
  const sendComment = async (content) => {
    if (!isLogin) { goLogin(); return { ok: false, error: "" }; }
    try {
      await client.post(`/api/memorials/${lifeId}/comments`, { content });
      load();
      return { ok: true, error: "" };
    } catch (e) {
      if (e.response?.status === 401) { goLogin(); return { ok: false, error: "" }; }
      return { ok: false, error: formatErrorMsg(e, "방명록을 남기지 못했어요.") };
    }
  };

  // 4. 내 방명록 지우기
  const deleteComment = async (commentId) => {
    try {
      await client.delete(`/api/memorials/comments/${commentId}`);
      load();
    } catch (e) {
      if (e.response?.status === 401) return goLogin();
      setNotice("방명록을 지우지 못했어요.");
    }
  };

  // 5. 카카오톡 공유 (11/30, 결과 화면의 카톡 공유 방식을 가져옴)
  //   열린 추모관이면 이 추모관 주소, 아직 안 열었으면(주인만 보는 방) 인생 기록 주소로 보냄
  //   로컬(localhost)에서 눌러도 받은 사람이 열 수 있게 배포 주소로 (utils/shareUrl.js)
  //   카카오 키가 없거나 SDK 를 못 불러오면 → 모바일 공유창 → 그것도 안 되면 링크 복사
  const shareKakao = async () => {
    if (!room?.mine) return; // 내 추모관만 공유 (버튼도 주인에게만 보임)
    const url = room.opened ? shareUrl(`/memorial/${lifeId}`) : shareUrl(`/result/${lifeId}?detail=1`);
    const title = room.opened ? `${room.name}의 추모관` : `${room.name}의 인생 기록`;
    const years = `${room.birthYear}–${room.deathYear} · ${room.deathAge}세`;
    const desc = room.message ? `“${room.message}” (${years})` : `${room.birthCountryName}에서 태어난 한 사람의 삶 (${years})`;

    const kakao = await loadKakaoSdk();
    if (kakao?.Share) {
      const bannerUrl = isLocalHost()
        ? await getKakaoBannerUrl(kakao, null)
        : `${window.location.origin}/share-banner.jpg`;
      kakao.Share.sendDefault({
        objectType: "feed",
        content: {
          title,
          description: desc,
          ...(bannerUrl ? { imageUrl: bannerUrl, imageWidth: 800, imageHeight: 450 } : {}),
          link: { mobileWebUrl: url, webUrl: url },
        },
        ...(room.opened ? { social: { likeCount: room.tributeCount, commentCount: room.comments.length, viewCount: room.viewCount } } : {}),
        buttons: [
          { title: room.opened ? "🕯 추모하러 가기" : "🌼 인생 보러 가기", link: { mobileWebUrl: url, webUrl: url } },
        ],
      });
      return;
    }
    if (navigator.share) {
      try {
        await navigator.share({ title, text: desc, url });
        return;
      } catch {
        // 공유 창을 닫은 경우 링크 복사로 이어짐
      }
    }
    try {
      await navigator.clipboard.writeText(`${title}\n${desc}\n${url}`);
      setNoticeErr(false); setNotice("공유 링크를 복사했어요! 카카오톡에 붙여넣어 공유해 보세요.");
    } catch {
      setNoticeErr(true); setNotice("링크를 복사하지 못했어요.");
    }
  };

  if (loadError) return <main className="page"><p className={s.empty}>추모관을 불러오지 못했어요.</p></main>;
  if (!room) return <main className="page"><p className={s.empty}>불러오는 중…</p></main>;

  const base = `/memorial/${lifeId}`;

  return (
    <main className={`page ${s.page}`}>
      {/* 위 길 표시 */}
      <div className={s.crumb}>
        <Link to="/memorial">전생의 집</Link>
        <span>›</span>
        <b>{room.name}의 방</b>
        <Button size="sm" style={{ marginLeft: "auto" }} onClick={() => navi(`/result/${lifeId}?detail=1`)}>
          인생 기록 보기
        </Button>
      </div>

      <div className={s.layout}>
        <MemorialSide room={room} film={film} onCandle={lightCandle} onOpen={openRoom} onCloseRoom={closeRoom} />

        <Panel className={s.main}>
          {/* 탭 줄: 지금 주소와 같은 탭이 강조됨 (NavLink 가 알아서 on) */}
          <nav className={s.tabs}>
            {TABS.map((t) => (
              <NavLink
                key={t.path}
                to={t.path ? `${base}/${t.path}` : base}
                end
                className={({ isActive }) => (isActive ? `${s.tab} ${s.tabOn}` : s.tab)}
              >
                {t.label}
              </NavLink>
            ))}
          </nav>
          {/* 탭 화면들은 useOutletContext() 로 room 등을 꺼내 씀 */}
          <Outlet context={{ room, base, isLogin, sendComment, deleteComment, film, plan }} />
        </Panel>

        {/* 왼쪽 촛불 카드 바로 아래 (11/30 동현님: 화면 맨 아래 가운데 → 왼쪽 칸에 붙임, 좁은 화면에선 맨 아래) */}
        <Panel className={s.bottom}>
          <p>당신은 80억 명 가운데<br />어디에서, 누구로 태어날까요?</p>
          <Button type="primary" block onClick={() => navi("/")}>나도 태어나 보기</Button>
          <div className={s.bottomActs}>
            <Button size="sm" onClick={() => navi(`/result/${lifeId}?detail=1`)}>인생 기록</Button>
            {/* 카카오톡 공유는 내 추모관일 때만 (남의 추모관은 공유 버튼 숨김, 12/03) */}
            {room.mine && <Button size="sm" onClick={shareKakao}>카카오톡 공유</Button>}
          </div>
          <Button size="sm" type="ghost" block onClick={() => navi("/memorial")}>다른 추모관 둘러보기 ›</Button>
        </Panel>
      </div>

      {notice && <p className={noticeErr ? `${s.notice} ${s.noticeErr}` : s.notice} role={noticeErr ? "alert" : undefined}>{notice}</p>}
    </main>
  );
}

export default MemorialRoomPage;
