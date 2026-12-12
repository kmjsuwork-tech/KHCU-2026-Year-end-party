# "Blurred" 리릭비디오 기획서

- 곡: Blurred (NX)
- 길이: 3:00.8 (MP3 180.84초)
- 가사 줄 수: 54줄 (`blurred.srt`)
- 출력: 1920×1080 H.264 / 세로 1080×1920 (필요 시)

## 1. 작업 흐름

1. (완료) 구간 표와 Midjourney 프롬프트, 파일 이름을 정리합니다. ← 이 문서
2. (사용자) 구간별로 Midjourney 이미지를 만들고, 같은 이미지를 시작·끝 프레임으로 한 영상을 만듭니다. 아래 이름으로 저장해 전달합니다.
3. (Claude) 스틸 컷 시트(15~20장)로 폰트와 톤을 먼저 확인받습니다.
4. (Claude) 모션 타이포 레이어를 투명 ProRes로 렌더링합니다.
5. (Claude) 배경 클립을 이름순으로 이어 붙이고, 타이포 레이어와 음원을 합성합니다.
6. (Claude) 체크리스트(LYRIC_VIDEO_GUIDE §10)로 점검합니다.

## 2. 비주얼 콘셉트

- 방향: 하이패션 에디토리얼. 장면을 설명하지 않고 은유와 생략으로 암시합니다. 김, 빗물, 유리창 같은 직접적인 소재는 쓰지 않습니다.
- 은유 사전:
  - 거리 = 빈 공간(네거티브 스페이스)과 그 사이의 얇은 빛
  - 가까움 = 겹치는 실루엣, 가장자리에서만 닿는 손끝
  - 흐림 = 초점 밖의 천(실크, 오간자), 겹겹이 떨어지는 주름
  - 간절함 = 한 줄의 앰버 빛 하나
- 생략 원칙: 얼굴은 보이지 않습니다. 신체는 어깨·손·실루엣처럼 잘라서 보입니다. 장면의 절반 이상은 비워 둡니다. 한 프레임에 주제는 하나만 둡니다.
- 색: 블루그레이 모노톤 바탕에 따뜻한 앰버 광원 하나만 씁니다. 앰버는 훅 단어에만 씁니다(clear, close, line, morning light). 곡 전체에서 5단어 이하입니다.
- 타이포: 한글은 Pretendard Black, 약 104px(1080p 기준). 영문 훅은 얇은 세리프 이탤릭 또는 얇은 대문자 산세리프입니다. 스틸로 3~4개 폰트를 비교한 뒤 고릅니다. 텍스트는 배경의 빈 공간에 놓입니다.
- 움직임: 긴 ease-out, 천이 흘러내리듯 드러나고 사라지는 전환. 바운스·RGB 분리·글자 회전은 쓰지 않습니다.

## 3. 구간 표

SRT 줄 번호는 `blurred.srt` 기준입니다. 구간 이름은 가사 구성에서 추정한 것이므로 조정할 수 있습니다.

| 구간 | SRT 줄 | 시간 | 처리 |
|---|---|---|---|
| intro | (가사 없음) | 0:00.0–0:13.4 | 바람에 흔들리는 실크 한 장. 제목 "Blurred"가 초점을 맞춤 |
| verse1 | 1–4 | 0:13.4–0:20.8 | 흐린 천 뒤의 가사, 천천히 밀어 넣기(push-in) |
| pre1 | 5–8 | 0:20.8–0:29.0 | 공간이 좁아짐. 후렴 직전 0.3–0.5초 정지 |
| verse2 | 9–12 | 0:29.1–0:36.3 | verse1과 같은 톤, 다른 구도 |
| hook1 | 13–14 | 0:36.3–0:39.9 | "Don't let this moment die" 등장 |
| chorus1 | 15–22 | 0:40.0–0:54.4 | **모티프 기준 장면**: 어두운 천을 가르는 빛 한 줄. 1회 |
| verse3 | 23–26 | 1:08.8–1:15.9 | 새 장면. 실루엣 두 개와 그 사이의 빈 띠 |
| pre2 | 27–30 | 1:15.9–1:23.2 | 천이 천천히 닫히며 색이 빠짐 |
| verse4 | 31–34 | 1:23.2–1:30.4 | 흐림 → 초점(주름 한 줄이 선명해짐) |
| hook2 | 35–36 | 1:30.4–1:34.0 | "Don't let this moment die". 손끝이 천 너머에서 닿을 듯 |
| interlude2 | (가사 없음) | 1:34.0–2:03.4 | 가사가 없는 29초. 전용 클립, 정물처럼 거의 비움. **확인 필요** (아래 6번) |
| bridge | 37–40 | 2:03.4–2:18.1 | 거의 정지. 빛 한 줄이 어둠으로 녹아듦 |
| pre3 | 41–46 | 2:18.7–2:31.4 | "아침이 오면", "Stay until the morning light". 어두운 건축 틈으로 빛이 들어옴 |
| chorus2 | 47–54 | 2:31.5–2:45.9 | **모티프 변주**: 빛의 줄이 여러 개로 늘고, 앰버가 천 아래로 번짐 |
| outro | (가사 없음) | 2:45.9–3:00.8 | 천이 완전히 걷히고 따뜻한 빛으로 채워진 뒤 페이드아웃 |

