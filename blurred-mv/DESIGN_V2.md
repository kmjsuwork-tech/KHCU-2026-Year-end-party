# BLURRED 배경 설계도 V2 (03번 클립 이후 전면 수정)

상태: 초안. 사용자 승인 전에는 생성하지 않습니다.
적용 범위: 클립 00–02와 키프레임 K0–K3은 그대로 둡니다. 03번 이후(K3→K4 ~ K22→K23, 20개 키프레임, 20개 클립)를 새로 설계합니다. 이미 만든 K4–K11과 클립 03–10은 폐기합니다.

---

## 1. 방향 (레퍼런스 반영)

레퍼런스는 007 타이틀 시퀀스 두 편입니다(`references/TITLE_SEQUENCE_ANALYSIS.md`, 모션 세션 브랜치). 이 설계에 가져오는 것은 아래 다섯 가지입니다.

1. **한 번의 여정**: 카메라는 곡 전체에서 앞으로만 천천히 나아갑니다. 장면은 끊지 않고 매개체(유체, 오브제가 화면을 가리는 순간)로 넘깁니다.
2. **막마다 메인 오브제 1개**: 상징으로 쓰고, 사실적 맥락 없이 크게 놓습니다. 같은 오브제가 다음 막에서 변형되어 돌아옵니다. 오브제는 막당 1~2개로 제한합니다.
3. **미장센 3층**: 전경(흐린 베일, 물기 결) / 중경(메인 오브제) / 배경(블루그레이 빈 공간).
4. **막마다 팔레트 1개 + 재질 1개**: 재질이 막의 이름이 됩니다.
5. **스케일 대비**: 거대한 오브제와 작은 빛 한 점.

이전 기획(V1)의 문제는 이렇습니다. 오브제를 전부 뺐고, 가로 띠 52%와 위쪽 밝음·아래쪽 어둠 구도가 수평선과 바다처럼 읽혔습니다. V2는 두 가지를 바꿉니다.
- 띠는 **수평선이 아니라 황동 막대(오브제)**로 만듭니다. 가장자리가 날카롭고 면이 보여야 합니다.
- 화면 위쪽과 아래쪽에 밝기 그러데이션을 만들지 않습니다. 하늘과 물처럼 층이 쌓이는 구도를 금지합니다.

---

## 2. 고정 미장센 (곡 전체 공통)

| 항목 | 값 |
|---|---|
| 화면 비율 | 16:9 |
| 광원 | 오른쪽 위에서 들어오는 따뜻한 빛 1개 (역광). 광원 위치는 곡 전체 고정 |
| 앰버 점(모티프 "실 한 가닥") | 항상 오른쪽 1/3, 높이 45%. 1막에서는 작은 점, 2막부터 메인 오브제(호박 원석)가 이 자리에 놓임 |
| 수평 기준 | 높이 52%. 황동 막대 또는 황동 루버가 이 높이를 지남 |
| 글자 자리 | 왼쪽 1/3 비움 (가사와 크레딧이 올라감) |
| 카메라 | 전진만, 느린 돌리 인. 회전·좌우 이동 없음 |
| 금지 | 살아 있는 사람, 글자, 로고, 유리창 자체, 비·물방울 특수효과, 실크 천 (조각상·조각 인물은 허용, GUIDELINES.md 기준) |
| 배경 | 블루그레이 단색 빈 공간. 하늘·바다·지평선 구도 금지 |
| 질감 | 필름 그레인 약하게, 얕은 피사계 심도 |

---

## 3. 파트별 설계 (메인 오브제와 미장센)

