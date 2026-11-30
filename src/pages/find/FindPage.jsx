import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import client from "../../api/api";
import Button from "../../common/ui/Button";
import Chips from "../../common/ui/Chips";
import InfoBox from "../../common/ui/InfoBox";
import common from "../login/LoginPage.module.css"; // 로그인 화면과 같은 카드 모양
import styles from "./FindPage.module.css";           // 탭·결과 칸만 따로

// 아이디·비밀번호 찾기 (M09)  주소: /find
// 탭 2개: 아이디 찾기 / 비밀번호 찾기
//   ① 인증번호 받기  POST /api/members/find/sendCode  { purpose, email, loginId }
//   ①-2 인증번호 확인  POST /api/members/find/checkCode  { purpose, loginId, email, code }
//   ② 아이디 확인    POST /api/members/find/id        { email, code }
//   ③ 비번 재설정    POST /api/members/find/resetPw   { loginId, email, code, newPassword, newPasswordCheck }
function FindPage() {
  const navi = useNavigate();
  const locState = useLocation().state;
  const background = locState?.background;
  const returnTo = background || locState?.returnTo;

  const [tab, setTab] = useState("FIND_ID"); // 'FIND_ID' 또는 'RESET_PW'

  // 입력칸
  const [loginId, setLoginId] = useState("");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [newPasswordCheck, setNewPasswordCheck] = useState("");

  // 화면 상태
  const [sent, setSent] = useState(false);      // 인증번호를 보냈는지 (보냈으면 번호 입력칸 보이기)
  const [verified, setVerified] = useState(false); // 인증번호 확인을 통과했는지 (통과해야 다음 단계)
  const [info, setInfo] = useState("");         // 안내 문구 (초록)
  const [error, setError] = useState("");       // 오류 문구 (빨강)
  const [foundId, setFoundId] = useState("");   // 찾은 아이디 (msj***)
  const [busy, setBusy] = useState(false);      // 서버에 요청 보내는 중 (연타 막기)
  const [leftSec, setLeftSec] = useState(0);    // 인증번호 남은 시간 (초, 5분 = 300초)
  const [expireAt, setExpireAt] = useState(0);  // 인증번호 만료 시각 (ms) - 남은 시간은 이 시각으로 계산 (11/30)

  // 인증번호를 받은 뒤 1초마다 남은 시간 다시 계산 (인증 완료되면 멈춤)
  //   1초씩 빼면 다른 탭에 오래 있다 오면(브라우저가 타이머를 늦춤) 시간이 어긋나서, 만료 시각 - 지금으로 계산
  useEffect(() => {
    if (!sent || verified || !expireAt) return undefined;
    const id = setInterval(() => {
      setLeftSec(Math.max(0, Math.ceil((expireAt - Date.now()) / 1000)));
    }, 1000);
    return () => clearInterval(id);
  }, [sent, verified, expireAt]);

  const timeText = `${String(Math.floor(leftSec / 60)).padStart(2, "0")}:${String(leftSec % 60).padStart(2, "0")}`;

  // 인증번호를 받은 뒤 아이디·이메일을 고치면 → 인증을 처음부터 다시
  const editInput = (setter) => (e) => {
    setter(e.target.value);
    if (sent) {
      setSent(false); setVerified(false); setCode(""); setInfo(""); setLeftSec(0); setExpireAt(0);
    }
  };

  // 탭 바꾸면 입력칸·문구 모두 비우기
  const changeTab = (t) => {
    setTab(t);
    setLoginId(""); setEmail(""); setCode("");
    setNewPassword(""); setNewPasswordCheck("");
    setSent(false); setVerified(false); setInfo(""); setError(""); setFoundId(""); setLeftSec(0); setExpireAt(0);
  };

  // ① 인증번호 받기
  const sendCode = async () => {
    setInfo(""); setError("");
    if (tab === "RESET_PW" && !loginId) return setError("아이디를 입력해 주세요.");
    if (!email) return setError("이메일을 입력해 주세요.");
    if (busy) return;

    setBusy(true);
    try {
      const resp = await client.post("/api/members/find/sendCode", {
        purpose: tab,
        email,
        loginId: tab === "RESET_PW" ? loginId : null,
      });
      setCode(""); setVerified(false); // 다시 받으면 처음부터 확인
      setSent(true); setLeftSec(300); setExpireAt(Date.now() + 300000);
      setInfo(resp.data.message); // "입력한 정보가 맞다면 인증번호 메일을 보내 드려요."
    } catch (err) {
      setError(err.response?.data?.message || "인증번호를 보내지 못했어요.");
    } finally {
      setBusy(false);
    }
  };

  // ①-2 인증번호 확인 → 맞으면 다음 단계 (아이디 찾기: [아이디 확인] / 비밀번호 찾기: 새 비밀번호 칸)
  const checkCode = async () => {
    setInfo(""); setError("");
    if (!code) return setError("인증번호를 입력해 주세요.");
    if (busy) return;

    setBusy(true);
    try {
      const resp = await client.post("/api/members/find/checkCode", {
        purpose: tab,
        email,
        code,
        loginId: tab === "RESET_PW" ? loginId : null,
      });
      setVerified(true);
      setInfo(resp.data.message); // "인증되었어요."
    } catch (err) {
      setError(err.response?.data?.message || "인증번호가 맞지 않거나 시간이 지났어요.");
    } finally {
      setBusy(false);
    }
  };

  // ② 아이디 찾기 → 확인
  const findId = async () => {
    setInfo(""); setError("");
    if (!code) return setError("인증번호를 입력해 주세요.");
    if (busy) return;

    setBusy(true);
    try {
      const resp = await client.post("/api/members/find/id", { email, code });
      setFoundId(resp.data.loginId); // 예: msj***
    } catch (err) {
      setError(err.response?.data?.message || "인증번호가 맞지 않거나 시간이 지났어요.");
    } finally {
      setBusy(false);
    }
  };

  // ③ 비밀번호 찾기 → 새 비밀번호 저장
  const resetPw = async () => {
    setInfo(""); setError("");
    if (!code) return setError("인증번호를 입력해 주세요.");
    if (!newPassword) return setError("새 비밀번호를 입력해 주세요.");
    if (newPassword !== newPasswordCheck) return setError("새 비밀번호 확인이 맞지 않아요.");
    if (busy) return;

    setBusy(true);
    try {
      await client.post("/api/members/find/resetPw", {
        loginId, email, code, newPassword, newPasswordCheck,
      });
      // 로그인 화면으로 이동 + 안내 문구 넘기기 (alert 창 대신 화면 안 초록 칸)
      navi("/login", { state: { message: "비밀번호를 바꿨어요. 새 비밀번호로 로그인해 주세요.", background, returnTo } });
    } catch (err) {
      setError(err.response?.data?.message || "비밀번호를 바꾸지 못했어요.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className={common.container}>
      <div className={common.card}>
        <div className={common.cardTitle}>아이디·비밀번호 찾기</div>

        <div className={common.cardBody}>
          {/* 탭 */}
          {/* 탭 (공통 Chips: 고른 칩이 금색) */}
          <Chips
            items={[{ value: "FIND_ID", label: "아이디 찾기" }, { value: "RESET_PW", label: "비밀번호 찾기" }]}
            selected={tab}
            onPick={changeTab}
          />

          {/* 아이디 찾기 결과가 나오면 결과만 보여 줌 */}
          {foundId ? (
            <>
              <div className={styles.result}>
                <InfoBox label="가입한 아이디" value={foundId} />
              </div>
              <Button type="primary" size="lg" block className={common.mainBtn} onClick={() => navi("/login", { state: { background, returnTo } })}>
                로그인하러 가기
              </Button>
              <Button block className={common.subBtn} onClick={() => changeTab("RESET_PW")}>
                비밀번호도 찾기
              </Button>
            </>
          ) : (
            <>
              {/* 구글 가입 계정 안내 (정보 = 파란색, 두 줄) */}
              <div className={styles.googleTip}>
                <strong>Google로 가입한 계정은 찾기를 쓸 수 없어요.</strong>
                <span>로그인 화면에서 Google 로그인을 이용해 주세요.</span>
              </div>
              {/* 비밀번호 찾기만 아이디 입력 */}
              {tab === "RESET_PW" && (
                <>
                  <label className={common.label}>아이디</label>
                  <input className={common.input} value={loginId}
                    onChange={editInput(setLoginId)} />
                </>
              )}

              <label className={common.label}>가입한 이메일</label>
              <div className={styles.row}>
                <input className={common.input} value={email}
                  onChange={editInput(setEmail)} />
                <Button className={styles.noWrap} disabled={busy} onClick={sendCode}>
                  {sent ? "다시 받기" : "인증번호 받기"}
                </Button>
              </div>

              {/* 인증번호를 보낸 뒤에만 보이는 칸 */}
              {sent && (
                <>
                  <label className={common.label}>
                    인증번호 6자리
                    {!verified && (
                      <span className={leftSec <= 60 ? `${styles.timer} ${styles.timerUrgent}` : styles.timer}>
                        {" "}{leftSec > 0 ? timeText : "시간 만료"}
                      </span>
                    )}
                  </label>
                  <div className={styles.row}>
                    <input className={common.input} value={code} maxLength={6} disabled={verified}
                      onChange={(e) => setCode(e.target.value.replace(/[^0-9]/g, ""))} />
                    {/* 인증번호 확인 버튼 (두 탭 모두) */}
                    <Button className={styles.noWrap} disabled={verified || busy || leftSec === 0} onClick={checkCode}>
                      {verified ? "인증 완료" : "인증번호 확인"}
                    </Button>
                  </div>

                  {/* 인증된 뒤에만 새 비밀번호 칸 */}
                  {tab === "RESET_PW" && verified && (
                    <>
                      <label className={common.label}>새 비밀번호</label>
                      <input className={common.input} type="password" value={newPassword}
                        placeholder="영문·숫자·특수문자 포함 8~20자"
                        onChange={(e) => setNewPassword(e.target.value)} />

                      <label className={common.label}>새 비밀번호 확인</label>
                      <input className={common.input} type="password" value={newPasswordCheck}
                        onChange={(e) => setNewPasswordCheck(e.target.value)} />
                    </>
                  )}
                </>
              )}

              {info && <div className={common.noticeBox}>{info}</div>}
              {(error || (sent && !verified && leftSec === 0)) && (
                <div className={common.errorBox}>{error || "인증 시간이 만료됐어요. 다시 받기를 눌러 주세요."}</div>
              )}

              {/* 인증된 뒤에만 [아이디 확인] / [비밀번호 변경] */}
              {verified && (
                <Button type="primary" size="lg" block className={common.mainBtn} disabled={busy}
                  onClick={tab === "FIND_ID" ? findId : resetPw}>
                  {tab === "FIND_ID" ? "아이디 확인" : "비밀번호 변경"}
                </Button>
              )}
            </>
          )}

          <div className={common.links}>
            <Link to="/login" state={{ background, returnTo }}>로그인</Link>
            <span>|</span>
            <Link to="/join" state={{ returnTo }}>회원가입</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FindPage;
