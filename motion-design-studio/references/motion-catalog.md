# Motion Catalog — 20개 모듈 인덱스

원본 사이트 조사 결과는 `references/source-manifest.md`를 본다. 아래 모든 파일은 명세 기반 구현이다.

| ID | 명칭 | 한국어 설명 | 구현 | 명세 |
|---|---|---|---|---|
| M01 | Kinetic Editorial | 대형 타이포그래피 편집 모션 | `assets/implementations/m01-kinetic-editorial.js` | `references/m01-kinetic-editorial.md` |
| M02 | Liquid Refraction | 액체·유리 광학 굴절 모션 | `assets/implementations/m02-liquid-refraction.js` | `references/m02-liquid-refraction.md` |
| M03 | Particle Constellation | 입자 군집 제너러티브 모션 | `assets/implementations/m03-particle-constellation.js` | `references/m03-particle-constellation.md` |
| M04 | Brutalist Glitch Broadcast | 브루탈리즘 방송 신호 글리치 | `assets/implementations/m04-brutalist-glitch-broadcast.js` | `references/m04-brutalist-glitch-broadcast.md` |
| M05 | Cinematic Spatial Scroll | 스크롤 연동 시네마틱 공간 이동 | `assets/implementations/m05-cinematic-spatial-scroll.js` | `references/m05-cinematic-spatial-scroll.md` |
| M06 | Elastic Infinite Grid | 탄성 무한 그리드 | `assets/implementations/m06-elastic-infinite-grid.js` | `references/m06-elastic-infinite-grid.md` |
| M07 | Holographic Lenticular | 홀로그램 렌티큘러 재질 | `assets/implementations/m07-holographic-lenticular.js` | `references/m07-holographic-lenticular.md` |
| M08 | Generative Flow Field | 제너러티브 흐름장 | `assets/implementations/m08-generative-flow-field.js` | `references/m08-generative-flow-field.md` |
| M09 | Morphing SVG Blueprint | SVG 설계도 변형 모션 | `assets/implementations/m09-morphing-svg-blueprint.js` | `references/m09-morphing-svg-blueprint.md` |
| M10 | Spatial Cards | 공간형 3D 카드 인터페이스 | `assets/implementations/m10-spatial-cards.js` | `references/m10-spatial-cards.md` |
| M11 | Pixel Dither Future | 픽셀 디더 미래주의 | `assets/implementations/m11-pixel-dither-future.js` | `references/m11-pixel-dither-future.md` |
| M12 | Gooey Metaball Interface | 점성 액체 메타볼 인터페이스 | `assets/implementations/m12-gooey-metaball-interface.js` | `references/m12-gooey-metaball-interface.md` |
| M13 | Neon Threads | 발광 실 네트워크 모션 | `assets/implementations/m13-neon-threads.js` | `references/m13-neon-threads.md` |
| M14 | Stop-motion Paper Collage | 스톱모션 종이 콜라주 | `assets/implementations/m14-stop-motion-paper-collage.js` | `references/m14-stop-motion-paper-collage.md` |
| M15 | Variable Type Organism | 가변 폰트 유기체 타이포그래피 | `assets/implementations/m15-variable-type-organism.js` | `references/m15-variable-type-organism.md` |
| M16 | Lens & Projection | 렌즈 투영 모션 | `assets/implementations/m16-lens-projection.js` | `references/m16-lens-projection.md` |
| M17 | Monolith Minimalism | 모노리스 미니멀 조형 모션 | `assets/implementations/m17-monolith-minimalism.js` | `references/m17-monolith-minimalism.md` |
| M18 | Audio Reactive Geometry | 오디오 반응 기하 모션 | `assets/implementations/m18-audio-reactive-geometry.js` | `references/m18-audio-reactive-geometry.md` |
| M19 | Living Rive Interface | 살아 있는 상태 기반 인터페이스 | `assets/implementations/m19-living-rive-interface.js` | `references/m19-living-rive-interface.md` |
| M20 | Portal View Transition | 포털 뷰 전환 | `assets/implementations/m20-portal-view-transition.js` | `references/m20-portal-view-transition.md` |

## 선택 규칙 (요약)
1. 사용자가 모션을 지정하면 그 모션을 쓴다 (`motion-director.md`).
2. 지정이 없으면 목적·콘텐츠·환경으로 후보 2–3개를 고르고 선택 이유를 한 줄로 밝힌다.
3. 여러 모듈이 필요하면 `motion-mixer.md`의 역할 분담을 따른다.
4. 기업·행정·대시보드는 Subtle/Refined 강도, 캠페인·아트는 Expressive 이상.
