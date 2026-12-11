"""Fetch only verified official media entries. Run locally from repository checkout.
Does not rewrite manuscript or publish anything; inspect sources and SHA receipts before committing.
"""
from pathlib import Path
from urllib.request import urlopen, Request
import json, hashlib
root = Path(__file__).resolve().parents[2]
manifest = json.loads((root / "media/manifest.json").read_text(encoding="utf-8"))
receipts = {}
for item in manifest["externalImages"]:
    path = root / item["local"]
    if path.parent != root / "media/images":
        raise ValueError("unexpected image destination")
    with urlopen(Request(item["url"], headers={"User-Agent": "LeavingSolarSystemEditorialArchive/1.0"}), timeout=30) as r:
        data = r.read(32 * 1024 * 1024 + 1)
        if r.headers.get_content_type() not in ("image/jpeg", "image/jpg", "application/octet-stream"):
            raise ValueError("unexpected content type")
    if len(data) > 32 * 1024 * 1024 or len(data) < 4 or not data.startswith(b"\xff\xd8\xff") or not data.endswith(b"\xff\xd9"):
        raise ValueError("not a bounded complete JPEG: " + item["id"])
    temp = path.with_suffix(".jpg.part")
    temp.write_bytes(data)
    temp.replace(path)
    receipts[item["id"]] = {"path": item["local"], "url": item["url"], "bytes": len(data), "sha256": hashlib.sha256(data).hexdigest(), "credit": item["credit"]}
    receipt = root / "media/images/receipts.json"
    prior = json.loads(receipt.read_text()) if receipt.exists() else {}
    prior.update(receipts)
    receipt.write_text(json.dumps(prior, ensure_ascii=False, indent=2)+"\n", encoding="utf-8")
    print(item["id"], len(data), receipts[item["id"]]["sha256"])
