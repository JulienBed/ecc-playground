# ECC Playground

Terrain de test pour [everything-claude-code](https://github.com/affaan-m/everything-claude-code).

Ce projet contient une mini API TypeScript (gestionnaire de tâches) avec des **problèmes intentionnels** conçus pour démontrer chaque capacité ECC.

## Configuration Claude Code

- Modèle : `sonnet` (défini dans `.claude/settings.json`)
- Agents disponibles dans `.claude/agents/`

## Guide de test des capacités ECC

### 1. Code Review — `/code-review`

```
Démarre une code review sur src/routes/tasks.ts
```

L'agent `code-reviewer` va analyser le fichier et détecter :
- La variable `userId` typée `number` au lieu de `string` (BUG intentionnel)
- Les patterns potentiellement problématiques

---

### 2. Security Scan — `/security-scan`

```
Lance un security scan sur src/services/auth.service.ts
```

L'agent `security-reviewer` va détecter :
- **CRITICAL**: Construction SQL par concaténation de strings (ligne ~31)
- **MEDIUM**: Log de données sensibles (`rawQuery` contient le mot de passe)

---

### 3. TDD — `/tdd`

```
Aide moi à améliorer la couverture de tests de src/services/task.service.ts
```

L'agent `tdd-guide` va guider l'écriture de tests pour :
- `updateTask` (non testé)
- `deleteTask` (non testé)
- `getTasksByUser` (non testé)
- Cas limites (null, empty, boundary)

Vérifier la couverture :
```bash
npm run test:coverage
```

---

### 4. Build Fix — `/build-fix`

```
Le build TypeScript échoue, corrige l'erreur
```

L'agent `build-error-resolver` va corriger :
- `src/routes/tasks.ts:43` — `userId: number` devrait être `string`

Reproduire l'erreur :
```bash
npx tsc --noEmit
```

---

### 5. Refactor — `/refactor-clean`

```
Identifie et élimine les duplications dans src/utils/validator.ts
```

L'agent `refactor-cleaner` va détecter :
- Les 4 fonctions de validation qui répètent le même pattern (required check, type check, length check, format check)
- Proposition d'un helper commun `validateField()`

---

### 6. Plan — `/plan`

```
Je veux ajouter une feature de tags sur les tâches (Task.tags: string[])
```

L'agent `planner` va décomposer l'implémentation en étapes.

---

## Structure du projet

```
src/
├── index.ts                    # Entry point Express
├── routes/
│   ├── tasks.ts                # ⚠️  Erreur TypeScript (userId: number vs string)
│   └── users.ts                # Routes auth
├── services/
│   ├── auth.service.ts         # ⚠️  SQL injection (ligne ~31)
│   └── task.service.ts         # ⚠️  Tests partiels
├── middleware/
│   └── auth.middleware.ts      # JWT middleware
└── utils/
    ├── logger.ts               # Logging
    └── validator.ts            # ⚠️  Code dupliqué (4 fonctions similaires)

tests/
├── tasks.test.ts               # Couverture partielle (~40%)
└── utils.test.ts               # Tests validator

.claude/
├── agents/                     # Agents ECC
│   ├── code-reviewer.md
│   ├── security-reviewer.md
│   ├── tdd-guide.md
│   ├── refactor-cleaner.md
│   └── build-error-resolver.md
└── settings.json               # Config modèle + tokens
```

## Commandes utiles

```bash
npm install          # Installer les dépendances
npm test             # Lancer les tests
npm run test:coverage # Couverture (attend 80%+ — va échouer intentionnellement)
npx tsc --noEmit     # Vérifier les erreurs TypeScript (va en trouver une)
npm run dev          # Démarrer le serveur de dev
```

## Variables d'environnement

Créer un `.env` (copier `.env.example`) :

```bash
JWT_SECRET=your-secret-key-here
PORT=3000
```
