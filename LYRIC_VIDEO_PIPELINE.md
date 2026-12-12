# 리릭비디오 제작 파이프라인 (기술 매뉴얼)

`LYRIC_VIDEO_GUIDE.md`(제작 지침)를 이 저장소의 도구로 실행하는 방법입니다. 단계, 명령어, 설정값, 겪은 문제를 SILK와 DARE 사례로 정리했습니다.
- **무엇을, 왜**: 지침 문서
- **어떻게**: 이 문서

---

## 0. Midjourney 배경 워크플로우 (표준)

```
Claude: 구간 표 + Midjourney 프롬프트 + 파일 이름 목록
→ 사용자: Midjourney 키프레임 → 체인 영상(클립 n 끝 = 클립 n+1 시작)
→ 사용자: 정해진 이름으로 저장해 전달
→ Claude: 이름순으로 이어 붙이기 → 모션 타이포 레이어 얹기 → 음원·후보정 합성
```

### 파일 이름 규칙

```
<시작>_<가사>.mp4             시간 형식: MMmSSsmmm (분, 초, 밀리초, 0 채움)
예) 00m13s400_불빛이 번진 유리창.mp4
    00m29s100_아슬하게 좁혀지는 거리.mp4
    00m40s000_세상이 흐려질수록.mp4
가사가 없는 구간은 가사 대신 이름표:
    00m00s000_intro.mp4
    01m34s000_break-01.mp4
```

- **시작** = 그 클립이 맡는 첫 SRT 줄의 시작 시간, **가사** = 그 줄의 가사입니다.
- 0을 채운 형식이라 **이름순 정렬이 곧 타임라인 순서**입니다.
- 각 클립은 다음 클립의 시작 시간까지 화면을 채웁니다. 끝 시간은 이름에 넣지 않습니다.
- 파일 이름에 못 쓰는 문자(`/ \ : * ? " < > |`)는 가사에서 빠집니다.
- 이름 목록은 SRT에서 자동으로 뽑습니다. 예전 형식 `BG_<시작>-<끝>_<구간>.mp4`도 그대로 읽습니다.

```bash
S=motion-design-studio/scripts/bg-timeline.py
python3 $S names song.srt "@0:intro,1-4,5-8,9-14,15-22,@94.0:break-01,@97.6:break-02"
# 00m00s000_intro.mp4
# 00m13s400_불빛이 번진 유리창.mp4   (SRT 1-4) ...
```

### Midjourney 작업 규칙

1. **키프레임 이미지**: 구간 경계마다 한 장씩 생성합니다(클립 N개 → 키프레임 N+1장). 16:9(`--ar 16:9`), 가운데는 가사가 올라갈 수 있게 어둡게 비웁니다. 같은 반복 구간(코러스 1·2·3)은 같은 모티프에 변주만 줍니다(지침 §5-4).
2. **영상 (체인)**: 클립 n은 키프레임 n을 **시작 프레임**, 키프레임 n+1을 **끝 프레임**으로 넣습니다. 앞 클립의 끝과 다음 클립의 시작이 같은 이미지라 이음매가 보이지 않습니다. 같은 이미지를 시작·끝에 넣는 루프는 한 장면을 오래 붙잡을 때만 씁니다.
3. **움직임**: 카메라는 고정이거나 아주 느린 전진, 새 물체 등장·컷·글자 없음으로 지시합니다.
4. **길이**: 구간보다 짧거나 길어도 됩니다. 이어 붙일 때 `--fit stretch`로 속도를 바꿔 구간에 맞춥니다(0.6~1.6배 안쪽이 자연스러움).
5. **해상도**: 가능한 가장 높은 화질로 받습니다. 1080p보다 낮으면 Claude가 AI 업스케일을 합니다(아래 ⑤).

### 이어 붙이기

체인 방식(앞 클립 끝 프레임 = 다음 클립 시작 프레임)으로 만든 클립은 `--fit stretch`로 구간 길이에 맞게 속도를 조절합니다. 반복하면 여정이 되감기기 때문입니다. 지침 §7-4를 참고하세요.

```bash
python3 $S build bg_clips/ renders/bg.mp4 --duration 165.0            # 컷 전환 (--duration 필수: 곡 길이)
python3 $S build bg_clips/ renders/bg.mp4 --duration 165.0 --xfade 0.6  # 0.6초 디졸브
```

