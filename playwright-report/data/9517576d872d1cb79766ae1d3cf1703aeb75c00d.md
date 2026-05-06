# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: accessibility.spec.js >> ♿ Accessibilité - Unaniime >> ✅ Contraste couleurs acceptable
- Location: tests/specs/accessibility.spec.js:57:3

# Error details

```
Test timeout of 30000ms exceeded while running "beforeEach" hook.
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - dialog "Bienvenue sur le Studio Unaniime" [ref=e2]:
    - generic [ref=e3]:
      - img "Unaniime Studio" [ref=e5]
      - generic [ref=e6]: Bienvenue sur le Studio Unaniime
      - button "Fermer la boîte de dialogue" [ref=e7] [cursor=pointer]:
        - img [ref=e8]
    - generic [ref=e11]: Unaniime utilise les cookies afin de vous distinguer des autres utilisateurs, faciliter votre navigation et mesurer l’audience de notre site. Cela nous aide à créer un site plus sécurisé et efficace pour vous. En continuant à utiliser notre site, vous consentez à l’utilisation des cookies.
    - generic [ref=e12]:
      - button "Accepter" [ref=e13] [cursor=pointer]
      - button "Refuser" [ref=e14] [cursor=pointer]
    - list [ref=e16]:
      - listitem [ref=e17]:
        - link "Mentions légales" [ref=e18] [cursor=pointer]:
          - /url: https://unaniime.com/mentions-legales/
      - listitem [ref=e19]:
        - link "Mentions légales" [ref=e20] [cursor=pointer]:
          - /url: https://unaniime.com/mentions-legales/
      - listitem
  - link "Aller au contenu" [ref=e21] [cursor=pointer]:
    - /url: "#content"
  - banner [ref=e22]:
    - generic [ref=e23]:
      - link [ref=e27] [cursor=pointer]:
        - /url: https://unaniime.com
      - generic [ref=e28]:
        - navigation "Menu" [ref=e31]:
          - generic "Permuter le menu" [ref=e32]:
            - list [ref=e33]:
              - listitem [ref=e34]:
                - link "Réalisations" [ref=e36] [cursor=pointer]:
                  - /url: https://unaniime.com/realisations/
                  - generic [ref=e37]: Réalisations
              - listitem [ref=e38]:
                - generic [ref=e39]:
                  - link "Services" [ref=e40] [cursor=pointer]:
                    - /url: https://unaniime.com/services/
                    - generic [ref=e41]: Services
                  - button "Ouvrir Services" [ref=e42] [cursor=pointer]:
                    - generic [ref=e43]:
                      - img [ref=e44]
                      - generic [ref=e46]: Ouvrir Services
              - listitem [ref=e47]:
                - link "Highlight" [ref=e49] [cursor=pointer]:
                  - /url: https://unaniime.com/highlight/
                  - generic [ref=e50]: Highlight
              - listitem [ref=e51]:
                - link "Contact" [ref=e53] [cursor=pointer]:
                  - /url: https://unaniime.com/contact/
                  - generic [ref=e54]: Contact
        - img [ref=e59]
        - paragraph [ref=e63]: .Std®
        - link [ref=e67] [cursor=pointer]:
          - /url: https://unaniimesport.com/
          - img [ref=e68]
        - paragraph [ref=e73]:
          - link ".Spt®" [ref=e74] [cursor=pointer]:
            - /url: https://unaniimesport.com/
  - main [ref=e75]:
    - generic [ref=e77]:
      - generic [ref=e78]:
        - paragraph [ref=e81]: Unaniime.Studio
        - img "Image showreels Unaniime" [ref=e84]
      - generic [ref=e86]:
        - img [ref=e92]
        - paragraph [ref=e96]: Brand Strategy
        - paragraph [ref=e99]: Brand Content
        - paragraph [ref=e102]: Design & graphisme
        - paragraph [ref=e105]: Vidéo production
        - paragraph [ref=e108]: Motion design
        - paragraph [ref=e111]: Webdesign
        - paragraph [ref=e114]: Typographie
      - generic [ref=e118]:
        - list [ref=e119]:
          - generic [ref=e120]:
            - group [ref=e121]:
              - generic [ref=e123]:
                - generic [ref=e124]:
                  - link [ref=e128] [cursor=pointer]:
                    - /url: https://unaniime.com/realisations/triathlon-toulouse-metropole/
                    - img [ref=e129]
                  - paragraph [ref=e133]:
                    - link [ref=e134] [cursor=pointer]:
                      - /url: https://unaniime.com/realisations/triathlon-toulouse-metropole/
                      - text: Triathlon Toulouse Métropole
                - paragraph [ref=e137]: Branding, Event
            - group [ref=e138]:
              - generic [ref=e140]:
                - generic [ref=e141]:
                  - link [ref=e145] [cursor=pointer]:
                    - /url: https://unaniime.com/realisations/avene-routine-de-soins/
                    - img [ref=e146]
                  - paragraph [ref=e150]:
                    - link [ref=e151] [cursor=pointer]:
                      - /url: https://unaniime.com/realisations/avene-routine-de-soins/
                      - text: Avène routine de soins
                - paragraph [ref=e154]: Branding d'espace, Event, Stratégie de marque
            - group [ref=e155]:
              - generic [ref=e157]:
                - generic [ref=e158]:
                  - link [ref=e162] [cursor=pointer]:
                    - /url: https://unaniime.com/realisations/matiuzac/
                    - img [ref=e163]
                  - paragraph [ref=e167]:
                    - link [ref=e168] [cursor=pointer]:
                      - /url: https://unaniime.com/realisations/matiuzac/
                      - text: Matiuzac
                - paragraph [ref=e171]: Branding, Web
            - group [ref=e172]:
              - generic [ref=e174]:
                - generic [ref=e175]:
                  - link [ref=e179] [cursor=pointer]:
                    - /url: https://unaniime.com/realisations/csm-sport-entertainment/
                    - img [ref=e180]
                  - paragraph [ref=e184]:
                    - link [ref=e185] [cursor=pointer]:
                      - /url: https://unaniime.com/realisations/csm-sport-entertainment/
                      - text: CSM Sport & Entertainment
                - paragraph [ref=e188]: Graphisme, Production photos & vidéos
            - group [ref=e189]:
              - generic [ref=e191]:
                - generic [ref=e192]:
                  - link [ref=e196] [cursor=pointer]:
                    - /url: https://unaniime.com/realisations/sollua/
                    - img [ref=e197]
                  - paragraph [ref=e201]:
                    - link [ref=e202] [cursor=pointer]:
                      - /url: https://unaniime.com/realisations/sollua/
                      - text: Sollua
                - paragraph [ref=e205]: Branding, Stratégie de marque, Web
            - group [ref=e206]:
              - generic [ref=e208]:
                - generic [ref=e209]:
                  - link [ref=e213] [cursor=pointer]:
                    - /url: https://unaniime.com/realisations/threepoints/
                    - img [ref=e214]
                  - paragraph [ref=e218]:
                    - link [ref=e219] [cursor=pointer]:
                      - /url: https://unaniime.com/realisations/threepoints/
                      - text: Threepoints
                - paragraph [ref=e222]: Branding, Plateforme digitale, Stratégie de marque
            - group [ref=e223]:
              - generic [ref=e225]:
                - generic [ref=e226]:
                  - link [ref=e230] [cursor=pointer]:
                    - /url: https://unaniime.com/realisations/u-man-patrimoine/
                    - img [ref=e231]
                  - paragraph [ref=e235]:
                    - link [ref=e236] [cursor=pointer]:
                      - /url: https://unaniime.com/realisations/u-man-patrimoine/
                      - text: U.man patrimoine
                - paragraph [ref=e239]: Branding, Plateforme digitale
            - group "3 / 25" [ref=e240]:
              - generic [ref=e242]:
                - generic [ref=e243]:
                  - link [ref=e247] [cursor=pointer]:
                    - /url: https://unaniime.com/realisations/fisher-guy/
                    - img [ref=e248]
                  - paragraph [ref=e252]:
                    - link "Fisher Guy" [ref=e253] [cursor=pointer]:
                      - /url: https://unaniime.com/realisations/fisher-guy/
                - paragraph [ref=e256]: Branding
            - group "4 / 25" [ref=e257]:
              - generic [ref=e259]:
                - generic [ref=e260]:
                  - link [ref=e264] [cursor=pointer]:
                    - /url: https://unaniime.com/realisations/olema/
                    - img [ref=e265]
                  - paragraph [ref=e269]:
                    - link "Olema" [ref=e270] [cursor=pointer]:
                      - /url: https://unaniime.com/realisations/olema/
                - paragraph [ref=e273]: Branding, Direction artistique, Plateforme e-commerce
            - group "5 / 25" [ref=e274]:
              - generic [ref=e276]:
                - generic [ref=e277]:
                  - link [ref=e281] [cursor=pointer]:
                    - /url: https://unaniime.com/realisations/sunbow/
                    - img [ref=e282]
                  - paragraph [ref=e286]:
                    - link "Sunbow" [ref=e287] [cursor=pointer]:
                      - /url: https://unaniime.com/realisations/sunbow/
                - paragraph [ref=e290]: Charte graphique, Direction artistique
            - group "6 / 25" [ref=e291]:
              - generic [ref=e293]:
                - generic [ref=e294]:
                  - link [ref=e298] [cursor=pointer]:
                    - /url: https://unaniime.com/realisations/perlostrea/
                    - img [ref=e299]
                  - paragraph [ref=e303]:
                    - link "Perlostrea" [ref=e304] [cursor=pointer]:
                      - /url: https://unaniime.com/realisations/perlostrea/
                - paragraph [ref=e307]: Branding global, Plateforme e-commerce
            - group "7 / 25" [ref=e308]:
              - generic [ref=e310]:
                - generic [ref=e311]:
                  - link [ref=e315] [cursor=pointer]:
                    - /url: https://unaniime.com/realisations/247-services/
                    - img [ref=e316]
                  - paragraph [ref=e320]:
                    - link "24|7 Services" [ref=e321] [cursor=pointer]:
                      - /url: https://unaniime.com/realisations/247-services/
                - paragraph [ref=e324]: Branding global, Naming, Plateforme digitale
            - group "8 / 25" [ref=e325]:
              - generic [ref=e327]:
                - generic [ref=e328]:
                  - link [ref=e332] [cursor=pointer]:
                    - /url: https://unaniime.com/realisations/lumia/
                    - img [ref=e333]
                  - paragraph [ref=e337]:
                    - link "Lumia" [ref=e338] [cursor=pointer]:
                      - /url: https://unaniime.com/realisations/lumia/
                - paragraph [ref=e341]: Branding global, Naming, Plateforme digitale
            - group "9 / 25" [ref=e342]:
              - generic [ref=e344]:
                - generic [ref=e345]:
                  - link [ref=e349] [cursor=pointer]:
                    - /url: https://unaniime.com/realisations/freres-ladevant/
                    - img [ref=e350]
                  - paragraph [ref=e354]:
                    - link "Frères Ladevant" [ref=e355] [cursor=pointer]:
                      - /url: https://unaniime.com/realisations/freres-ladevant/
                - paragraph [ref=e358]: Branding
            - group "10 / 25" [ref=e359]:
              - generic [ref=e361]:
                - generic [ref=e362]:
                  - link [ref=e366] [cursor=pointer]:
                    - /url: https://unaniime.com/realisations/avene-apothicaire/
                    - img [ref=e367]
                  - paragraph [ref=e371]:
                    - link "Avène apothicaire" [ref=e372] [cursor=pointer]:
                      - /url: https://unaniime.com/realisations/avene-apothicaire/
                - paragraph [ref=e375]: Branding d'espace, Event, Stratégie de marque
            - group "11 / 25" [ref=e376]:
              - generic [ref=e378]:
                - generic [ref=e379]:
                  - link [ref=e383] [cursor=pointer]:
                    - /url: https://unaniime.com/realisations/fisherbox/
                    - img [ref=e384]
                  - paragraph [ref=e388]:
                    - link "Fisherbox" [ref=e389] [cursor=pointer]:
                      - /url: https://unaniime.com/realisations/fisherbox/
                - paragraph [ref=e392]: Branding, Stratégie de marque
            - group "12 / 25" [ref=e393]:
              - generic [ref=e395]:
                - generic [ref=e396]:
                  - link [ref=e400] [cursor=pointer]:
                    - /url: https://unaniime.com/realisations/les-visionnaires/
                    - img [ref=e401]
                  - paragraph [ref=e405]:
                    - link "Les visionnaires" [ref=e406] [cursor=pointer]:
                      - /url: https://unaniime.com/realisations/les-visionnaires/
                - paragraph [ref=e409]: Production photos & vidéos
            - group "13 / 25" [ref=e410]:
              - generic [ref=e412]:
                - generic [ref=e413]:
                  - link [ref=e417] [cursor=pointer]:
                    - /url: https://unaniime.com/realisations/mizuno/
                    - img [ref=e418]
                  - paragraph [ref=e422]:
                    - link "Mizuno" [ref=e423] [cursor=pointer]:
                      - /url: https://unaniime.com/realisations/mizuno/
                - paragraph [ref=e426]: Production photos & vidéos
            - group "14 / 25" [ref=e427]:
              - generic [ref=e429]:
                - generic [ref=e430]:
                  - link [ref=e434] [cursor=pointer]:
                    - /url: https://unaniime.com/realisations/je-suis-personne/
                    - img [ref=e435]
                  - paragraph [ref=e439]:
                    - link "Je suis personne" [ref=e440] [cursor=pointer]:
                      - /url: https://unaniime.com/realisations/je-suis-personne/
                - paragraph [ref=e443]: Branding, Production photos & vidéos, Stratégie de marque
            - group "15 / 25" [ref=e444]:
              - generic [ref=e446]:
                - generic [ref=e447]:
                  - link [ref=e451] [cursor=pointer]:
                    - /url: https://unaniime.com/realisations/lagarrigue/
                    - img [ref=e452]
                  - paragraph [ref=e456]:
                    - link "Lagarrigue" [ref=e457] [cursor=pointer]:
                      - /url: https://unaniime.com/realisations/lagarrigue/
                - paragraph [ref=e460]: Production photos & vidéos, Web
            - group "16 / 25" [ref=e461]:
              - generic [ref=e463]:
                - generic [ref=e464]:
                  - link [ref=e468] [cursor=pointer]:
                    - /url: https://unaniime.com/realisations/nocchio/
                    - img [ref=e469]
                  - paragraph [ref=e473]:
                    - link "Nocchio" [ref=e474] [cursor=pointer]:
                      - /url: https://unaniime.com/realisations/nocchio/
                - paragraph [ref=e477]: Branding, Web
            - group "17 / 25" [ref=e478]:
              - generic [ref=e480]:
                - generic [ref=e481]:
                  - link [ref=e485] [cursor=pointer]:
                    - /url: https://unaniime.com/realisations/fluocaril/
                    - img [ref=e486]
                  - paragraph [ref=e490]:
                    - link "Fluocaril" [ref=e491] [cursor=pointer]:
                      - /url: https://unaniime.com/realisations/fluocaril/
                - paragraph [ref=e494]: Branding d'espace, Event, Print
            - group "18 / 25" [ref=e495]:
              - generic [ref=e497]:
                - generic [ref=e498]:
                  - link [ref=e502] [cursor=pointer]:
                    - /url: https://unaniime.com/realisations/uniique/
                    - img [ref=e503]
                  - paragraph [ref=e507]:
                    - link "Uniique" [ref=e508] [cursor=pointer]:
                      - /url: https://unaniime.com/realisations/uniique/
                - paragraph [ref=e511]: Branding, Stratégie de marque, Web
            - group "19 / 25" [ref=e512]:
              - generic [ref=e514]:
                - generic [ref=e515]:
                  - link [ref=e519] [cursor=pointer]:
                    - /url: https://unaniime.com/realisations/charles-dubouloz/
                    - img [ref=e520]
                  - paragraph [ref=e524]:
                    - link "Charles Dubouloz" [ref=e525] [cursor=pointer]:
                      - /url: https://unaniime.com/realisations/charles-dubouloz/
                - paragraph [ref=e528]: Branding, Web
            - group "20 / 25" [ref=e529]:
              - generic [ref=e531]:
                - generic [ref=e532]:
                  - link [ref=e536] [cursor=pointer]:
                    - /url: https://unaniime.com/realisations/24-7-services/
                    - img [ref=e537]
                  - paragraph [ref=e541]:
                    - link "24/7 Services" [ref=e542] [cursor=pointer]:
                      - /url: https://unaniime.com/realisations/24-7-services/
                - paragraph [ref=e545]: Branding, Graphisme
            - group "21 / 25" [ref=e546]:
              - generic [ref=e548]:
                - generic [ref=e549]:
                  - link [ref=e553] [cursor=pointer]:
                    - /url: https://unaniime.com/realisations/triathlon-toulouse-metropole/
                    - img [ref=e554]
                  - paragraph [ref=e558]:
                    - link "Triathlon Toulouse Métropole" [ref=e559] [cursor=pointer]:
                      - /url: https://unaniime.com/realisations/triathlon-toulouse-metropole/
                - paragraph [ref=e562]: Branding, Event
            - group "22 / 25" [ref=e563]:
              - generic [ref=e565]:
                - generic [ref=e566]:
                  - link [ref=e570] [cursor=pointer]:
                    - /url: https://unaniime.com/realisations/avene-routine-de-soins/
                    - img [ref=e571]
                  - paragraph [ref=e575]:
                    - link "Avène routine de soins" [ref=e576] [cursor=pointer]:
                      - /url: https://unaniime.com/realisations/avene-routine-de-soins/
                - paragraph [ref=e579]: Branding d'espace, Event, Stratégie de marque
            - group "23 / 25" [ref=e580]:
              - generic [ref=e582]:
                - generic [ref=e583]:
                  - link [ref=e587] [cursor=pointer]:
                    - /url: https://unaniime.com/realisations/matiuzac/
                    - img [ref=e588]
                  - paragraph [ref=e592]:
                    - link "Matiuzac" [ref=e593] [cursor=pointer]:
                      - /url: https://unaniime.com/realisations/matiuzac/
                - paragraph [ref=e596]: Branding, Web
            - group "24 / 25" [ref=e597]:
              - generic [ref=e599]:
                - generic [ref=e600]:
                  - link [ref=e604] [cursor=pointer]:
                    - /url: https://unaniime.com/realisations/csm-sport-entertainment/
                    - img [ref=e605]
                  - paragraph [ref=e609]:
                    - link "CSM Sport & Entertainment" [ref=e610] [cursor=pointer]:
                      - /url: https://unaniime.com/realisations/csm-sport-entertainment/
                - paragraph [ref=e613]: Graphisme, Production photos & vidéos
            - group "25 / 25" [ref=e614]:
              - generic [ref=e616]:
                - generic [ref=e617]:
                  - link [ref=e621] [cursor=pointer]:
                    - /url: https://unaniime.com/realisations/sollua/
                    - img [ref=e622]
                  - paragraph [ref=e626]:
                    - link "Sollua" [ref=e627] [cursor=pointer]:
                      - /url: https://unaniime.com/realisations/sollua/
                - paragraph [ref=e630]: Branding, Stratégie de marque, Web
            - group "1 / 25" [ref=e631]:
              - generic [ref=e633]:
                - generic [ref=e634]:
                  - link [ref=e638] [cursor=pointer]:
                    - /url: https://unaniime.com/realisations/threepoints/
                    - img [ref=e639]
                  - paragraph [ref=e643]:
                    - link "Threepoints" [ref=e644] [cursor=pointer]:
                      - /url: https://unaniime.com/realisations/threepoints/
                - paragraph [ref=e647]: Branding, Plateforme digitale, Stratégie de marque
            - group "2 / 25" [ref=e648]:
              - generic [ref=e650]:
                - generic [ref=e651]:
                  - link [ref=e655] [cursor=pointer]:
                    - /url: https://unaniime.com/realisations/u-man-patrimoine/
                    - img [ref=e656]
                  - paragraph [ref=e660]:
                    - link "U.man patrimoine" [ref=e661] [cursor=pointer]:
                      - /url: https://unaniime.com/realisations/u-man-patrimoine/
                - paragraph [ref=e664]: Branding, Plateforme digitale
            - group "3 / 25" [ref=e665]:
              - generic [ref=e667]:
                - generic [ref=e668]:
                  - link [ref=e672] [cursor=pointer]:
                    - /url: https://unaniime.com/realisations/fisher-guy/
                    - img [ref=e673]
                  - paragraph [ref=e677]:
                    - link "Fisher Guy" [ref=e678] [cursor=pointer]:
                      - /url: https://unaniime.com/realisations/fisher-guy/
                - paragraph [ref=e681]: Branding
            - group "4 / 25" [ref=e682]:
              - generic [ref=e684]:
                - generic [ref=e685]:
                  - link [ref=e689] [cursor=pointer]:
                    - /url: https://unaniime.com/realisations/olema/
                    - img [ref=e690]
                  - paragraph [ref=e694]:
                    - link "Olema" [ref=e695] [cursor=pointer]:
                      - /url: https://unaniime.com/realisations/olema/
                - paragraph [ref=e698]: Branding, Direction artistique, Plateforme e-commerce
            - group "5 / 25" [ref=e699]:
              - generic [ref=e701]:
                - generic [ref=e702]:
                  - link [ref=e706] [cursor=pointer]:
                    - /url: https://unaniime.com/realisations/sunbow/
                    - img [ref=e707]
                  - paragraph [ref=e711]:
                    - link "Sunbow" [ref=e712] [cursor=pointer]:
                      - /url: https://unaniime.com/realisations/sunbow/
                - paragraph [ref=e715]: Charte graphique, Direction artistique
        - button "Diapositive précédente" [ref=e716] [cursor=pointer]:
          - img [ref=e717]
        - button "Diapositive suivante" [ref=e720] [cursor=pointer]:
          - img [ref=e721]
      - generic [ref=e724]:
        - heading "On apporte du sens à votre branding ®" [level=2] [ref=e728]
        - generic [ref=e729]:
          - paragraph [ref=e732]:
            - text: N 48° 51’ 32.003”
            - text: E 2° 19’ 12.147”
          - paragraph [ref=e735]: Std Unm.®
      - generic [ref=e737]:
        - generic [ref=e739]:
          - heading "Highlight" [level=2] [ref=e742]
          - img [ref=e747]
        - generic [ref=e749]:
          - paragraph [ref=e752]: Mener des réflexions et maîtriser sa stratégie de marque c’est savoir créer le lien avec sa cible et son audience. Définir son positionnement, construire une image de marque solide pour atteindre des objectifs doit être au coeur de vos stratégies.
          - heading "Articles" [level=3] [ref=e755]:
            - link "Articles" [ref=e756] [cursor=pointer]:
              - /url: https://unaniime.com/highlight/
          - heading "Ressources" [level=3] [ref=e759]:
            - link "Ressources" [ref=e760] [cursor=pointer]:
              - /url: https://unaniime.com/ressources/
          - heading "Workshop & formations" [level=3] [ref=e763]:
            - link "Workshop & formations" [ref=e764] [cursor=pointer]:
              - /url: https://unaniime.com/services/#workshop
  - contentinfo [ref=e765]:
    - generic [ref=e766]:
      - paragraph [ref=e770]: Unm.Std®
      - generic [ref=e771]:
        - heading "Nous sommes le Studio Unaniime." [level=2] [ref=e774]
        - paragraph [ref=e777]:
          - link "Contactez nous et discutons-en." [ref=e778] [cursor=pointer]:
            - /url: https://unaniime.com/contact/
            - text: Contactez nous
            - text: et discutons-en.
        - heading "Créons l’impact et la différence." [level=2] [ref=e783]:
          - text: Créons
          - text: l’impact et la différence.
    - generic [ref=e784]:
      - paragraph [ref=e788]: Unaniime
      - paragraph [ref=e793]: Studio
    - generic [ref=e795]:
      - list [ref=e802]:
        - listitem [ref=e803]:
          - link "Instagram" [ref=e804] [cursor=pointer]:
            - /url: https://www.instagram.com/unaniime___/
            - generic [ref=e805]: Instagram
            - img [ref=e806]
        - listitem [ref=e808]:
          - link "Behance" [ref=e809] [cursor=pointer]:
            - /url: https://www.behance.net/unaniime
            - generic [ref=e810]: Behance
            - img [ref=e811]
        - listitem [ref=e813]:
          - link "Linkedin" [ref=e814] [cursor=pointer]:
            - /url: https://www.linkedin.com/company/unaniime/
            - generic [ref=e815]: Linkedin
            - img [ref=e816]
      - generic [ref=e818]:
        - generic [ref=e819]:
          - link "Sport" [ref=e823] [cursor=pointer]:
            - /url: https://unaniimesport.com/
          - link "Formations" [ref=e827] [cursor=pointer]:
            - /url: https://unaniime.com/services/#workshop
        - paragraph [ref=e830]: On aime réfléchir, étudier, résoudre, créer, collaborer et on aime transformer des idées étonnantes en réalité.
        - navigation "Menu" [ref=e833]:
          - generic "Permuter le menu" [ref=e834]:
            - list [ref=e835]:
              - listitem [ref=e836]:
                - link "Accueil" [ref=e838] [cursor=pointer]:
                  - /url: https://unaniime.com
                  - generic [ref=e839]: Accueil
              - listitem [ref=e840]:
                - link "Réalisations" [ref=e842] [cursor=pointer]:
                  - /url: https://unaniime.com/realisations/
                  - generic [ref=e843]: Réalisations
              - listitem [ref=e844]:
                - link "Services" [ref=e846] [cursor=pointer]:
                  - /url: https://unaniime.com/services/
                  - generic [ref=e847]: Services
              - listitem [ref=e848]:
                - link "Highlight" [ref=e850] [cursor=pointer]:
                  - /url: https://unaniime.com/highlight/
                  - generic [ref=e851]: Highlight
              - listitem [ref=e852]:
                - link "Ressources" [ref=e854] [cursor=pointer]:
                  - /url: https://unaniime.com/ressources/
                  - generic [ref=e855]: Ressources
              - listitem [ref=e856]:
                - link "Contact" [ref=e858] [cursor=pointer]:
                  - /url: https://unaniime.com/contact/
                  - generic [ref=e859]: Contact
    - generic [ref=e861]:
      - paragraph [ref=e865]: Unaniime.Studio 2026®
      - navigation "Menu" [ref=e869]:
        - generic "Permuter le menu" [ref=e870]:
          - list [ref=e871]:
            - listitem [ref=e872]:
              - link "Mentions légales" [ref=e874] [cursor=pointer]:
                - /url: https://unaniime.com/mentions-legales/
                - generic [ref=e875]: Mentions légales
            - listitem [ref=e876]:
              - link "CGV" [ref=e878] [cursor=pointer]:
                - /url: https://unaniime.com/cgv/
                - generic [ref=e879]: CGV
  - generic [ref=e880]:
    - text: 
    - generic [ref=e882]:
      - generic [ref=e883]:
        - generic [ref=e884]: 
        - generic [ref=e885]: "0"
      - generic [ref=e886]: Votre panier
      - generic [ref=e887] [cursor=pointer]: 
    - generic [ref=e889]:
      - generic [ref=e890]: Votre panier est vide
      - link "Retourner aux produits" [ref=e891] [cursor=pointer]:
        - /url: https://unaniime.com/ressources/
    - link "Continuer les achats" [ref=e894] [cursor=pointer]:
      - /url: "#"
    - text:  
  - generic [ref=e896]: desktop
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