| 막 | 구간 | 클립 | 키프레임 | 팔레트 · 재질 | 메인 오브제 | 오브제 변화 | 미장센 구성 | 다음 막 매개체 |
|---|---|---|---|---|---|---|---|---|
| 1. 냉기 | 0:00–29.1 | 00–02 | K0–K3 | 블루그레이, 습기 결 | 없음 (승인된 장면 유지) | — | 깊은 안개, 작은 앰버 점 | 유체 삼킴: 습기 결이 화면을 덮고 걷힘 |
| 2. 굴절 | 29.1–54.0 | 03–05 | K3–K6 | 은빛 굴절, 호박색 | **호박 원석 구체** (오른쪽 1/3, 45%) | 안개에서 떠오름 → 표면 굴절 → 세로 틈이 열리고 황동 막대가 52%를 가로지름 | 전경: 흐린 황동 막대 조각. 중경: 원석. 배경: 빈 블루그레이. 광원은 오른쪽 위 | 틈 통과 → 안개로 막 전환 |
| (간주) | 54.0–68.75 | 06 | K6–K7 | 잿빛 | 호박 원석 (안개에 잠김) | 원석이 안개에 묻히고 빛 한 점만 남음 | 전경 안개가 화면을 채움. 중경은 흐린 빛 | 유체 삼킴 |
| 3. 잿빛 | 68.75–94.0 | 07–10 | K7–K11 | 잿빛, 건조한 결 | **가는 금속 고리 2개** (1/3, 2/3 높이 45%에서 출발) | 두 고리가 가운데로 다가와 틈이 좁아짐 → 맞닿음 → 가장자리가 앰버로 달아오름 | 두 고리 사이의 어두운 틈이 세로 축. 고리 가장자리에 광원 역광 | 컬러 플러드: 고리가 맞닿아 화면 전체가 앰버로 |
| 4. 앰버 (댄스 브레이크) | 94.0–123.35 | 11–18 | K11–K19 | 앰버 + 깊은 블루 | **황동 루버(살)** | 빛맥 → 가로 살 3~5개 → 세로 살로 회전(거울 대칭) → 복도처럼 깊이 반복 → 스트로브 과노출 → 모션블러 | 살은 가장자리가 날카롭고 면이 보이게. 살 사이로 앰버 빛이 샘. 전경 없음, 살 자체가 질감 | 입자 디졸브: 살이 흩어져 입자로 |
| 5. 심연 | 123.35–138.65 | 19 | K19→K20 | 거의 검정, 깊은 블루 | **호박 원석(작게)** | 1막과 2막의 원석이 처음 자리(오른쪽 1/3, 45%)로 돌아와 작은 점으로 남음 → 천천히 커짐 | 대부분 암흑. 원석 하나가 전부 | 암전 경유, 아이보리가 아래에서 스밈 |
| 6. 새벽 | 138.65–180.84 | 20–22 | K20–K23 | 아이보리 → 앰버 | **황동 루버가 열리는 창** (4막 살의 재등장) + 호박 원석이 화면 전체로 커짐 | 아래에서 살이 희미하게 떠오름 → 살이 위아래로 벌어짐(창이 열림) → 원석이 화면을 채움 → 아이보리 페이드아웃 | 52% 기준선을 따라 살이 층을 이룸. 장면 전체가 열리는 방향으로 움직임 | 페이드아웃 |

### 막별 설명

**2막 (굴절, 03–05).** 원석은 "감출수록 짙어지는 끌림"입니다. 처음엔 안개 속에 반쯤 묻혀 있다가 눈이 적응하면 드러납니다. 틈은 "세상이 흐려질수록" 열리고, 그때 황동 막대가 52%를 가로질러 코러스 모티프 "선명한 띠"를 처음 보여 줍니다.

**3막 (잿빛, 07–10).** 두 고리는 "아슬하게 좁혀지는 거리"와 "두 눈을 맞춰"의 시각화입니다. 얼굴처럼 읽히지 않게 고리는 얇고 추상적으로 둡니다. 고리 사이의 어두운 틈에는 아무것도 넣지 않습니다.

**4막 (댄스 브레이크, 11–18).** 루버 하나로 리듬을 만듭니다. 살이 가로에서 세로로 바뀌는 것 자체가 비트입니다. 드롭 지점(1:48.6)은 스트로브 정점(K17)에 맞춥니다.

**5막 (심연, 19).** 원석이 처음 자리로 돌아오는 것으로 곡의 중간 고백을 닫습니다.

**6막 (새벽, 20–22).** 1막의 "유리창" 모티프를 루버 창으로 바꿔 돌려줍니다. 창이 열리고 원석이 빛을 채우면서 끝납니다.

---

## 4. 키프레임 이미지 프롬프트 (K4–K23, 영문, Gemini용)

