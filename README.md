# ECC Playground

> Terrain de test pour [everything-claude-code](https://github.com/affaan-m/everything-claude-code) — démonstration des capacités des agents Claude Code.

## Qu'est-ce que c'est ?

Ce repo contient une mini API TypeScript (gestionnaire de tâches) avec des **problèmes intentionnels** conçus pour illustrer les capacités d'`everything-claude-code` :

| Problème intentionnel | Fichier | Agent ECC à utiliser |
|---|---|---|
| Erreur TypeScript (`number` vs `string`) | `src/routes/tasks.ts:43` | `build-error-resolver` |
| SQL injection par concaténation | `src/services/auth.service.ts:31` | `security-reviewer` |
| Couverture de tests < 80% | `src/services/task.service.ts` | `tdd-guide` |
| Code dupliqué (4 fonctions similaires) | `src/utils/validator.ts` | `refactor-cleaner` |
| Revue générale de qualité | `src/routes/tasks.ts` | `code-reviewer` |

## Prérequis

- [Claude Code](https://claude.ai/code) installé
- Node.js 20+

## Installation

```bash
git clone https://github.com/beduneaujulien/ecc-playground
cd ecc-playground
npm install
cp .env.example .env
```

## Lancer les vérifications

```bash
# Voir l'erreur TypeScript intentionnelle
npx tsc --noEmit

# Voir la couverture insuffisante
npm run test:coverage

# Lancer les tests
npm test
```

## Tester les agents ECC dans Claude Code

Ouvrir ce repo dans Claude Code, puis :

```
/build-fix              → Corrige l'erreur TypeScript dans tasks.ts
/security-scan          → Détecte la SQL injection dans auth.service.ts
/tdd                    → Guide l'amélioration de la couverture de tests
/refactor-clean         → Élimine les duplications dans validator.ts
/code-review            → Revue complète de tasks.ts
/plan                   → Planifie l'ajout d'une nouvelle feature
```

## Stack technique

- **Runtime** : Node.js + Express
- **Langage** : TypeScript strict
- **Tests** : Jest + ts-jest
- **Auth** : JWT + bcrypt
- **Agents** : [everything-claude-code](https://github.com/affaan-m/everything-claude-code)

## Structure

```
src/
├── index.ts
├── routes/          # Express routes
├── services/        # Business logic
├── middleware/      # Auth middleware
└── utils/           # Logger, validator

tests/               # Jest test suites
.claude/
├── agents/          # Agents ECC (code-reviewer, security-reviewer, tdd-guide, ...)
└── settings.json    # Config Claude Code (model: sonnet)
```
