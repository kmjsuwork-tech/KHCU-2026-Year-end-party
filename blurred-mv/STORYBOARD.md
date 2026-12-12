> 출처: motion-design-studio 세션 `references/BLURRED_KEYFRAMES.md` (브랜치 claude/motion-design-studio-skill-afcbyi, 커밋 888d752). 이 파일이 키프레임과 클립 기준의 원본입니다.
> 이 파일의 K 설명은 Midjourney 키프레임 프롬프트(§4)에 그대로 반영했습니다. 실크는 쓰지 않습니다. 배경에는 글자를 넣지 않습니다.

# Blurred 키프레임 체인 (K0–K23)

기준: `TITLE_SEQUENCE_ANALYSIS.md` §6 (6막, 체인, 실크 없음, 인트로는 NØX 크레딧만).
고정값: 오른쪽 위 하나의 따뜻한 광원 / 앰버 점은 오른쪽 1/3·높이 45% / 띠는 높이 52% / 카메라는 계속 전진.

## 변경 제안: 클립 23개
기존 22개 목록의 `00m40s000` 클립은 chorus1과 간주를 합친 28.75초짜리였습니다. 간주는 별도 기획 구간이고, 한 클립을 속도로 늘리기엔 너무 깁니다. 그래서 0:54에서 나눴습니다. 정확한 경계 시간은 `words.tsv`의 chorus1 마지막 어절 끝으로 맞춥니다.
→ 클립 23개, 키프레임 24장(K0–K23). 클립 n = K<sub>n</sub> → K<sub>n+1</sub>.

## 클립 ↔ 구간 매핑

| 클립 | 파일 이름 | 구간 | 길이 | 막 | 시작 → 끝 |
|---|---|---|---|---|---|
| 0 | `00m00s000_intro.mp4` | 0:00.00–0:13.40 | 13.40 | 1 냉기 | K0 → K1 |
| 1 | `00m13s400_불빛이 번진 유리창.mp4` | 0:13.40–0:20.80 | 7.40 | 1 냉기 | K1 → K2 |
| 2 | `00m20s800_모른 척하기엔 늦었어.mp4` | 0:20.80–0:29.10 | 8.30 | 1 냉기 | K2 → K3 |
| 3 | `00m29s100_아슬하게 좁혀지는 거리.mp4` | 0:29.10–0:36.30 | 7.20 | 2 굴절 | K3 → K4 |
| 4 | `00m36s300_감출수록 짙어지는 끌림.mp4` | 0:36.30–0:40.00 | 3.70 | 2 굴절 | K4 → K5 |
| 5 | `00m40s000_세상이 흐려질수록.mp4` | 0:40.00–0:54.00 | 14.00 | 2 굴절 (chorus1) | K5 → K6 |
| 6 | `00m54s000_interlude.mp4` | 0:54.00–1:08.75 | 14.75 | (간주) | K6 → K7 |
| 7 | `01m08s750_말은 아껴, 거린 좁혀.mp4` | 1:08.75–1:15.95 | 7.20 | 3 잿빛 | K7 → K8 |
| 8 | `01m15s950_한 박자 늦춰, 두 눈을 맞춰.mp4` | 1:15.95–1:23.20 | 7.25 | 3 잿빛 | K8 → K9 |
| 9 | `01m23s200_차갑게 굴어도 달아오른 공기.mp4` | 1:23.20–1:30.40 | 7.20 | 3 잿빛 | K9 → K10 |
| 10 | `01m30s400_망설일수록 짙어지는 떨림.mp4` | 1:30.40–1:34.00 | 3.60 | 3 잿빛 | K10 → K11 |
| 11 | `01m34s000_break-01.mp4` | 1:34.00–1:37.83 | 3.83 | 4 앰버 | K11 → K12 |
| 12 | `01m37s830_break-02.mp4` | 1:37.83–1:41.42 | 3.59 | 4 앰버 | K12 → K13 |
| 13 | `01m41s420_break-03.mp4` | 1:41.42–1:45.02 | 3.60 | 4 앰버 | K13 → K14 |
| 14 | `01m45s020_break-04.mp4` | 1:45.02–1:48.62 | 3.60 | 4 앰버 | K14 → K15 |
| 15 | `01m48s620_break-05.mp4` | 1:48.62–1:52.22 | 3.60 | 4 앰버 (드롭) | K15 → K16 |
| 16 | `01m52s220_break-06.mp4` | 1:52.22–1:55.82 | 3.60 | 4 앰버 | K16 → K17 |
| 17 | `01m55s820_break-07.mp4` | 1:55.82–1:59.42 | 3.60 | 4 앰버 | K17 → K18 |
| 18 | `01m59s420_break-08.mp4` | 1:59.42–2:03.35 | 3.93 | 4 앰버 | K18 → K19 |
| 19 | `02m03s350_말없이 네가 다가와.mp4` | 2:03.35–2:18.65 | 15.30 | 5 심연 | K19 → K20 |
| 20 | `02m18s650_아침이 오면 이 밤도.mp4` | 2:18.65–2:31.45 | 12.80 | 6 새벽 | K20 → K21 |
| 21 | `02m31s450_세상이 흐려질수록.mp4` | 2:31.45–2:45.90 | 14.45 | 6 새벽 (chorus2) | K21 → K22 |
| 22 | `02m45s900_outro.mp4` | 2:45.90–3:00.00 | 14.10 | 6 새벽 | K22 → K23 |

