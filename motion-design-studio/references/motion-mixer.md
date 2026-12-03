# Motion Mixer — 복합 스타일 엔진

2–4개 모듈을 하나의 일관된 결과물로 결합한다. 무작위로 섞지 않는다. 모든 효과를 동시에 재생하지 않는다.

## 1. 여섯 가지 역할 (역할당 주도 모듈 1개)
| 역할 | 담당 | 예 |
|---|---|---|
| Structure | 화면 구조와 레이아웃 | M17, M10 |
| Typography | 서체와 타이포그래피 | M01, M15 |
| Motion | 핵심 움직임과 타임라인 | M05, M01 |
| Material | 재질과 표면 효과 | M02, M07, M12 |
| Color | 색상 체계 | M17 (모노크롬), M07 (홀로그램 팔레트) |
| Interaction | 사용자 입력과 반응 | M16, M19, M06 |

한 모듈이 여러 역할을 맡을 수 있지만, 같은 역할을 두 모듈이 맡으면 안 된다.

## 2. 충돌 관리 규칙
- **DOM 속성**: 한 요소의 `transform`은 한 모듈만 쓴다. 두 모듈이 필요하면 바깥 wrapper(위치)와 안쪽 element(효과)로 레이어를 나눈다.
- **카메라/스크롤**: 스크롤 리스너는 M05 또는 한 곳에서만 등록한다. 다른 모듈은 진행률 값을 받아 쓴다.
- **포인터**: 같은 요소에 포인터 추적 모듈을 둘 이상 붙이지 않는다. 우선순위는 Interaction 역할 모듈.
- **렌더링 루프**: 캔버스 모듈은 하나의 rAF 루프를 공유하거나, 같은 화면에서 캔버스 두 개를 동시에 돌리지 않는다.
- **필터**: `filter: url(#...)`(M02, M12)은 같은 요소에 중첩하지 않는다.
- **View Transition**: M20은 페이지 전환 중에만 쓰고, 다른 전환 모듈과 같은 순간에 실행하지 않는다.

## 3. 프리셋 (신규 조합)
`assets/mixer-presets.json`에 정의. 요약:

| 프리셋 | 모듈 | 주도 역할 |
|---|---|---|
| Editorial Glass | M01 + M02 | Typography M01, Material M02 |
| Cyber Broadcast | M04 + M11 + M13 | Motion M04, Material M11, Interaction M13 |
| Living Typography | M01 + M15 | Typography M15, Motion M01 |
| Luxury Spatial | M07 + M10 + M20 | Material M07, Structure M10, Motion M20 |
| Organic Digital | M08 + M12 | Material M12, Color/Motion M08 |
| Architectural Cinema | M05 + M17 + M20 | Structure M17, Motion M05, Motion(전환) M20 |
| Technical Intelligence | M09 + M13 | Structure M09, Interaction M13 |
| Audio Cybernetic | M03 + M13 + M18 | Motion M18, Material M03, Interaction M13 |
| Analog Editorial | M01 + M14 | Typography M01, Motion M14 |
| Interactive Character | M10 + M19 | Interaction M19, Structure M10 |

## 4. 원본 추천 조합
원본 사이트의 추천 조합은 접근 차단으로 확인하지 못했다. 위 10개는 명세로 주어진 신규 프리셋이며, 원본 추천과 같다고 주장하지 않는다.

## 5. 검증
- 조합 후에도 시그니처 동작 2개 이상이 동시에 주인공이 되지 않는다.
- 스크롤·포인터 이벤트 리스너 수를 확인한다 (중복 등록 0).
- 조합 결과를 `quality-assurance.md`의 체크리스트로 채점한다.
