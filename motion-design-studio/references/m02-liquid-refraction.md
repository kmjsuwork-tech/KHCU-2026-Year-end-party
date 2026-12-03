# M02 · Liquid Refraction  (액체·유리 광학 굴절 모션)

> 모든 수치는 **권장 기본값**이다. 원본 수치는 확인되지 않았다 (원본 사이트 접근 차단). 사용자 지정값은 `assets/config-schema.json`으로 덮어쓴다.

## 1. 모션 ID 및 명칭

M02 — Liquid Refraction (`liquid-refraction`)

## 2. 디자인 철학

배경 이미지와 텍스트가 움직이는 액체 표면을 통과하며 실제 광학 굴절처럼 변형된다.

## 3. 적용하기 적합한 상황

- 제품 히어로 이미지
- 유리·음료·화장품 브랜드
- 포인터 반응 배경

## 4. 적용하기 부적합한 상황

- 저사양 모바일 전면 적용
- 텍스트가 많은 본문 영역
- WebGL 미지원 환경의 필수 콘텐츠

## 5. 필수 시그니처 동작

움직이는 액체 표면에 의해 배경 콘텐츠가 실제 광학적 굴절처럼 변형된다.

## 6. 시작 상태

원본 이미지가 정상 상태, 변위 맵 scale=0

## 7. 중간 진행 상태

feTurbulence baseFrequency가 포인터 속도에 따라 변하며 feDisplacementMap scale 증가

## 8. 종료 상태

스프링이 안정되며 scale이 감쇠, 이미지 원형 복귀

## 9. 장면별 타임라인

- 0.00s 정지 상태
- 0.00–1.60s 포인터 진입 시 변위 증가 (spring)
- 1.60s+ 유휴 시 느린 노이즈 드리프트 (loop)

## 10. 오브젝트별 애니메이션 속성

filter(feDisplacementMap scale), feTurbulence baseFrequency, backdrop 위치

## 11. Duration, delay, stagger

duration 1.6s / delay 0 / stagger 없음

## 12. Easing 및 spring parameters

spring stiffness 120, damping 18 권장

## 13. 사용자 입력과 트리거

pointer, hover, load

## 14. 기술 구현 방법

SVG filter(feTurbulence + feDisplacementMap) 기반. GLSL 필요 시 Three.js 셰이더로 대체 가능하나 기본 구현은 SVG 필터.

## 15. 의존성 및 설치 방법

없음 (SVG 필터). GLSL 사용 시 three (선택)

설치: 기본적으로 외부 의존성이 없다. `assets/implementations/core.js`와 해당 모듈 파일 하나를 프로젝트에 복사하고 ES module로 import한다.

## 16. 최소 구현 코드

`assets/implementations/m02-liquid-refraction.js`의 `mount(el, opts)`를 호출한다. 최소 예:

```js
import { mount } from './assets/implementations/m02-liquid-refraction.js';
const handle = mount(document.querySelector('#target'), { intensity: 60 });
// 정리: handle.destroy();
```

## 17. 프로덕션 수준 구현 코드

구현 파일은 다음을 모두 포함한다: rAF 루프 정지(화면 밖·백그라운드 탭), 이벤트 리스너 해제(`destroy`), reduced-motion 분기, 시드 기반 난수, 품질 단계(`quality`). 전체 구현: `assets/implementations/m02-liquid-refraction.js`.

## 18. 모바일 및 저사양 대응

모바일·저사양: `quality: low`에서 입자/픽셀/노드 수를 0.35배로 줄이고, 60fps 미달 시 `fps`를 30으로 낮춘다. 화면 밖(IntersectionObserver)에서는 루프를 정지한다.

## 19. 접근성 및 reduced motion 대응

접근성: `reducedMotion: 'auto'`는 OS의 prefers-reduced-motion을 따른다. 그 경우 최종 상태를 즉시 표시하고 루프는 실행하지 않는다. 핵심 정보는 모션 없이도 읽을 수 있어야 한다.

실패 시 폴백: JavaScript가 실패하면 정적 최종 상태(HTML/CSS)만 남아야 한다. 콘텐츠 열람과 핵심 기능은 모션 없이 동작해야 한다.

## 20. 다른 모션과의 조합 규칙

조합: `references/motion-mixer.md`의 역할 규칙을 따른다. 같은 DOM 속성·루프·포인터를 두 모듈이 동시에 제어하지 않는다.

## 21. 금지 사항

큰 영역에 scale 1000 이상, 텍스트 본문에 필터 적용, 상시 고주파 노이즈

## 22. 결과 검증 기준

검증: 진행률 0%, 25%, 50%, 75%, 100% 프레임을 `scripts/capture-keyframes.mjs`로 캡처하고 시그니처 동작이 식별 가능한지 확인한다. 콘솔 에러 0건, 폭 375px에서 가로 스크롤 없음.

시그니처 확인: 움직이는 액체 표면에 의해 배경 콘텐츠가 실제 광학적 굴절처럼 변형된다.

## 23. 원본 출처 및 데이터 확인 상태

**미확인.** 원본 셰이더 코드 미확인. 명세 기반 SVG 필터 구현.

원본 사이트(https://jang-go-motion-lab.pages.dev/)는 이 작업 환경의 네트워크 정책으로 접근이 차단되어 원본 프롬프트, 수치, 프레임을 수집하지 못했다. 본 문서의 값은 지시서 명세와 권장 기본값에서 가져왔다.