K0–K3은 기존 것을 그대로 씁니다. 아래 20개는 새로 설계한 것입니다. 모든 프롬프트는 앞에 공통 머리말을 붙입니다.

**공통 머리말 (P):**
`Cinematic high-fashion editorial still, 16:9 widescreen, abstract material study with physical objects, cool blue-grey monochrome palette, one warm amber light source from the upper right, soft diffused light, shallow depth of field, muted film grain. No people, no hands, no faces, no text, no letters, no logos, no horizon line, no sky, no sea.`

| 키프레임 | 시간 | 프롬프트 (P 뒤에 붙임) |
|---|---|---|
| K4 | 36.30 | A single enormous amber stone sphere, polished like raw amber resin with warmth inside, floating at the right third, 45% from the top, half emerging from thinning grey fog. Its surface refracts cool light. Foreground: pale soft fog veils, blurred at the frame edge. Left third completely empty. |
| K5 | 40.00 | Camera moved closer to the amber sphere. A cool silver diagonal sheen runs across its surface from lower left toward the amber core. Foreground: one thin brass rod, out of focus, at the left edge. Left third empty, dark blue-grey. |
| K6 | 54.00 | The amber sphere has one thin vertical hairline crack through its centre, warm light leaking out of the gap. A single brass bar with sharp edges crosses the full frame exactly at 52% of the height, sharp against the soft blue-grey haze. Left third empty. |
| K7 | 68.75 | Fog has swallowed the amber sphere; only a faint warm glow remains inside grey haze at the right third, 45%. The brass bar is faint, submerged in fog at 52%. Dense, quiet, grey. |
| K8 | 75.95 | Two thin polished metal rings hover, one entering from the left third and one from the right third, both at 45% height, drifting toward the centre. Each ring is fine and edge-lit by the amber light from upper right. Dark cold space between them. Left third empty. |
| K9 | 83.20 | The two thin metal rings closer to the centre, slightly tilted toward each other, a narrowing dark gap between them. Foreground soft fog wisps. Left third empty. |
| K10 | 90.40 | The two metal rings almost touching at the centre with a hairline gap, their edges warming to amber. Shallow depth of field. Left third empty. |
| K11 | 94.00 | The two rings have merged into one glowing amber ring, filling the frame edge to edge; the whole frame turns amber. Faint brass slats visible through the glow at 52% height. |
| K12 | 98.00 | Amber field. Thin brass slats begin to grow out of the glow as fine straight lines, all horizontal, sharp edges, branching from the centre. Deep blue beneath. |
| K13 | 102.00 | Horizontal brass louvre slats spread across the full frame to the edges, evenly spaced, light passing between them. Deep blue shadows between the slats. |
| K14 | 106.00 | Brass louvres reduced to three to five thick horizontal blades, each a sharp brass edge lit from upper right. Amber and deep blue layered. |
| K15 | 110.00 | The horizontal brass blades rotated into vertical louvres in a mirror-symmetric arrangement, left and right. Brightest and sharpest state, amber light passing through. |
| K16 | 114.00 | Vertical brass louvres densifying and receding into depth like a long corridor, one-point perspective, a warm amber light at the vanishing point. |
| K17 | 118.00 | Strobe peak: the vertical brass louvres overexposed to pale white, edges glowing, almost no shadow. |
| K18 | 121.00 | Vertical louvres stretched into long motion-blur streaks, light smeared vertically through deep blue and amber. |
| K19 | 123.35 | Dark deep blue field. The louvres dissolved into fine particles drifting in the dark. A single small amber stone sphere at the right third, 45% from the top, tiny and isolated. |
| K20 | 138.65 | The small amber stone slightly larger, still isolated in deep blue darkness. Faint ivory light seeping in from the bottom edge. |
| K21 | 151.45 | The amber stone is now a larger translucent sphere at the right third. Several faint horizontal brass slats hover around it at 52% height, layered in depth. Ivory light rising from the lower edge. |
| K22 | 165.90 | Brass louvres pulled apart vertically, like a window opening; the frame splits into layers of light; warm amber light pouring through the opened slats. The amber stone growing at the right third. |
| K23 | 180.84 | Amber light fills the whole frame; the last faint outline of the open brass louvres at the edges. Very bright pale ivory, fade-out start. |

