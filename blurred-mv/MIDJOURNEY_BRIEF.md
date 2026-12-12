# Blurred 배경 Midjourney 생성 브리프 (에이전트용)

너는 Midjourney로 "Blurred" 리릭비디오 배경을 만든다. 사용자 본인의 Midjourney 계정으로 작업한다. 로그인 정보나 API 키를 만들거나 요청하지 마라. 로그인이 필요하면 멈추고 사용자에게 알린다.

## 0. 절대 규칙
- (2026-12-12 개정, GUIDELINES.md 우선) 살아 있는 사람 없음. 조각상과 조각된 인물은 허용하며 정면 얼굴 클로즈업은 쓰지 않습니다. 실크 없음. 글자 없음. 로고 없음.
- 비율 16:9 (`--ar 16:9`).
- 카메라는 계속 아주 천천히 전진한다(dolly forward). 좌우 회전, 급이동 없음.
- 움직임은 빛과 질감에서만 나온다.
- 미장센 고정값(모든 장면 공통):
  - 광원: 오른쪽 위에 따뜻한 빛 하나.
  - 앰버 점: 오른쪽 1/3 지점, 높이 45%. 작고 선명하게.
  - 가로 빛 띠: 높이 52%.
  - 왼쪽 1/3은 가능한 한 비워 둔다(가사 자리).
- 색: 블루그레이 모노톤 + 앰버 한 점. 필름 그레인 약하게.

## 1. 공통 머리말
high-fashion editorial abstract material study, cool blue-grey monochrome field, one warm amber bloom, soft diffused light, shallow depth of field, muted film grain, no people, no objects, no text

## 2. 키프레임 24장 (K0–K23)
각 키프레임 프롬프트 = 공통 머리말 + ", " + 아래 장면 설명 + " --ar 16:9"

| K | 시점 | 장면 설명 (미장센 고정값 포함) |
|---|---|---|
| K0 | 0:00.00 | near-black cold haze, only a faint far-away warm blur in the upper right |
| K1 | 0:13.40 | haze brightens to blue-grey, one tiny amber point at right third 45% height, left third empty |
| K2 | 0:20.80 | camera moves slightly forward, humid texture streaks entering from the left foreground |
| K3 | 0:29.10 | humid streaks cover nearly the whole lens, frame whitened, amber point only faintly visible |
| K4 | 0:36.30 | blur clears into glassy refraction, a cool silver diagonal sheen flowing from lower left toward the amber point |
| K5 | 0:40.00 | a thin vertical slit of clarity opens at the amber point, closer to the camera |
| K6 | 0:54.00 | after passing the slit: one horizontal light band at 52% height, dark above and below, fog starting to flow onto the band |
| K7 | 1:08.75 | fog fills the whole frame, grey, the band faint inside the fog |
| K8 | 1:15.95 | fog thins into dry grey texture, two soft lights at one-third and two-thirds of the width |
| K9 | 1:23.20 | the two lights move toward the centre, a dark vertical gap between them |
| K10 | 1:30.40 | the two lights almost touching, gap very thin, edges warming |
| K11 | 1:34.00 | the two lights merge, the whole frame turns amber |
| K12 | 1:37.83 | thin light veins growing outward from the centre into deep blue |
| K13 | 1:41.42 | the veins reach the frame edges |
| K14 | 1:45.02 | the veins align horizontally into three to five bands |
| K15 | 1:48.62 | the bands rotate into vertical stripes, left-right mirror symmetry, brightest and sharpest moment |
| K16 | 1:52.22 | vertical stripes denser, repeating in depth like a corridor |
| K17 | 1:55.82 | strobe peak: stripes overexposed to white |
| K18 | 1:59.42 | stripes stretched into long motion blur |
| K19 | 2:03.35 | blur scatters into particles on near-black deep blue, a small amber point reappears at right third 45% height |
| K20 | 2:18.65 | after a blackout, ivory rising from the bottom, amber point unchanged |
| K21 | 2:31.45 | ivory turning to an amber gradient, the 52% band stretching into several layers up and down |
| K22 | 2:45.90 | the bands separate vertically and the frame opens, the amber point growing |
| K23 | 3:00.00 | amber light fills the whole frame, fading toward very bright ivory |

## 3. 클립 23개 (클립 n = K(n-1) → K(n))
생성 방법: 시작 프레임 = K(n-1), 끝 프레임 = K(n). 움직임은 아래 문장을 따른다. 길이는 구간 길이에 맞춘다. 브레이크 클립(11–18)은 짧게 생성 후 `--fit stretch`로 맞춘다.