후렴 변주 규칙(LYRIC_VIDEO_GUIDE §5-4): 같은 모티프(빛의 한 줄이 어둠을 가른다)를 유지하고 한두 가지만 바꿉니다. chorus1은 빛 한 줄, chorus2는 여러 줄과 앰버 번짐입니다. 마지막은 outro에서 천이 걷히며 장면이 열리는 것으로 마무리합니다.

## 4. 파일 이름

이름 형식은 `BG_<시작>-<끝>_<구간>.mp4`입니다. 시작은 구간 첫 줄의 시작 시간, 끝은 마지막 줄의 끝 시간입니다. `bg-timeline.py names`로 뽑은 결과입니다.

```
BG_00m00s000-00m13s400_intro.mp4
BG_00m13s400-00m20s750_verse1.mp4
BG_00m20s800-00m29s000_pre1.mp4
BG_00m29s100-00m36s250_verse2.mp4
BG_00m36s300-00m39s900_hook1.mp4
BG_00m40s000-00m54s400_chorus1.mp4
BG_01m08s750-01m15s900_verse3.mp4
BG_01m15s950-01m23s150_pre2.mp4
BG_01m23s200-01m30s350_verse4.mp4
BG_01m30s400-01m34s000_hook2.mp4
BG_01m34s000-02m03s350_interlude2.mp4
BG_02m03s350-02m18s100_bridge.mp4
BG_02m18s650-02m31s400_pre3.mp4
BG_02m31s450-02m45s850_chorus2.mp4
BG_02m45s900-03m00s840_outro.mp4
```

참고: `verse2`(0:29.1)와 `hook1`(0:36.3)처럼 구간 사이에 빈틈이 있으면, 앞 영상이 다음 영상 시작까지 채웁니다. 그래서 파일 이름의 끝 시간과 실제 재생 구간이 조금 다를 수 있습니다.

## 5. Midjourney 프롬프트

공통 조건: `--ar 16:9`, 얼굴 없음, 글자 없음. 가운데 또는 왼쪽은 가사가 올라갈 수 있도록 비웁니다.

공통 머리말: `high-fashion editorial still, minimal sculptural composition, generous negative space, cool blue-grey monochrome with one warm amber light source, soft diffused studio light, shallow depth of field, muted film grain`

| 구간 | 프롬프트 (머리말 뒤에 붙임) |
|---|---|
| intro | `a single sheer silk drape lifting in still air, a sliver of amber light at the frame edge, nearly empty` |
| verse1 | `a shoulder cropped out of frame, a long organza sleeve drifting, two shapes divided by a vertical column of light` |
| pre1 | `two figures suggested only by shadow on a pale wall, a thin line of light between them narrowing` |
| verse2 | `a tight crop of a hand hovering over a silk surface, fabric in slow folds, almost nothing else` |
| hook1 | `a single gesture: fingertips drawing one thin line through a veil of light, amber revealed underneath` |
| chorus1 | `architectural negative space, one sharp diagonal of light cutting through a dark translucent veil, blurred figures behind` |
| verse3 | `two silhouettes in deep blue, partly overlapping, distance expressed by an empty band of darkness` |
| pre2 | `a pale veil slowly closing across the frame, colour draining to blue-grey, a faint amber glint` |
| verse4 | `blur resolving into focus on one fold of silk, a sharp edge against soft out-of-focus background` |
| hook2 | `two hands almost touching across a sheer curtain, warm light between them, minimal` |
| interlude2 | `a still sculptural object, a single suspended point of light, extremely slow push-in, empty frame` |
| bridge | `abstract high-key to low-key transition, one bright line dissolving into darkness, no figures` |
| pre3 | `first pale light entering through a slit in dark architecture, long shadows, cool grey turning ivory` |
| chorus2 | `several diagonal light lines crossing a dark veil, amber bleeding softly beneath layered silk, more light than before` |
| outro | `the veil lifted entirely, warm amber light filling an open clean composition, slow fade` |

영상 지시(Loop): 카메라는 고정하거나 아주 느린 전진만 씁니다. 천은 바람 없이 천천히 움직입니다. 등장·컷·글자 없이 지시합니다. 시작 프레임과 끝 프레임에 같은 이미지를 넣습니다.

## 6. 확인이 필요한 항목

1. **1:34.0–2:03.4 구간 (가사 없음, 29초)**: 제공한 가사에는 후렴이 두 번만 있습니다. 이 구간이 간주라면 그대로 둡니다. 후렴이 더 있다면 가사 줄을 SRT에 추가하고 `bg-timeline.py names`를 다시 돌립니다. 지금은 `interlude2` 클립을 따로 둬서 hook2 클립이 29초 동안 반복되지 않게 했습니다.
2. **0:54.4–1:08.8 간주 (가사 없음, 14초)**: 지금은 chorus1 클립이 이어서 채웁니다. 전용 클립이 필요하면 `BG_00m54s400-01m08s750_interlude1.mp4`를 추가합니다.
3. **구간 이름**: 제공한 가사의 4줄 묶음(빈 줄 기준)을 따라 나눴습니다. 5–8줄을 pre1로 본 것은 추정입니다. 5–8줄을 1절에 붙이는 안(1–8 한 절, 9–14 프리)도 가능합니다. 파일 이름 라벨만 바뀌고 시간 경계는 같습니다.
4. **프리코러스 모티프**: pre1과 pre2는 같은 모티프(천이 닫히며 빛 한 줄이 남음)를 공유할 수 있습니다. 같은 가사 구조(11↔33, 13↔35)를 기준으로 하면 자연스럽습니다.
