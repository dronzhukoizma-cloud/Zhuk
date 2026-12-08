import re,sys
s=open('/home/user/laststation/assets/index.html').read()
i=s.index('<script>',s.index('sprites.js'))
js=s[i:]
cyr=re.compile('[А-Яа-яІіЇїЄєҐґ]')
out=[];k=0;n=len(js)
while k<n:
    ch=js[k]
    if ch in "'\"`":
        q=ch;j=k+1
        while j<n and js[j]!=q:
            if js[j]=='\\':j+=1
            j+=1
        lit=js[k:j+1]
        if cyr.search(lit):
            pre=js[max(0,k-12):k]
            ok=pre.rstrip().endswith('T(') or re.search(r"babble\($",pre) or 'jAdd' in pre
            if not ok: out.append((js.count('\n',0,k),pre[-12:],lit[:110]))
        k=j+1
    elif js.startswith('//',k):
        k=js.index('\n',k)
    elif js.startswith('/*',k):
        k=js.index('*/',k)+2
    else:k+=1
for o in out:print(o)
print(len(out))
