# 리릭비디오 제작 가이드

SILK 리릭비디오를 만든 과정을 정리한 문서입니다. 다음 곡을 만들 때도 같은 흐름으로 쓸 수 있게 단계, 명령어, 설정값, 겪었던 문제를 함께 적었습니다.

- 결과물: 가로 1920×1080 (유튜브용), 세로 1080×1920 (Reels/Shorts용), 30fps, 3분 15초
- 구성: **AI로 만든 배경 영상** + **코드로 만든 가사 타이포 모션** + 음원을 ffmpeg로 합성

---

## 1. 전체 흐름

```
① 컨셉 잡기 → ② 가사 타이밍(SRT) → ③ 배경 스틸 생성(Higgsfield SOUL)
→ ④ 스틸을 배경 영상으로(Kling 3 Pro, 10초 루프) → ⑤ 컷 타임라인(shots.json)
→ ⑥ 가사 모션 레이어 렌더(투명 배경 .mov) → ⑦ 배경 트랙 빌드(ffmpeg)
→ ⑧ 합성 + 음원 → ⑨ 업로드용 인코딩
```

배경과 가사를 **따로 렌더해서 마지막에 겹치는 구조**입니다. 덕분에 가사 타이밍만 고칠 때는 ⑥과 ⑧만 다시 돌리면 됩니다.

---

## 2. 폴더 구조

```
silk-mv/
├── lyrics.srt          가사 + 타이밍 (직접 손본 SRT)
├── shots.json          배경 컷 타임라인
├── scenes/silk.js      가사 타이포 모션 (곡 시간 T → 화면 1장)
├── stage.html          렌더러가 씌우는 무대 (#t)
├── build_bg.py         배경 트랙 빌드 + 최종 합성
├── plates/             배경 영상(.mp4, 10초 루프)과 원본 스틸(.jpg)
├── fonts/              Pretendard Black, Bodoni Moda Italic (OFL)
├── audio/silk.mp3      음원 (git 제외)
└── renders/            렌더 결과 (git 제외, 용량 큼)
```

렌더러: `motion-design-studio/scripts/render-video.mjs`
가사 싱크 툴: `talkback-mv/tools/lyric-sync.html`

---

## 3. 단계별 제작

### ① 컨셉

가사를 섹션별(벌스, 프리코러스, 코러스, 훅, 브리지)로 나누고, 섹션마다 배경 장면과 글자 효과를 정합니다.

SILK에서 정한 규칙:
- **한글**: 두꺼운 산세리프 (Pretendard Black)
- **영어**: 세리프 이탤릭 (Bodoni Moda Italic)
- **정렬**: 가운데 정렬이 기본입니다. 의도가 있을 때만 벗어납니다 (예: 7번 줄은 양옆에서 교차해 들어옴, 8번 줄 "기울어지는"은 −6° 기울어짐).
- **색**: 샴페인/와인레드/불씨 오렌지. 강조 단어(silhouette, fire, wild 등)는 오렌지.

### ② 가사 타이밍 (SRT)

1. `talkback-mv/tools/lyric-sync.html`을 브라우저로 열고 음원과 가사를 불러옵니다.
2. 재생하면서 줄이 시작될 때 탭해서 타이밍을 찍고, SRT로 내보냅니다.
3. 직접 손본 SRT를 `lyrics.srt`로 저장합니다.

참고:
- 자동 음성 인식으로 타이밍을 맞추는 건 이번 곡에서 정확하지 않았습니다. **사람이 손본 SRT가 기준**입니다.
- 줄끼리 시간이 겹치면 스크립트가 자동으로 앞 줄을 다음 줄 시작 0.02초 전에 끝냅니다.

### ③ 배경 스틸 생성 (Higgsfield SOUL Cinema)

- API: `POST https://api.higgsfield.ai/higgsfield-ai/soul/cinema`
- 요청: `{prompt, aspect_ratio: "16:9", resolution: "1080p", batch_size: 4}`
- 진행 확인: `GET /requests/{id}/status` → 완료되면 이미지 URL이 나옴
- 인증: `Authorization: Key <id>:<secret>`. **키는 코드나 채팅에 넣지 말고** 클라우드 환경의 네트워크 시크릿으로 저장합니다(프록시가 자동으로 붙여 줌). 스크립트에는 `Key proxy-injected`라고만 씁니다.
- 결과 이미지 다운로드 도메인(`d3u0tzju9qaucj.cloudfront.net`)을 환경의 허용 호스트에 추가해야 합니다.

