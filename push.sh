#!/bin/bash

# Script para fazer push no GitHub
# Execute: bash push.sh

echo "🚀 Fazendo push para GitHub..."
echo ""

# Verificar se está no diretório correto
if [ ! -d ".git" ]; then
    echo "❌ Erro: Este não é um repositório Git!"
    exit 1
fi

# Verificar remote
echo "📡 Verificando remote..."
git remote -v

echo ""
echo "🔐 Fazendo push..."
echo "⚠️  Você precisará inserir suas credenciais:"
echo "   Username: emegs88"
echo "   Password: Seu token do GitHub (não sua senha)"
echo ""

# Tentar push
git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Push realizado com sucesso!"
    echo "🔗 Acesse: https://github.com/emegs88/Apresentacaoprospere"
else
    echo ""
    echo "❌ Erro no push. Possíveis causas:"
    echo "   1. Token sem permissão 'repo'"
    echo "   2. Token expirado"
    echo "   3. Credenciais incorretas"
    echo ""
    echo "💡 Solução: Use GitHub Desktop (mais fácil)"
    echo "   https://desktop.github.com/"
fi
