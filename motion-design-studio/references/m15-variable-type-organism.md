# M15 · Variable Type Organism  (가변 폰트 유기체 타이포그래피)

> 모든 수치는 **권장 기본값**이다. 원본 수치는 확인되지 않았다 (원본 사이트 접근 차단). 사용자 지정값은 `assets/config-schema.json`으로 덮어쓴다.

## 1. 모션 ID 및 명칭

M15 — Variable Type Organism (`variable-type-organism`)

## 2. 디자인 철학

글자가 호흡하듯 굵기와 폭을 바꾸며 살아 있는 생명체처럼 느껴진다. 변수 축 자체가 움직임의 재료다.

## 3. 적용하기 적합한 상황

- 브랜드 키워드 연출
- 타이틀 인트로
- 음악 가사 연출

## 4. 적용하기 부적합한 상황

- 정적 폰트만 있는 환경
- 긴 본문

## 5. 필수 시그니처 동작

단어나 문장이 호흡, 팽창, 수축, 분열하는 유기체처럼 움직인다.

## 6. 시작 상태

wght 400, wdth 100

## 7. 중간 진행 상태

sin 함수 기반 wght 300–900, wdth 75–125 변조, 글자별 위상차

## 8. 종료 상태

기본값 복귀 또는 분열 후 정착

## 9. 장면별 타임라인

- 0–2.4s 호흡 주기 (loop)
- 클릭 시 분열 1.2s

## 10. 오브젝트별 애니메이션 속성

font-variation-settings (wght, wdth), letter-spacing

## 11. Duration, delay, stagger

주기 2.4s, 글자 위상차 0.12s

## 12. Easing 및 spring parameters

sine (sin 곡선)

## 13. 사용자 입력과 트리거

load, hover, pointer, loop

## 14. 기술 구현 방법

CSS font-variation-settings + rAF. 가변 폰트 파일(WOFF2 가변) 필요.

## 15. 의존성 및 설치 방법

가변 폰트 파일 (사용자 제공, 라이선스 확인)

설치: 기본적으로 외부 의존성이 없다. `assets/implementations/core.js`와 해당 모듈 파일 하나를 프로젝트에 복사하고 ES module로 import한다.

## 16. 최소 구현 코드

`assets/implementations/m15-variable-type-organism.js`의 `mount(el, opts)`를 호출한다. 최소 예:

```js
import { mount } from './assets/implementations/m15-variable-type-organism.js';
const handle = mount(document.querySelector('#target'), { intensity: 60 });
// 정리: handle.destroy();
```

## 17. 프로덕션 수준 구현 코드

구현 파일은 다음을 모두 포함한다: rAF 루프 정지(화면 밖·백그라운드 탭), 이벤트 리스너 해제(`destroy`), reduced-motion 분기, 시드 기반 난수, 품질 단계(`quality`). 전체 구현: `assets/implementations/m15-variable-type-organism.js`.

## 18. 모바일 및 저사양 대응

모바일·저사양: `quality: low`에서 입자/픽셀/노드 수를 0.35배로 줄이고, 60fps 미달 시 `fps`를 30으로 낮춘다. 화면 밖(IntersectionObserver)에서는 루프를 정지한다.

## 19. 접근성 및 reduced motion 대응

접근성: `reducedMotion: 'auto'`는 OS의 prefers-reduced-motion을 따른다. 그 경우 최종 상태를 즉시 표시하고 루프는 실행하지 않는다. 핵심 정보는 모션 없이도 읽을 수 있어야 한다.

실패 시 폴백: JavaScript가 실패하면 정적 최종 상태(HTML/CSS)만 남아야 한다. 콘텐츠 열람과 핵심 기능은 모션 없이 동작해야 한다.

## 20. 다른 모션과의 조합 규칙

조합: `references/motion-mixer.md`의 역할 규칙을 따른다. 같은 DOM 속성·루프·포인터를 두 모듈이 동시에 제어하지 않는다.

## 21. 금지 사항

가변 축 미지원 폰트에서 가짜 굵기, 호흡 주기 1초 미만 깜빡임

## 22. 결과 검증 기준

검증: 진행률 0%, 25%, 50%, 75%, 100% 프레임을 `scripts/capture-keyframes.mjs`로 캡처하고 시그니처 동작이 식별 가능한지 확인한다. 콘솔 에러 0건, 폭 375px에서 가로 스크롤 없음.

시그니처 확인: 단어나 문장이 호흡, 팽창, 수축, 분열하는 유기체처럼 움직인다.

## 23. 원본 출처 및 데이터 확인 상태

**미확인.** 가변 폰트 미포함. 원본 축 값 미확인.

원본 사이트(https://jang-go-motion-lab.pages.dev/)는 이 작업 환경의 네트워크 정책으로 접근이 차단되어 원본 프롬프트, 수치, 프레임을 수집하지 못했다. 본 문서의 값은 지시서 명세와 권장 기본값에서 가져왔다.
