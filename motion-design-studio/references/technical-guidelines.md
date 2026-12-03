# Technical Guidelines — 기술 구현 원칙

## 1. 스택 우선순위
1. 프로젝트의 기존 스택을 따른다 (React, Vue, Next.js 등).
2. 가장 가볍고 유지보수하기 쉬운 기술을 고른다.
3. CSS와 표준 브라우저 API로 충분하면 외부 라이브러리를 추가하지 않는다.

## 2. 기술 선택표
| 필요 | 1순위 | 필요 시 |
|---|---|---|
| 단순 전환·스태거 | CSS transition, Web Animations API | — |
| 스크롤 연동 | CSS scroll-driven animation | rAF + scroll 이벤트 |
| 벡터 드로우·모프 | SVG (path 점 보간) | — |
| 입자·노이즈·픽셀 | Canvas 2D | WebGL/GLSL (대량 입자) |
| 3D 카드·공간 | CSS 3D transform | Three.js, React Three Fiber |
| 오디오 반응 | Web Audio AnalyserNode | — |
| 상태 머신 캐릭터 | SVG + 직접 FSM | Rive (.riv 에셋 필요) |
| 페이지 전환 | View Transition API | clip-path 폴백 |
| 고급 스프링·타임라인 | 내장 springStep | Motion, GSAP (프로젝트에 이미 있을 때) |

## 3. 라이브러리 라이선스 확인 목록
- 이 스킬의 `assets/implementations/`는 외부 의존성 0개로 작성했다.
- 선택 의존성을 쓸 경우 설치 전에 라이선스를 확인한다: Three.js (MIT), GSAP (표준 라이선스는 상업 사용 조건 확인 필요), Motion (MIT), Rive 런타임 (라이선스 확인 필요).
- 원본 사이트의 코드·에셋 재배포 권한은 확인하지 못했다. 원본 코드를 복사하지 않고 독립 구현했다.
- 가변 폰트·이미지·음원은 사용자가 권리를 가진 파일만 쓴다.

## 4. 빌드와 로딩
- 모듈은 ES module (`import`)로 작동한다. 번들러 없이도 `<script type="module">`로 동작한다.
- 런타임에 원본 사이트에 접속하지 않는다.
- JavaScript가 실패해도 정적 최종 상태가 보여야 한다 (`performance-accessibility.md`).

## 5. 브라우저 지원
- 최신 Chrome, Edge, Safari, Firefox 기준.
- View Transition API, CSS scroll-driven animation은 미지원 시 폴백을 둔다.
- Web Audio는 사용자 제스처 이후에 시작한다 (자동 재생 정책).

## 6. 설치 예시
```bash
# 의존성 없음. 파일 복사만 한다.
cp -r motion-design-studio/assets/implementations ./src/motion/
```
```js
import { mount } from './src/motion/m01-kinetic-editorial.js';
const h = mount(document.querySelector('h1'), { intensity: 50 });
// 언마운트 시: h.destroy();
```
