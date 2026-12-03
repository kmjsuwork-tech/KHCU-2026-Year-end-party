# Output Formats — 출력 형식

## 원칙
- 비율을 바꿀 때 단순 확대·축소·크롭을 하지 않는다. 텍스트 크기, 안전 영역, 카메라 구도, 배치, 동선을 출력 형식에 맞게 다시 설계한다.
- 영상은 프레임 기반으로 재현 가능해야 한다. 포인터·스크롤 이벤트는 사전 정의된 가상 입력 타임라인으로 바꾼다.
- 렌더링 도구나 라이선스 제약이 있으면 명시하고 대체 방식을 제공한다.

## 웹 및 인터랙티브
Desktop web, Tablet web, Mobile web, React application, Single-file HTML, Claude Artifact, Interactive dashboard, Landing page, Event microsite, Presentation website.

## 영상 및 모션그래픽
| 형식 | 비율 | 안전 영역 메모 |
|---|---|---|
| 16:9 landscape | 1920×1080 | 좌우 5%, 상하 7% |
| 9:16 portrait | 1080×1920 | 상단 14%·하단 20% (UI 가림) |
| 1:1 square | 1080×1080 | 가장자리 6% |
| 4:5 social feed | 1080×1350 | 상하 6% |
| 3:4 portrait | 1080×1440 | 상하 6% |
| 4:3 presentation | 1440×1080 | 여백 6% |
| 2:3 portrait | 1080×1620 | 상하 8% |
| 21:9 ultrawide | 2560×1080 | 중앙 안전 구역 유지 |
| Seamless loop | 원본 비율 | 첫·끝 프레임 일치 |
| MP4 / WebM | 위 비율 중 선택 | 권장 30fps, 필요 시 60fps |
| GIF | 480px 이하 권장 | 색 수 256 제한, 용량 주의 |
| PNG sequence | 위 비율 | 프레임 번호 zero-padded |

영상 생성 방법 (현재 지원): `scripts/render-video.mjs`로 1920×1080 16:9 MP4를 만든다. 가상 시계로 프레임을 정확히 한 장씩 캡처하고 ffmpeg(libx264)로 인코딩한다.

```bash
NODE_PATH=<playwright>/node_modules node scripts/render-video.mjs --module m01-kinetic-editorial --duration 4 --fps 30 --out renders/m01.mp4
```

- 출력 해상도는 1920×1080으로 고정. 다른 비율은 아직 지원하지 않는다.
- fps는 24, 25, 30, 60 중 선택. 기본 30.
- 입력 이벤트(포인터·스크롤)는 시뮬레이션하지 않는다. 모듈은 기본 트리거(load)로 렌더링된다.
- ffmpeg가 PATH에 있어야 한다.
- 미리보기용 키프레임 5장만 필요하면 `scripts/capture-keyframes.mjs`를 쓴다. ffmpeg는 이 환경에 기본 설치되어 있지 않을 수 있으며, 없으면 PNG sequence로 출력하고 인코딩 방법을 안내한다.

## 정지 이미지
Keyframe still, Thumbnail (1200×630 또는 1280×720), Open Graph image (1200×630), Poster (사용자 지정 비율).

## 프리셋 값
수치와 전체 목록은 `assets/output-presets.json`을 따른다.