---

## 5. 클립 연결과 모션 문장 (03–22)

클립 n은 K<sub>n</sub> → K<sub>n+1</sub>로 생성합니다. 길이는 구간에 맞추고, 반복하지 않습니다. 모든 클립은 "slow forward camera, no people, no text"를 붙입니다.

| 클립 | 구간 | 길이 | 키프레임 | 모션 문장 |
|---|---|---|---|---|
| 03 아슬하게 좁혀지는 거리 | 29.1–36.3 | 7.2s | K3→K4 | fog thins and the amber stone emerges from the white haze |
| 04 감출수록 짙어지는 끌림 | 36.3–40.0 | 3.7s | K4→K5 | camera pushes toward the stone, a silver sheen slides across its surface |
| 05 세상이 흐려질수록 | 40.0–54.0 | 14.0s | K5→K6 | stone cracks into a hairline, warm light leaks, the brass bar sharpens across 52% |
| 06 간주 | 54.0–68.75 | 14.75s | K6→K7 | fog rolls over the stone and swallows the bar |
| 07 말은 아껴, 거린 좁혀 | 68.75–75.95 | 7.2s | K7→K8 | two thin rings drift in from left and right |
| 08 한 박자 늦춰, 두 눈을 맞춰 | 75.95–83.2 | 7.25s | K8→K9 | rings move toward centre, the dark gap narrows |
| 09 차갑게 굴어도 달아오른 공기 | 83.2–90.4 | 7.2s | K9→K10 | rings nearly touch, edges warm |
| 10 망설일수록 짙어지는 떨림 | 90.4–94.0 | 3.6s | K10→K11 | rings merge into amber, the frame floods |
| 11–18 브레이크 01–08 | 94.0–123.35 | 약 3.6s씩 | K11→K19 | slats grow, turn horizontal, then vertical, then strobe, then motion blur |
| 19 말없이 네가 다가와 | 123.35–138.65 | 15.3s | K19→K20 | the small stone slowly grows in deep blue dark |
| 20 아침이 오면 이 밤도 | 138.65–151.45 | 12.8s | K20→K21 | ivory light rises from below, slats appear around the stone |
| 21 세상이 흐려질수록 (코러스 2) | 151.45–165.9 | 14.45s | K21→K22 | slats pull apart vertically, the window opens |
| 22 아웃트로 | 165.9–180.84 | 14.94s | K22→K23 | light pours through and fills the frame, fade to ivory |

---

## 6. 확인이 필요한 결정

1. **오브제 선택**: 호박 원석, 가는 금속 고리, 황동 루버를 제안합니다. 실크는 철회 상태라 쓰지 않습니다. 다른 오브제로 바꾸면 2–6막 키프레임을 다시 짭니다.
2. **유리창 모티프**: "불빛이 번진 유리창"을 직접 쓰지 않고, 6막에서 루버 창으로 대신합니다. 유리 자체를 넣을지는 결정이 필요합니다.
3. **1막 무오브제**: K0–K3(00–02)은 사용자님이 승인하셨기 때문에 그대로 둡니다. 1막에는 메인 오브제가 없습니다. 원하시면 1막에도 작은 원석 조각을 넣을 수 있습니다. 이 경우 00–02를 다시 만들어야 합니다.
4. **Gemini 엔진**: 이 프롬프트는 영문 자연어로 썼습니다. Gemini에 붙여 주시면 이 문장들을 그대로 씁니다. 모델과 방식(이미지 생성 또는 편집)을 알려 주세요.
5. **크레딧**: 03–22 생성 전에 `simulate_cost`로 다시 계산합니다. 이전 기준으로 남은 구간은 약 8,000크레딧 이상입니다.

---

## 7. 다음 단계 (사용자 승인 후)

1. 이 설계도 승인 또는 수정.
2. Gemini로 K4–K23 이미지 생성. 장면이 수평선이나 바다처럼 읽히는지 먼저 확인.
3. 확인된 키프레임만 Magnific에 올리고 클립 03–22 생성. 순서대로 보고.
4. 타이포 레이어 전환(PLAN §7)은 별도로 구현합니다. 설계도의 막 전환 매개체와 맞춥니다.
