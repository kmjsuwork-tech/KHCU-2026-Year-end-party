# 키프레임 재작업 목록 (Magnific 생성분 검수)

기준: `blurred-mv/DESIGN_V2.md` §4, `blurred-mv/GUIDELINES.md`.
생성 모델: `imagen-nano-banana-2-lite` (장당 60크레딧).

## 판정 요약

| 키프레임 | 판정 | 문제 |
|---|---|---|
| K5 | **재작업** | 원석이 청회색 돌 공처럼 보임. 호박색이 아님. 한쪽이 잘린 형태 |
| K7 | **재작업** | 화면에 "45%", "52%" 글자가 찍힘. 좌우로 나뉜 흰 패널 |
| K9 | 재검토 | 두 고리가 나란히 있어 웨딩링처럼 보임. 간격이 좁아지는 느낌은 약함 |
| K10 | **재작업** | 실제 웨딩링 사진처럼 보임. 좌우 흰 패널 |
| K11 | **재작업** | 호박색 유리 띠처럼 보임. 고리가 화면을 채우는 구도가 아님 |
| K12 | **재작업** | 황동 살이 빗 또는 격자처럼 보임. 호박 빛에서 자라는 가지 느낌이 없음 |
| K13 | 통과 | 가로 황동 루버가 가장자리까지 채움 |
| K14 | 통과 | 가로 황동 블레이드 3~5개. 벽면 그릴이 배경에 있어 살짝 건축적이지만 허용 |
| K16 | **재작업** | 회색 콘크리트 기둥 복도. 황동 루버가 아님 |
| K17 | **재작업** | 천(직물) 등장. 실크 금지 위반 |
| K18 | **재작업** | 커튼 같은 천의 모션블러. 천 금지 위반 |
| K19 | 통과 | 루버 파편이 입자로 흩어지고 작은 호박 원석이 오른쪽 1/3에 남음 |
| K20 | 재검토 | 원석 위치가 오른쪽 1/3보다 조금 오른쪽. 바닥 면이 수평선처럼 보일 수 있음 |
| K21 | 통과 | 원석 주변에 가로 살. 아래쪽 흰 빛이 과하면 K23과 맞춰 조정 |
| K23 | **재작업** | 천 더미와 창. 앰버가 화면을 채우는 구도가 아님 |

재작업: K5, K7, K10, K11, K12, K16, K17, K18, K23 (9장, 540크레딧)
재검토: K9, K20 (2장, 눈으로 다시 확인)
통과: K13, K14, K19, K21 (4장)

## 재작업 프롬프트

공통 머리말 (P):
`Cinematic high-fashion editorial still, 16:9 widescreen, abstract material study with physical objects, cool blue-grey monochrome palette, one warm amber light source from the upper right, soft diffused light, shallow depth of field, muted film grain. No people, no hands, no faces, no fabric, no cloth, no drapery, no text, no numbers, no letters, no logos, no split panels, no collage, no horizon line, no sky, no sea.`

**K5**: A solid translucent amber stone sphere, warm light glowing inside, floating at the right third, 45% from the top, half in fog. A cool silver diagonal sheen crosses its surface from lower left toward the amber core. One thin brass rod, out of focus, at the left edge. Left third empty, dark blue-grey.

**K7**: Fog has swallowed the amber sphere; only a faint warm glow remains inside grey haze at the right third, 45% from the top. A faint brass bar submerged in fog at 52% height. Dense, quiet, grey. Left third empty. Single continuous frame, no overlays.

**K10**: Two thin polished metal rings almost touching at the centre, a hairline gap between them, their edges warming to amber. Dark blue-grey field, shallow depth of field. Left third empty. Single continuous frame.

**K11**: The two rings have merged into one glowing amber ring that fills the frame edge to edge, the whole frame turning amber. Thin brass slats faintly visible through the glow at 52% height. Single continuous frame.

**K12**: Amber glow field. Thin straight brass slats grow out of the glow as fine horizontal lines, sharp edges, branching outward from the centre. Deep blue beneath. Single continuous frame.

**K16**: Vertical brass louvre slats densifying and receding into depth like a long corridor, one-point perspective, warm amber light at the vanishing point. Brass material, not concrete.

**K17**: Strobe peak: vertical brass louvres overexposed to pale white, edges glowing, almost no shadow. No fabric.

**K18**: Vertical brass louvres stretched into long motion-blur streaks, light smeared vertically through deep blue and amber. No fabric, no curtain.

**K23**: Amber light fills the whole frame; the last faint outline of open brass louvres at the edges. Very bright pale ivory, fade-out start. No fabric.

## 재검토 항목

- **K9**: 두 고리가 가운데로 기울며 간격이 좁아지는지 확인. 웨딩링처럼 보이면 더 얇고 추상적인 고리로 다시 생성.
- **K20**: 원석이 오른쪽 1/3, 높이 45%에 있는지 확인. 바닥 면이 수평선처럼 보이면 바닥을 어둡게 하고 면을 없앤 버전 생성.

## Magnific 생성 ID (재작업 전 기존 결과, 참고용)

| 키프레임 | ID |
|---|---|
| K5 | gOQiU6LSXO |
| K7 | 8anHtHZIrU |
| K10 | jUf4sNXLD0 |
| K11 | IfYqm5JtvE |
| K12 | KLt71Oekqp |
| K16 | xSaPL9kjfW |
| K17 | fHMrELqCDY |
| K18 | cp4IThI0eP |
| K23 | P31n9cC42C |

통과 ID: K13 s7ENgiEl8e, K14 rgvyj4Extc, K19 s7ENg3zl8e, K21 LwC9licswO
재검토 ID: K9 s7ENg6Cl8e, K20 XmAuoHjBfo