모든 프롬프트 뒤에 붙인 공통 스타일:

```
, low-key cinematic lighting, deep black background, satin and silk textures, champagne and wine-red tones
with a faint ember glow, 35mm film grain, shallow depth of field, elegant, sensual, minimal,
no text, no letters, no logo, no watermark
```

장면별 프롬프트 (요약):

| 이름 | 쓰인 곳 | 프롬프트 핵심 |
|---|---|---|
| a | 인트로, 훅, 엔딩 | 걸려 있는 샴페인 새틴 천, 위에서 좁은 스포트라이트, 천에 비친 여자 그림자(사람은 안 보임) |
| macro | 벌스 1 | 검은 새틴 주름 매크로, 능선을 따라 가는 샴페인 림라이트 |
| ribbon | 벌스 1 후반 | 어둠 속을 떠다니며 꼬이는 샴페인 실크 리본 |
| night | 벌스/프리 | 어둠 속 와인레드 새틴, 아래에서 올라오는 불씨 빛 |
| chorus | 코러스 | 돛처럼 부풀어 오른 반투명 실크, 아래에서 비치는 오렌지 빛 |
| embers | 코러스 사이, 클라이맥스 | 불씨 위에서 일렁이는 와인레드 실크, 올라가는 불꽃 |
| frame | 벌스 2 ("frame", "box") | 어두운 방의 빈 금장 액자, 아래로 흘러내리는 실크 |
| bridge | 브리지 | 거의 정지한 어둠, 검은 새틴 주름을 따라 가는 가는 빛 한 줄 |

**팁**: 가사가 올라갈 화면 가운데는 어둡게 비워 두라고 프롬프트에 적으면 글자가 잘 읽힙니다.

### ④ 배경 영상 (Kling 3 Pro image-to-video)

배경은 **반드시 영상**으로 만듭니다 (스틸만 쓰면 화면이 죽어 보임).

- API: `POST https://api.higgsfield.ai/kling-video/v3.0/pro/image-to-video`
- 요청: `{prompt, image_url, last_image_url, duration: 10, sound: "off", cfg_scale: 0.5}`
- **`last_image_url`에 `image_url`과 같은 이미지**를 넣으면 첫 프레임과 마지막 프레임이 같아져서 끊김 없이 반복(루프)됩니다.
- 결과: 1080p, 24fps, 10초 → `plates/<이름>.mp4`

모든 영상 프롬프트 뒤에 붙인 공통 문장:

```
Locked-off camera or an extremely slow push-in, smooth slow motion, no cuts, no new objects, no text,
keep the composition and lighting of the first frame, seamless loop back to the first frame.
```

장면별 움직임 예: "The hanging satin sheet sways gently as if touched by a slow breeze, the woman's shadow on it breathes and shifts very slightly, the spotlight flickers softly."

8개 영상을 동시에 요청하면 몇 분 안에 모두 나옵니다. 크레딧이 모자라면 `403 not_enough_credits`가 납니다.

### ⑤ 컷 타임라인 (`shots.json`)

각 항목은 `[시작 초, 배경 이름, 전환 길이(초), 전환 종류]`입니다.

```json
[42.9, "chorus", 0.5, "circleopen"]
```

- 전환 종류는 ffmpeg `xfade`의 이름을 씁니다: `fade`, `fadeblack`, `hblur`, `smoothleft`, `circleopen`, `circleclose`, `radial`, `dissolve`, `rectcrop` 등.
- `black`은 검은 화면.
- `hook:chorus`처럼 `hook:`을 붙이면 "Silk on, silk off" 줄의 뒤쪽 절반에서 배경이 어두워집니다 (가사 "off"에 맞춘 연출).
- 컷은 섹션이 바뀌는 지점(SRT 시작 시간)에 맞춥니다.

### ⑥ 가사 모션 레이어 (`scenes/silk.js`)

