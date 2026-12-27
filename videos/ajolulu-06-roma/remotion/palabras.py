"""Comprueba que cada palabra que espera un dibujo se dice en su escena."""
import json,re,unicodedata
d=json.load(open('src/tiempos.json'))['escenas'];n=lambda s:re.sub('[^a-z0-9]','',unicodedata.normalize('NFD',s.lower()).encode('ascii','ignore').decode());m=0
for a in ('src/escenas1.tsx','src/escenas2.tsx'):
    for x in re.split(r'(?m)^const (?=E\d+ =)',open(a).read())[1:]:
        k=int(re.match(r'E(\d+)',x)[1]);p=[n(w) for w,_ in d[f'e{k:02d}']['palabras']]
        for w,v in re.findall(r"\bw\('(\w+)'(?:, (\d))?\)",x):
            if sum(q.startswith(w) for q in p)<int(v or 1): print(k,w,v); m+=1
print('faltan',m)
