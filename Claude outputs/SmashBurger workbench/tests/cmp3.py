import json,sys,glob
f,key=sys.argv[1:3];txt=open(f).read();dec=json.JSONDecoder()
i=txt.index('{');d=dec.raw_decode(txt[i:])[0]
got={m['name']:m for m in d['result'][0]['matches']}
src={s['name']:s for s in json.load(open('wf/probe.json'))[key]['payload']['styles']}
P=lambda s:[tuple(x.strip() for x in p.split(':',1)) for p in s.split(';') if p.strip()]
n=bad=0;pairs=set()
for k,s in src.items():
    m=got.get(k)
    if not m: print('MISSING',k);bad+=1;continue
    want={'base':P(s['styleLess'])}
    for v,x in s['variants'].items(): want[v]=P(x['styleLess'])
    have={'base':list(m['properties']['base'].get('properties',{}).items())}
    for ps,x in m['properties']['base'].get('pseudos',{}).items():
        if ps!='noPseudo': have['main_'+ps]=list((x.get('properties') or x).items())
    for b,x in m['properties'].get('breakpoints',{}).items(): have[b]=list(x.get('properties',{}).items())
    for v,w in want.items():
        if 'popover' in v: continue
        h=have.get(v)
        if h is None: print('NO VARIANT',k,v,list(have));bad+=1;continue
        n+=len(w)
        if dict(w)!=dict(h): print('VALUE',k,v,set(w)^set(h));bad+=1
        elif [a for a,_ in w]!=[a for a,_ in h]: print('ORDER',k,v,'\n  sent',[a for a,_ in w],'\n  has ',[a for a,_ in h]);bad+=1
extra=[k for k in got if k not in src];print(n,'values',bad,'problems','extra',extra)