**핵심 원칙: 모든 프레임은 "곡 시간 T"만으로 결정됩니다.** 렌더러가 가상 시계로 T를 1/30초씩 넘기며 화면을 캡처하므로 프레임이 정확하게 맞습니다.

섹션 지정 (`SECTION(n)`, n = SRT 줄 번호):

| 줄 | 섹션 | 스타일 |
|---|---|---|
| 1–8 | verse | 기본 |
| 9–12, 33–36 | pre | 영어 글자가 살짝 떠다님 |
| 13–20, 37–44 | chorus | 천천히 커짐 + 큰 "Silk" 외곽선 |
| 21–24, 57–62 | hook | 크게, 빠르게 툭 |
| 25–32 | v2 | 25·26번 줄에 박스 (비틀림 → 깨짐) |
| 45–48 | bridge | 작게, 원형 렌즈로 드러남 |
| 49–56 | chorus3 | 불씨 입자 + 글로우 |
| 63 | end | |

motion-design-studio 기법을 곡 시간에 맞게 옮겨 쓴 것 (원래 모듈은 마우스 반응형이라 직접 다시 구현):

| 기법 | 적용 |
|---|---|
| M01 Kinetic Editorial | 한글 단어가 마스크 안에서 아래→위로 올라옴 |
| M02 Liquid Refraction | 영어 줄이 SVG 물결(feTurbulence + feDisplacementMap) 속에서 정리되며 등장, 퇴장할 때 다시 녹음 |
| M03 Particle Constellation | "fire underneath" 줄과 마지막 코러스: 불씨 입자 240개가 글자 모양으로 모였다가 불꽃처럼 올라감 |
| M15 Variable Type | "Take it slow" 자간이 천천히 좁아짐, 브리지 자간이 숨 쉬듯 움직임 |
| M16 Lens & Projection | 브리지 줄이 움직이는 원형 렌즈로 드러남 |
| M20 Portal | 큰 "Silk" 외곽선이 원형으로 열림, "silk off"가 팝 |

그 밖에:
- 타이틀 카드 "Silk": 5.5–13.8초, 엔딩 189–194초
- 폰트가 다 불러와진 뒤에 글자 위치를 측정합니다 (`measure()`). 측정 전에 렌더하면 입자가 엉뚱한 곳에 모입니다.
- **세로 화면**: 무대가 세로면 자동으로 세로 모드가 됩니다. 글자를 줄이고(한글 96px, 영어 104px), 쉼표·가운데 띄어쓰기 기준으로 2–3줄로 나누고, 화면 폭 90%를 넘으면 자동으로 축소하고, 인스타 하단 UI를 피해 47% 높이에 놓습니다.

### ⑦ 가사 레이어 렌더

렌더러는 한 번에 최대 120초까지라 **절반씩 나눠서 동시에** 돌립니다. `--alpha`를 주면 투명 배경 ProRes 4444 .mov가 나옵니다.

```bash
cd silk-mv
R=../motion-design-studio/scripts/render-video.mjs
# 가로 (기본 1920x1080)
node $R --entry scenes/silk.js --serve . --html stage.html --alpha --fps 30 --duration 97.4 \
  --options '{"songOffset":0,"layer":"text"}'    --out renders/text1.mov &
node $R --entry scenes/silk.js --serve . --html stage.html --alpha --fps 30 --duration 97.4 \
  --options '{"songOffset":97.4,"layer":"text"}' --out renders/text2.mov &
# 세로는 --size 1080x1920 을 붙이고 출력 이름을 text1_reels.mov / text2_reels.mov 로
```

### ⑧ 배경 트랙 빌드 + 합성

```bash
python3 build_bg.py bg       # renders/bg.mp4: 배경 영상을 타임라인대로 이어 붙임
python3 build_bg.py final    # renders/silk.mp4: 배경 + 가사 레이어 + 음원

# 세로 버전
SILK_FMT=reels python3 build_bg.py bg      # renders/bg_reels.mp4
SILK_FMT=reels python3 build_bg.py final   # renders/silk_reels.mp4
```

`bg` 단계에서 하는 일:
- 10초 배경 영상을 컷 길이만큼 반복
- 살짝 확대해서 천천히 패닝 (컷마다 방향 반대)
- `xfade`로 전환
- 훅 구간 어둡게 하기(`lutyuv`)
- 브리지 색 보정(`eq`)
- 필름 그레인(`noise`)

