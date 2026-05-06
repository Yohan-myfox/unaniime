#!/bin/bash
# 🧪 Quick Test Runner for Unaniime.com

echo "╔═══════════════════════════════════════════════════════╗"
echo "║  🧪 Unaniime.com - Test Suite Runner                  ║"
echo "║  Architecture E2E Complète avec Playwright            ║"
echo "╚═══════════════════════════════════════════════════════╝"
echo ""

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${BLUE}📋 Options disponibles:${NC}"
echo "  1. Tous les tests (toutes les suites)"
echo "  2. Navigation uniquement"
echo "  3. Performance uniquement"
echo "  4. Responsive uniquement"
echo "  5. Accessibilité uniquement"
echo "  6. Chrome uniquement"
echo "  7. Mode headed (voir le navigateur)"
echo "  8. Mode UI interactif"
echo "  9. Mode debug"
echo ""

read -p "Choix (1-9): " choice

case $choice in
  1)
    echo -e "${GREEN}▶ Lancement de tous les tests...${NC}"
    npm test
    ;;
  2)
    echo -e "${GREEN}▶ Navigation tests${NC}"
    npx playwright test navigation.spec.js --project=chromium
    ;;
  3)
    echo -e "${GREEN}▶ Performance tests${NC}"
    npx playwright test performance.spec.js --project=chromium
    ;;
  4)
    echo -e "${GREEN}▶ Responsive tests${NC}"
    npx playwright test responsive.spec.js --project=chromium
    ;;
  5)
    echo -e "${GREEN}▶ Accessibility tests${NC}"
    npx playwright test accessibility.spec.js --project=chromium
    ;;
  6)
    echo -e "${GREEN}▶ Chrome tests${NC}"
    npm run test:chrome
    ;;
  7)
    echo -e "${GREEN}▶ Mode headed (avec navigateur visible)${NC}"
    npm run test:headed
    ;;
  8)
    echo -e "${GREEN}▶ Mode UI interactif${NC}"
    npm run test:ui
    ;;
  9)
    echo -e "${GREEN}▶ Mode debug${NC}"
    npm run test:debug
    ;;
  *)
    echo -e "${YELLOW}❌ Choix invalide${NC}"
    exit 1
    ;;
esac

echo ""
echo -e "${GREEN}✅ Tests complétés!${NC}"
echo -e "${BLUE}📊 Voir rapport: npm run report${NC}"
