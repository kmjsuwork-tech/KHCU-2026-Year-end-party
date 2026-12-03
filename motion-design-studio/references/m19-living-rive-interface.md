# M19 · Living Rive Interface  (살아 있는 상태 기반 인터페이스)

> 모든 수치는 **권장 기본값**이다. 원본 수치는 확인되지 않았다 (원본 사이트 접근 차단). 사용자 지정값은 `assets/config-schema.json`으로 덮어쓴다.

## 1. 모션 ID 및 명칭

M19 — Living Rive Interface (`living-rive-interface`)

## 2. 디자인 철학

캐릭터나 오브젝트가 사용자 행동에 따라 명확하고 일관된 상태 변화를 보여준다. 상태 머신이 움직임의 언어다.

## 3. 적용하기 적합한 상황

- 온보딩 마스코트
- 상태 피드백 아이콘
- 게임형 UI

## 4. 적용하기 부적합한 상황

- 상태 의미가 중요한 금융·의료 화면
- 상시 idle 애니메이션이 방해되는 화면

## 5. 필수 시그니처 동작

캐릭터나 오브젝트가 사용자 행동에 따라 명확하고 일관된 상태 변화를 나타낸다.

## 6. 시작 상태

idle 상태

## 7. 중간 진행 상태

pointer/press/success 이벤트에 따라 상태 전이, 전이별 애니메이션

## 8. 종료 상태

목표 상태 정착 또는 idle 복귀

## 9. 장면별 타임라인

- idle 루프 (느린 호흡)
- hover → attentive (0.3s)
- press → pressed (0.15s)
- success → celebrate (0.8s) → idle

## 10. 오브젝트별 애니메이션 속성

SVG 경로 변형, 눈 위치 (pointer tracking), 색상 상태 변수

## 11. Duration, delay, stagger

상태 전이 0.15–0.8s

## 12. Easing 및 spring parameters

outCubic / 상태별 커스텀

## 13. 사용자 입력과 트리거

pointer, hover, click, state(외부 이벤트)

## 14. 기술 구현 방법

SVG + 유한 상태 머신(FSM) 직접 구현. Rive 런타임(.riv) 사용 가능 환경에서는 Rive 에셋으로 대체 가능.

## 15. 의존성 및 설치 방법

없음 (SVG/Canvas FSM). .riv 사용 시 @rive-app/canvas (선택)

설치: 기본적으로 외부 의존성이 없다. `assets/implementations/core.js`와 해당 모듈 파일 하나를 프로젝트에 복사하고 ES module로 import한다.

## 16. 최소 구현 코드

`assets/implementations/m19-living-rive-interface.js`의 `mount(el, opts)`를 호출한다. 최소 예:

```js
import { mount } from './assets/implementations/m19-living-rive-interface.js';
const handle = mount(document.querySelector('#target'), { intensity: 60 });
// 정리: handle.destroy();
```

## 17. 프로덕션 수준 구현 코드

구현 파일은 다음을 모두 포함한다: rAF 루프 정지(화면 밖·백그라운드 탭), 이벤트 리스너 해제(`destroy`), reduced-motion 분기, 시드 기반 난수, 품질 단계(`quality`). 전체 구현: `assets/implementations/m19-living-rive-interface.js`.

## 18. 모바일 및 저사양 대응

모바일·저사양: `quality: low`에서 입자/픽셀/노드 수를 0.35배로 줄이고, 60fps 미달 시 `fps`를 30으로 낮춘다. 화면 밖(IntersectionObserver)에서는 루프를 정지한다.

## 19. 접근성 및 reduced motion 대응

접근성: `reducedMotion: 'auto'`는 OS의 prefers-reduced-motion을 따른다. 그 경우 최종 상태를 즉시 표시하고 루프는 실행하지 않는다. 핵심 정보는 모션 없이도 읽을 수 있어야 한다.

실패 시 폴백: JavaScript가 실패하면 정적 최종 상태(HTML/CSS)만 남아야 한다. 콘텐츠 열람과 핵심 기능은 모션 없이 동작해야 한다.

## 20. 다른 모션과의 조합 규칙

조합: `references/motion-mixer.md`의 역할 규칙을 따른다. 같은 DOM 속성·루프·포인터를 두 모듈이 동시에 제어하지 않는다.

## 21. 금지 사항

상태 의미 없는 장식 idle, 전이 중 입력 무시 없이 잠금

## 22. 결과 검증 기준

검증: 진행률 0%, 25%, 50%, 75%, 100% 프레임을 `scripts/capture-keyframes.mjs`로 캡처하고 시그니처 동작이 식별 가능한지 확인한다. 콘솔 에러 0건, 폭 375px에서 가로 스크롤 없음.

시그니처 확인: 캐릭터나 오브젝트가 사용자 행동에 따라 명확하고 일관된 상태 변화를 나타낸다.

## 23. 원본 출처 및 데이터 확인 상태

**미확인.** .riv 에셋 미확인. 본 구현은 SVG FSM으로 대체 (차이 명시).

원본 사이트(https://jang-go-motion-lab.pages.dev/)는 이 작업 환경의 네트워크 정책으로 접근이 차단되어 원본 프롬프트, 수치, 프레임을 수집하지 못했다. 본 문서의 값은 지시서 명세와 권장 기본값에서 가져왔다.
