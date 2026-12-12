# "Blurred" 리릭비디오 기획서

- 곡: Blurred (NX)
- 길이: 3:00.8 (MP3 180.84초), 추정 템포 약 136 BPM
- 가사 줄 수: 54줄 (`blurred.srt`, 줄 단위 시간)
- 출력: 1920×1080 H.264 (세로 1080×1920은 필요 시)

## 1. 작업 흐름

1. (완료) 구간 표, 파일 이름(22개), Midjourney 프롬프트, 댄스 브레이크 비트 맵. ← 이 문서
2. (사용자) Midjourney로 구간별 이미지를 만들고, 같은 이미지를 시작·끝 프레임으로 한 영상을 만듭니다. 같은 이미지를 시작·끝 프레임으로 한 영상을 만들고 아래 이름으로 저장해 전달합니다.
3. (Claude) 스틸 컷 시트(15~20장)로 폰트, 색, 텍스처를 먼저 확인받습니다.
4. (Claude) 모션 타이포 레이어를 투명 ProRes로 렌더링합니다. 단어 단위 타이밍이 필요합니다(§8).
5. (Claude) 배경 클립을 이름순으로 이어 붙이고 타이포 레이어와 합성합니다.
6. (Claude) 합성 화면을 다시 잘라 트랜지션을 만듭니다(§7, 6곳).
7. (Claude) 음원, 그레인, 페이드를 합치고 체크리스트(LYRIC_VIDEO_GUIDE §10)로 점검합니다.

## 2. 비주얼 콘셉트

- 방향: 하이패션 에디토리얼의 추상 재질 연구. 2026-12-12 개정: 조각상과 조각된 인물은 허용합니다. 살아 있는 사람, 글자, 로고, 실크, 빗물은 쓰지 않습니다. 기준은 GUIDELINES.md입니다. 컬러, 텍스처, 빛, 움직임으로 감정을 전합니다.
- 은유: 흐림 = 열기 어린 안개(haze)와 번지는 빛 번짐. 선명함 = 흐림 안에 열린 빛의 틈 한 줄. 거리 = 빈 공간 사이의 어두운 간격. 간절함 = 따뜻한 앰버 빛 하나.
- 색: 블루그레이 모노톤 바탕에 따뜻한 앰버 광원 하나만 씁니다. 앰버는 훅 단어에만 씁니다(clear, close, line, morning light). 곡 전체에서 5단어 이하입니다.
- 모티프 규칙(§5-4): 후렴의 모티프는 "흐림 속의 선명한 띠 하나(one band of clarity in the fog)"입니다. chorus1은 띠 1개, chorus2는 띠가 여러 개로 넓어집니다. 마지막은 띠가 화면 전체로 열립니다.
- 타이포: 한글은 Pretendard Black, 약 104px(1080p 기준). 영문 훅은 얇은 세리프 이탤릭 또는 얇은 대문자 산세리프입니다. 한 장면에 굵은 산세리프와 얇은 세리프를 섞는 것을 검토합니다. 스틸로 3~4개 폰트를 비교한 뒤 고릅니다.
- 움직임: 긴 ease-out, 번지며 등장하고 번지며 퇴장. 바운스, RGB 분리, 글자 회전은 기본 금지입니다. 댄스 브레이크에서만 예외적으로 스트로브 컷과 스텝 프레임을 씁니다.

## 3. 구간 표

SRT 줄 번호는 `blurred.srt` 기준입니다. 구간 이름은 제공하신 가사의 4줄 묶음(빈 줄 기준)을 따랐습니다. 다른 안은 §9에 있습니다.

