# TALK BACK — 타이포 모션 테스트 (벌스 1, 1–4줄)

검정 배경 위 타이포 레이어만 렌더링한 1920×1080 테스트 영상. 실사 플레이트 위에는 스크린 블렌드로 합성한다.

- 결과: `renders/verse1.mp4` (곡 0:16.5–0:36.0, 19.5초, 30fps, 음원 포함)
- 장면 코드: `scenes/verse1.js`
- 폰트: `fonts/` (Black Han Sans, Playfair Display, Archivo — 모두 SIL OFL 1.1, 각 폴더의 LICENSE)

## 줄별 연출
| 줄 | 시작(곡 기준) | 연출 |
|---|---|---|
| 들어서자 바뀌는 공기 | 17.48 | 단어 마스크 상승(M01), "공기"에서 아지랑이 변위(M02), 끓어오르며 퇴장 |
| Everybody knows the routine | 22.6 | 세리프 이탤릭 + 확장형 크롬, "the routine" 아웃라인 반복 3회(박자마다) |
| But you don't even look my way | 26.96 | 오른쪽에서 모션 블러로 진입, LOOK MY WAY가 화면 안쪽으로 돌아섬, 휩 퇴장 |
| 그 무심한 눈빛이 신경 쓰여 | 30.1 | 마스크 상승, "신경 쓰여"에 RGB 분리 글리치(M04)가 잦아드는 떨림, 플래시 1회로 소거 |

## 타이밍 조정
시작 시각은 음정 추적과 박자(약 107.7 BPM, 1박 0.557초)로 **추정한 값**이다. 귀로 맞춘 뒤 `scenes/verse1.js`의 `CUES`만 고치고 다시 렌더링한다.

```bash
NODE_PATH=<playwright>/node_modules node ../motion-design-studio/scripts/render-video.mjs \
  --entry scenes/verse1.js --serve . --html stage.html --options '{"songOffset":16.5}' \
  --audio <TALK_BACK.mp3> --audio-start 16.5 --duration 19.5 --fps 30 --out renders/verse1.mp4
```
