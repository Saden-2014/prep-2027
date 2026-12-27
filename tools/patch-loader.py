p = 'tools/build-exams.py'
s = open(p).read()
if 'PAPERS_EXTRA' not in s:
    s = s.replace('''SUBJECT_EN = {''', '''# extra subjects live in tools/exams_<subject>.py, each exposing PAPERS_EXTRA
import glob as _glob
import sys as _sys
_sys.path.insert(0, os.path.join(ROOT, "tools"))
for _mod in sorted(_glob.glob(os.path.join(ROOT, "tools", "exams_*.py"))):
    _name = os.path.splitext(os.path.basename(_mod))[0]
    _m = __import__(_name)
    PAPERS.extend(getattr(_m, "PAPERS_EXTRA", []))
    print("loaded", _name, len(getattr(_m, "PAPERS_EXTRA", [])))

SUBJECT_EN = {''')
    open(p, 'w').write(s)
print('patched loader')
