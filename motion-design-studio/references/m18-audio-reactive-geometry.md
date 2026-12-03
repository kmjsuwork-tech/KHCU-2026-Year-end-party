# M18 · Audio Reactive Geometry  (오디오 반응 기하 모션)

> 모든 수치는 **권장 기본값**이다. 원본 수치는 확인되지 않았다 (원본 사이트 접근 차단). 사용자 지정값은 `assets/config-schema.json`으로 덮어쓴다.

## 1. 모션 ID 및 명칭

M18 — Audio Reactive Geometry (`audio-reactive-geometry`)

## 2. 디자인 철학

실제 오디오의 주파수 대역이 기하 파라미터를 실시간으로 제어한다. 저음·중음·고음이 서로 다른 형태를 움직인다.

## 3. 적용하기 적합한 상황

- EDM 비주얼라이저
- 음악 이벤트 배경
- 오디오 브랜드 필름

## 4. 적용하기 부적합한 상황

- 오디오가 없는 정적 페이지를 실제 분석으로 표시
- 청각 콘텐츠 정보 전달이 필요한 화면

## 5. 필수 시그니처 동작

서로 다른 음역대가 서로 다른 모션 파라미터를 실시간으로 제어한다.

## 6. 시작 상태

무음, 기본 반지름

## 7. 중간 진행 상태

AnalyserNode FFT를 bass/mid/treble로 나누고 스무딩 후 반지름·두께·회전에 매핑

## 8. 종료 상태

무음 시 기본값으로 감쇠

## 9. 장면별 타임라인

- 실시간 (FFT 60Hz)
- 비트 감지 시 링 펄스

## 10. 오브젝트별 애니메이션 속성

ring radius, stroke width, rotation, tunnel depth

## 11. Duration, delay, stagger

스무딩 attack 0.2 / release 0.05

## 12. Easing 및 spring parameters

지수 스무딩

## 13. 사용자 입력과 트리거

audio(마이크 또는 파일), manual(시뮬레이션 모드 명시)

## 14. 기술 구현 방법

Web Audio API AnalyserNode + Canvas 2D. 오디오가 없으면 '시뮬레이션 모드'를 UI에 명시.

## 15. 의존성 및 설치 방법

없음 (브라우저 Web Audio API)

설치: 기본적으로 외부 의존성이 없다. `assets/implementations/core.js`와 해당 모듈 파일 하나를 프로젝트에 복사하고 ES module로 import한다.

## 16. 최소 구현 코드

`assets/implementations/m18-audio-reactive-geometry.js`의 `mount(el, opts)`를 호출한다. 최소 예:

```js
import { mount } from './assets/implementations/m18-audio-reactive-geometry.js';
const handle = mount(document.querySelector('#target'), { intensity: 60 });
// 정리: handle.destroy();
```

## 17. 프로덕션 수준 구현 코드

구현 파일은 다음을 모두 포함한다: rAF 루프 정지(화면 밖·백그라운드 탭), 이벤트 리스너 해제(`destroy`), reduced-motion 분기, 시드 기반 난수, 품질 단계(`quality`). 전체 구현: `assets/implementations/m18-audio-reactive-geometry.js`.

## 18. 모바일 및 저사양 대응

모바일·저사양: `quality: low`에서 입자/픽셀/노드 수를 0.35배로 줄이고, 60fps 미달 시 `fps`를 30으로 낮춘다. 화면 밖(IntersectionObserver)에서는 루프를 정지한다.

## 19. 접근성 및 reduced motion 대응

접근성: `reducedMotion: 'auto'`는 OS의 prefers-reduced-motion을 따른다. 그 경우 최종 상태를 즉시 표시하고 루프는 실행하지 않는다. 핵심 정보는 모션 없이도 읽을 수 있어야 한다.

실패 시 폴백: JavaScript가 실패하면 정적 최종 상태(HTML/CSS)만 남아야 한다. 콘텐츠 열람과 핵심 기능은 모션 없이 동작해야 한다.

## 20. 다른 모션과의 조합 규칙

조합: `references/motion-mixer.md`의 역할 규칙을 따른다. 같은 DOM 속성·루프·포인터를 두 모듈이 동시에 제어하지 않는다.

## 21. 금지 사항

시뮬레이션을 실제 분석으로 표시, 오디오 자동 재생 (정책 위반), 과도한 번쩍임

## 22. 결과 검증 기준

검증: 진행률 0%, 25%, 50%, 75%, 100% 프레임을 `scripts/capture-keyframes.mjs`로 캡처하고 시그니처 동작이 식별 가능한지 확인한다. 콘솔 에러 0건, 폭 375px에서 가로 스크롤 없음.

시그니처 확인: 서로 다른 음역대가 서로 다른 모션 파라미터를 실시간으로 제어한다.

## 23. 원본 출처 및 데이터 확인 상태

**미확인.** 원본 대역 분할 계수 미확인. 명세 기반 구현.

원본 사이트(https://jang-go-motion-lab.pages.dev/)는 이 작업 환경의 네트워크 정책으로 접근이 차단되어 원본 프롬프트, 수치, 프레임을 수집하지 못했다. 본 문서의 값은 지시서 명세와 권장 기본값에서 가져왔다.
