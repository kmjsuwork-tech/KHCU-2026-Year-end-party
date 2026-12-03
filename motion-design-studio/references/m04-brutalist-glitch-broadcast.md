# M04 · Brutalist Glitch Broadcast  (브루탈리즘 방송 신호 글리치)

> 모든 수치는 **권장 기본값**이다. 원본 수치는 확인되지 않았다 (원본 사이트 접근 차단). 사용자 지정값은 `assets/config-schema.json`으로 덮어쓴다.

## 1. 모션 ID 및 명칭

M04 — Brutalist Glitch Broadcast (`brutalist-glitch-broadcast`)

## 2. 디자인 철학

방송 장비의 신호 끊김과 채널 전환을 빠른 컷으로 표현한다. 장식이 아니라 장면 교체 자체가 메시지다.

## 3. 적용하기 적합한 상황

- 테크 이벤트 오프닝
- 실험적 아트 웹사이트
- 음악·EDM 캠페인

## 4. 적용하기 부적합한 상황

- 금융·의료·행정 시스템
- 장시간 읽는 기사
- 광과민성 사용자 대상 콘텐츠 (점멸 주의)

## 5. 필수 시그니처 동작

방송 신호가 전환되는 듯한 강렬한 장면 교체.

## 6. 시작 상태

정상 화면, RGB 분리 0px

## 7. 중간 진행 상태

짧은 간격(40–120ms)으로 채널 컷, RGB 오프셋과 수평 변위 무작위 적용

## 8. 종료 상태

신호 안정, 스캔라인만 남고 왜곡 0으로 복귀

## 9. 장면별 타임라인

- 0.00s 정상 신호
- 0.00–0.80s 4–6회 무작위 컷과 RGB 분리
- 0.80s 안정 (intensity 비례로 횟수 조정)

## 10. 오브젝트별 애니메이션 속성

text-shadow / transform translateX, filter (hue), scanline opacity

## 11. Duration, delay, stagger

컷 간격 40–120ms, 전체 0.8s

## 12. Easing 및 spring parameters

step (abrupt cut), linear 보조

## 13. 사용자 입력과 트리거

hover, click, load, manual

## 14. 기술 구현 방법

CSS + rAF (seeded random). 전환 빈도 제한(초당 최대 6회) 적용.

## 15. 의존성 및 설치 방법

없음

설치: 기본적으로 외부 의존성이 없다. `assets/implementations/core.js`와 해당 모듈 파일 하나를 프로젝트에 복사하고 ES module로 import한다.

## 16. 최소 구현 코드

`assets/implementations/m04-brutalist-glitch-broadcast.js`의 `mount(el, opts)`를 호출한다. 최소 예:

```js
import { mount } from './assets/implementations/m04-brutalist-glitch-broadcast.js';
const handle = mount(document.querySelector('#target'), { intensity: 60 });
// 정리: handle.destroy();
```

## 17. 프로덕션 수준 구현 코드

구현 파일은 다음을 모두 포함한다: rAF 루프 정지(화면 밖·백그라운드 탭), 이벤트 리스너 해제(`destroy`), reduced-motion 분기, 시드 기반 난수, 품질 단계(`quality`). 전체 구현: `assets/implementations/m04-brutalist-glitch-broadcast.js`.

## 18. 모바일 및 저사양 대응

모바일·저사양: `quality: low`에서 입자/픽셀/노드 수를 0.35배로 줄이고, 60fps 미달 시 `fps`를 30으로 낮춘다. 화면 밖(IntersectionObserver)에서는 루프를 정지한다.

## 19. 접근성 및 reduced motion 대응

접근성: `reducedMotion: 'auto'`는 OS의 prefers-reduced-motion을 따른다. 그 경우 최종 상태를 즉시 표시하고 루프는 실행하지 않는다. 핵심 정보는 모션 없이도 읽을 수 있어야 한다.

실패 시 폴백: JavaScript가 실패하면 정적 최종 상태(HTML/CSS)만 남아야 한다. 콘텐츠 열람과 핵심 기능은 모션 없이 동작해야 한다.

## 20. 다른 모션과의 조합 규칙

조합: `references/motion-mixer.md`의 역할 규칙을 따른다. 같은 DOM 속성·루프·포인터를 두 모듈이 동시에 제어하지 않는다.

## 21. 금지 사항

초당 6회 초과 점멸, 흰색·빨강 전면 플래시, 상시 자동 재생

## 22. 결과 검증 기준

검증: 진행률 0%, 25%, 50%, 75%, 100% 프레임을 `scripts/capture-keyframes.mjs`로 캡처하고 시그니처 동작이 식별 가능한지 확인한다. 콘솔 에러 0건, 폭 375px에서 가로 스크롤 없음.

시그니처 확인: 방송 신호가 전환되는 듯한 강렬한 장면 교체.

## 23. 원본 출처 및 데이터 확인 상태

**미확인.** 원본 컷 타이밍 미확인. 명세 기반 권장값.

원본 사이트(https://jang-go-motion-lab.pages.dev/)는 이 작업 환경의 네트워크 정책으로 접근이 차단되어 원본 프롬프트, 수치, 프레임을 수집하지 못했다. 본 문서의 값은 지시서 명세와 권장 기본값에서 가져왔다.
