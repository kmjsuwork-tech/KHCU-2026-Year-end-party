# Performance & Accessibility

## 성능 기준 (목표값)
- 일반 환경 60fps, 저사양 적응형으로 30fps 허용.
- 화면 밖 모듈은 루프 정지 (IntersectionObserver).
- 백그라운드 탭은 루프 정지 (`visibilitychange`). `core.js`의 `createLoop`가 처리한다.
- 입자 수는 `quality`에 따라 조정: low 0.35배, medium 0.6배, high 1배, ultra 1.4배.
- 캔버스 DPR 상한 2 (`fitCanvas`).
- 대량 DOM 생성 금지. 타일·입자는 재사용한다.
- `will-change`는 움직이는 요소에만 쓰고 끝나면 해제한다.

## 메모리 관리
- 모든 모듈은 `destroy()`에서 rAF, 타이머, 리스너, observer, WebGL 리소스를 해제한다.
- WebGL을 쓰면 `loseContext`, 텍스처·버퍼 `delete*`를 호출한다.
- 이벤트 리스너는 등록한 함수 참조를 그대로 제거한다 (익명 함수 금지).

## 접근성
- `prefers-reduced-motion`: 기본 `reducedMotion: 'auto'`. 최종 상태를 즉시 표시하고 루프를 끈다.
- 키보드: 상호작용 요소는 `tabIndex`, Enter·Space·화살표를 지원한다 (M10, M16, M19).
- 스크린리더: 분해된 텍스트는 `aria-label`로 전체 문장을 제공하고 조각은 `aria-hidden`.
- 점멸: 초당 3회를 넘지 않는다. M04의 컷은 40–120ms 간격이지만 전체 길이를 짧게 제한하고 기본 실행은 한 번이다.
- 터치: `touch-action`을 필요한 곳에만 `none`으로 설정한다.
- 색 대비: 본문 대비 4.5:1 이상.

## 폴백
- JavaScript 실패 시 정적 HTML/CSS 최종 상태가 보여야 한다.
- WebGL 미지원 시 Canvas 2D 또는 정적 이미지로 대체.
- Web Audio 미지원 또는 입력 없음 시 M18은 시뮬레이션 모드를 명시한다.

## 모바일
- 375px 폭에서 가로 스크롤 없음, 16px 좌우 여백.
- 3D 효과(M05, M10)는 모바일에서 강도를 낮추거나 정적 레이아웃으로 대체한다.