- 각 영상은 **자기 시작 시간부터 다음 영상의 시작 시간까지** 화면을 채웁니다(반주 구간 포함, 빈틈 없음). 마지막 영상은 `--duration`까지 채웁니다.
- 첫 영상보다 앞부분(인트로 전)은 검은 화면입니다.
- 1920×1080, 30fps로 맞춥니다(비율이 다르면 가운데를 잘라 채움). 세로는 `--size 1080x1920`을 씁니다.
- 배경끼리의 전환은 컷 또는 짧은 디졸브만 씁니다. **화려한 전환은 모션 타이포 레이어에서** 만듭니다(선이 화면을 가로지르기, 글자 획이 화면을 덮기 등).

### 0-1. 합성 화면 재분할 트랜지션 (일부 장면)

지침 §5-6의 실행 방법입니다. 전체 공정은 아래 순서입니다.

```
Midjourney 배경 → bg-timeline.py로 연결 → 모션 타이포 레이어 렌더(투명 .mov)
→ 합성(배경 + 타이포, 아직 음원·페이드 없음) → 전환 구간만 다시 잘라 트랜지션 렌더
→ 원래 자리에 끼워 넣기 → 음원·그레인·페이드 → 최종 인코딩
```

1. **전환 목록** `transitions.json`을 만듭니다. 항목은 `[중심 시각(초), 길이(초), 기법]`입니다. 예: `[94.0, 0.8, "slice"]`. 곡 전체 3~6곳만 넣습니다.
2. **합성본 만들기**: 배경 + 타이포만 합친 중간본(`renders/comp.mp4`)을 무손실에 가깝게 만듭니다(`-crf 10` 또는 PNG 시퀀스).
3. **전환 구간 프레임 뽑기**: 각 전환의 앞 장면 마지막 부분과 뒤 장면 첫 부분을 PNG로 뽑습니다.
4. **트랜지션 씬 렌더**: 뽑은 프레임을 이미지로 불러 잘라 움직이는 HTML 씬을 곡 시간 T 기준으로 렌더합니다. 슬라이스, 그리드, 샤드, 글자 매트, 줌 스루 등을 씁니다(dare.js처럼 `bgAt(T)`로 그 순간의 프레임을 받음).
5. **끼워 넣기**: 렌더한 전환 클립을 원래 시각에 프레임 단위로 덮어씁니다(`overlay=enable='between(t,a,b)'` 또는 구간 잘라 이어 붙이기). 프레임 번호가 정확히 맞아야 이음매가 안 보입니다.
6. **마무리**: 음원, 그레인, 페이드를 넣고 최종 인코딩합니다(아래 ⑦~⑧).

전환 씬 도구는 첫 적용 곡에서 `motion-design-studio/scripts/`에 만들어 추가합니다.

---

## 1. 전체 흐름

```
① 곡 분석·컨셉 → ② 가사 타이밍(SRT) → ③ 배경 소스(Midjourney 표준, 또는 AI 스틸/영상·받은 클립)
→ ④ 배경 타임라인(컷 또는 내용 기준 리타이밍) → ⑤ (필요 시) AI 업스케일
→ ⑥ 가사 모션 레이어 렌더(투명 .mov) → ⑦ 합성 → ⑦-2 (일부 장면) 합성 화면 재분할 트랜지션 → 음원 + 그레인 + 페이드
→ ⑧ 업로드용 인코딩
```

**배경과 가사를 따로 렌더해서 마지막에 겹치는 구조**입니다. 가사만 고칠 때는 ⑥과 ⑦만 다시 돌리면 됩니다.

### 폴더 구조

```
silk-mv/                     SILK (3분 15초 전곡)
├── lyrics.srt               가사 + 타이밍
├── shots.json               배경 컷 타임라인
├── scenes/silk.js           가사 타이포 모션
├── build_bg.py              배경 트랙 빌드 + 최종 합성
├── plates/                  배경 영상(10초 루프)과 원본 스틸
└── fonts/                   Pretendard Black, Bodoni Moda Italic (OFL)

dare-mv/                     DARE (프리코러스~챈트 35초)
├── DARE.srt                 Whisper 기반 가사 타이밍
├── PLAN.md                  구간 표, 배경 매핑, 연출 규칙
├── bg_chorus.mp4            클립 1~5를 가사에 맞춰 리타이밍한 배경
├── scenes/dare.js           가사 타이포 모션 (가로/세로 자동)
├── frames/, samples/        미리보기용 배경 프레임, 샘플 스틸
└── fonts/                   Instrument Serif, Pretendard (OFL)

joined/                      받은 클립 이어 붙인 결과
공통: stage.html(무대), renders/(결과물, git 제외), audio/(음원, git 제외)
```