| 구간 | SRT 줄 | 시간 | 처리 |
|---|---|---|---|
| intro | (가사 없음) | 0:00.0–0:13.4 | 열기 어린 빛 번짐이 천천히 숨 쉼. 제목 "Blurred"가 초점을 맞춤 |
| verse1 | 1–4 | 0:13.4–0:20.8 | 번지는 빛 후광이 천천히 떠다니다 하나의 가장자리로 모임 |
| pre1 | 5–8 | 0:20.8–0:29.0 | 열기 어린 흐림이 짙어지고, 재질이 숨 쉬듯 초점을 드나듦. 후렴 직전 0.3–0.5초 정지 |
| verse2 | 9–12 | 0:29.1–0:36.3 | 층이 쌓인 빛의 굴절, 느리게 흐르는 대각선 광택 |
| hook1 | 13–14 | 0:36.3–0:39.9 | "Don't let this moment die". 흐림 속에서 빛의 틈이 열림 |
| chorus1 | 15–22 | 0:40.0–0:54.4 | **모티프 기준**: 흐림 속 선명한 띠 1개 |
| verse3 | 23–26 | 1:08.8–1:15.9 | 두 개의 빛 덩어리가 천천히 가까워짐. 그 사이 어두운 간격이 좁아짐 |
| pre2 | 27–30 | 1:15.9–1:23.2 | 색이 블루그레이에서 재빛으로 빠짐. 앰버 반짝임 하나 |
| verse4 | 31–34 | 1:23.2–1:30.4 | 흐림이 한 가닥의 미세한 텍스처 선으로 초점을 맞춤 |
| hook2 | 35–36 | 1:30.4–1:34.0 | "Don't let this moment die". 두 빛 덩어리가 거의 맞닿음 |
| **break** | (가사 없음) | 1:34.0–2:03.35 | **댄스 브레이크**(§5-5). 8개 클립, 비트에 맞춰 컷. 아래 "브레이크 클립" 참고 |
| bridge | 37–40 | 2:03.35–2:18.1 | 거의 정지. 빛 한 줄이 어둠으로 녹아듦 |
| pre3 | 41–46 | 2:18.65–2:31.4 | "아침이 오면", "Stay until the morning light". 차가운 재빛이 아이보리로 바뀜 |
| chorus2 | 47–54 | 2:31.45–2:45.85 | 선명한 띠가 여러 개로 늘고, 뒤에서 앰버가 번짐 |
| outro | (가사 없음) | 2:45.9–3:00.8 | 흐림이 완전히 걷히고 열린 따뜻한 앰버 면으로 페이드아웃 |

### 브레이크 클립 (비트 맵 기준, 8개)

비트는 librosa로 추정했습니다(템포 약 136 BPM). 진입은 8비트 간격입니다. 구간은 build(01–03), drop(04–06), release(07–08)입니다. 드롭 위치는 음량 변화(108.6초 부근)로 추정했으니 귀로 확인이 필요합니다.

| 파일 | 시간 | 길이 | 역할 |
|---|---|---|---|
| BG_01m34s000-01m37s830_break-01.mp4 | 1:34.00–1:37.83 | 3.8s | build |
| BG_01m37s830-01m41s420_break-02.mp4 | 1:37.83–1:41.42 | 3.6s | build |
| BG_01m41s420-01m45s020_break-03.mp4 | 1:41.42–1:45.02 | 3.6s | build |
| BG_01m45s020-01m48s620_break-04.mp4 | 1:45.02–1:48.62 | 3.6s | drop |
| BG_01m48s620-01m52s220_break-05.mp4 | 1:48.62–1:52.22 | 3.6s | drop |
| BG_01m52s220-01m55s820_break-06.mp4 | 1:52.22–1:55.82 | 3.6s | drop |
| BG_01m55s820-01m59s420_break-07.mp4 | 1:55.82–1:59.42 | 3.6s | release |
| BG_01m59s420-02m03s350_break-08.mp4 | 1:59.42–2:03.35 | 3.9s | release |

## 4. 파일 이름

이름 형식은 `<시작>_<가사>.mp4`입니다. 시간은 `MMmSSsmmm`(0 채움)이라 이름순이 곧 타임라인 순서입니다. 가사는 그 클립이 처음 덮는 SRT 줄입니다. 가사가 없는 구간은 라벨을 씁니다. 끝 시간은 넣지 않습니다. 각 클립은 다음 클립이 시작할 때까지 재생되고, 마지막 클립은 `--duration`(180.84초)까지 재생됩니다. 금지 문자(`/ \ : * ? " < > |`)는 가사에서 뺍니다.

```
00m00s000_intro.mp4
00m13s400_불빛이 번진 유리창.mp4
00m20s800_모른 척하기엔 늦었어.mp4
00m29s100_아슬하게 좁혀지는 거리.mp4
00m36s300_감출수록 짙어지는 끌림.mp4
00m40s000_세상이 흐려질수록.mp4
01m08s750_말은 아껴, 거린 좁혀.mp4
01m15s950_한 박자 늦춰, 두 눈을 맞춰.mp4
01m23s200_차갑게 굴어도 달아오른 공기.mp4
01m30s400_망설일수록 짙어지는 떨림.mp4
01m34s000_break-01.mp4
01m37s830_break-02.mp4
01m41s420_break-03.mp4
01m45s020_break-04.mp4
01m48s620_break-05.mp4
01m52s220_break-06.mp4
01m55s820_break-07.mp4
01m59s420_break-08.mp4
02m03s350_말없이 네가 다가와.mp4
02m18s650_아침이 오면 이 밤도.mp4
02m31s450_세상이 흐려질수록.mp4
02m45s900_outro.mp4
```

