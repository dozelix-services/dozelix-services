#!/bin/bash
set -e

echo "=== Diavel Services — Post Create ==="

# Dependencias del proyecto
npm install

# Herramientas globales
npm install -g eslint prettier

# Token Notion (secrets ya montados en el repo)
if [ -f .secrets/notion-token ]; then
  echo "✓ Notion token encontrado"
else
  echo "⚠️  .secrets/notion-token no encontrado. Crear desde 1Password."
fi

echo "=== Setup completo ==="
