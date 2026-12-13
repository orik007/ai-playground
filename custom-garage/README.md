# Astra 6.3 · Custom Garage

Cílem je otáčet autem v prohlížeči a sledovat, jak se jednotlivé díly při výměně odpojí a znovu nasadí. Prvním plánovaným vozem je žluté Chevrolet Camaro SS 2023 v industriální garáži.

## Příprava modelu

Tato větev zatím obsahuje nástroj pro výběr modelu. Prohlížeč auta ani samotný model zatím nejsou součástí projektu.

Spusťte z adresáře custom-garage v Node.js 20 nebo novějším. Není potřeba instalovat balíčky.

```sh
node tools/inspect-glb.mjs cesta/k/modelu.glb
```

Výpis obsahuje názvy uzlů, sdílené geometrie, materiály a odhad počtu trojúhelníků před případnou optimalizací. Číslo uzlu odliší díly se stejným názvem. Nástroj čte jen hlavičku a JSON souboru GLB 2.0.

- Zkontrolujte samostatné uzly kol, kapoty, nárazníků a křídla. V 3D editoru ověřte, co se skutečně pohne při posunu každého uzlu.
- Ověřte samostatný materiál laku, skel a světel. Sdílený materiál může při přebarvení změnit i další části.
- Před zveřejněním ověřte ročník a výbavu, původ souboru i možnost redistribuce. Zaznamenejte autora, odkaz, licenci a provedené úpravy.

Lokální kandidáty ukládejte do adresáře candidates/, který Git ignoruje.

[Zadání projektu a plán první ukázky](ZADANI.md)
