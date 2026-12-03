# Quality Assurance

## 1. 자동 검증 (스크립트)
| 항목 | 명령 |
|---|---|
| 스킬 구조, frontmatter, 참조 경로, 모듈 파일 존재 | `python3 scripts/validate-skill.py` |
| JSON 설정 스키마와 프리셋 유효성 | `python3 scripts/validate-config.py assets/motion-presets.json` |
| JS 문법 | `node --check assets/implementations/*.js` (ES module은 `node --input-type=module --check < file`로 확인 가능) |
| 키프레임 캡처 (브라우저 필요) | `node scripts/capture-keyframes.mjs --module m01-kinetic-editorial` |

## 2. 시각 검증
- 진행률 0%, 25%, 50%, 75%, 100% 프레임을 캡처한다.
- 원본 프레임이 없으면 "명세 충족도" 기준으로 평가하고 원본 재현도는 평가하지 않았다고 기록한다.
- 정지 화면으로 판단하기 어려운 모션(스크롤, 루프, 오디오)은 프레임 시퀀스를 추가로 확인한다.

## 3. 10점 평가표
| 항목 | 배점 |
|---|---|
| 시그니처 동작 구현 | 3 |
| 움직임과 타이밍 | 2 |
| 시각적 완성도 | 2 |
| 기술적 안정성 | 2 |
| 반응형 및 접근성 | 1 |

8점 미만 항목은 원인을 적고 수정 후 재채점한다. 원본을 확인하지 못했다면 항목 이름 옆에 "명세 충족도"로 표기한다.

## 4. 실제 사용 시나리오 (최소 8개)
1. 기존 기업 웹사이트에 미세한 모션 추가 (Subtle, INJECT)
2. 스크롤 기반 시네마틱 브랜드 랜딩 (M05 + M20, Cinematic)
3. 3D 카드와 홀로그램 포트폴리오 (M10 + M07)
4. 파티클 브랜드 로고 인트로 (M03)
5. 실제 오디오 기반 EDM 비주얼라이저 (M18 + M13, 오디오 소스 필요)
6. 9:16 키네틱 타이포그래피 (M01, 안전 영역 적용)
7. 모바일 + reduced motion (M01, M10)
8. 3개 모듈 조합 (Audio Cybernetic 프리셋)

각 시나리오는 실행한 경우에만 "통과"로 기록한다. 실행하지 못한 항목은 "미실행"으로 기록한다.

## 5. 보고 형식
- 실행한 검증, 결과, 실패 원인, 실행하지 못한 검증을 구분해서 쓴다.
- 실행하지 않은 테스트를 성공으로 기록하지 않는다.
