#!/bin/bash

echo "🚀 Script para Fazer Push no GitHub"
echo "===================================="
echo ""

# Verificar se está no diretório correto
if [ ! -d ".git" ]; then
    echo "❌ Erro: Execute este script dentro da pasta do projeto!"
    exit 1
fi

echo "📋 Status atual:"
git status --short
echo ""

echo "📦 Commits prontos:"
git log --oneline -5
echo ""

echo "🔐 Para fazer push, você precisa de um TOKEN do GitHub"
echo ""
echo "📝 Passos:"
echo "   1. Acesse: https://github.com/settings/tokens"
echo "   2. Generate new token (classic)"
echo "   3. Nome: Apresentacao-prospere"
echo "   4. Marque: repo (todas as permissões)"
echo "   5. Generate e COPIE o token"
echo ""
read -p "Você já tem um token? (s/n): " tem_token

if [ "$tem_token" != "s" ] && [ "$tem_token" != "S" ]; then
    echo ""
    echo "💡 Crie um token primeiro e depois execute este script novamente"
    echo "   Ou use GitHub Desktop (mais fácil): https://desktop.github.com/"
    exit 0
fi

echo ""
read -sp "Cole seu token aqui: " token
echo ""

if [ -z "$token" ]; then
    echo "❌ Token vazio. Tente novamente."
    exit 1
fi

echo "🔄 Configurando remote com token..."
git remote set-url origin https://emegs88:${token}@github.com/emegs88/Apresentacaoprospere.git

echo "📤 Fazendo push..."
if git push -u origin main; then
    echo ""
    echo "✅ SUCESSO! Push realizado!"
    echo "🔗 Acesse: https://github.com/emegs88/Apresentacaoprospere"
    echo ""
    echo "🔒 Removendo token da URL por segurança..."
    git remote set-url origin https://github.com/emegs88/Apresentacaoprospere.git
    echo "✅ Pronto!"
else
    echo ""
    echo "❌ Erro no push. Possíveis causas:"
    echo "   - Token sem permissão 'repo'"
    echo "   - Token expirado"
    echo "   - Token inválido"
    echo ""
    echo "💡 Solução: Use GitHub Desktop (mais fácil)"
    echo "   https://desktop.github.com/"
    
    # Voltar URL normal
    git remote set-url origin https://github.com/emegs88/Apresentacaoprospere.git
    exit 1
fi
