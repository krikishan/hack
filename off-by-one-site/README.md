# Off-by-one Fix Guide (static site)

This is a tiny static website that renders structured bug-fix data (off-by-one example).

## Run locally

Option A (Python, recommended):

```bash
cd /workspace/off-by-one-site
python3 -m http.server 8000
```

Then open http://localhost:8000 in your browser.

Option B (Node):

```bash
npx --yes serve -s /workspace/off-by-one-site -l 8000
```

## Customize content

Edit `data.json` to change the text, code, steps, and resources. The page will render whatever is in that file.

- `bug_description`: Summary of the problem
- `optimal_method`: Preferred approach
- `fixed_code`: Final corrected code
- `detected_errors`: List of detected issues with severity, snippet, etc.
- `fix_steps`: Ordered steps including before/after code and rationale
- `follow_up_QA`: Q&A items
- `extra_resources`: Useful links