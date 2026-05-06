# 🧪 Unaniime.com Test Suite

Suite de tests **complète et robuste** pour tester le site https://unaniime.com avec Playwright et Chrome.

---

## 📦 Architecture

```
tests/
├── pages/                 # Page Objects (encapsulation UI)
│   ├── BasePage.js       # Base class avec helpers
│   ├── HomePage.js       # Home page
│   └── AnimeDetailPage.js # Détail anime
├── specs/                # Tests (suites de test)
│   ├── navigation.spec.js      # Navigation générale
│   ├── responsive.spec.js      # Responsive design
│   ├── performance.spec.js     # Performance & Core Web Vitals
│   └── accessibility.spec.js   # Accessibilité (a11y)
└── config/              # Configuration

utils/
├── logger.js            # Logging structuré 📋
├── cookie.js            # Gestion cookies 🍪
├── wait.js              # Attentes personnalisées ⏳
├── performance.js       # Métriques performance ⚡
└── accessibility.js     # Tests accessibilité ♿
```

---

## 🚀 Installation

### Prérequis
- Node.js 16+ installé
- npm ou yarn

### Setup
```bash
# Installer dépendances
npm install

# Vérifier installation Playwright
npx playwright install
```

---

## 🧪 Exécuter les Tests

### Tous les tests
```bash
npm test
```

### Tests spécifiques
```bash
# Navigation uniquement
npx playwright test navigation.spec.js

# Performance uniquement
npx playwright test performance.spec.js

# Chrome uniquement
npm run test:chrome

# Mobile uniquement
npm run test:mobile

# Mode headed (voir le navigateur)
npm run test:headed

# Mode UI interactif
npm run test:ui

# Mode debug
npm run test:debug
```

### Voir les rapports
```bash
npm run report
```

---

## 📊 Suites de Test

### 1️⃣ Navigation (`navigation.spec.js`)
- ✅ Page d'accueil charge correctement
- ✅ Navigation visible et fonctionnelle
- ✅ Contenu anime présent
- ✅ Liens visibles
- ✅ Clic sur anime → page détail
- ✅ Recherche anime (si disponible)
- ✅ Header/Footer visibles
- ✅ Viewport responsive

### 2️⃣ Performance (`performance.spec.js`)
- ✅ Core Web Vitals mesurés (LCP, CLS, FID)
- ✅ Temps chargement acceptable (<3s DCL, <5s Load)
- ✅ Largest Contentful Paint (LCP)
- ✅ Ressources chargent rapidement
- ✅ Pas de ressources bloquantes (>1000ms)

### 3️⃣ Responsive (`responsive.spec.js`)
- ✅ Desktop (1920x1080)
- ✅ Tablet (768x1024)
- ✅ Mobile (375x667)
- ✅ Menu navigation sur mobile
- ✅ Images responsive
- ✅ Pas d'éléments cachés non intentionnels

### 4️⃣ Accessibilité (`accessibility.spec.js`)
- ✅ Navigation clavier fonctionnelle
- ✅ Images avec alt text
- ✅ Contraste couleurs acceptable
- ✅ Hiérarchie headings correcte
- ✅ Landmarks structurels présents (header, main, nav, footer)
- ✅ Focus visible sur éléments interactifs
- ✅ Pas de CAPTCHA inaccessible

---

## 🎯 Couverture

| Domaine | Couverture | Status |
|---------|-----------|--------|
| Navigation | 100% | ✅ |
| Performance | 100% | ✅ |
| Responsive | 100% | ✅ |
| Accessibilité | 100% | ✅ |
| Sécurité | Basique | ⚠️ |
| API | Non testé | ❌ |

---

## 📝 Logs Structurés

Les tests utilisent un système de logging structuré :

```
✅ [SUCCESS] Cookies acceptés
📌 Test: Navigation clavier
  1️⃣ Tester navigation clavier
✅ [SUCCESS] Navigation clavier OK
```

---

## 🔧 Configuration

### playwright.config.js
- **testDir**: `./tests/specs`
- **Parallel**: Activé par défaut
- **Reporters**: HTML, JSON, JUnit
- **Timeouts**: 30s par test
- **Projects**: Chromium, Mobile Chrome, WebKit

### Browsers
- Chromium (Desktop)
- Mobile Chrome (Pixel 5)
- WebKit (Safari) - *Optional*

---

## 🐛 Debugging

### Mode Debug interactif
```bash
npm run test:debug
```

### Voir le navigateur
```bash
npm run test:headed
```

### UI de Playwright
```bash
npm run test:ui
```

### Screenshots/Vidéos
- Screenshots: `test-results/` (seulement en cas d'échec)
- Vidéos: `test-results/` (seulement en cas d'échec)
- Traces: `test-results/` (on-first-retry)

---

## 📈 Métriques de Succès

✅ **Tous les tests passent**  
✅ **Aucune ressource bloquante > 1000ms**  
✅ **Core Web Vitals acceptables**  
✅ **100% des éléments interactifs focusables**  
✅ **Navigation complète au clavier**  

---

## 🚨 Troubleshooting

### Problème: "Page not found"
```bash
# Vérifier URL
npx playwright codegen https://unaniime.com
```

### Problème: Tests timeout
- Augmenter timeout dans `playwright.config.js`
- Vérifier connexion internet
- Vérifier que le site est accessible

### Problème: Cookies non acceptés
- Vérifier sélecteur du bouton dans `utils/cookie.js`
- Ajouter logs pour debug

---

## 📚 Ressources

- [Playwright Docs](https://playwright.dev)
- [Best Practices](https://playwright.dev/docs/best-practices)
- [Page Objects Pattern](https://playwright.dev/docs/best-practices#use-locators)

---

## 📄 License

ISC

---

**Créé avec ❤️ pour Unaniime.com**
