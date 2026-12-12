# Blurred 배경 생성 지시 (Midjourney, 에이전트용)

> 기준: `blurred-mv/STORYBOARD.md` (motion-design-studio 세션 `BLURRED_KEYFRAMES.md`, 커밋 888d752). 이 파일과 기준 파일이 다르면 기준 파일을 따르고 보고하세요.

## 0. 작업 범위와 금지

- 키프레임 24장(K00–K23)을 만든 뒤, 클립 23개(00–22)를 체인으로 만듭니다.
- 사용자 본인의 Midjourney 계정으로만 작업합니다. 로그인이나 키를 만들거나 요청하지 마세요. 로그인이 필요하면 멈추고 보고합니다.
- (2026-12-12 개정, GUIDELINES.md 우선) 살아 있는 사람, 실크 천, 글자, 로고를 넣지 않습니다. 조각상과 조각된 인물은 허용합니다. 인트로의 "NØX Present"는 타이포 레이어에서 얹으니 배경에는 넣지 않습니다.
- 파일을 실제로 저장하지 못한 것은 완료로 보고하지 마세요.

## 1. 고정 구도 (모든 키프레임과 클립에 적용)

- 오른쪽 1/3, 높이 45%: 따뜻한 앰버 점 하나. 이 점은 0:00–3:00 내내 같은 자리에 있어야 합니다(막 경계에서 다시 나타나는 위치 포함).
- 높이 52%: 가로 빛 띠. 막 4와 6에서 쓰입니다.
- 왼쪽 1/3은 비워 둡니다. 가사가 올라갈 자리입니다.
- 카메라는 앞으로만, 천천히 움직입니다. 움직임은 빛과 재질에서만 나와야 합니다.

## 2. 공통 머리말

`high-fashion editorial abstract material study, cool blue-grey monochrome field, one warm amber bloom, soft diffused light, shallow depth of field, muted film grain, no people, no objects, no text`

## 3. 키프레임 프롬프트 (K00–K23)

저장: `blurred-mv/keyframes/K00.png` … `K23.png`. 비율 16:9. 프롬프트 = 공통 머리말 + ", " + 고정 구도 + ", " + 장면 + " --ar 16:9"

| 키프레임 | 장면 (영문) |
|---|---|
| K00 | near-black cold haze, only a faint distant light glow far back in the upper right |
| K01 | haze brightening to blue-grey, one very small amber dot at the right third, 45% height, left third empty |
| K02 | camera moved slightly forward, humid blurred streaks entering from the left foreground |
| K03 | humid streaks covering almost the whole lens, frame washed white, only the amber dot faintly visible |
| K04 | blur clearing into glassy refraction, a cool silver diagonal sheen running from lower left toward the amber dot |
| K05 | a thin vertical slit of clarity opening at the amber dot, very close to the lens |
| K06 | after passing through the slit: one horizontal light band at 52% height, darkness above and below, fog starting to flow onto the band |
| K07 | fog filling the whole frame, grey, the band faint inside the fog |
| K08 | fog clearing into dry grey grain, two lights starting at the one-third and two-thirds points |
| K09 | two lights moving toward the centre, a dark vertical gap between them |
| K10 | two lights nearly touching, the gap very thin, edges warming |
| K11 | two lights merged, the whole frame turning amber |
| K12 | thin light branches growing from the centre through amber, deep blue beneath |
| K13 | light branches reaching the frame edges |
| K14 | light branches aligned horizontally into three to five bands |
| K15 | bands rotated into vertical stripes with left-right mirror symmetry, brightest and sharpest |
| K16 | vertical stripes densifying and receding into depth like a corridor |
| K17 | strobe peak: stripes overexposed to white |
| K18 | stripes stretched into motion blur |
| K19 | blurred light scattering into particles on near-black deep blue, a small amber dot left at the right third |
| K20 | after darkness, ivory seeping in from below, amber dot unchanged |
| K21 | ivory turning to amber gradient, the 52% band stretched up and down into several layers |
| K22 | light bands pulled apart vertically, the frame opening, amber dot growing |
| K23 | amber light filling the whole frame, then very bright pale ivory (fade-out start) |