- 렌더러: `motion-design-studio/scripts/render-video.mjs`
- 가사 싱크 툴: `talkback-mv/tools/lyric-sync.html`

## 2. 단계별 제작

### ① 곡 분석 · 가사 시트 확정

가사의 오타, 띄어쓰기, 영문 대소문자를 먼저 검수합니다. 그다음 지침 문서의 곡 분석 방법대로 구간 표를 만들고, 구간마다 배경 장면과 글자 효과를 정합니다.

### ② 가사 타이밍 (SRT)

방법 두 가지가 있습니다.

1. **수동 탭** *(SILK)*: `talkback-mv/tools/lyric-sync.html`에서 음원을 재생하며 줄 시작마다 탭하고 SRT로 내보냅니다.
2. **Whisper + 가사 시트 매칭** *(DARE)*:
   - openai-whisper `medium` 모델로 단어 단위 타임스탬프를 뽑습니다.
   - 확정된 가사 시트와 단어를 맞춰 SRT를 만듭니다.
   - 클라우드 환경이면 모델 다운로드 호스트 `openaipublic.azureedge.net`을 허용 호스트에 추가해야 합니다.
   - Whisper는 반주가 큰 구간에서 **없는 문장을 지어내기도 합니다**. DARE에서는 "이 곡은 제가 제일 좋아하는 곡이에요"가 나왔습니다. 그런 구간은 잘라서 따로 다시 돌립니다.

어느 쪽이든 **최종 기준은 사람이 손본 SRT**입니다. 줄끼리 시간이 겹치면 앞 줄을 다음 줄 시작 0.02초 전에 끝냅니다.

### ③ 배경 소스

**A. AI로 직접 생성** *(SILK)*

1. **스틸**: Higgsfield SOUL Cinema
   - 요청: `POST https://api.higgsfield.ai/higgsfield-ai/soul/cinema`, `{prompt, aspect_ratio: "16:9", resolution: "1080p", batch_size: 4}`
   - 진행 확인: `GET /requests/{id}/status`
   - 인증 키는 **코드나 채팅에 절대 넣지 않습니다.** 환경의 네트워크 시크릿으로 저장하면 프록시가 자동으로 붙여 줍니다(스크립트에는 `Key proxy-injected`만 씀).
   - 결과 이미지 CDN(`d3u0tzju9qaucj.cloudfront.net`)을 허용 호스트에 추가합니다.
2. **영상**: Kling 3 Pro image-to-video
   - 요청: `POST https://api.higgsfield.ai/kling-video/v3.0/pro/image-to-video`, `{prompt, image_url, last_image_url, duration: 10, sound: "off", cfg_scale: 0.5}`
   - 체인: `image_url`=키프레임 n, `last_image_url`=키프레임 n+1. 같은 이미지를 넣으면 루프가 됩니다(오래 붙잡는 장면에만).
3. 공통 스타일 문구(스틸):
   ```
   , low-key cinematic lighting, deep black background, satin and silk textures, champagne and wine-red tones
   with a faint ember glow, 35mm film grain, shallow depth of field, elegant, sensual, minimal,
   no text, no letters, no logo, no watermark
   ```
4. 공통 움직임 문구(영상):
   ```
   Locked-off camera or an extremely slow push-in, smooth slow motion, no cuts, no new objects, no text,
   keep the composition and lighting of the first frame, seamless loop back to the first frame.
   ```

SILK 장면 목록:

| 이름 | 쓰인 곳 | 프롬프트 핵심 |
|---|---|---|
| a | 인트로, 훅, 엔딩 | 걸린 샴페인 새틴 천, 좁은 스포트라이트, 천에 비친 여자 그림자 |
| macro | 벌스 1 | 검은 새틴 주름 매크로, 샴페인 림라이트 |
| ribbon | 벌스 1 후반 | 어둠 속을 떠다니는 실크 리본 |
| night | 벌스/프리 | 와인레드 새틴, 아래에서 올라오는 불씨 빛 |
| chorus | 코러스 | 돛처럼 부푼 반투명 실크, 오렌지 역광 |
| embers | 코러스 사이, 클라이맥스 | 불씨 위에서 일렁이는 실크 |
| frame | 벌스 2 | 빈 금장 액자, 흘러내리는 실크 |
| bridge | 브리지 | 거의 정지한 어둠, 주름을 따라 가는 빛 한 줄 |

