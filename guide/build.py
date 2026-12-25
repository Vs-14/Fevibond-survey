"""Run python guide/build.py to refresh the portable guide from the survey."""
from pathlib import Path
base = Path(__file__).resolve().parent
root = base.parent
app = (root / 'app.js').read_text()
schema = app[app.index('const BRANDS'):app.index('let packOk')]
schema = schema.replace('const questions = retail ?', 'const questionnaire = retail => retail ?')
page = (base / 'template.html').read_text()
(root / 'paths.html').write_text(page.replace('/* schema */', schema).replace('/* drawings */', (root / 'art.js').read_text()))
