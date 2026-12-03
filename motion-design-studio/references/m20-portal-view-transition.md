# M20 · Portal View Transition  (포털 뷰 전환)

> 모든 수치는 **권장 기본값**이다. 원본 수치는 확인되지 않았다 (원본 사이트 접근 차단). 사용자 지정값은 `assets/config-schema.json`으로 덮어쓴다.

## 1. 모션 ID 및 명칭

M20 — Portal View Transition (`portal-view-transition`)

## 2. 디자인 철학

기존 화면 속 특정 영역이 다음 화면으로 열리는 통로가 된다. 전환이 화면 사이의 물리적 연결로 느껴진다.

## 3. 적용하기 적합한 상황

- 카드→상세 페이지 전환
- 랜딩→섹션 진입
- 갤러리 확대

## 4. 적용하기 부적합한 상황

- 브라우저 뒤로가기 흐름이 복잡한 앱
- 전환 중 폼 입력이 필요한 화면

## 5. 필수 시그니처 동작

기존 화면의 특정 요소가 다음 화면으로 연결되는 물리적인 통로처럼 작동한다.

## 6. 시작 상태

원본 화면, 포털 영역 clip 전체

## 7. 중간 진행 상태

clip-path circle 확장 또는 View Transition 공유 요소 이동

## 8. 종료 상태

새 화면 전면 노출, 포털 해제

## 9. 장면별 타임라인

- 0–0.6s 포털 확장
- 0.6–0.9s 콘텐츠 교체
- 0.9s 완료

## 10. 오브젝트별 애니메이션 속성

clip-path circle, view-transition-name, opacity

## 11. Duration, delay, stagger

전환 0.9s

## 12. Easing 및 spring parameters

outExpo

## 13. 사용자 입력과 트리거

click, keyboard(Enter), navigation

## 14. 기술 구현 방법

View Transition API (document.startViewTransition). 미지원 시 clip-path 폴백.

## 15. 의존성 및 설치 방법

없음 (브라우저 View Transition API, 미지원 시 폴백)

설치: 기본적으로 외부 의존성이 없다. `assets/implementations/core.js`와 해당 모듈 파일 하나를 프로젝트에 복사하고 ES module로 import한다.

## 16. 최소 구현 코드

`assets/implementations/m20-portal-view-transition.js`의 `mount(el, opts)`를 호출한다. 최소 예:

```js
import { mount } from './assets/implementations/m20-portal-view-transition.js';
const handle = mount(document.querySelector('#target'), { intensity: 60 });
// 정리: handle.destroy();
```

## 17. 프로덕션 수준 구현 코드

구현 파일은 다음을 모두 포함한다: rAF 루프 정지(화면 밖·백그라운드 탭), 이벤트 리스너 해제(`destroy`), reduced-motion 분기, 시드 기반 난수, 품질 단계(`quality`). 전체 구현: `assets/implementations/m20-portal-view-transition.js`.

## 18. 모바일 및 저사양 대응

모바일·저사양: `quality: low`에서 입자/픽셀/노드 수를 0.35배로 줄이고, 60fps 미달 시 `fps`를 30으로 낮춘다. 화면 밖(IntersectionObserver)에서는 루프를 정지한다.

## 19. 접근성 및 reduced motion 대응

접근성: `reducedMotion: 'auto'`는 OS의 prefers-reduced-motion을 따른다. 그 경우 최종 상태를 즉시 표시하고 루프는 실행하지 않는다. 핵심 정보는 모션 없이도 읽을 수 있어야 한다.

실패 시 폴백: JavaScript가 실패하면 정적 최종 상태(HTML/CSS)만 남아야 한다. 콘텐츠 열람과 핵심 기능은 모션 없이 동작해야 한다.

## 20. 다른 모션과의 조합 규칙

조합: `references/motion-mixer.md`의 역할 규칙을 따른다. 같은 DOM 속성·루프·포인터를 두 모듈이 동시에 제어하지 않는다.

## 21. 금지 사항

전환 중 스크롤 위치 손실, 모든 요소에 view-transition-name 부여

## 22. 결과 검증 기준

검증: 진행률 0%, 25%, 50%, 75%, 100% 프레임을 `scripts/capture-keyframes.mjs`로 캡처하고 시그니처 동작이 식별 가능한지 확인한다. 콘솔 에러 0건, 폭 375px에서 가로 스크롤 없음.

시그니처 확인: 기존 화면의 특정 요소가 다음 화면으로 연결되는 물리적인 통로처럼 작동한다.

## 23. 원본 출처 및 데이터 확인 상태

**미확인.** 원본 전환 파라미터 미확인. 명세 기반 구현.

원본 사이트(https://jang-go-motion-lab.pages.dev/)는 이 작업 환경의 네트워크 정책으로 접근이 차단되어 원본 프롬프트, 수치, 프레임을 수집하지 못했다. 본 문서의 값은 지시서 명세와 권장 기본값에서 가져왔다.