영상 8개를 동시에 요청하면 5~10분 안에 나옵니다. 크레딧이 부족하면 `403 not_enough_credits`가 납니다.

**B. 받은 클립 쓰기** *(DARE)*

1. 클립마다 마지막 프레임과 다음 클립 첫 프레임을 비교합니다. 중복이면 첫 프레임을 버리고 이어 붙입니다(`joined/combined_1-5.mp4`).
2. 0.5초 간격 프레임으로 **타임라인 시트**를 만들어 장면 내용이 바뀌는 시각을 적습니다. 예: 터널 0–2.5초, 프레임 형성 2.5–3.5초, 폭발 8.5–11.5초.

### ④ 배경 타임라인

**컷 방식** *(SILK)*: `shots.json`의 각 항목은 `[시작 초, 배경 이름, 전환 길이, 전환 종류]`입니다.

```json
[42.9, "chorus", 0.5, "circleopen"]
```

- 전환 종류는 ffmpeg `xfade` 이름을 씁니다(`fade`, `fadeblack`, `hblur`, `circleopen`, `radial`, `dissolve` 등).
- `black`은 검은 화면입니다.
- `hook:chorus`처럼 쓰면 훅 줄의 뒤쪽 절반에서 배경이 어두워집니다.

```bash
python3 build_bg.py bg                     # 가로 배경
SILK_FMT=reels python3 build_bg.py bg      # 세로 배경(가운데 1080x1920 크롭)
```

**내용 기준 리타이밍** *(DARE)*: 원본 구간을 가사 구간에 하나씩 대응시킵니다.

| 원본(초) | 곡 시간(초) | 장면 |
|---|---|---|
| 0–3.0 | 21.50–28.62 | 터널 (프리코러스) |
| 3.0–8.3 | 28.62–34.36 | 프레임 ("draw your lines / fit the frame") |
| 8.3–12.0 | 34.36–37.70 | 폭발 ("네가 정한 세상 밖에") |
| 12.0–16.5 | 37.70–39.94 | 그리드 ("Let the distance grow") |
| 16.5–23.0 | 39.94–43.94 | 그리드 터널 |
| 23.0–25.25 | 43.94–46.75 | 지평선 ("Find me if you dare") |

- 구간마다 `trim` + `setpts` 배율로 길이를 맞춥니다.
- `minterpolate=fps=30:mi_mode=mci:mc_mode=aobmc:vsbmc=1`로 30fps 보간을 합니다.
- 길이가 조금 모자라면 `tpad=stop_mode=clone`으로 채운 뒤 정확히 자릅니다.

### ⑤ AI 업스케일 (원본 해상도가 낮을 때) *(DARE)*

- 받은 클립이 832×464여서 Real-ESRGAN `realesr-general-x4v3`(SRVGGNetCompact)로 4배 키운 뒤 목표 해상도로 줄였습니다.
- 모델 파일은 GitHub releases에서 받습니다(huggingface.co는 막혀 있음).
- CPU 4코어 기준 속도는 다음과 같습니다.
  - 가로 1080p: 프레임당 약 4초 (1057프레임 ≈ 70분)
  - 세로 크롭: 프레임당 약 2초 (≈ 35분)
- **세로 버전은 원본에서 먼저 9:16으로 크롭한 뒤 업스케일합니다.** 1080p 결과물을 다시 자르면 1.8배 확대가 돼서 흐려집니다.
- 스크립트: `up.py`(가로), `up_r.py`(가운데 크롭 → 1080×1920). 원본 프레임 폴더를 받아 PNG로 출력합니다.

### ⑥ 가사 모션 레이어

**핵심 원칙: 모든 프레임은 "곡 시간 T"만으로 결정됩니다.** 렌더러가 가상 시계로 T를 1/30초씩 넘기며 캡처하므로 프레임이 정확하게 맞습니다. 씬 모듈은 `mount(stage, opts)`를 내보내고, `render(T)`가 그 순간의 화면을 그립니다.

SILK에서 쓴 motion-design-studio 기법:

