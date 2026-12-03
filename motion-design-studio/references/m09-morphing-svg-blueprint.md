# M09 · Morphing SVG Blueprint  (SVG 설계도 변형 모션)

> 모든 수치는 **권장 기본값**이다. 원본 수치는 확인되지 않았다 (원본 사이트 접근 차단). 사용자 지정값은 `assets/config-schema.json`으로 덮어쓴다.

## 1. 모션 ID 및 명칭

M09 — Morphing SVG Blueprint (`morphing-svg-blueprint`)

## 2. 디자인 철학

같은 벡터 요소가 로고에서 설계 도면, 다시 인터페이스로 연속 변형된다. 치수선과 주석이 구조의 근거를 보여준다.

## 3. 적용하기 적합한 상황

- 기술 제품 소개
- 로고→다이어그램 전환
- 엔지니어링 포트폴리오

## 4. 적용하기 부적합한 상황

- 정보가 없는 장식용 도면
- 대량의 path를 가진 복잡 SVG (성능)

## 5. 필수 시그니처 동작

동일한 벡터 요소가 서로 다른 의미를 가진 구조로 연속적으로 변형된다.

## 6. 시작 상태

로고 path 정상 상태, stroke-dashoffset=0

## 7. 중간 진행 상태

path 점 수를 맞춘 뒤 점 좌표 보간 (morph), 치수선 드로우

## 8. 종료 상태

도면 구조 정착, 주석 텍스트 페이드인

## 9. 장면별 타임라인

- 0–0.6s 로고 외곽선 드로우
- 0.6–1.8s 점 보간 morph
- 1.8–2.4s 치수선·주석 드로우

## 10. 오브젝트별 애니메이션 속성

d (path 점 보간), stroke-dashoffset, opacity

## 11. Duration, delay, stagger

duration 2.4s, stagger 치수선 0.08s

## 12. Easing 및 spring parameters

inOutCubic

## 13. 사용자 입력과 트리거

load, scroll, click(단계 전환)

## 14. 기술 구현 방법

SVG path 점 샘플링 후 좌표 보간. 점 수 불일치 시 리샘플링.

## 15. 의존성 및 설치 방법

없음

설치: 기본적으로 외부 의존성이 없다. `assets/implementations/core.js`와 해당 모듈 파일 하나를 프로젝트에 복사하고 ES module로 import한다.

## 16. 최소 구현 코드

`assets/implementations/m09-morphing-svg-blueprint.js`의 `mount(el, opts)`를 호출한다. 최소 예:

```js
import { mount } from './assets/implementations/m09-morphing-svg-blueprint.js';
const handle = mount(document.querySelector('#target'), { intensity: 60 });
// 정리: handle.destroy();
```

## 17. 프로덕션 수준 구현 코드

구현 파일은 다음을 모두 포함한다: rAF 루프 정지(화면 밖·백그라운드 탭), 이벤트 리스너 해제(`destroy`), reduced-motion 분기, 시드 기반 난수, 품질 단계(`quality`). 전체 구현: `assets/implementations/m09-morphing-svg-blueprint.js`.

## 18. 모바일 및 저사양 대응

모바일·저사양: `quality: low`에서 입자/픽셀/노드 수를 0.35배로 줄이고, 60fps 미달 시 `fps`를 30으로 낮춘다. 화면 밖(IntersectionObserver)에서는 루프를 정지한다.

## 19. 접근성 및 reduced motion 대응

접근성: `reducedMotion: 'auto'`는 OS의 prefers-reduced-motion을 따른다. 그 경우 최종 상태를 즉시 표시하고 루프는 실행하지 않는다. 핵심 정보는 모션 없이도 읽을 수 있어야 한다.

실패 시 폴백: JavaScript가 실패하면 정적 최종 상태(HTML/CSS)만 남아야 한다. 콘텐츠 열람과 핵심 기능은 모션 없이 동작해야 한다.

## 20. 다른 모션과의 조합 규칙

조합: `references/motion-mixer.md`의 역할 규칙을 따른다. 같은 DOM 속성·루프·포인터를 두 모듈이 동시에 제어하지 않는다.

## 21. 금지 사항

점 수가 다른 path를 그대로 보간 (튐 현상), 치수 수치를 실제 제품 스펙처럼 기재

## 22. 결과 검증 기준

검증: 진행률 0%, 25%, 50%, 75%, 100% 프레임을 `scripts/capture-keyframes.mjs`로 캡처하고 시그니처 동작이 식별 가능한지 확인한다. 콘솔 에러 0건, 폭 375px에서 가로 스크롤 없음.

시그니처 확인: 동일한 벡터 요소가 서로 다른 의미를 가진 구조로 연속적으로 변형된다.

## 23. 원본 출처 및 데이터 확인 상태

**미확인.** 원본 path 데이터 미확인. 명세 기반 구현.

원본 사이트(https://jang-go-motion-lab.pages.dev/)는 이 작업 환경의 네트워크 정책으로 접근이 차단되어 원본 프롬프트, 수치, 프레임을 수집하지 못했다. 본 문서의 값은 지시서 명세와 권장 기본값에서 가져왔다.
