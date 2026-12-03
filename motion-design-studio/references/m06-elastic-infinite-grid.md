# M06 · Elastic Infinite Grid  (탄성 무한 그리드)

> 모든 수치는 **권장 기본값**이다. 원본 수치는 확인되지 않았다 (원본 사이트 접근 차단). 사용자 지정값은 `assets/config-schema.json`으로 덮어쓴다.

## 1. 모션 ID 및 명칭

M06 — Elastic Infinite Grid (`elastic-infinite-grid`)

## 2. 디자인 철학

그리드 전체가 드래그에 반응해 늘어나고, 놓으면 스프링처럼 복원된다. 끝없는 목록이 물리적 재료가 된다.

## 3. 적용하기 적합한 상황

- 포트폴리오 갤러리
- 이미지 탐색 UI
- 상품 캐러셀

## 4. 적용하기 부적합한 상황

- 정확한 위치 이동이 필요한 데이터 표
- 키보드 전용 사용자만 있는 관리 화면

## 5. 필수 시그니처 동작

그리드 전체가 사용자 입력에 반응하여 변형된 후 탄성 있게 복원된다.

## 6. 시작 상태

정렬된 그리드, 속도 0

## 7. 중간 진행 상태

드래그 중 오프셋이 따라오고 가장자리에서 저항(overscroll resistance)

## 8. 종료 상태

릴리즈 후 스프링이 0으로 수렴, 모듈로 래핑으로 무한 루프

## 9. 장면별 타임라인

- 드래그 중 실시간 오프셋
- 릴리즈 시 모멘텀 감쇠 (약 1.2s)
- 정지 상태 복귀

## 10. 오브젝트별 애니메이션 속성

transform translate3d (x,y), scale(0.98–1.02)

## 11. Duration, delay, stagger

스프링 기반, 감쇠 시간 약 1.2s

## 12. Easing 및 spring parameters

spring stiffness 200, damping 20

## 13. 사용자 입력과 트리거

drag, pointer, touch, wheel

## 14. 기술 구현 방법

Pointer Events + springStep + modulo 래핑. 보이는 타일만 갱신.

## 15. 의존성 및 설치 방법

없음

설치: 기본적으로 외부 의존성이 없다. `assets/implementations/core.js`와 해당 모듈 파일 하나를 프로젝트에 복사하고 ES module로 import한다.

## 16. 최소 구현 코드

`assets/implementations/m06-elastic-infinite-grid.js`의 `mount(el, opts)`를 호출한다. 최소 예:

```js
import { mount } from './assets/implementations/m06-elastic-infinite-grid.js';
const handle = mount(document.querySelector('#target'), { intensity: 60 });
// 정리: handle.destroy();
```

## 17. 프로덕션 수준 구현 코드

구현 파일은 다음을 모두 포함한다: rAF 루프 정지(화면 밖·백그라운드 탭), 이벤트 리스너 해제(`destroy`), reduced-motion 분기, 시드 기반 난수, 품질 단계(`quality`). 전체 구현: `assets/implementations/m06-elastic-infinite-grid.js`.

## 18. 모바일 및 저사양 대응

모바일·저사양: `quality: low`에서 입자/픽셀/노드 수를 0.35배로 줄이고, 60fps 미달 시 `fps`를 30으로 낮춘다. 화면 밖(IntersectionObserver)에서는 루프를 정지한다.

## 19. 접근성 및 reduced motion 대응

접근성: `reducedMotion: 'auto'`는 OS의 prefers-reduced-motion을 따른다. 그 경우 최종 상태를 즉시 표시하고 루프는 실행하지 않는다. 핵심 정보는 모션 없이도 읽을 수 있어야 한다.

실패 시 폴백: JavaScript가 실패하면 정적 최종 상태(HTML/CSS)만 남아야 한다. 콘텐츠 열람과 핵심 기능은 모션 없이 동작해야 한다.

## 20. 다른 모션과의 조합 규칙

조합: `references/motion-mixer.md`의 역할 규칙을 따른다. 같은 DOM 속성·루프·포인터를 두 모듈이 동시에 제어하지 않는다.

## 21. 금지 사항

무한 DOM 증가 (타일 재사용 필수), 긴 관성 지속 4초 이상

## 22. 결과 검증 기준

검증: 진행률 0%, 25%, 50%, 75%, 100% 프레임을 `scripts/capture-keyframes.mjs`로 캡처하고 시그니처 동작이 식별 가능한지 확인한다. 콘솔 에러 0건, 폭 375px에서 가로 스크롤 없음.

시그니처 확인: 그리드 전체가 사용자 입력에 반응하여 변형된 후 탄성 있게 복원된다.

## 23. 원본 출처 및 데이터 확인 상태

**미확인.** 원본 그리드 수치 미확인. 명세 기반 구현.

원본 사이트(https://jang-go-motion-lab.pages.dev/)는 이 작업 환경의 네트워크 정책으로 접근이 차단되어 원본 프롬프트, 수치, 프레임을 수집하지 못했다. 본 문서의 값은 지시서 명세와 권장 기본값에서 가져왔다.
