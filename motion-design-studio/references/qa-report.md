# QA Report — motion-design-studio (빌드 1)

## 1. 실행한 검증과 결과
| 검증 | 방법 | 결과 |
|---|---|---|
| 스킬 구조·frontmatter·참조 경로·23개 명세 항목 | `python3 scripts/validate-skill.py` | **통과** |
| JSON 설정 유효성, 범위·enum 검사 | `python3 scripts/validate-config.py assets/*.json` | **통과** (motion-presets 20개, mixer-presets 10개) |
| JS 문법 (core.js + 모듈 20개) | `node --check` (ES module 모드) | **통과** |
| 20개 모듈 실행 스모크 테스트 (375px, headless Chromium) | `node scripts/smoke-test-modules.mjs` | **20/20 통과** (mount 성공, 콘솔·페이지 에러 0, destroy 정상) |

스모크 테스트가 찾아 고친 결함:
- M11: 깨진 이미지를 `drawImage`에 넘겨 예외 발생 → `naturalWidth > 0` 가드 추가 후 통과.

## 2. 실행하지 못한 검증 (성공으로 기록하지 않음)
| 항목 | 이유 |
|---|---|
| 원본 사이트 조사 (DOM, JS 번들, 프롬프트, 레퍼런스 팩, 프레임 비교) | jang-go-motion-lab.pages.dev, tilnote.io 접근이 프록시 403 및 DNS 실패로 차단됨 |
| 진행률 0/25/50/75/100% 프레임 캡처와 시각 평가 | `scripts/capture-keyframes.mjs`를 작성했으나 이 환경에서 20개 전체를 실행해 검토하지 않음 |
| 10점 평가표 채점 | 시각 캡처 결과가 없어 채점 불가. 스모크 테스트는 채점 근거가 아님 |
| 8개 실제 사용 시나리오 | 미실행. 시나리오 목록만 `quality-assurance.md`에 있음 |
| 스킬 사용 vs 미사용 비교 | 미실행 |
| Skill Creator 평가 루프 (with/without skill 비교, 트리거 설명 최적화) | 미실행 |
| M18 실제 오디오 입력 | 오디오 소스가 없어 시뮬레이션 모드 경로만 실행 |
| M15 가변 폰트 축 | 가변 폰트 파일이 포함되지 않아 축 효과 미확인 (폴백 경로만 확인) |

## 3. 미완성 항목과 대체 방법
| 누락 | 대체 |
|---|---|
| 데모 갤러리 (실시간 미리보기, 타임라인 컨트롤, JSON 내보내기) | 미구현. 대신 `assets/templates/starter.html`과 모듈별 `mount()` 예제 제공. 갤러리는 스킬 필수 의존성이 아니므로 다음 빌드에서 추가 |
| 원본 레퍼런스 팩, 대표 프레임 이미지 | 미확보. `assets/reference-frames/` 폴더 없음 |
| `assets/implementations/`의 모듈별 프로덕션 등급 구현 | 최소·실행 가능 구현만 제공. 대형 프로젝트용 React 래퍼는 없음 |
| Rive `.riv` 런타임 | SVG 상태 머신으로 대체 (M19). 차이는 `m19-living-rive-interface.md`에 명시 |
| GLSL 셰이더 (M02) | SVG feTurbulence 필터로 대체. 셰이더 버전은 미구현 |
| 영상 렌더링 (MP4, WebM, GIF) | PNG sequence 캡처 스크립트만 제공. ffmpeg 인코딩은 사용자 환경에서 수행 |
| `references/`의 파일명 | 지시서 예시와 다소 다르다 (예: `m04-brutalist-glitch-broadcast.md`). 공식 규격 범위 내에서 조정 |

## 4. 의존성 및 라이선스
| 항목 | 의존성 | 라이선스 상태 |
|---|---|---|
| `assets/implementations/*.js` | 없음 (표준 브라우저 API만 사용) | 이 스킬의 작성물. 원본 코드 복사 없음 |
| `scripts/smoke-test-modules.mjs`, `scripts/capture-keyframes.mjs` | Playwright (개발 시에만 필요) | Playwright 라이선스 (Apache-2.0) 확인 필요 |
| 선택 의존성 | Three.js (MIT), GSAP, Motion (MIT), Rive 런타임 | 사용 전 각자 라이선스 확인 |
| 가변 폰트, 이미지, 음원 | 사용자 제공 | 사용자 권리 확인 필요 |

## 5. 재현 방법
```bash
python3 scripts/validate-skill.py
python3 scripts/validate-config.py assets/motion-presets.json assets/mixer-presets.json
NODE_PATH=<path-to-playwright>/node_modules node scripts/smoke-test-modules.mjs --chrome <chromium-path>
```

## 6. 결론
구조, 설정, 문법, 실행 가능성(mount/destroy)은 검증했다. 시각 품질, 원본 재현도, 사용 시나리오, 평가 점수는 검증하지 않았다. 결과물은 "명세 기반 빌드 1"이며 원본 재현 완료가 아니다.