| # | 파일명 | 구간 | 시작→끝 | 움직임 |
|---|---|---|---|---|
| 1 | 00m00s000_intro.mp4 | 0:00–0:13.40 | K0→K1 | haze slowly brightening, camera slowly forward |
| 2 | 00m13s400_불빛이 번진 유리창.mp4 | 0:13.40–0:20.80 | K1→K2 | humid texture enters from the left, camera forward |
| 3 | 00m20s800_모른 척하기엔 늦었어.mp4 | 0:20.80–0:29.10 | K2→K3 | humid streaks sweep until the frame whitens |
| 4 | 00m29s100_아슬하게 좁혀지는 거리.mp4 | 0:29.10–0:36.30 | K3→K4 | whiteness clears into glassy refraction, sheen drifts toward the amber point |
| 5 | 00m36s300_감출수록 짙어지는 끌림.mp4 | 0:36.30–0:40.00 | K4→K5 | sheen converges, a slit opens at the amber point |
| 6 | 00m40s000_세상이 흐려질수록.mp4 | 0:40.00–0:54.00 | K5→K6 | slit passed, band forms at 52%, fog starts to flow |
| 7 | 00m54s000_interlude.mp4 | 0:54.00–1:08.75 | K6→K7 | fog floods the frame |
| 8 | 01m08s750_말은 아껴, 거린 좁혀.mp4 | 1:08.75–1:15.95 | K7→K8 | fog thins to grey texture, two lights appear at the thirds |
| 9 | 01m15s950_한 박자 늦춰, 두 눈을 맞춰.mp4 | 1:15.95–1:23.20 | K8→K9 | two lights travel toward the centre |
| 10 | 01m23s200_차갑게 굴어도 달아오른 공기.mp4 | 1:23.20–1:30.40 | K9→K10 | lights nearly touch, edges warm |
| 11 | 01m30s400_망설일수록 짙어지는 떨림.mp4 | 1:30.40–1:34.00 | K10→K11 | lights merge into an amber flood |
| 12 | 01m34s000_break-01.mp4 | 1:34.00–1:37.83 | K11→K12 | light veins grow outward from the centre |
| 13 | 01m37s830_break-02.mp4 | 1:37.83–1:41.42 | K12→K13 | veins spread to the edges |
| 14 | 01m41s420_break-03.mp4 | 1:41.42–1:45.02 | K13→K14 | veins align into horizontal bands |
| 15 | 01m45s020_break-04.mp4 | 1:45.02–1:48.62 | K14→K15 | bands rotate into vertical stripes, mirror |
| 16 | 01m48s620_break-05.mp4 | 1:48.62–1:52.22 | K15→K16 | stripes densify, repeat in depth |
| 17 | 01m52s220_break-06.mp4 | 1:52.22–1:55.82 | K16→K17 | strobe to overexposure |
| 18 | 01m55s820_break-07.mp4 | 1:55.82–1:59.42 | K17→K18 | motion-blur stretch |
| 19 | 01m59s420_break-08.mp4 | 1:59.42–2:03.35 | K18→K19 | blur scatters into particles, amber point reappears |
| 20 | 02m03s350_말없이 네가 다가와.mp4 | 2:03.35–2:18.65 | K19→K20 | blackout, ivory rises from the bottom |
| 21 | 02m18s650_아침이 오면 이 밤도.mp4 | 2:18.65–2:31.45 | K20→K21 | ivory turns to amber, band splits into layers |
| 22 | 02m31s450_세상이 흐려질수록.mp4 | 2:31.45–2:45.90 | K21→K22 | bands separate vertically, frame opens |
| 23 | 02m45s900_outro.mp4 | 2:45.90–3:00.00 | K22→K23 | amber fills the frame, fades toward ivory |

곡 끝 3:00.00은 추정값이다. 음원 길이로 맞춘다.

## 4. 저장과 보고
- 키프레임: `blurred-mv/keyframes/K00.png` … `K23.png`
- 클립: `blurred-mv/clips/` 에 위 파일명 그대로 저장. 같은 이름이 있으면 덮어쓰지 말고 `_v2`를 붙인다.
- 기록: `blurred-mv/clips/CLIPS_LOG.md`에 파일명, 길이, 시작·끝 키프레임, 실패·재생성 이유를 적는다.
- 사람이나 얼굴이 나온 결과는 버리고 다시 생성한다. 저장하지 않은 클립을 완료라고 보고하지 않는다.
- 프롬프트를 임의로 바꾸지 않는다. 바꿔야 하면 먼저 보고한다.
