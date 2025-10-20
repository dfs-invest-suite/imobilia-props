pnpm show projects (ver info de una libreria)

pnpm nx-cloud login

pnpm nx graph

pnpm nx show projects

pnpm nx g @nx/workspace:remove portal-web-e2e

// pnpm nx generate @nx/workspace:project libs/core-engine

--dry-run

pnpm nx g @nx/js:lib libs/shared/utils --tags="scope:shared,type:utils" --bundler=tsc --importPath="@imobilia/libs/shared/utils" --dry-run


pnpm add -D @nx/react
pnpm add -D @nx/next

pnpm nx g @nx/react:library libs/shared/ui --style=tailwind --tags="scope:shared,type:ui" --bundler=none --importPath="@imobilia/libs/shared/ui"mportPath="@imobilia/libs/shared/ui"

pnpm nx g @nx/next:application src/apps/portal-web --style=tailwind --appDir=true --tags="scope:portal,type:app" --e2eTestRunner=playwright --dry-run