참고: 절 구간의 시작 줄은 `bg-timeline.py names`로 자동 생성했습니다. 라벨 구간(intro, break, outro)은 시간을 직접 지정했습니다. 이 목록의 순서는 시간순이 아니라 구간표 순서입니다. 파일 이름 자체는 시간으로 정렬됩니다. `bg-timeline.py build`는 `--duration 180.84`를 함께 넣어 실행합니다.

## 5. Midjourney 프롬프트

공통 조건: `--ar 16:9`, 사람·얼굴·신체 없음, 오브제 없음, 글자 없음. 왼쪽 또는 가운데는 가사가 올라갈 수 있도록 비웁니다.

공통 머리말: `high-fashion editorial abstract material study, cool blue-grey monochrome field, one warm amber bloom, soft diffused light, shallow depth of field, muted film grain, no people, no objects, no text`

| 구간 | 프롬프트 (머리말 뒤에 붙임) |
|---|---|
| intro | `cold haze deep in the frame, distant light slowly blooming and smearing, one thin amber seam at the frame edge` |
| verse1 | `soft halo bloom drifting across a dark blue-grey field, light smearing then settling into one soft edge` |
| pre1 | `humid haze thickening over a cold surface, texture breathing in and out of focus, amber glow dimming` |
| verse2 | `light refracted in layers, a faint diagonal sheen moving slowly through soft blur` |
| hook1 | `a sharp slit of clarity opening inside the blur, warm amber leaking through a hairline` |
| chorus1 | `one horizontal band of clarity inside the fog, sharp against a dark soft field, centre left open` |
| verse3 | `two soft light sources drifting toward each other, a dark gap between them narrowing, all blur` |
| pre2 | `colour draining from blue-grey to ash, a soft haze closing over the frame, one amber glint` |
| verse4 | `blur resolving to focus on one fine texture line, shallow depth, edges crisp` |
| hook2 | `two warm light blooms almost touching across a dark haze, gentle, nothing else` |
| break-01 | `fine light lines appearing one by one across a dark cold field, rhythmic, amber pulse at the end` |
| break-02 | `soft haze slicing into horizontal bands, each band shifting slightly` |
| break-03 | `high-contrast pale grain pulsing, shadows widening, rhythmic flicker` |
| break-04 | `sudden amber bloom spreading across the full frame, bright, drop energy` |
| break-05 | `amber and blue split into vertical stripes, rapid mirror shift` |
| break-06 | `strobe-like flash of pale light over dark texture, quick decay` |
| break-07 | `light halos smearing and dissolving into deep blue` |
| break-08 | `a single sharp line of light held still, then dark` |
| bridge | `almost still, a faint light slowly dimming to one point on a deep blue field` |
| pre3 | `first pale light seeping into a cold field, cool grey turning ivory, texture slowly clarifying` |
| chorus2 | `several sharp bands of clarity across the haze, warm amber spreading behind them, more light than chorus one` |
| outro | `the haze fully lifted, an open warm amber field, slow fade to darkness` |

영상 지시(Chain): 카메라는 고정하거나 아주 느린 전진만 씁니다. 움직임은 빛과 재질에서만 나옵니다. 키프레임 K0–K22를 만들고 클립 n은 Kn에서 Kn+1로 이어집니다. 브레이크 클립은 짧게 생성해도 됩니다. (2026-12-12 정정: 루프 방식 폐기)

## 6. 확인이 필요한 항목

2. **브레이크 비트와 드롭**: 비트는 자동 추정입니다. 드롭 1:48.6은 사용자가 나중에 귀로 확인합니다.
3. **0:54–1:08 간주**: 가사가 없고 전용 클립이 없습니다. 지금은 chorus1 클립이 14초 동안 채웁니다. 전용 클립이 필요하면 알려 주세요.

## 7. 트랜지션 목록 (합성 화면 재분할, §5-6)

배경과 타이포를 합친 뒤 아래 지점에서 다시 잘라 한 몸으로 넘깁니다.

