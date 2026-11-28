"""Copy a whitelisted subset of the sweep's marketplace_stats.json into data/marketplace2026.json.

The site reads every Marketplace number from that data file. Only keys named in KEEP are
copied, so names (packages, accounts, repositories) in the full stats file can't leak into
the public repo. Add a key here when a page needs it.

Usage: python3 -I tools/export_stats.py PATH/TO/marketplace_stats.json
"""
import json
import sys
from pathlib import Path

KEEP = [
    "run.date", "run.listed", "run.integrations", "run.cards", "run.scanned", "run.failed",
    "run.incomplete_rule_timeouts",
    "threats.flagged", "threats.malicious_after_review",
    "exposure.cards_remote_code_version_at_runtime", "exposure.cards_remote_code_pinned",
    "exposure.integrations_login_free_pages",
    "habits.counts", "habits.security_policy_pct",
    "habits.security_gating.main_protected", "habits.security_gating.blocks_on_results",
    "habits.security_levels.apps", "habits.security_levels.reached",
    "growth.repos_created_by_year", "growth.joined_by_year_ai",
    "ai_assisted.like_with_like_counts", "ai_assisted.adoption",
    "owners.accounts", "owners.with_one_app",
    "owners.reach.installs_total", "owners.reach.concentration_counts",
    "release_integrity_and_ownership.release_differs_from_source",
    "release_integrity_and_ownership.release_adds_code_not_in_repo",
    "release_integrity_and_ownership.transferred",
    "release_integrity_and_ownership.new_maintainer_release",
    "secrets.apps_with_strong_format_key_in_shipped_code",
    "activity_by_last_push", "activity_counts",
    "threats.flagged_pct", "threats.what_the_code_did",
    "exposure.integrations_with_known_library_bugs", "exposure.cards_with_known_library_bugs",
    "habits.security_levels.level1_parts", "habits.security_levels.level1_parts_present",
    "habits.security_levels.level2_parts_among_level1", "habits.security_levels.level3_parts_among_level2",
    "habits.security_levels.blocking_check_without_level1", "habits.security_levels.blocking_check_without_level1_missing",
    "habits.security_gating.main_protected_%", "habits.security_gating.blocks_on_results_%",
    "habits.issues.counts", "build_tools",
    "owners.max_apps", "owners.accounts_5plus", "owners.apps_5plus", "owners.orgs_among_5plus",
    "owners.organization_accounts", "owners.5plus_single_publisher_%",
    "owners.reach.wide_reach_accounts", "owners.reach.wide_reach_with_1_app",
    "release_integrity_and_ownership.tag_off_default_branch",
    "release_integrity_and_ownership.no_releases",
    "secrets.apps_scanned", "secrets.apps_with_any_gitleaks_hit", "secrets.reviewed",
    "secrets.kinds", "secrets.private_reporting_enabled_of_58",
    "libraries.packages_total", "libraries.packages_used_by_one_app", "habits.apps_with_a_library_behind",
    "owners.reach.wide_reach_bar_installs",
]


def get(d, path):
    for part in path.split("."):
        if not isinstance(d, dict) or part not in d:
            raise SystemExit(f"missing in stats: {path}")
        d = d[part]
    return d


def put(d, path, value):
    *parents, last = path.split(".")
    for part in parents:
        d = d.setdefault(part, {})
    d[last] = value


def main():
    src = json.loads(Path(sys.argv[1]).read_text())
    out = {"_source": "Exported by tools/export_stats.py from the 2026-11-22 sweep's marketplace_stats.json. Aggregates only."}
    for path in KEEP:
        put(out, path, get(src, path))
    text = json.dumps(out, indent=1, sort_keys=True)
    dest = Path(__file__).resolve().parent.parent / "data" / "marketplace2026.json"
    dest.write_text(text + "\n")
    print(f"wrote {dest.name}: {len(KEEP)} keys, {len(text)} bytes")


if __name__ == "__main__":
    main()
