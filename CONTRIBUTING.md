# Contributing to SafiGuard Frontend

Thank you for your interest in contributing to SafiGuard! This document provides guidelines and information for contributors.

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/YOUR_USERNAME/safiguard-frontend.git`
3. Create a feature branch: `git checkout -b feature/your-feature-name`
4. Install dependencies: `npm install`
5. Copy environment config: `cp .env.example .env`
6. Start development server: `npm run dev`

## Development Workflow

### Branch Naming Convention

- `feature/` - New features (e.g., `feature/add-flood-coverage`)
- `fix/` - Bug fixes (e.g., `fix/wallet-disconnect-error`)
- `refactor/` - Code refactoring (e.g., `refactor/policy-hooks`)
- `docs/` - Documentation changes (e.g., `docs/update-readme`)
- `chore/` - Maintenance tasks (e.g., `chore/update-dependencies`)

### Commit Messages

We follow the [Conventional Commits](https://www.conventionalcommits.org/) specification:

```
feat: add premium calculator component
fix: resolve wallet connection timeout
docs: update API documentation
refactor: simplify policy state management
test: add unit tests for utils
chore: update stellar-sdk dependency
```

### Code Style

- **TypeScript**: All new code must be written in TypeScript with proper type annotations
- **React**: Use functional components with hooks
- **Formatting**: Run `npm run format` before committing
- **Linting**: Ensure `npm run lint` passes with no errors
- **Naming**:
  - Components: PascalCase (e.g., `PolicyCard.tsx`)
  - Hooks: camelCase with `use` prefix (e.g., `usePolicies.ts`)
  - Utils: camelCase (e.g., `formatCurrency`)
  - Types: PascalCase (e.g., `PolicyStatus`)
  - Constants: UPPER_SNAKE_CASE (e.g., `BASE_FEE`)

### Component Guidelines

- Keep components focused and single-responsibility
- Organize by domain in `components/` directory
- Use the common components (Card, Button, StatusBadge, etc.) for consistency
- Props should be typed with explicit interfaces
- Use the SafiGuard design tokens (colors, spacing) defined in `tailwind.config.ts`

### Testing

- Write unit tests for utility functions and hooks
- Use React Testing Library for component tests
- Run tests before submitting: `npm run test`
- Aim for meaningful test coverage, not just high numbers

## Pull Request Process

1. Ensure all tests pass: `npm run test`
2. Ensure linting passes: `npm run lint`
3. Ensure the build succeeds: `npm run build`
4. Update documentation if needed
5. Fill out the PR template completely
6. Request review from at least one maintainer
7. Address all review comments before merge

## Reporting Issues

- Use the appropriate issue template (Bug Report or Feature Request)
- Include reproduction steps for bugs
- Include environment details (OS, browser, wallet version)
- Search existing issues before creating a new one

## Areas Where Help Is Needed

- Implementing contract interaction logic in hooks
- Adding comprehensive test coverage
- Improving accessibility (a11y)
- Adding internationalization (i18n) support
- Performance optimization
- Mobile responsive improvements
- Documentation and tutorials

## Questions?

Feel free to open a discussion or reach out to the team. We're happy to help new contributors get started!

## License

By contributing to SafiGuard, you agree that your contributions will be licensed under the MIT License.