| 시간 | 길이 | 기법 | 이유 |
|---|---|---|---|
| 0:40.0 | 0.6s | slice shift (수평 띠가 밀림) | chorus1 진입. 모티프 "띠 1개"를 처음 드러냄 |
| 1:34.0 | 0.8s | letter matte (글자 조각이 화면을 덮음) | 브레이크 진입. 제목과 훅 단어 조각 |
| 1:48.6 | 0.5s | grid flip (격자 뒤집기) | drop 지점(추정). 귀로 확인 필요 |
| 1:55.8 | 0.7s | zoom-through (줌 통과) | release 진입 |
| 2:31.45 | 1.0s | shards (조각 분해) | final chorus 진입. 띠가 여러 개로 늘어남 |
| 2:45.9 | 1.5s | slow dissolve (느린 디졸브) | outro. 흐림이 걷힘 |

### 오브제 (승인됨)

하이패션 원칙에 따라 오브제는 1곳으로 제한합니다. 사용자가 승인했습니다.
- 인트로: 실크 사용 중지(2026-12-12 정정). 차가운 안개 속 먼 빛 번짐으로 대체.

그 밖의 장면에는 오브제를 쓰지 않습니다.

## 8. 타이포 페이싱 (§4-4)

- 기본: 한 장면은 1~2어절, 3어절 이상은 쓰지 않습니다. 단어는 박자에 맞춰 하나씩 나타납니다.
- 한 줄 전체를 한 장면에 넣는 것은 bridge, outro, 또는 훅처럼 한 문장으로 읽혀야 할 때만 씁니다. 그때도 단어를 하나씩 쌓습니다.
- 완급은 크기보다 밀도와 속도 대비로 만듭니다. 글자가 크지 않아도 됩니다.
- **단어 단위 타이밍 (완료)**: `words.srt`(어절 단위 210개 큐)와 `words.tsv`(줄, 어절, 시작, 끝, 출처)가 있습니다. Whisper medium으로 단어 타임스탬프를 뽑아, 사용자 가사 시트의 어절에 맞췄습니다. 191개는 Whisper 단어와 맞았고, 19개는 줄 구간 안에서 글자 수 비율로 나눴습니다(`source=interp`). 가사 텍스트는 사용자 시트를 그대로 썼습니다.
- 37줄 이후는 기본 전사에서 환각(“이 노래는 제 3번째 곡입니다”)이 나와서, 122–168초 구간만 가사 힌트를 주고 다시 돌렸습니다. 재실행 결과는 SRT 줄 시간과 맞았습니다.
- 오타 주의: 전사 결과에 "서린 김처럼"→"리핀처럼", "숨겨둔"→"숨겨 둔" 같은 차이가 있지만, 표기는 사용자 가사 기준입니다.
- 글로우와 미세한 색수차, 글리프 장식(예: O 안의 별)은 레퍼런스 확인 후 적용합니다. 레퍼런스는 Motion Design 세션 브랜치의 `references/type-*.jpg`입니다.

## 9. 결정 기록

1. 구간 이름: 4줄 묶음 기준(확정). 파일 이름은 `시작_가사` 형식(확정).
2. 브레이크 비트와 드롭 1:48.6: 현재 값 유지. 사용자가 나중에 귀로 확인합니다.
3. 인트로 실크 천 오브제: 승인 후 철회(2026-12-12). 실크는 어느 클립에도 쓰지 않음.
6. 인트로 크레딧: 곡 제목 없음. "NØX Present"만 1.5초부터 표시(작고 얇게).
7. 클립 연결 방식: 루프 대신 체인. 키프레임 23장(K0–K22), 클립 n은 Kn→Kn+1. 길이는 bg-timeline.py build --fit stretch로 맞춤.
8. 1막 전경은 습기 결, 1→2막 연결은 "유체 삼킴"(습기 결이 렌즈를 덮었다 걷힘). 6막 구성: 냉기 / 굴절 / 간주 / 잿빛 / 앰버·댄스브레이크 / 심연 / 새벽. (motion-design-studio 세션 지침 기준, 커밋 572f783)
4. 단어 단위 타이밍: 완료(§8).
5. 폰트 규칙: 기본과 강조는 서로 다른 패밀리여야 한다는 규칙 폐기. 한 화면 최대 폰트 패밀리 2개는 유지. 더하기펜 제거, 한글 강조는 모험가 B. 영문은 전부 대문자(Italiana 기본, Anton 강조).
