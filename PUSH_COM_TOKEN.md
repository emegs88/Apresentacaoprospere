# 🔐 Como Fazer Push com Token

## Método 1: Usando o Script

```bash
bash push.sh
```

Quando pedir credenciais:
- **Username:** `emegs88`
- **Password:** Cole seu token do GitHub (não sua senha)

## Método 2: Comando Direto

```bash
git push -u origin main
```

Quando pedir credenciais:
- **Username:** `emegs88`
- **Password:** Cole seu token

## Método 3: Token na URL (temporário)

```bash
# Substitua SEU_TOKEN pelo seu token
git remote set-url origin https://emegs88:SEU_TOKEN@github.com/emegs88/Apresentacaoprospere.git
git push -u origin main
git remote set-url origin https://github.com/emegs88/Apresentacaoprospere.git
```

## 🔑 Como Obter Token

1. Acesse: https://github.com/settings/tokens
2. Clique em **"Generate new token"** → **"Generate new token (classic)"**
3. Dê um nome: `Apresentacao-prospere`
4. Marque o escopo: **`repo`** (todas as permissões)
5. Clique em **"Generate token"**
6. **COPIE O TOKEN** (você só verá uma vez!)

## ⚠️ Importante

- Use o **token** como senha, não sua senha do GitHub
- O token precisa ter permissão `repo`
- Não compartilhe seu token publicamente

## ✅ Status Atual

- ✅ Repositório configurado
- ✅ 7 commits prontos
- ✅ Branch: main
- ✅ Remote: https://github.com/emegs88/Apresentacaoprospere.git

## 🎯 Alternativa Mais Fácil

Use **GitHub Desktop** - é mais simples e seguro:
- https://desktop.github.com/
- Faça login
- Adicione o repositório
- Clique em "Push origin"

---

**Boa sorte!** 🚀