| 기법 | 적용 |
|---|---|
| M01 Kinetic Editorial | 한글 단어가 마스크 안에서 아래→위로 올라옴 |
| M02 Liquid Refraction | 영어 줄이 SVG 물결 속에서 정리되며 등장 |
| M03 Particle Constellation | 불씨 입자 240개가 글자 모양으로 모였다가 올라감 |
| M15 Variable Type | 자간이 천천히 좁아지거나 숨 쉬듯 움직임 |
| M16 Lens & Projection | 브리지 줄이 원형 렌즈로 드러남 |
| M20 Portal | 큰 "Silk" 외곽선이 원형으로 열림 |

DARE의 절제된 모션 언어:

| 동작 | 구현 |
|---|---|
| 영어 등장 | 글자별 outExpo로 블러 9px → 0, 0.22em 아래에서 올라옴, 글자 간 시차 |
| 한글 등장 | 단어 마스크 안에서 108% 아래 → 제자리 |
| 자간 | 넓게 시작해서 천천히 제자리로 (settle) |
| 머무는 동안 | 2% 천천히 확대 |
| 퇴장 | 10px 위로 뜨며 자간이 벌어지고 블러 7px로 사라짐. 다음 줄 시작과 동시에 끝남 |
| 챈트 | 가운데에서 양옆으로 열리며 초점이 잡힘 |
| 메아리 | 단어가 2.5% 숨 쉬고, 외곽선 복제본이 16% 커지며 사라짐 |
| 시그니처 | 가는 선(1px) 스윕, 선 프레임 그리기 → 좁혀짐 → 폭발에 맞춰 벌어짐 |

공통 주의:
- 폰트가 다 불러와진 뒤 글자 위치를 측정합니다(`measure()`). 그 전에 렌더하면 입자나 시차가 엉뚱한 곳을 기준으로 잡힙니다.
- **세로 화면**: 무대가 세로면 자동으로 세로 모드가 됩니다(지침 문서의 포맷 규칙 참고). DARE는 챈트와 콜(YOUR LINES)을 단어별로 위아래로 쌓습니다.

렌더는 한 번에 최대 120초까지입니다. 긴 곡은 나눠서 동시에 돌립니다. `--alpha`를 주면 투명 배경 ProRes 4444 .mov가 나옵니다.

```bash
R=../motion-design-studio/scripts/render-video.mjs
# SILK: 절반씩 동시에
node $R --entry scenes/silk.js --serve . --html stage.html --alpha --fps 30 --duration 97.4 \
  --options '{"songOffset":0,"layer":"text"}'    --out renders/text1.mov &
node $R --entry scenes/silk.js --serve . --html stage.html --alpha --fps 30 --duration 97.4 \
  --options '{"songOffset":97.4,"layer":"text"}' --out renders/text2.mov &

# DARE: 곡 21.5초부터 35.2333초, 세로는 --size 1080x1920
node $R --entry scenes/dare.js --serve . --html stage.html --alpha --fps 30 --size 1080x1920 \
  --duration 35.2333 --options '{"songOffset":21.5,"layer":"text"}' --out renders/text_reels.mov
```

### ⑦ 합성 + 음원 + 그레인 + 페이드

SILK:

```bash
python3 build_bg.py final                  # 가로
SILK_FMT=reels python3 build_bg.py final   # 세로
```

DARE (업스케일 프레임 + 가사 레이어 + 음원 구간):

```bash
ffmpeg -framerate 30 -i up/%04d.png -i renders/text_reels.mov -ss 21.5 -t 35.2333 -i DARE.mp3 \
  -filter_complex "[0:v]noise=alls=4:allf=t[b];[b][1:v]overlay=format=auto,fade=t=out:st=32.23:d=3,format=yuv420p[v];\
[2:a]afade=t=in:d=0.3,afade=t=out:st=31.73:d=3.5[a]" \
  -map "[v]" -map "[a]" -c:v libx264 -preset slow -crf 18 -maxrate 14M -bufsize 28M \
  -c:a aac -b:a 256k -movflags +faststart renders/DARE_chorus_reels.mp4
```

### ⑧ 출력 기준 · 업로드용 인코딩

- **최종 마스터**:
  - 해상도: 16:9 `3840x2160` 또는 `1920x1080`
  - 프레임 레이트: 24fps(시네마틱, 손맛) 또는 30/60fps(매끈한 팝, 키네틱)
  - 오디오: 48kHz 24bit (또는 AAC 320kbps)