세로 버전은 16:9 배경의 가운데를 1080×1920으로 잘라 씁니다.

### ⑨ 업로드용 인코딩

마스터(약 1.7GB)를 공유용으로 줄입니다.

```bash
ffmpeg -i renders/silk_reels.mp4 -c:v libx264 -preset slow -crf 21 -maxrate 8M -bufsize 16M \
  -pix_fmt yuv420p -profile:v high -r 30 -c:a aac -b:a 192k -ar 48000 -movflags +faststart \
  renders/SILK_lyric_video_reels.mp4
```

결과: 약 170–190MB.

---

## 4. 소요 시간 (3분 15초 곡, 4코어 클라우드 기준)

| 단계 | 시간 |
|---|---|
| 배경 스틸 생성 (4장 × 장면) | 장면당 1–2분 |
| 배경 영상 8개 (동시 요청) | 5–10분 |
| 가사 레이어 렌더 (절반씩 동시) | 약 14분 |
| 배경 트랙 빌드 (가사 렌더와 동시 진행) | 약 14분 |
| 합성 + 음원 | 약 10분 |
| 업로드용 인코딩 | 약 9분 |

가사만 고칠 때: ⑦ + ⑧ final + ⑨ ≈ 35분.

---

## 5. 겪었던 문제와 해결

| 문제 | 원인 / 해결 |
|---|---|
| 미리보기 스틸이 검게 나옴 | 브라우저의 실제 애니메이션 루프가 `render(T)`를 덮어씀 → 미리보기 페이지에서 `requestAnimationFrame`을 막음 |
| "silk on"과 "silk off"가 같이 어두워짐 | 쉼표 앞뒤를 `part` 0/1로 나눠 따로 제어 |
| 짧은 줄이 끝까지 흐릿함 | 등장 시간(`pin`)을 줄 길이에 비례해 짧게 |
| 배경이 정지 화면처럼 보임 | 스틸 대신 Kling 영상 루프로 교체 |
| Higgsfield 403 | 크레딧 부족 → 충전 |
| 결과 이미지 다운로드 실패 | CDN 도메인을 환경 허용 호스트에 추가 |
| 세로에서 "Silk, / silk, slipping…"처럼 어색하게 나뉨 | 가운데에 가장 가까운 쉼표에서 나누도록 수정 |
| 렌더 120초 제한 | 절반씩 렌더 후 concat |

---

## 6. 업로드 체크리스트

- [ ] 유튜브: 가로 1920×1080, H.264, AAC
- [ ] Reels: 세로 1080×1920, **최대 3분** (SILK는 3분 15초라 줄여야 할 수 있음)
- [ ] Shorts: 세로, 최대 3분
- [ ] 가사 오탈자, 강조 단어 색 확인
- [ ] 첫 3초 안에 시선을 끄는지 (Reels/Shorts는 인트로를 줄이는 것도 고려)
- [ ] 폰트 라이선스: Pretendard, Bodoni Moda 모두 OFL (영상 사용 가능)

---

## 7. 참고: 관련 오픈소스 (GitHub ★1만 이상, 2026-12 조사)

리릭비디오 **전용** 스킬은 없었고, 아래가 가장 가까웠습니다.

| 저장소 | 용도 |
|---|---|
| heygen-com/hyperframes | HTML/GSAP → 영상. 구조가 이 파이프라인과 거의 같음 (`npx skills add heygen-com/hyperframes`) |
| OpenMontageInc/OpenMontage | 에이전트형 영상 제작, 단어 단위 자막, 키네틱 타이포 |
| remotion-dev/remotion | React로 영상, SRT 자막 기능 |
| Vincentwei1021/video-shotcraft | Remotion 기반, 비트 싱크 |
| kajisho5/ffmpeg-skill | 노래방식 하이라이트 자막 (`caption.py --karaoke`) |
| m-bain/whisperX | 단어 단위 타임스탬프 → SRT 자동 정렬 보조 |
| Anjok07/ultimatevocalremovergui | 보컬 분리 → 타이밍 정확도 향상 |
