#!/usr/bin/env python3
"""Validate motion-design-studio JSON config files.

Usage:
  python3 scripts/validate-config.py assets/motion-presets.json [more.json ...]

Checks: JSON parses; for motion presets, every module has the required keys and
every option key exists in assets/config-schema.json; numeric values are inside
the schema's min/max range. Uses only the standard library (no jsonschema needed).
"""
import json
import pathlib
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SCHEMA = json.loads((ROOT / "assets" / "config-schema.json").read_text(encoding="utf-8"))
PROPS = SCHEMA["properties"]
REQUIRED_MODULE_KEYS = {"id", "name", "defaults"}


def check_value(key, value, errors, where):
    spec = PROPS.get(key)
    if spec is None:
        errors.append(f"{where}: unknown option '{key}' (not in config-schema.json)")
        return
    if "enum" in spec and value not in spec["enum"]:
        errors.append(f"{where}: '{key}'={value!r} not in {spec['enum']}")
    if spec.get("type") in ("number", "integer") and isinstance(value, (int, float)) and not isinstance(value, bool):
        lo, hi = spec.get("minimum"), spec.get("maximum")
        if lo is not None and value < lo:
            errors.append(f"{where}: '{key}'={value} below minimum {lo}")
        if hi is not None and value > hi:
            errors.append(f"{where}: '{key}'={value} above maximum {hi}")
    if spec.get("type") == "boolean" and not isinstance(value, bool):
        errors.append(f"{where}: '{key}' must be boolean")


def validate_motion_presets(data, errors):
    modules = data.get("modules")
    if not isinstance(modules, list) or not modules:
        errors.append("motion-presets: 'modules' must be a non-empty list")
        return 0
    ids = set()
    for m in modules:
        missing = REQUIRED_MODULE_KEYS - set(m)
        where = m.get("id", "?")
        if missing:
            errors.append(f"{where}: missing keys {sorted(missing)}")
            continue
        if m["id"] in ids:
            errors.append(f"{where}: duplicate id")
        ids.add(m["id"])
        for k, v in m["defaults"].items():
            check_value(k, v, errors, where)
    expected = {f"M{i:02d}" for i in range(1, 21)}
    if ids != expected:
        errors.append(f"motion-presets: expected M01..M20, got {sorted(ids)}")
    return len(modules)


def validate_mixer_presets(data, errors):
    for p in data.get("presets", []):
        roles = p.get("roles", {})
        if set(roles) != {"Structure", "Typography", "Motion", "Material", "Color", "Interaction"}:
            # Not every preset needs all six roles, but each assigned role must have one lead module.
            pass
        for role, mod in roles.items():
            if isinstance(mod, list):
                errors.append(f"{p.get('id')}: role '{role}' must have exactly one lead module, got {mod}")
        mods = p.get("modules", [])
        if not (2 <= len(mods) <= 4):
            errors.append(f"{p.get('id')}: must combine 2–4 modules, got {len(mods)}")
    return len(data.get("presets", []))


def main(paths):
    if not paths:
        print(__doc__)
        return 2
    failed = False
    for p in paths:
        errors = []
        try:
            data = json.loads(pathlib.Path(p).read_text(encoding="utf-8"))
        except (OSError, json.JSONDecodeError) as e:
            print(f"FAIL {p}: {e}")
            failed = True
            continue
        name = pathlib.Path(p).name
        if name == "motion-presets.json":
            count = validate_motion_presets(data, errors)
            detail = f"{count} modules"
        elif name == "mixer-presets.json":
            count = validate_mixer_presets(data, errors)
            detail = f"{count} presets"
        else:
            detail = "parsed only"
        if errors:
            failed = True
            print(f"FAIL {p}:")
            for e in errors:
                print("  -", e)
        else:
            print(f"OK   {p} ({detail})")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
