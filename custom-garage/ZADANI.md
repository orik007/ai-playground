# Astra 6.3 · Custom Garage

Cílem je fotorealistický 3D konfigurátor aut v prohlížeči. První verze se soustředí na jediné auto, žluté Chevrolet Camaro SS 2023. Dosud je připravený nástroj pro kontrolu GLB. Model i aplikaci je potřeba doplnit.

## První funkční ukázka

1. Prověřit [kandidáta Camaro 2023](https://sketchfab.com/3d-models/d827b355e1b546a4ae54783b10561ec9). Katalog uvádí CC BY, výbavu SS a oddělitelnost dílů zatím nemáme potvrzenou. Stažení přes Sketchfab API vyžaduje přihlášení. Postup kontroly je v [README](README.md). U každého použitého souboru zaznamenat původ a licenci.
2. V adresáři custom-garage založit aplikaci ve Vite s JavaScriptem a Three.js. Připravit statické sestavení s relativními cestami pro provoz v podadresáři. Placené služby použít jen po výslovném souhlasu.
3. Postavit tmavou industriální garáž s LED pásy, neonovým osvětlením, odlesky na laku a stíny na leštěném betonu. Po kliknutí na auto přiblížit kameru. Umožnit otáčení o 360° a přiblížení myší i dotykem.
4. Přidat české ovládání laku, kol, předního nárazníku, kapoty, křídla a podsvícení. Jako vizuální předlohu pro přední díl použít [splitter 1LE](https://extremeonlinestore.com/products/6th-gen-camaro-ss-facelift-1le-splitter-spoiler-lip). Sdílet geometrii disků a pro jednotlivé karoserie definovat polohy úchytů.
5. Při výměně během přibližně jedné sekundy vysunout starý díl a usadit nový. U kol vůz nadzvednout, při změně laku nechat po karoserii přejet světelnou vlnu. Neon se má odrazit na podlaze. Zvuky musí jít vypnout.
6. Ověřit kombinování dílů, rychlé opakované klikání, návrat do původního stavu, uložení do localStorage a obnovení po načtení. Vyzkoušet mobilní i desktopové rozložení a produkční sestavení.

## Další rozšíření

Přidat materiály laku, vlastní barvy, prahy, difuzory, blatníky, výfuky, výšku podvozku, tónování skel a polepy. Doplnit porovnání před a po, náhodné úpravy, režim focení, zvuk startu a automatické otáčení.

Po ověření Camara rozšířit galerii na šest aut. Další vozy jsou červená Chevrolet Corvette C8 2024, fialový Dodge Challenger SRT Hellcat 2023, modrý Ford Mustang GT 2022, bílá Toyota GR Supra A90 2023 a oranžová Toyota GR86 2023.
