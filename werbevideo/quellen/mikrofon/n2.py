import os
d = os.path.dirname(os.path.abspath(__file__))
s = open(d + '/nachbau.html', encoding='utf-8').read()
a = 'background:url(muster-prospekt.png) top center/390px auto no-repeat #fff8e1}'
assert s.count(a) == 1
s = s.replace(a, 'background:url(muster-prospekt.png) -105px 0/600px auto no-repeat #fff8e1}')
assert s.count('.etikett{') == 1
s = s.replace('.etikett{', '.etikett{display:none;')
open(d + '/nachbau2.html', 'w', encoding='utf-8').write(s)
c = open(d + '/nachbau.cjs', encoding='utf-8').read().replace('nachbau.html', 'nachbau2.html').replace('NACHBAU-', 'N2-')
open(d + '/nachbau2.cjs', 'w', encoding='utf-8').write(c)
print('ok')