곡 끝 3:00.00은 추정값입니다. 음원 길이로 맞춥니다.
댄스 브레이크 클립(3.6초)은 Midjourney 최소 길이(약 5초)보다 짧습니다. 5초로 만들고 `--fit stretch`로 약 1.4배 빠르게 맞춥니다. 브레이크는 빠른 쪽이 어울립니다.

## 키프레임 시각 설명

| K | 시점 | 막 | 화면 |
|---|---|---|---|
| K0 | 0:00.00 | 1 | 거의 검은 차가운 안개. 오른쪽 위 아주 먼 곳에 희미한 빛 번짐만 |
| K1 | 0:13.40 (verse1 첫 가사) | 1 | 안개가 블루그레이로 밝아짐. 오른쪽 1/3, 45% 높이에 아주 작은 앰버 점. 왼쪽 1/3은 비어 있음 |
| K2 | 0:20.80 | 1 | 조금 전진. 전경에 흐린 습기 결(물기 번짐)이 왼쪽에서 들어오기 시작 |
| K3 | 0:29.10 (막 경계) | 1→2 | 습기 결이 렌즈를 거의 다 덮어 화면이 하얗게 흐린 순간. 앰버 점만 흐리게 비침 |
| K4 | 0:36.30 | 2 | 흐림이 걷히며 유리질 굴절의 세계. 차가운 은빛 대각선 광택이 왼쪽 아래 → 앰버 점 쪽으로 흐름 |
| K5 | 0:40.00 (chorus1 진입) | 2 | 앰버 점 자리에 가는 세로 틈이 열려 화면 가까이 다가옴(관통 직전) |
| K6 | 0:54.00 (간주 시작) | 2 | 틈을 통과한 뒤: 52% 높이의 가로 빛 띠 1개, 위아래는 어둠. 띠 위로 안개가 흘러들기 시작 |
| K7 | 1:08.75 (막 경계) | 간주→3 | 안개가 화면을 꽉 채운 순간. 잿빛, 띠는 안개 속에 희미하게만 |
| K8 | 1:15.95 | 3 | 안개가 걷히며 건조한 잿빛 결. 두 빛이 화면 1/3, 2/3 지점에서 출발 |
| K9 | 1:23.20 | 3 | 두 빛이 가운데로 다가옴. 그 사이 어두운 세로 간격 |
| K10 | 1:30.40 (hook2) | 3 | 두 빛이 거의 맞닿음. 간격은 아주 가늘게, 가장자리가 따뜻해짐 |
| K11 | 1:34.00 (막 경계, 브레이크 시작) | 3→4 | 두 빛이 맞닿아 화면 전체가 앰버로 번진 순간 |
| K12 | 1:37.83 | 4 | 앰버 속에서 가는 빛맥(가지)이 중앙에서 자라기 시작. 바탕은 깊은 블루 |
| K13 | 1:41.42 | 4 | 빛맥이 화면 가장자리까지 퍼짐 |
| K14 | 1:45.02 | 4 | 빛맥이 수평으로 정렬되며 가로 띠 3~5개로 나뉨 |
| K15 | 1:48.62 (드롭) | 4 | 가로 띠가 세로 줄무늬로 회전한 직후, 좌우 거울 대칭. 가장 밝고 선명 |
| K16 | 1:52.22 | 4 | 세로 줄무늬가 촘촘해지며 깊이 방향으로 반복(복도처럼) |
| K17 | 1:55.82 | 4 | 스트로브 정점: 줄무늬가 하얗게 과노출된 순간 |
| K18 | 1:59.42 | 4 | 줄무늬가 모션블러처럼 길게 번짐 |
| K19 | 2:03.35 (막 경계, bridge) | 4→5 | 번진 빛이 입자로 흩어지며 거의 검은 깊은 블루. 오른쪽 1/3에 작은 앰버 점이 다시 남음(처음 자리) |
| K20 | 2:18.65 (막 경계) | 5→6 | 암전 직후 아이보리가 아래에서 스며드는 순간. 앰버 점은 그대로 |
| K21 | 2:31.45 (chorus2) | 6 | 아이보리 → 앰버 그러데이션. 52% 띠가 위아래로 여러 겹 늘어남 |
| K22 | 2:45.90 (outro) | 6 | 띠들이 위아래로 벌어지며 화면이 열리기 시작. 앰버 점이 커짐 |
| K23 | 3:00.00 | 6 | 앰버 빛이 화면 전체를 채운 뒤 아주 밝은 아이보리로(페이드아웃 시작 프레임) |