```
K00: high-fashion editorial abstract material study, cool blue-grey monochrome field, one warm amber bloom, soft diffused light, shallow depth of field, muted film grain, no people, no objects, no text, fixed composition: one warm amber light at the right third, 45% from top; horizontal light band at 52% from top; left third left open; camera moves forward only, slowly, near-black cold haze, only a faint distant light glow far back in the upper right --ar 16:9
K01: high-fashion editorial abstract material study, cool blue-grey monochrome field, one warm amber bloom, soft diffused light, shallow depth of field, muted film grain, no people, no objects, no text, fixed composition: one warm amber light at the right third, 45% from top; horizontal light band at 52% from top; left third left open; camera moves forward only, slowly, haze brightening to blue-grey, one very small amber dot at the right third, 45% height, left third empty --ar 16:9
K02: high-fashion editorial abstract material study, cool blue-grey monochrome field, one warm amber bloom, soft diffused light, shallow depth of field, muted film grain, no people, no objects, no text, fixed composition: one warm amber light at the right third, 45% from top; horizontal light band at 52% from top; left third left open; camera moves forward only, slowly, camera moved slightly forward, humid blurred streaks entering from the left foreground --ar 16:9
K03: high-fashion editorial abstract material study, cool blue-grey monochrome field, one warm amber bloom, soft diffused light, shallow depth of field, muted film grain, no people, no objects, no text, fixed composition: one warm amber light at the right third, 45% from top; horizontal light band at 52% from top; left third left open; camera moves forward only, slowly, humid streaks covering almost the whole lens, frame washed white, only the amber dot faintly visible --ar 16:9
K04: high-fashion editorial abstract material study, cool blue-grey monochrome field, one warm amber bloom, soft diffused light, shallow depth of field, muted film grain, no people, no objects, no text, fixed composition: one warm amber light at the right third, 45% from top; horizontal light band at 52% from top; left third left open; camera moves forward only, slowly, blur clearing into glassy refraction, a cool silver diagonal sheen running from lower left toward the amber dot --ar 16:9
K05: high-fashion editorial abstract material study, cool blue-grey monochrome field, one warm amber bloom, soft diffused light, shallow depth of field, muted film grain, no people, no objects, no text, fixed composition: one warm amber light at the right third, 45% from top; horizontal light band at 52% from top; left third left open; camera moves forward only, slowly, a thin vertical slit of clarity opening at the amber dot, very close to the lens --ar 16:9
K06: high-fashion editorial abstract material study, cool blue-grey monochrome field, one warm amber bloom, soft diffused light, shallow depth of field, muted film grain, no people, no objects, no text, fixed composition: one warm amber light at the right third, 45% from top; horizontal light band at 52% from top; left third left open; camera moves forward only, slowly, after passing through the slit: one horizontal light band at 52% height, darkness above and below, fog starting to flow onto the band --ar 16:9
K07: high-fashion editorial abstract material study, cool blue-grey monochrome field, one warm amber bloom, soft diffused light, shallow depth of field, muted film grain, no people, no objects, no text, fixed composition: one warm amber light at the right third, 45% from top; horizontal light band at 52% from top; left third left open; camera moves forward only, slowly, fog filling the whole frame, grey, the band faint inside the fog --ar 16:9
K08: high-fashion editorial abstract material study, cool blue-grey monochrome field, one warm amber bloom, soft diffused light, shallow depth of field, muted film grain, no people, no objects, no text, fixed composition: one warm amber light at the right third, 45% from top; horizontal light band at 52% from top; left third left open; camera moves forward only, slowly, fog clearing into dry grey grain, two lights starting at the one-third and two-thirds points --ar 16:9
K09: high-fashion editorial abstract material study, cool blue-grey monochrome field, one warm amber bloom, soft diffused light, shallow depth of field, muted film grain, no people, no objects, no text, fixed composition: one warm amber light at the right third, 45% from top; horizontal light band at 52% from top; left third left open; camera moves forward only, slowly, two lights moving toward the centre, a dark vertical gap between them --ar 16:9
K10: high-fashion editorial abstract material study, cool blue-grey monochrome field, one warm amber bloom, soft diffused light, shallow depth of field, muted film grain, no people, no objects, no text, fixed composition: one warm amber light at the right third, 45% from top; horizontal light band at 52% from top; left third left open; camera moves forward only, slowly, two lights nearly touching, the gap very thin, edges warming --ar 16:9
K11: high-fashion editorial abstract material study, cool blue-grey monochrome field, one warm amber bloom, soft diffused light, shallow depth of field, muted film grain, no people, no objects, no text, fixed composition: one warm amber light at the right third, 45% from top; horizontal light band at 52% from top; left third left open; camera moves forward only, slowly, two lights merged, the whole frame turning amber --ar 16:9
K12: high-fashion editorial abstract material study, cool blue-grey monochrome field, one warm amber bloom, soft diffused light, shallow depth of field, muted film grain, no people, no objects, no text, fixed composition: one warm amber light at the right third, 45% from top; horizontal light band at 52% from top; left third left open; camera moves forward only, slowly, thin light branches growing from the centre through amber, deep blue beneath --ar 16:9
K13: high-fashion editorial abstract material study, cool blue-grey monochrome field, one warm amber bloom, soft diffused light, shallow depth of field, muted film grain, no people, no objects, no text, fixed composition: one warm amber light at the right third, 45% from top; horizontal light band at 52% from top; left third left open; camera moves forward only, slowly, light branches reaching the frame edges --ar 16:9
K14: high-fashion editorial abstract material study, cool blue-grey monochrome field, one warm amber bloom, soft diffused light, shallow depth of field, muted film grain, no people, no objects, no text, fixed composition: one warm amber light at the right third, 45% from top; horizontal light band at 52% from top; left third left open; camera moves forward only, slowly, light branches aligned horizontally into three to five bands --ar 16:9
K15: high-fashion editorial abstract material study, cool blue-grey monochrome field, one warm amber bloom, soft diffused light, shallow depth of field, muted film grain, no people, no objects, no text, fixed composition: one warm amber light at the right third, 45% from top; horizontal light band at 52% from top; left third left open; camera moves forward only, slowly, bands rotated into vertical stripes with left-right mirror symmetry, brightest and sharpest --ar 16:9
K16: high-fashion editorial abstract material study, cool blue-grey monochrome field, one warm amber bloom, soft diffused light, shallow depth of field, muted film grain, no people, no objects, no text, fixed composition: one warm amber light at the right third, 45% from top; horizontal light band at 52% from top; left third left open; camera moves forward only, slowly, vertical stripes densifying and receding into depth like a corridor --ar 16:9
K17: high-fashion editorial abstract material study, cool blue-grey monochrome field, one warm amber bloom, soft diffused light, shallow depth of field, muted film grain, no people, no objects, no text, fixed composition: one warm amber light at the right third, 45% from top; horizontal light band at 52% from top; left third left open; camera moves forward only, slowly, strobe peak: stripes overexposed to white --ar 16:9
K18: high-fashion editorial abstract material study, cool blue-grey monochrome field, one warm amber bloom, soft diffused light, shallow depth of field, muted film grain, no people, no objects, no text, fixed composition: one warm amber light at the right third, 45% from top; horizontal light band at 52% from top; left third left open; camera moves forward only, slowly, stripes stretched into motion blur --ar 16:9
K19: high-fashion editorial abstract material study, cool blue-grey monochrome field, one warm amber bloom, soft diffused light, shallow depth of field, muted film grain, no people, no objects, no text, fixed composition: one warm amber light at the right third, 45% from top; horizontal light band at 52% from top; left third left open; camera moves forward only, slowly, blurred light scattering into particles on near-black deep blue, a small amber dot left at the right third --ar 16:9
K20: high-fashion editorial abstract material study, cool blue-grey monochrome field, one warm amber bloom, soft diffused light, shallow depth of field, muted film grain, no people, no objects, no text, fixed composition: one warm amber light at the right third, 45% from top; horizontal light band at 52% from top; left third left open; camera moves forward only, slowly, after darkness, ivory seeping in from below, amber dot unchanged --ar 16:9
K21: high-fashion editorial abstract material study, cool blue-grey monochrome field, one warm amber bloom, soft diffused light, shallow depth of field, muted film grain, no people, no objects, no text, fixed composition: one warm amber light at the right third, 45% from top; horizontal light band at 52% from top; left third left open; camera moves forward only, slowly, ivory turning to amber gradient, the 52% band stretched up and down into several layers --ar 16:9
K22: high-fashion editorial abstract material study, cool blue-grey monochrome field, one warm amber bloom, soft diffused light, shallow depth of field, muted film grain, no people, no objects, no text, fixed composition: one warm amber light at the right third, 45% from top; horizontal light band at 52% from top; left third left open; camera moves forward only, slowly, light bands pulled apart vertically, the frame opening, amber dot growing --ar 16:9
K23: high-fashion editorial abstract material study, cool blue-grey monochrome field, one warm amber bloom, soft diffused light, shallow depth of field, muted film grain, no people, no objects, no text, fixed composition: one warm amber light at the right third, 45% from top; horizontal light band at 52% from top; left third left open; camera moves forward only, slowly, amber light filling the whole frame, then very bright pale ivory (fade-out start) --ar 16:9
```

