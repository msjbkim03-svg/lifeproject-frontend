# 환승인생 웹 화면 (2차 팀 프로젝트)

태어날 나라와 선택에 따라 한 사람의 일생이 흘러가는 웹 게임의 화면입니다. 팀 프로젝트 기간(2026.11.16 ~ 12.09)의 코드이고, 지금 배포된 코드와 화면은 [nextlife-frontend](https://github.com/msjbkim03-svg/nextlife-frontend)에 있습니다.

- **배포 주소**: https://www.nextlife.now
- **서버 저장소**: https://github.com/msjbkim03-svg/lifeproject-backend
- **기술**: React 19, Vite, React Router, Axios, STOMP

> **커밋 작성자 안내**: 이 저장소에서 `재영`으로 표시된 커밋은 모두 제가(김민승) 작성했습니다.

## 내가 만든 화면

- **회원**: 가입, 로그인, 아이디·비밀번호 찾기 (`src/pages/join`, `login`, `find`)
- **마이페이지**: 정보 수정, 전생 기록, 특성 강화 (`src/pages/mypage`)
- **추모관** (지금 이름은 '인생 전시회'): 목록, 추모관 방, 방명록, 카카오톡 공유 (`src/pages/memorial`)
- **마을 채팅**: 말풍선과 접속자 이동 (`src/pages/chat`)
- **코스튬 상점**: 구매와 착용 (`src/pages/costume`)
- **퀘스트**: 퀘스트 1~3개 고르기 (`src/pages/quest`)
- **관리자**: 회원 관리, 채팅·금칙어 관리 (`src/pages/admin`)

## 실행 방법

```bash
npm install
npm run dev      # http://localhost:5173
```
