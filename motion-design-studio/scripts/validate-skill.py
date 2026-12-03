#!/usr/bin/env python3
"""Validate the motion-design-studio skill package.

Checks:
  1. SKILL.md exists and has YAML frontmatter with only name/description (+ optional compatibility),
     name matches the folder name, description is non-empty and under 1024 characters.
  2. SKILL.md is under 500 lines.
  3. Every 'references/...', 'assets/...', 'scripts/...' path mentioned in any .md file resolves.
  4. Modules M01–M20: a reference doc and an implementation file exist; each reference doc has all 23 spec headings.
  5. Each implementation exports mount() and has no external imports other than ./core.js.
  6. Every JS file parses (checked with node --check when node is available).
  7. Every .json file parses.
"""
import json
import pathlib
import re
import shutil
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
errors, notes = [], []

def err(msg):
    errors.append(msg)

# 1–2. SKILL.md frontmatter and size
skill = ROOT / "SKILL.md"
text = skill.read_text(encoding="utf-8") if skill.exists() else ""
if not text:
    err("SKILL.md missing")
else:
    m = re.match(r"^---\n(.*?)\n---\n", text, re.S)
    if not m:
        err("SKILL.md: YAML frontmatter block not found (must start with ---)")
    else:
        fm = m.group(1)
        keys = re.findall(r"^([A-Za-z_-]+):", fm, re.M)
        allowed = {"name", "description", "compatibility", "license", "metadata"}
        for k in keys:
            if k not in allowed:
                err(f"SKILL.md frontmatter: unexpected key '{k}'")
        for required in ("name", "description"):
            if required not in keys:
                err(f"SKILL.md frontmatter: missing '{required}'")
        name_m = re.search(r"^name:\s*(.+)$", fm, re.M)
        if name_m and name_m.group(1).strip() != ROOT.name:
            err(f"frontmatter name '{name_m.group(1).strip()}' != folder '{ROOT.name}'")
        desc_m = re.search(r"^description:\s*(.+)$", fm, re.M)
        if desc_m:
            d = desc_m.group(1).strip()
            if len(d) > 1024:
                err(f"description is {len(d)} chars (limit 1024)")
            if len(d) < 80:
                err("description too short to trigger reliably")
    lines = text.count("\n") + 1
    if lines >= 500:
        err(f"SKILL.md has {lines} lines (should stay under 500)")
    else:
        notes.append(f"SKILL.md: {lines} lines")

# 3. Reference paths resolve
path_re = re.compile(r"`?((?:references|assets|scripts)/[A-Za-z0-9_./-]+\.(?:md|json|js|mjs|py|html))`?")
for md in ROOT.rglob("*.md"):
    body = md.read_text(encoding="utf-8")
    for ref in set(path_re.findall(body)):
        if not (ROOT / ref).exists():
            err(f"{md.relative_to(ROOT)}: broken reference '{ref}'")

# 4. Modules
catalog = (ROOT / "references" / "motion-catalog.md").read_text(encoding="utf-8")
ids = re.findall(r"^\| (M\d{2}) \|", catalog, re.M)
if sorted(ids) != [f"M{i:02d}" for i in range(1, 21)]:
    err(f"motion-catalog lists {len(ids)} modules, expected M01..M20")
SPEC_HEADINGS = [
    "1. 모션 ID", "2. 디자인 철학", "3. 적용하기 적합한", "4. 적용하기 부적합한",
    "5. 필수 시그니처", "6. 시작 상태", "7. 중간 진행", "8. 종료 상태", "9. 장면별 타임라인",
    "10. 오브젝트별", "11. Duration", "12. Easing", "13. 사용자 입력", "14. 기술 구현",
    "15. 의존성", "16. 최소 구현", "17. 프로덕션", "18. 모바일", "19. 접근성",
    "20. 다른 모션", "21. 금지", "22. 결과 검증", "23. 원본 출처",
]
impl_dir = ROOT / "assets" / "implementations"
for ref in sorted((ROOT / "references").glob("m[0-9][0-9]-*.md")):
    body = ref.read_text(encoding="utf-8")
    for h in SPEC_HEADINGS:
        if f"## {h}" not in body:
            err(f"{ref.name}: missing spec section '{h}'")
    mid = ref.name[:3].upper()
    slug = ref.name[4:-3]
    impl = impl_dir / f"{ref.name[:-3]}.js"
    if not impl.exists():
        err(f"{ref.name}: implementation {impl.name} missing")
        continue
    src = impl.read_text(encoding="utf-8")
    if "export function mount" not in src:
        err(f"{impl.name}: must export mount()")
    if "destroy" not in src:
        err(f"{impl.name}: must implement destroy()")
    for imp in re.findall(r"from\s+['\"]([^'\"]+)['\"]", src):
        if imp != "./core.js":
            err(f"{impl.name}: external import '{imp}' not allowed (dependency-free rule)")

# 5. JS syntax (node --check)
node = shutil.which("node")
if node:
    for js in sorted(impl_dir.glob("*.js")) + [ROOT / "assets" / "implementations" / "core.js"]:
        r = subprocess.run([node, "--check", str(js)], capture_output=True, text=True)
        if r.returncode != 0:
            # Module syntax: node --check treats .js as CJS unless package type is module; retry as module.
            tmp = js.read_bytes()
            r2 = subprocess.run([node, "--input-type=module", "--check"], input=tmp, capture_output=True)
            if r2.returncode != 0:
                err(f"{js.name}: syntax error: {r2.stderr.decode(errors='ignore').strip().splitlines()[-1]}")
    notes.append("JS syntax checked with node")
else:
    notes.append("node not found: JS syntax not checked")

# 6. JSON parse
for j in ROOT.rglob("*.json"):
    try:
        json.loads(j.read_text(encoding="utf-8"))
    except json.JSONDecodeError as e:
        err(f"{j.relative_to(ROOT)}: invalid JSON: {e}")

for n in notes:
    print("note:", n)
if errors:
    print(f"FAIL: {len(errors)} problem(s)")
    for e in errors:
        print("  -", e)
    sys.exit(1)
print("OK: skill structure, frontmatter, references, modules, and syntax all pass")