## 4. 클립 체인 (23개)

규칙: 클립 NN은 시작 프레임 K(NN), 끝 프레임 K(NN+1)을 넣어 만듭니다. 시작과 끝이 지정되지 않으면 만들지 말고 보고하세요. 길이는 구간 길이에 맞추고, 짧으면 5초로 만들어 `--fit stretch`로 맞춥니다(브레이크 클립 11–18, 약 3.6초).

| NN | 파일명 (저장 위치 `blurred-mv/clips/`) | 시작 → 끝 | 모션 문장 |
|---|---|---|---|
| 00 | 00m00s000_intro.mp4 | K00 → K01 | haze slowly breathing, distant light blooming and smearing |
| 01 | 00m13s400_불빛이 번진 유리창.mp4 | K01 → K02 | halo bloom drifting, light smearing then settling into one soft edge |
| 02 | 00m20s800_모른 척하기엔 늦었어.mp4 | K02 → K03 | humid streaks sweeping in until the frame washes white |
| 03 | 00m29s100_아슬하게 좁혀지는 거리.mp4 | K03 → K04 | white dissolving into glass refraction, cool silver sheen moving toward the amber dot |
| 04 | 00m36s300_감출수록 짙어지는 끌림.mp4 | K04 → K05 | sheen converging on the amber dot, a thin vertical slit opening, camera pushing in |
| 05 | 00m40s000_세상이 흐려질수록.mp4 | K05 → K06 | through the slit, the frame resolving into one horizontal band at 52%, fog starting to flow in |
| 06 | 00m54s000_interlude.mp4 | K06 → K07 | fog flooding over the band until the frame is full grey |
| 07 | 01m08s750_말은 아껴, 거린 좁혀.mp4 | K07 → K08 | fog clearing to dry grey grain, two lights emerging at one-third and two-thirds |
| 08 | 01m15s950_한 박자 늦춰, 두 눈을 맞춰.mp4 | K08 → K09 | the two lights drifting toward the centre, dark gap between them |
| 09 | 01m23s200_차갑게 굴어도 달아오른 공기.mp4 | K09 → K10 | lights almost touching, the gap thinning, edges warming |
| 10 | 01m30s400_망설일수록 짙어지는 떨림.mp4 | K10 → K11 | lights merging, the frame flooding amber |
| 11 | 01m34s000_break-01.mp4 | K11 → K12 | thin light branches growing from the centre |
| 12 | 01m37s830_break-02.mp4 | K12 → K13 | branches reaching the frame edges |
| 13 | 01m41s420_break-03.mp4 | K13 → K14 | branches aligning into horizontal bands |
| 14 | 01m45s020_break-04.mp4 | K14 → K15 | bands rotating into vertical stripes, mirror symmetry, brightest |
| 15 | 01m48s620_break-05.mp4 | K15 → K16 | stripes densifying and receding into depth |
| 16 | 01m52s220_break-06.mp4 | K16 → K17 | strobe peak, overexposed white |
| 17 | 01m55s820_break-07.mp4 | K17 → K18 | stripes stretching into motion blur |
| 18 | 01m59s420_break-08.mp4 | K18 → K19 | blurred light scattering into particles, a small amber dot remaining |
| 19 | 02m03s350_말없이 네가 다가와.mp4 | K19 → K20 | after darkness, ivory seeping in from below, amber dot unchanged |
| 20 | 02m18s650_아침이 오면 이 밤도.mp4 | K20 → K21 | ivory turning amber, the 52% band stretching into layers |
| 21 | 02m31s450_세상이 흐려질수록.mp4 | K21 → K22 | bands pulling apart vertically, the frame opening, amber dot growing |
| 22 | 02m45s900_outro.mp4 | K22 → K23 | amber filling the frame, then pale ivory fade |

클립 프롬프트 = 모션 문장 + ", slow forward camera, fixed amber dot at right third, no people, no text --ar 16:9"

## 5. 저장과 기록

- 같은 이름이 있으면 덮어쓰지 말고 `_v2`를 붙입니다.
- `blurred-mv/clips/CLIPS_LOG.md`에 클립마다 기록: 파일명, 길이(초), 시작·끝 키프레임, 재생성 횟수, 조건을 벗어난 점.

## 6. 보고 형식
- 키프레임 중 완료 수 / 24
- 클립 중 완료 수 / 23, 실패와 이유
- 고정 구도(앰버 점 위치, 52% 띠)가 깨진 클립 목록

