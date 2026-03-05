# jup-jup

위치 기반 결제 직전 혜택 리마인더 앱(줍줍) 프로젝트입니다.

## 실행

```bash
npm install
npm run start
```

## 폴더 구조

```txt
app/
  (tabs)/
    _layout.tsx
    index.tsx
    explore.tsx
    subscription.tsx
    more.tsx
  _layout.tsx

src/
  config/
  providers/
  screens/
  services/
  store/
  types/
  utils/
```

## 아키텍처 원칙

- 화면 라우팅은 `app/`(Expo Router), 실제 화면/로직은 `src/`에 분리
- 화면은 `src/screens/*`에서 관리
- 기능 로직은 `src/services/*`에 가볍게 모음
- 설정/유틸/타입을 분리해 토이 프로젝트에서도 빠르게 확장 가능하게 유지
