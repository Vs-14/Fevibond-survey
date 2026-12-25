"""Run python guide/build.py to refresh the portable guide from the survey."""
from pathlib import Path
base = Path(__file__).resolve().parent
root = base.parent
schema = (root / 'survey.js').read_text()
page = (base / 'template.html').read_text()
(root / 'paths.html').write_text(page.replace('/* schema */', schema).replace('/* drawings */', (root / 'art.js').read_text()))
