# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: accessibility.spec.js >> ♿ Accessibilité - Unaniime >> ✅ Focus visible sur éléments interactifs
- Location: tests/specs/accessibility.spec.js:117:3

# Error details

```
Test timeout of 30000ms exceeded while running "beforeEach" hook.
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - link "Aller au contenu" [ref=e2] [cursor=pointer]:
    - /url: "#content"
  - banner [ref=e3]:
    - generic [ref=e4]:
      - link [ref=e8] [cursor=pointer]:
        - /url: https://unaniime.com
      - generic [ref=e9]:
        - navigation "Menu" [ref=e12]:
          - generic "Permuter le menu" [ref=e13]:
            - list [ref=e14]:
              - listitem [ref=e15]:
                - link "Réalisations" [ref=e17] [cursor=pointer]:
                  - /url: https://unaniime.com/realisations/
                  - generic [ref=e18]: Réalisations
              - listitem [ref=e19]:
                - generic [ref=e20]:
                  - link "Services" [ref=e21] [cursor=pointer]:
                    - /url: https://unaniime.com/services/
                    - generic [ref=e22]: Services
                  - button "Ouvrir Services" [ref=e23] [cursor=pointer]:
                    - generic [ref=e24]:
                      - img [ref=e25]
                      - generic [ref=e27]: Ouvrir Services
              - listitem [ref=e28]:
                - link "Highlight" [ref=e30] [cursor=pointer]:
                  - /url: https://unaniime.com/highlight/
                  - generic [ref=e31]: Highlight
              - listitem [ref=e32]:
                - link "Contact" [ref=e34] [cursor=pointer]:
                  - /url: https://unaniime.com/contact/
                  - generic [ref=e35]: Contact
        - img [ref=e40]
        - paragraph [ref=e44]: .Std®
        - link [ref=e48] [cursor=pointer]:
          - /url: https://unaniimesport.com/
          - img [ref=e49]
        - paragraph [ref=e54]:
          - link ".Spt®" [ref=e55] [cursor=pointer]:
            - /url: https://unaniimesport.com/
  - main [ref=e56]:
    - generic [ref=e58]:
      - generic [ref=e59]:
        - paragraph [ref=e62]: Unaniime.Studio
        - img "Image showreels Unaniime" [ref=e65]
      - generic [ref=e67]:
        - img [ref=e73]
        - paragraph [ref=e77]: Brand Strategy
        - paragraph [ref=e80]: Brand Content
        - paragraph [ref=e83]: Design & graphisme
        - paragraph [ref=e86]: Vidéo production
        - paragraph [ref=e89]: Motion design
        - paragraph [ref=e92]: Webdesign
        - paragraph [ref=e95]: Typographie
      - generic [ref=e99]:
        - list [ref=e100]:
          - generic [ref=e101]:
            - group [ref=e102]:
              - generic [ref=e104]:
                - generic [ref=e105]:
                  - link [ref=e109] [cursor=pointer]:
                    - /url: https://unaniime.com/realisations/triathlon-toulouse-metropole/
                    - img [ref=e110]
                  - paragraph [ref=e114]:
                    - link [ref=e115] [cursor=pointer]:
                      - /url: https://unaniime.com/realisations/triathlon-toulouse-metropole/
                      - text: Triathlon Toulouse Métropole
                - paragraph [ref=e118]: Branding, Event
            - group [ref=e119]:
              - generic [ref=e121]:
                - generic [ref=e122]:
                  - link [ref=e126] [cursor=pointer]:
                    - /url: https://unaniime.com/realisations/avene-routine-de-soins/
                    - img [ref=e127]
                  - paragraph [ref=e131]:
                    - link [ref=e132] [cursor=pointer]:
                      - /url: https://unaniime.com/realisations/avene-routine-de-soins/
                      - text: Avène routine de soins
                - paragraph [ref=e135]: Branding d'espace, Event, Stratégie de marque
            - group [ref=e136]:
              - generic [ref=e138]:
                - generic [ref=e139]:
                  - link [ref=e143] [cursor=pointer]:
                    - /url: https://unaniime.com/realisations/matiuzac/
                    - img [ref=e144]
                  - paragraph [ref=e148]:
                    - link [ref=e149] [cursor=pointer]:
                      - /url: https://unaniime.com/realisations/matiuzac/
                      - text: Matiuzac
                - paragraph [ref=e152]: Branding, Web
            - group [ref=e153]:
              - generic [ref=e155]:
                - generic [ref=e156]:
                  - link [ref=e160] [cursor=pointer]:
                    - /url: https://unaniime.com/realisations/csm-sport-entertainment/
                    - img [ref=e161]
                  - paragraph [ref=e165]:
                    - link [ref=e166] [cursor=pointer]:
                      - /url: https://unaniime.com/realisations/csm-sport-entertainment/
                      - text: CSM Sport & Entertainment
                - paragraph [ref=e169]: Graphisme, Production photos & vidéos
            - group [ref=e170]:
              - generic [ref=e172]:
                - generic [ref=e173]:
                  - link [ref=e177] [cursor=pointer]:
                    - /url: https://unaniime.com/realisations/sollua/
                    - img [ref=e178]
                  - paragraph [ref=e182]:
                    - link [ref=e183] [cursor=pointer]:
                      - /url: https://unaniime.com/realisations/sollua/
                      - text: Sollua
                - paragraph [ref=e186]: Branding, Stratégie de marque, Web
            - group [ref=e187]:
              - generic [ref=e189]:
                - generic [ref=e190]:
                  - link [ref=e194] [cursor=pointer]:
                    - /url: https://unaniime.com/realisations/threepoints/
                    - img [ref=e195]
                  - paragraph [ref=e199]:
                    - link [ref=e200] [cursor=pointer]:
                      - /url: https://unaniime.com/realisations/threepoints/
                      - text: Threepoints
                - paragraph [ref=e203]: Branding, Plateforme digitale, Stratégie de marque
            - group [ref=e204]:
              - generic [ref=e206]:
                - generic [ref=e207]:
                  - link [ref=e211] [cursor=pointer]:
                    - /url: https://unaniime.com/realisations/u-man-patrimoine/
                    - img [ref=e212]
                  - paragraph [ref=e216]:
                    - link [ref=e217] [cursor=pointer]:
                      - /url: https://unaniime.com/realisations/u-man-patrimoine/
                      - text: U.man patrimoine
                - paragraph [ref=e220]: Branding, Plateforme digitale
            - group "3 / 25" [ref=e221]:
              - generic [ref=e223]:
                - generic [ref=e224]:
                  - link [ref=e228] [cursor=pointer]:
                    - /url: https://unaniime.com/realisations/fisher-guy/
                    - img [ref=e229]
                  - paragraph [ref=e233]:
                    - link "Fisher Guy" [ref=e234] [cursor=pointer]:
                      - /url: https://unaniime.com/realisations/fisher-guy/
                - paragraph [ref=e237]: Branding
            - group "4 / 25" [ref=e238]:
              - generic [ref=e240]:
                - generic [ref=e241]:
                  - link [ref=e245] [cursor=pointer]:
                    - /url: https://unaniime.com/realisations/olema/
                    - img [ref=e246]
                  - paragraph [ref=e250]:
                    - link "Olema" [ref=e251] [cursor=pointer]:
                      - /url: https://unaniime.com/realisations/olema/
                - paragraph [ref=e254]: Branding, Direction artistique, Plateforme e-commerce
            - group "5 / 25" [ref=e255]:
              - generic [ref=e257]:
                - generic [ref=e258]:
                  - link [ref=e262] [cursor=pointer]:
                    - /url: https://unaniime.com/realisations/sunbow/
                    - img [ref=e263]
                  - paragraph [ref=e267]:
                    - link "Sunbow" [ref=e268] [cursor=pointer]:
                      - /url: https://unaniime.com/realisations/sunbow/
                - paragraph [ref=e271]: Charte graphique, Direction artistique
            - group "6 / 25" [ref=e272]:
              - generic [ref=e274]:
                - generic [ref=e275]:
                  - link [ref=e279] [cursor=pointer]:
                    - /url: https://unaniime.com/realisations/perlostrea/
                    - img [ref=e280]
                  - paragraph [ref=e284]:
                    - link "Perlostrea" [ref=e285] [cursor=pointer]:
                      - /url: https://unaniime.com/realisations/perlostrea/
                - paragraph [ref=e288]: Branding global, Plateforme e-commerce
            - group "7 / 25" [ref=e289]:
              - generic [ref=e291]:
                - generic [ref=e292]:
                  - link [ref=e296] [cursor=pointer]:
                    - /url: https://unaniime.com/realisations/247-services/
                    - img [ref=e297]
                  - paragraph [ref=e301]:
                    - link "24|7 Services" [ref=e302] [cursor=pointer]:
                      - /url: https://unaniime.com/realisations/247-services/
                - paragraph [ref=e305]: Branding global, Naming, Plateforme digitale
            - group "8 / 25" [ref=e306]:
              - generic [ref=e308]:
                - generic [ref=e309]:
                  - link [ref=e313] [cursor=pointer]:
                    - /url: https://unaniime.com/realisations/lumia/
                    - img [ref=e314]
                  - paragraph [ref=e318]:
                    - link "Lumia" [ref=e319] [cursor=pointer]:
                      - /url: https://unaniime.com/realisations/lumia/
                - paragraph [ref=e322]: Branding global, Naming, Plateforme digitale
            - group "9 / 25" [ref=e323]:
              - generic [ref=e325]:
                - generic [ref=e326]:
                  - link [ref=e330] [cursor=pointer]:
                    - /url: https://unaniime.com/realisations/freres-ladevant/
                    - img [ref=e331]
                  - paragraph [ref=e335]:
                    - link "Frères Ladevant" [ref=e336] [cursor=pointer]:
                      - /url: https://unaniime.com/realisations/freres-ladevant/
                - paragraph [ref=e339]: Branding
            - group "10 / 25" [ref=e340]:
              - generic [ref=e342]:
                - generic [ref=e343]:
                  - link [ref=e347] [cursor=pointer]:
                    - /url: https://unaniime.com/realisations/avene-apothicaire/
                    - img [ref=e348]
                  - paragraph [ref=e352]:
                    - link "Avène apothicaire" [ref=e353] [cursor=pointer]:
                      - /url: https://unaniime.com/realisations/avene-apothicaire/
                - paragraph [ref=e356]: Branding d'espace, Event, Stratégie de marque
            - group "11 / 25" [ref=e357]:
              - generic [ref=e359]:
                - generic [ref=e360]:
                  - link [ref=e364] [cursor=pointer]:
                    - /url: https://unaniime.com/realisations/fisherbox/
                    - img [ref=e365]
                  - paragraph [ref=e369]:
                    - link "Fisherbox" [ref=e370] [cursor=pointer]:
                      - /url: https://unaniime.com/realisations/fisherbox/
                - paragraph [ref=e373]: Branding, Stratégie de marque
            - group "12 / 25" [ref=e374]:
              - generic [ref=e376]:
                - generic [ref=e377]:
                  - link [ref=e381] [cursor=pointer]:
                    - /url: https://unaniime.com/realisations/les-visionnaires/
                    - img [ref=e382]
                  - paragraph [ref=e386]:
                    - link "Les visionnaires" [ref=e387] [cursor=pointer]:
                      - /url: https://unaniime.com/realisations/les-visionnaires/
                - paragraph [ref=e390]: Production photos & vidéos
            - group "13 / 25" [ref=e391]:
              - generic [ref=e393]:
                - generic [ref=e394]:
                  - link [ref=e398] [cursor=pointer]:
                    - /url: https://unaniime.com/realisations/mizuno/
                    - img [ref=e399]
                  - paragraph [ref=e403]:
                    - link "Mizuno" [ref=e404] [cursor=pointer]:
                      - /url: https://unaniime.com/realisations/mizuno/
                - paragraph [ref=e407]: Production photos & vidéos
            - group "14 / 25" [ref=e408]:
              - generic [ref=e410]:
                - generic [ref=e411]:
                  - link [ref=e415] [cursor=pointer]:
                    - /url: https://unaniime.com/realisations/je-suis-personne/
                    - img [ref=e416]
                  - paragraph [ref=e420]:
                    - link "Je suis personne" [ref=e421] [cursor=pointer]:
                      - /url: https://unaniime.com/realisations/je-suis-personne/
                - paragraph [ref=e424]: Branding, Production photos & vidéos, Stratégie de marque
            - group "15 / 25" [ref=e425]:
              - generic [ref=e427]:
                - generic [ref=e428]:
                  - link [ref=e432] [cursor=pointer]:
                    - /url: https://unaniime.com/realisations/lagarrigue/
                    - img [ref=e433]
                  - paragraph [ref=e437]:
                    - link "Lagarrigue" [ref=e438] [cursor=pointer]:
                      - /url: https://unaniime.com/realisations/lagarrigue/
                - paragraph [ref=e441]: Production photos & vidéos, Web
            - group "16 / 25" [ref=e442]:
              - generic [ref=e444]:
                - generic [ref=e445]:
                  - link [ref=e449] [cursor=pointer]:
                    - /url: https://unaniime.com/realisations/nocchio/
                    - img [ref=e450]
                  - paragraph [ref=e454]:
                    - link "Nocchio" [ref=e455] [cursor=pointer]:
                      - /url: https://unaniime.com/realisations/nocchio/
                - paragraph [ref=e458]: Branding, Web
            - group "17 / 25" [ref=e459]:
              - generic [ref=e461]:
                - generic [ref=e462]:
                  - link [ref=e466] [cursor=pointer]:
                    - /url: https://unaniime.com/realisations/fluocaril/
                    - img [ref=e467]
                  - paragraph [ref=e471]:
                    - link "Fluocaril" [ref=e472] [cursor=pointer]:
                      - /url: https://unaniime.com/realisations/fluocaril/
                - paragraph [ref=e475]: Branding d'espace, Event, Print
            - group "18 / 25" [ref=e476]:
              - generic [ref=e478]:
                - generic [ref=e479]:
                  - link [ref=e483] [cursor=pointer]:
                    - /url: https://unaniime.com/realisations/uniique/
                    - img [ref=e484]
                  - paragraph [ref=e488]:
                    - link "Uniique" [ref=e489] [cursor=pointer]:
                      - /url: https://unaniime.com/realisations/uniique/
                - paragraph [ref=e492]: Branding, Stratégie de marque, Web
            - group "19 / 25" [ref=e493]:
              - generic [ref=e495]:
                - generic [ref=e496]:
                  - link [ref=e500] [cursor=pointer]:
                    - /url: https://unaniime.com/realisations/charles-dubouloz/
                    - img [ref=e501]
                  - paragraph [ref=e505]:
                    - link "Charles Dubouloz" [ref=e506] [cursor=pointer]:
                      - /url: https://unaniime.com/realisations/charles-dubouloz/
                - paragraph [ref=e509]: Branding, Web
            - group "20 / 25" [ref=e510]:
              - generic [ref=e512]:
                - generic [ref=e513]:
                  - link [ref=e517] [cursor=pointer]:
                    - /url: https://unaniime.com/realisations/24-7-services/
                    - img [ref=e518]
                  - paragraph [ref=e522]:
                    - link "24/7 Services" [ref=e523] [cursor=pointer]:
                      - /url: https://unaniime.com/realisations/24-7-services/
                - paragraph [ref=e526]: Branding, Graphisme
            - group "21 / 25" [ref=e527]:
              - generic [ref=e529]:
                - generic [ref=e530]:
                  - link [ref=e534] [cursor=pointer]:
                    - /url: https://unaniime.com/realisations/triathlon-toulouse-metropole/
                    - img [ref=e535]
                  - paragraph [ref=e539]:
                    - link "Triathlon Toulouse Métropole" [ref=e540] [cursor=pointer]:
                      - /url: https://unaniime.com/realisations/triathlon-toulouse-metropole/
                - paragraph [ref=e543]: Branding, Event
            - group "22 / 25" [ref=e544]:
              - generic [ref=e546]:
                - generic [ref=e547]:
                  - link [ref=e551] [cursor=pointer]:
                    - /url: https://unaniime.com/realisations/avene-routine-de-soins/
                    - img [ref=e552]
                  - paragraph [ref=e556]:
                    - link "Avène routine de soins" [ref=e557] [cursor=pointer]:
                      - /url: https://unaniime.com/realisations/avene-routine-de-soins/
                - paragraph [ref=e560]: Branding d'espace, Event, Stratégie de marque
            - group "23 / 25" [ref=e561]:
              - generic [ref=e563]:
                - generic [ref=e564]:
                  - link [ref=e568] [cursor=pointer]:
                    - /url: https://unaniime.com/realisations/matiuzac/
                    - img [ref=e569]
                  - paragraph [ref=e573]:
                    - link "Matiuzac" [ref=e574] [cursor=pointer]:
                      - /url: https://unaniime.com/realisations/matiuzac/
                - paragraph [ref=e577]: Branding, Web
            - group "24 / 25" [ref=e578]:
              - generic [ref=e580]:
                - generic [ref=e581]:
                  - link [ref=e585] [cursor=pointer]:
                    - /url: https://unaniime.com/realisations/csm-sport-entertainment/
                    - img [ref=e586]
                  - paragraph [ref=e590]:
                    - link "CSM Sport & Entertainment" [ref=e591] [cursor=pointer]:
                      - /url: https://unaniime.com/realisations/csm-sport-entertainment/
                - paragraph [ref=e594]: Graphisme, Production photos & vidéos
            - group "25 / 25" [ref=e595]:
              - generic [ref=e597]:
                - generic [ref=e598]:
                  - link [ref=e602] [cursor=pointer]:
                    - /url: https://unaniime.com/realisations/sollua/
                    - img [ref=e603]
                  - paragraph [ref=e607]:
                    - link "Sollua" [ref=e608] [cursor=pointer]:
                      - /url: https://unaniime.com/realisations/sollua/
                - paragraph [ref=e611]: Branding, Stratégie de marque, Web
            - group "1 / 25" [ref=e612]:
              - generic [ref=e614]:
                - generic [ref=e615]:
                  - link [ref=e619] [cursor=pointer]:
                    - /url: https://unaniime.com/realisations/threepoints/
                    - img [ref=e620]
                  - paragraph [ref=e624]:
                    - link "Threepoints" [ref=e625] [cursor=pointer]:
                      - /url: https://unaniime.com/realisations/threepoints/
                - paragraph [ref=e628]: Branding, Plateforme digitale, Stratégie de marque
            - group "2 / 25" [ref=e629]:
              - generic [ref=e631]:
                - generic [ref=e632]:
                  - link [ref=e636] [cursor=pointer]:
                    - /url: https://unaniime.com/realisations/u-man-patrimoine/
                    - img [ref=e637]
                  - paragraph [ref=e641]:
                    - link "U.man patrimoine" [ref=e642] [cursor=pointer]:
                      - /url: https://unaniime.com/realisations/u-man-patrimoine/
                - paragraph [ref=e645]: Branding, Plateforme digitale
            - group "3 / 25" [ref=e646]:
              - generic [ref=e648]:
                - generic [ref=e649]:
                  - link [ref=e653] [cursor=pointer]:
                    - /url: https://unaniime.com/realisations/fisher-guy/
                    - img [ref=e654]
                  - paragraph [ref=e658]:
                    - link "Fisher Guy" [ref=e659] [cursor=pointer]:
                      - /url: https://unaniime.com/realisations/fisher-guy/
                - paragraph [ref=e662]: Branding
            - group "4 / 25" [ref=e663]:
              - generic [ref=e665]:
                - generic [ref=e666]:
                  - link [ref=e670] [cursor=pointer]:
                    - /url: https://unaniime.com/realisations/olema/
                    - img [ref=e671]
                  - paragraph [ref=e675]:
                    - link "Olema" [ref=e676] [cursor=pointer]:
                      - /url: https://unaniime.com/realisations/olema/
                - paragraph [ref=e679]: Branding, Direction artistique, Plateforme e-commerce
            - group "5 / 25" [ref=e680]:
              - generic [ref=e682]:
                - generic [ref=e683]:
                  - link [ref=e687] [cursor=pointer]:
                    - /url: https://unaniime.com/realisations/sunbow/
                    - img [ref=e688]
                  - paragraph [ref=e692]:
                    - link "Sunbow" [ref=e693] [cursor=pointer]:
                      - /url: https://unaniime.com/realisations/sunbow/
                - paragraph [ref=e696]: Charte graphique, Direction artistique
        - button "Diapositive précédente" [ref=e697] [cursor=pointer]:
          - img [ref=e698]
        - button "Diapositive suivante" [ref=e701] [cursor=pointer]:
          - img [ref=e702]
      - generic [ref=e705]:
        - heading "On apporte du sens à votre branding ®" [level=2] [ref=e709]
        - generic [ref=e710]:
          - paragraph [ref=e713]:
            - text: N 48° 51’ 32.003”
            - text: E 2° 19’ 12.147”
          - paragraph [ref=e716]: Std Unm.®
      - generic [ref=e718]:
        - generic [ref=e720]:
          - heading "Highlight" [level=2] [ref=e723]
          - img [ref=e728]
        - generic [ref=e730]:
          - paragraph [ref=e733]: Mener des réflexions et maîtriser sa stratégie de marque c’est savoir créer le lien avec sa cible et son audience. Définir son positionnement, construire une image de marque solide pour atteindre des objectifs doit être au coeur de vos stratégies.
          - heading "Articles" [level=3] [ref=e736]:
            - link "Articles" [ref=e737] [cursor=pointer]:
              - /url: https://unaniime.com/highlight/
          - heading "Ressources" [level=3] [ref=e740]:
            - link "Ressources" [ref=e741] [cursor=pointer]:
              - /url: https://unaniime.com/ressources/
          - heading "Workshop & formations" [level=3] [ref=e744]:
            - link "Workshop & formations" [ref=e745] [cursor=pointer]:
              - /url: https://unaniime.com/services/#workshop
  - contentinfo [ref=e746]:
    - generic [ref=e747]:
      - paragraph [ref=e751]: Unm.Std®
      - generic [ref=e752]:
        - heading "Nous sommes le Studio Unaniime." [level=2] [ref=e755]
        - paragraph [ref=e758]:
          - link "Contactez nous et discutons-en." [ref=e759] [cursor=pointer]:
            - /url: https://unaniime.com/contact/
            - text: Contactez nous
            - text: et discutons-en.
        - heading "Créons l’impact et la différence." [level=2] [ref=e764]:
          - text: Créons
          - text: l’impact et la différence.
    - generic [ref=e765]:
      - paragraph [ref=e769]: Unaniime
      - paragraph [ref=e774]: Studio
    - generic [ref=e776]:
      - list [ref=e783]:
        - listitem [ref=e784]:
          - link "Instagram" [ref=e785] [cursor=pointer]:
            - /url: https://www.instagram.com/unaniime___/
            - generic [ref=e786]: Instagram
            - img [ref=e787]
        - listitem [ref=e789]:
          - link "Behance" [ref=e790] [cursor=pointer]:
            - /url: https://www.behance.net/unaniime
            - generic [ref=e791]: Behance
            - img [ref=e792]
        - listitem [ref=e794]:
          - link "Linkedin" [ref=e795] [cursor=pointer]:
            - /url: https://www.linkedin.com/company/unaniime/
            - generic [ref=e796]: Linkedin
            - img [ref=e797]
      - generic [ref=e799]:
        - generic [ref=e800]:
          - link "Sport" [ref=e804] [cursor=pointer]:
            - /url: https://unaniimesport.com/
          - link "Formations" [ref=e808] [cursor=pointer]:
            - /url: https://unaniime.com/services/#workshop
        - paragraph [ref=e811]: On aime réfléchir, étudier, résoudre, créer, collaborer et on aime transformer des idées étonnantes en réalité.
        - navigation "Menu" [ref=e814]:
          - generic "Permuter le menu" [ref=e815]:
            - list [ref=e816]:
              - listitem [ref=e817]:
                - link "Accueil" [ref=e819] [cursor=pointer]:
                  - /url: https://unaniime.com
                  - generic [ref=e820]: Accueil
              - listitem [ref=e821]:
                - link "Réalisations" [ref=e823] [cursor=pointer]:
                  - /url: https://unaniime.com/realisations/
                  - generic [ref=e824]: Réalisations
              - listitem [ref=e825]:
                - link "Services" [ref=e827] [cursor=pointer]:
                  - /url: https://unaniime.com/services/
                  - generic [ref=e828]: Services
              - listitem [ref=e829]:
                - link "Highlight" [ref=e831] [cursor=pointer]:
                  - /url: https://unaniime.com/highlight/
                  - generic [ref=e832]: Highlight
              - listitem [ref=e833]:
                - link "Ressources" [ref=e835] [cursor=pointer]:
                  - /url: https://unaniime.com/ressources/
                  - generic [ref=e836]: Ressources
              - listitem [ref=e837]:
                - link "Contact" [ref=e839] [cursor=pointer]:
                  - /url: https://unaniime.com/contact/
                  - generic [ref=e840]: Contact
    - generic [ref=e842]:
      - paragraph [ref=e846]: Unaniime.Studio 2026®
      - navigation "Menu" [ref=e850]:
        - generic "Permuter le menu" [ref=e851]:
          - list [ref=e852]:
            - listitem [ref=e853]:
              - link "Mentions légales" [ref=e855] [cursor=pointer]:
                - /url: https://unaniime.com/mentions-legales/
                - generic [ref=e856]: Mentions légales
            - listitem [ref=e857]:
              - link "CGV" [ref=e859] [cursor=pointer]:
                - /url: https://unaniime.com/cgv/
                - generic [ref=e860]: CGV
  - generic [ref=e861]:
    - text: 
    - generic [ref=e863]:
      - generic [ref=e864]:
        - generic [ref=e865]: 
        - generic [ref=e866]: "0"
      - generic [ref=e867]: Votre panier
      - generic [ref=e868] [cursor=pointer]: 
    - generic [ref=e870]:
      - generic [ref=e871]: Votre panier est vide
      - link "Retourner aux produits" [ref=e872] [cursor=pointer]:
        - /url: https://unaniime.com/ressources/
    - link "Continuer les achats" [ref=e875] [cursor=pointer]:
      - /url: "#"
    - text:  
  - generic [ref=e877]: desktop
```

