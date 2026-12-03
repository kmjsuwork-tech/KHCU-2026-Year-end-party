# M12 · Gooey Metaball Interface  (점성 액체 메타볼 인터페이스)

> 모든 수치는 **권장 기본값**이다. 원본 수치는 확인되지 않았다 (원본 사이트 접근 차단). 사용자 지정값은 `assets/config-schema.json`으로 덮어쓴다.

## 1. 모션 ID 및 명칭

M12 — Gooey Metaball Interface (`gooey-metaball-interface`)

## 2. 디자인 철학

독립된 버튼과 메뉴가 점성 액체처럼 서로 달라붙고 떨어진다. 상태 전환이 물리적 결합으로 느껴진다.

## 3. 적용하기 적합한 상황

- 플로팅 메뉴
- 필터 칩 선택
- 액체 커서 효과

## 4. 적용하기 부적합한 상황

- 정확한 클릭 영역이 중요한 폼
- 반투명 필터 지원이 없는 환경

## 5. 필수 시그니처 동작

독립적인 오브젝트가 점성 액체처럼 자연스럽게 연결되어 하나의 형태가 된다.

## 6. 시작 상태

독립된 원형 블롭 여러 개, 간격 넓음

## 7. 중간 진행 상태

블롭이 가까워지며 SVG gooey 필터(blur + alpha threshold)로 병합

## 8. 종료 상태

하나의 블롭으로 결합, 선택 항목만 표시

## 9. 장면별 타임라인

- 0–0.3s 접근 (spring)
- 0.3–0.9s 병합 (gooey)
- 0.9s+ 정착

## 10. 오브젝트별 애니메이션 속성

circle cx/cy/r, filter stdDeviation, feColorMatrix alpha

## 11. Duration, delay, stagger

병합 0.6s

## 12. Easing 및 spring parameters

spring stiffness 180, damping 16

## 13. 사용자 입력과 트리거

hover, click, pointer(액체 커서)

## 14. 기술 구현 방법

SVG filter feGaussianBlur + feColorMatrix. Canvas metaball 대체 가능.

## 15. 의존성 및 설치 방법

없음

설치: 기본적으로 외부 의존성이 없다. `assets/implementations/core.js`와 해당 모듈 파일 하나를 프로젝트에 복사하고 ES module로 import한다.

## 16. 최소 구현 코드

`assets/implementations/m12-gooey-metaball-interface.js`의 `mount(el, opts)`를 호출한다. 최소 예:

```js
import { mount } from './assets/implementations/m12-gooey-metaball-interface.js';
const handle = mount(document.querySelector('#target'), { intensity: 60 });
// 정리: handle.destroy();
```

## 17. 프로덕션 수준 구현 코드

구현 파일은 다음을 모두 포함한다: rAF 루프 정지(화면 밖·백그라운드 탭), 이벤트 리스너 해제(`destroy`), reduced-motion 분기, 시드 기반 난수, 품질 단계(`quality`). 전체 구현: `assets/implementations/m12-gooey-metaball-interface.js`.

## 18. 모바일 및 저사양 대응

모바일·저사양: `quality: low`에서 입자/픽셀/노드 수를 0.35배로 줄이고, 60fps 미달 시 `fps`를 30으로 낮춘다. 화면 밖(IntersectionObserver)에서는 루프를 정지한다.

## 19. 접근성 및 reduced motion 대응

접근성: `reducedMotion: 'auto'`는 OS의 prefers-reduced-motion을 따른다. 그 경우 최종 상태를 즉시 표시하고 루프는 실행하지 않는다. 핵심 정보는 모션 없이도 읽을 수 있어야 한다.

실패 시 폴백: JavaScript가 실패하면 정적 최종 상태(HTML/CSS)만 남아야 한다. 콘텐츠 열람과 핵심 기능은 모션 없이 동작해야 한다.

## 20. 다른 모션과의 조합 규칙

조합: `references/motion-mixer.md`의 역할 규칙을 따른다. 같은 DOM 속성·루프·포인터를 두 모듈이 동시에 제어하지 않는다.

## 21. 금지 사항

필터를 전체 페이지에 적용 (성능), 클릭 영역 축소

## 22. 결과 검증 기준

검증: 진행률 0%, 25%, 50%, 75%, 100% 프레임을 `scripts/capture-keyframes.mjs`로 캡처하고 시그니처 동작이 식별 가능한지 확인한다. 콘솔 에러 0건, 폭 375px에서 가로 스크롤 없음.

시그니처 확인: 독립적인 오브젝트가 점성 액체처럼 자연스럽게 연결되어 하나의 형태가 된다.

## 23. 원본 출처 및 데이터 확인 상태

**미확인.** 원본 필터 값 미확인. 명세 기반 구현.

원본 사이트(https://jang-go-motion-lab.pages.dev/)는 이 작업 환경의 네트워크 정책으로 접근이 차단되어 원본 프롬프트, 수치, 프레임을 수집하지 못했다. 본 문서의 값은 지시서 명세와 권장 기본값에서 가져왔다.