- **세로**: 1080×1920. 가로와 같은 레이어로 다시 렌더합니다.
- **공유용**: 마스터(SILK 약 1.7GB)를 줄입니다. 결과는 약 170~190MB(3분 15초 기준)입니다.

```bash
ffmpeg -i master.mp4 -c:v libx264 -preset slow -crf 21 -maxrate 8M -bufsize 16M \
  -pix_fmt yuv420p -profile:v high -r 30 -c:a aac -b:a 192k -ar 48000 -movflags +faststart out.mp4
```

## 3. 소요 시간 (4코어 클라우드 기준)

| 단계 | 시간 |
|---|---|
| 배경 스틸 생성 (4장 × 장면) | 장면당 1~2분 |
| 배경 영상 8개 (동시 요청) | 5~10분 |
| AI 업스케일 1057프레임 | 가로 약 70분 / 세로 약 35분 |
| 가사 레이어 렌더 | 3분 15초 곡을 절반씩 동시에 약 14분 |
| 합성 + 음원 (3분 곡) | 약 10분 |
| 업로드용 인코딩 (3분 곡) | 약 9분 |

가사만 고칠 때(SILK): 렌더 + 합성 + 인코딩 ≈ 35분.

## 4. 겪었던 문제와 해결

| 문제 | 원인 / 해결 |
|---|---|
| 미리보기 스틸이 검게 나오거나 시간이 안 맞음 | 브라우저 애니메이션 루프가 `render(T)`를 덮어씀 → 미리보기 페이지에서 `requestAnimationFrame`을 막음 |
| "silk on"과 "silk off"가 같이 어두워짐 | 쉼표 앞뒤를 나눠 따로 제어 |
| 짧은 줄이 끝까지 흐릿함 | 등장 시간을 줄 길이에 비례해 짧게 |
| 배경이 정지 화면처럼 보임 | 스틸 대신 영상 루프로 교체 |
| Higgsfield 403 / 이미지 다운로드 실패 | 크레딧 충전 / CDN 도메인을 허용 호스트에 추가 |
| 세로에서 줄이 어색하게 나뉨 | 가운데에 가장 가까운 쉼표·띄어쓰기에서 나눔 |
| 렌더 120초 제한 | 나눠서 렌더 후 이어 붙임 |
| Whisper가 없는 문장을 만듦 | 해당 구간만 잘라 다시 전사 |
| 배경 장면이 가사와 어긋남 | 클립 경계가 아니라 장면 내용 기준으로 리타이밍 |
| 영문 폰트가 촌스럽다는 피드백 | 그로테스크 → 세리프 이탤릭. 비교 이미지로 먼저 선택 |
| 모션이 싸 보인다는 피드백 | 바운스·RGB 분리·회전 제거, 긴 expo 감속과 블러 초점으로 교체 |
| 두 줄이 겹쳐 보임 | 퇴장이 다음 줄 시작 시점에 끝나도록 계산 |
| 메아리 전 단어 위치가 튐 | 첫 메아리 전 값이 NaN → 값이 없을 때를 따로 처리 |
| 세로 크롭이 흐림 | 원본에서 먼저 크롭한 뒤 업스케일 |

## 5. 참고: 관련 오픈소스 (GitHub ★1만 이상, 2026-12 조사)

리릭비디오 **전용** 스킬은 없었고, 아래가 가장 가까웠습니다.

| 저장소 | 용도 |
|---|---|
| heygen-com/hyperframes | HTML/GSAP → 영상. 구조가 이 파이프라인과 거의 같음 |
| OpenMontageInc/OpenMontage | 에이전트형 영상 제작, 단어 단위 자막, 키네틱 타이포 |
| remotion-dev/remotion | React로 영상 제작, SRT 자막 기능 |
| Vincentwei1021/video-shotcraft | Remotion 기반, 비트 싱크 |
| kajisho5/ffmpeg-skill | 노래방식 하이라이트 자막 |
| m-bain/whisperX | 단어 단위 타임스탬프 → SRT 자동 정렬 보조 |
| Anjok07/ultimatevocalremovergui | 보컬 분리 → 타이밍 정확도 향상 |
| xinntao/Real-ESRGAN | 저해상도 AI 클립 업스케일 *(DARE)* |
