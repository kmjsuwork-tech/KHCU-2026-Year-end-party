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

- 은유: 김 서린 유리창 너머의 두 사람. 흐림은 거리, 선명함은 가까움입니다. 손으로 닦아낸 자국은 순간을 붙잡는 마음입니다.
- 색: 차가운 블루그레이 바탕에 따뜻한 앰버를 포인트로 씁니다. 앰버는 훅 단어에만 씁니다(clear, close, line, morning light). 곡 전체에서 5단어 이하입니다.
- 타이포: 한글은 Pretendard Black, 약 104px(1080p 기준). 영문 훅은 얇은 세리프 이탤릭 또는 얇은 대문자 산세리프(커버의 흰색 산세리프 "Blurred"와 맞춤). 스틸로 3~4개 폰트를 비교한 뒤 고릅니다.
- 움직임: 긴 ease-out, 흐림에서 초점으로 들어오는 등장, 다시 김으로 번지는 퇴장. 바운스·RGB 분리·글자 회전은 쓰지 않습니다.

## 3. 구간 표

SRT 줄 번호는 `blurred.srt` 기준입니다. 구간 이름은 가사 구성에서 추정한 것이므로 조정할 수 있습니다.

| 구간 | SRT 줄 | 시간 | 처리 |
|---|---|---|---|
| intro | (가사 없음) | 0:00.0–0:13.4 | 빗물이 흐르는 유리. 제목 "Blurred"가 초점을 맞춤 |
| verse1 | 1–4 | 0:13.4–0:20.8 | 반쯤 흐린 가사, 천천히 밀어 넣기(push-in) |
| pre1 | 5–8 | 0:20.8–0:29.0 | 김이 짙어짐. 후렴 직전 0.3–0.5초 정지 |
| verse2 | 9–12 | 0:29.1–0:36.3 | verse1과 같은 톤, 다른 구도 |
| hook1 | 13–14 | 0:36.3–0:39.9 | "Don't let this moment die" 등장 |
| chorus1 | 15–22 | 0:40.0–0:54.4 | **모티프 기준 장면**: 김 서린 유리에 손으로 닦은 한 줄. 1회 닦기 |
| verse3 | 23–26 | 1:08.8–1:15.9 | 새 장면. 두 사람의 거리가 좁아짐 |
| pre2 | 27–30 | 1:15.9–1:23.2 | 김이 다시 짙어짐 |
| verse4 | 31–34 | 1:23.2–1:30.4 | 흐림 → 초점 |
| hook2 | 35–36 | 1:30.4–1:34.0 | "Don't let this moment die" 반복. 변주 |
| interlude2 | (가사 없음) | 1:34.0–2:03.4 | 가사가 없는 29초. 전용 클립. **확인 필요** (아래 6번) |
| bridge | 37–40 | 2:03.4–2:18.1 | 거의 정지. 빗방울 하나가 렌즈 역할 |
| pre3 | 41–46 | 2:18.7–2:31.4 | "아침이 오면", "Stay until the morning light". 밝아짐 |
| chorus2 | 47–54 | 2:31.5–2:45.9 | **모티프 변주**: 닦는 자국이 여러 개, 뒤쪽에서 따뜻한 빛이 샘 |
| outro | (가사 없음) | 2:45.9–3:00.8 | 전체가 따뜻하고 밝아지며 페이드아웃 |

후렴 변주 규칙(LYRIC_VIDEO_GUIDE §5-4): 같은 모티프를 유지하고, 한두 가지만 바꿉니다. chorus1은 한 번 닦기, chorus2는 여러 번 닦기와 빛 번짐입니다. 마지막 후렴은 outro에서 유리 전체가 닦여 선명해지는 것으로 마무리합니다.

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

공통 조건: `--ar 16:9`, 가운데는 가사가 올라갈 수 있도록 어둡고 비워 둡니다. 글자·얼굴 클로즈업은 넣지 않습니다.

공통 머리말: `cinematic close-up, rain-streaked window glass with fogged condensation, cold blue-grey palette, shallow depth of field, soft bokeh of distant city lights, dark empty centre for text, muted film grain`

| 구간 | 프롬프트 (머리말 뒤에 붙임) |
|---|---|
| intro | `raindrops sliding down a dark window, a faint city glow blurred behind the glass, nothing else in frame` `--ar 16:9` |
| verse1 | `two indistinct silhouettes reflected on wet glass, one hand resting near the window, centre kept dark` |
| pre1 | `condensation thickening on the glass, reflections of two figures almost merging, faint amber street light at the edge` |
| verse2 | `a second angle, glass blurred between two reflections, drips running down the pane` |
| hook1 | `a single hand wiping a clean streak through the condensation, revealing a sliver of light behind the glass` |
| chorus1 | `a finger-wiped streak through fogged glass, sharp light visible through the clear line, otherwise blurred and dark` |
| verse3 | `two figures drawing closer behind the window, rain on the glass, soft blur, centre dark` |
| pre2 | `fog rolling back over the glass, the streak fading, blue-grey haze with a hint of amber` |
| verse4 | `blur resolving into focus on a single reflection, water droplets sharp in the foreground` |
| hook2 | `two hands pressed against the other side of fogged glass, condensation between them, centre dark` |
| bridge | `almost still image, one raindrop on the glass acting as a lens over distant lights, very slow push-in` |
| pre3 | `the first hint of morning light on wet glass, cool grey turning pale, gentle glow at the edge` |
| chorus2 | `several finger-wiped streaks across the glass, warm amber light leaking through the condensation, more clarity than before` |
| outro | `the whole window wiped clear, warm amber morning light flooding in, rain stopping, slow fade` |

영상 지시(Loop): 카메라는 고정하거나 아주 느린 전진만 씁니다. 등장·컷 없이, 글자 없이 지시합니다. 시작 프레임과 끝 프레임에 같은 이미지를 넣습니다.

## 6. 확인이 필요한 항목

1. **1:34.0–2:03.4 구간 (가사 없음, 29초)**: 제공한 가사에는 후렴이 두 번만 있습니다. 이 구간이 간주라면 그대로 둡니다. 후렴이 더 있다면 가사 줄을 SRT에 추가하고 `bg-timeline.py names`를 다시 돌립니다. 지금은 `interlude2` 클립을 따로 둬서 hook2 클립이 29초 동안 반복되지 않게 했습니다.
2. **0:54.4–1:08.8 간주 (가사 없음, 14초)**: 지금은 chorus1 클립이 이어서 채웁니다. 전용 클립이 필요하면 `BG_00m54s400-01m08s750_interlude1.mp4`를 추가합니다.
3. **구간 이름**: 제공한 가사의 4줄 묶음(빈 줄 기준)을 따라 나눴습니다. 5–8줄을 pre1로 본 것은 추정입니다. 5–8줄을 1절에 붙이는 안(1–8 한 절, 9–14 프리)도 가능합니다. 파일 이름 라벨만 바뀌고 시간 경계는 같습니다.
4. **프리코러스 모티프**: pre1과 pre2는 같은 모티프(김 서림 → 손 자국 한 줄)를 공유할 수 있습니다. 같은 가사 구조(11↔33, 13↔35)를 기준으로 하면 자연스럽습니다.
