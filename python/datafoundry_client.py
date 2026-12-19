import os, json, urllib.request
from urllib.error import HTTPError

class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *args):
        return None

class DataFoundry:
    """One direct key. Pass flat JSON-compatible payloads to call()."""
    def __init__(self, key=None, timeout=90):
        self.key = key or os.environ.get("DATAFOUNDRY_KEY")
        if not self.key:
            raise ValueError("Set DATAFOUNDRY_KEY")
        self.timeout = timeout
        self.opener = urllib.request.build_opener(NoRedirect())

    def call(self, action, payload):
        if action not in ACTIONS:
            raise ValueError("Unknown action")
        req = urllib.request.Request("https://datafoundry-tools.parcel-ops.workers.dev/v1/" + action,
            data=json.dumps(payload, allow_nan=False).encode(),
            headers={"User-Agent": "DataFoundry-Python/0.1.0", "Authorization": "Bearer " + self.key, "Content-Type": "application/json"})
        try:
            with self.opener.open(req, timeout=self.timeout) as res:
                return json.load(res) if res.headers.get_content_type() == "application/json" else res.read()
        except HTTPError as exc:
            raise RuntimeError("DataFoundry request failed with HTTP %s" % exc.code) from None
ACTIONS = ["calibrate","compare","audit","rates","late"]
