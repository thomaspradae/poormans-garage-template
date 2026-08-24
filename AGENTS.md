# AGENTS.md

Project: configuration-driven garage website template

Architecture rules:
- Keep shared configuration parsing and normalization independent of templates.
- The first renderer belongs under `templates/automotive/` or an equivalent clear boundary.
- Components receive normalized data; they do not read arbitrary JSON directly.
- Never hardcode demo business identity in reusable components.
- Prefer native components and minimal dependencies.
- Mobile usability and accessibility are production requirements.

Canonical verification:
- `npm run typecheck`
- `npm run lint`
- `npm test`
- `npm run build`