# Test source

```ts
  1   | /**
  2   |  * Test Suite: Accessibilité
  3   |  */
  4   | import { test, expect } from '@playwright/test';
  5   | import { HomePage } from '../pages/HomePage.js';
  6   | import { acceptCookies } from '../../utils/cookie.js';
  7   | import { Logger } from '../../utils/logger.js';
  8   | 
  9   | test.describe('♿ Accessibilité - Unaniime', () => {
  10  |   let homePage;
  11  | 
> 12  |   test.beforeEach(async ({ page }) => {
      |        ^ Test timeout of 30000ms exceeded while running "beforeEach" hook.
  13  |     homePage = new HomePage(page);
  14  |     await homePage.load().catch(() => Logger.warn('Load timeout'));
  15  |     await acceptCookies(page);
  16  |   });
  17  | 
  18  |   test('✅ Navigation au clavier fonctionnelle', async () => {
  19  |     Logger.section('Test: Navigation clavier');
  20  |     
  21  |     try {
  22  |       for (let i = 0; i < 5; i++) {
  23  |         await homePage.page.keyboard.press('Tab');
  24  |         await homePage.wait(100);
  25  |       }
  26  |       
  27  |       const focusedElement = await homePage.page.evaluate(() => {
  28  |         return document.activeElement?.tagName || 'NONE';
  29  |       }).catch(() => 'ERROR');
  30  |       
  31  |       Logger.success(`Navigation clavier OK - Element focus: ${focusedElement}`);
  32  |     } catch (error) {
  33  |       Logger.warn('Navigation clavier - erreur non bloquante', error);
  34  |     }
  35  |   });
  36  | 
  37  |   test('✅ Images ont des alt text', async () => {
  38  |     Logger.section('Test: Alt text images');
  39  |     
  40  |     try {
  41  |       const results = await homePage.page.evaluate(() => {
  42  |         const images = Array.from(document.querySelectorAll('img')).slice(0, 20);
  43  |         return {
  44  |           total: images.length,
  45  |           withAlt: images.filter(i => i.hasAttribute('alt')).length,
  46  |           withoutAlt: images.filter(i => !i.hasAttribute('alt')).length,
  47  |         };
  48  |       }).catch(() => ({ total: 0, withAlt: 0, withoutAlt: 0 }));
  49  |       
  50  |       Logger.info(`Images: ${results.total} total, ${results.withAlt} avec alt, ${results.withoutAlt} sans alt`);
  51  |       Logger.success('Images analysées');
  52  |     } catch (error) {
  53  |       Logger.warn('Images alt text - erreur non bloquante', error);
  54  |     }
  55  |   });
  56  | 
  57  |   test('✅ Contraste couleurs acceptable', async () => {
  58  |     Logger.section('Test: Contraste couleurs');
  59  |     
  60  |     try {
  61  |       const results = await homePage.page.evaluate(() => {
  62  |         const elements = Array.from(document.querySelectorAll('button, a, p, h1, h2, h3')).slice(0, 10);
  63  |         return {
  64  |           tested: elements.length,
  65  |           colors: elements.map(el => ({
  66  |             tag: el.tagName,
  67  |             color: window.getComputedStyle(el).color,
  68  |           })),
  69  |         };
  70  |       }).catch(() => ({ tested: 0, colors: [] }));
  71  |       
  72  |       Logger.info(`Éléments testés: ${results.tested}`);
  73  |       Logger.success('Contraste analysé');
  74  |     } catch (error) {
  75  |       Logger.warn('Contraste - erreur non bloquante', error);
  76  |     }
  77  |   });
  78  | 
  79  |   test('✅ Headings hiérarchie correcte', async () => {
  80  |     Logger.section('Test: Hiérarchie headings');
  81  |     
  82  |     try {
  83  |       const headings = await homePage.page.evaluate(() => {
  84  |         return Array.from(document.querySelectorAll('h1, h2, h3, h4, h5, h6'))
  85  |           .map(h => ({ tag: h.tagName, text: h.textContent?.substring(0, 50) }))
  86  |           .slice(0, 10);
  87  |       }).catch(() => []);
  88  |       
  89  |       Logger.info(`Headings trouvés: ${headings.length}`);
  90  |       headings.forEach(h => Logger.info(`  ${h.tag}: ${h.text}`));
  91  |       Logger.success('Hiérarchie headings analysée');
  92  |     } catch (error) {
  93  |       Logger.warn('Headings - erreur non bloquante', error);
  94  |     }
  95  |   });
  96  | 
  97  |   test('✅ Landmarks structurels présents', async () => {
  98  |     Logger.section('Test: Landmarks HTML');
  99  |     
  100 |     try {
  101 |       const landmarks = await homePage.page.evaluate(() => {
  102 |         return {
  103 |           header: !!document.querySelector('header'),
  104 |           main: !!document.querySelector('main'),
  105 |           nav: !!document.querySelector('nav'),
  106 |           footer: !!document.querySelector('footer'),
  107 |         };
  108 |       }).catch(() => ({}));
  109 |       
  110 |       Logger.info('Landmarks trouvés:', landmarks);
  111 |       Logger.success('Structure sémantique validée');
  112 |     } catch (error) {
```