- bridge(K19 → K20)는 원래 루프 허용 구간이었습니다. 체인이라 K19와 K20을 다르게 그리되, 앰버 점의 위치와 크기는 같게 둡니다.
- 인트로 크레딧(NØX Present 또는 로고)은 K0 → K1 클립의 0:02–0:12.9에 왼쪽 1/3 여백에 얹습니다(배경에는 글자를 넣지 않습니다).


## Midjourney 키프레임 프롬프트 (K0–K23, 24장)

```
K0: high-fashion editorial abstract material study, cool blue-grey monochrome field, one warm amber bloom, soft diffused light, shallow depth of field, muted film grain, no people, no objects, no text, 거의 검은 차가운 안개. 오른쪽 위 아주 먼 곳에 희미한 빛 번짐만 --ar 16:9
K1: high-fashion editorial abstract material study, cool blue-grey monochrome field, one warm amber bloom, soft diffused light, shallow depth of field, muted film grain, no people, no objects, no text, 안개가 블루그레이로 밝아짐. 오른쪽 1/3, 45% 높이에 아주 작은 앰버 점. 왼쪽 1/3은 비어 있음 --ar 16:9
K2: high-fashion editorial abstract material study, cool blue-grey monochrome field, one warm amber bloom, soft diffused light, shallow depth of field, muted film grain, no people, no objects, no text, 조금 전진. 전경에 흐린 습기 결(물기 번짐)이 왼쪽에서 들어오기 시작 --ar 16:9
K3: high-fashion editorial abstract material study, cool blue-grey monochrome field, one warm amber bloom, soft diffused light, shallow depth of field, muted film grain, no people, no objects, no text, 습기 결이 렌즈를 거의 다 덮어 화면이 하얗게 흐린 순간. 앰버 점만 흐리게 비침 --ar 16:9
K4: high-fashion editorial abstract material study, cool blue-grey monochrome field, one warm amber bloom, soft diffused light, shallow depth of field, muted film grain, no people, no objects, no text, 흐림이 걷히며 유리질 굴절의 세계. 차가운 은빛 대각선 광택이 왼쪽 아래 → 앰버 점 쪽으로 흐름 --ar 16:9
K5: high-fashion editorial abstract material study, cool blue-grey monochrome field, one warm amber bloom, soft diffused light, shallow depth of field, muted film grain, no people, no objects, no text, 앰버 점 자리에 가는 세로 틈이 열려 화면 가까이 다가옴(관통 직전) --ar 16:9
K6: high-fashion editorial abstract material study, cool blue-grey monochrome field, one warm amber bloom, soft diffused light, shallow depth of field, muted film grain, no people, no objects, no text, 틈을 통과한 뒤: 52% 높이의 가로 빛 띠 1개, 위아래는 어둠. 띠 위로 안개가 흘러들기 시작 --ar 16:9
K7: high-fashion editorial abstract material study, cool blue-grey monochrome field, one warm amber bloom, soft diffused light, shallow depth of field, muted film grain, no people, no objects, no text, 안개가 화면을 꽉 채운 순간. 잿빛, 띠는 안개 속에 희미하게만 --ar 16:9
K8: high-fashion editorial abstract material study, cool blue-grey monochrome field, one warm amber bloom, soft diffused light, shallow depth of field, muted film grain, no people, no objects, no text, 안개가 걷히며 건조한 잿빛 결. 두 빛이 화면 1/3, 2/3 지점에서 출발 --ar 16:9
K9: high-fashion editorial abstract material study, cool blue-grey monochrome field, one warm amber bloom, soft diffused light, shallow depth of field, muted film grain, no people, no objects, no text, 두 빛이 가운데로 다가옴. 그 사이 어두운 세로 간격 --ar 16:9
K10: high-fashion editorial abstract material study, cool blue-grey monochrome field, one warm amber bloom, soft diffused light, shallow depth of field, muted film grain, no people, no objects, no text, 두 빛이 거의 맞닿음. 간격은 아주 가늘게, 가장자리가 따뜻해짐 --ar 16:9
K11: high-fashion editorial abstract material study, cool blue-grey monochrome field, one warm amber bloom, soft diffused light, shallow depth of field, muted film grain, no people, no objects, no text, 두 빛이 맞닿아 화면 전체가 앰버로 번진 순간 --ar 16:9
K12: high-fashion editorial abstract material study, cool blue-grey monochrome field, one warm amber bloom, soft diffused light, shallow depth of field, muted film grain, no people, no objects, no text, 앰버 속에서 가는 빛맥(가지)이 중앙에서 자라기 시작. 바탕은 깊은 블루 --ar 16:9
K13: high-fashion editorial abstract material study, cool blue-grey monochrome field, one warm amber bloom, soft diffused light, shallow depth of field, muted film grain, no people, no objects, no text, 빛맥이 화면 가장자리까지 퍼짐 --ar 16:9
K14: high-fashion editorial abstract material study, cool blue-grey monochrome field, one warm amber bloom, soft diffused light, shallow depth of field, muted film grain, no people, no objects, no text, 빛맥이 수평으로 정렬되며 가로 띠 3~5개로 나뉨 --ar 16:9
K15: high-fashion editorial abstract material study, cool blue-grey monochrome field, one warm amber bloom, soft diffused light, shallow depth of field, muted film grain, no people, no objects, no text, 가로 띠가 세로 줄무늬로 회전한 직후, 좌우 거울 대칭. 가장 밝고 선명 --ar 16:9
K16: high-fashion editorial abstract material study, cool blue-grey monochrome field, one warm amber bloom, soft diffused light, shallow depth of field, muted film grain, no people, no objects, no text, 세로 줄무늬가 촘촘해지며 깊이 방향으로 반복(복도처럼) --ar 16:9
K17: high-fashion editorial abstract material study, cool blue-grey monochrome field, one warm amber bloom, soft diffused light, shallow depth of field, muted film grain, no people, no objects, no text, 스트로브 정점: 줄무늬가 하얗게 과노출된 순간 --ar 16:9
K18: high-fashion editorial abstract material study, cool blue-grey monochrome field, one warm amber bloom, soft diffused light, shallow depth of field, muted film grain, no people, no objects, no text, 줄무늬가 모션블러처럼 길게 번짐 --ar 16:9
K19: high-fashion editorial abstract material study, cool blue-grey monochrome field, one warm amber bloom, soft diffused light, shallow depth of field, muted film grain, no people, no objects, no text, 번진 빛이 입자로 흩어지며 거의 검은 깊은 블루. 오른쪽 1/3에 작은 앰버 점이 다시 남음(처음 자리) --ar 16:9
K20: high-fashion editorial abstract material study, cool blue-grey monochrome field, one warm amber bloom, soft diffused light, shallow depth of field, muted film grain, no people, no objects, no text, 암전 직후 아이보리가 아래에서 스며드는 순간. 앰버 점은 그대로 --ar 16:9
K21: high-fashion editorial abstract material study, cool blue-grey monochrome field, one warm amber bloom, soft diffused light, shallow depth of field, muted film grain, no people, no objects, no text, 아이보리 → 앰버 그러데이션. 52% 띠가 위아래로 여러 겹 늘어남 --ar 16:9
K22: high-fashion editorial abstract material study, cool blue-grey monochrome field, one warm amber bloom, soft diffused light, shallow depth of field, muted film grain, no people, no objects, no text, 띠들이 위아래로 벌어지며 화면이 열리기 시작. 앰버 점이 커짐 --ar 16:9
K23: high-fashion editorial abstract material study, cool blue-grey monochrome field, one warm amber bloom, soft diffused light, shallow depth of field, muted film grain, no people, no objects, no text, 앰버 빛이 화면 전체를 채운 뒤 아주 밝은 아이보리로(페이드아웃 시작 프레임) --ar 16:9
```
