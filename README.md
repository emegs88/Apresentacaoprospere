# Prospere Consórcios - Apresentação Web Interativa

Apresentação web institucional premium da **Prospere Consórcios**, posicionando a empresa como representante especializada em consórcios.

## 🚀 Tecnologias

- **React 18** + **TypeScript**
- **Vite** (build tool)
- **Framer Motion** (animações)
- Design responsivo e moderno

## 📦 Instalação

1. Instale as dependências:
```bash
npm install
```

2. Inicie o servidor de desenvolvimento:
```bash
npm run dev
```

3. Acesse no navegador:
```
http://localhost:3000
```

## 🏗️ Build para Produção

```bash
npm run build
```

Os arquivos otimizados estarão na pasta `dist/`.

## 📁 Estrutura do Projeto

```
src/
├── components/          # Componentes React
│   ├── Navbar.tsx       # Navegação fixa
│   ├── HeroSection.tsx  # Seção principal
│   ├── QuemSomos.tsx    # Quem Somos
│   ├── ResultadosComprovados.tsx  # Resultados com contadores
│   ├── ImpactoEventosEsporte.tsx  # Eventos e esportes
│   ├── ProspereNaMidia.tsx  # Prospere na Mídia
│   ├── PlanoCarreira.tsx   # Plano de Carreira e Comissionamento
│   ├── EcossistemaIndicacoes.tsx  # Ecossistema
│   ├── TecnologiaPortal.tsx       # Portal do cliente
│   ├── ProspereVida.tsx           # Impacto social
│   └── ChamadaFinal.tsx           # Chamada final
├── App.tsx             # Componente principal
├── main.tsx            # Entry point
└── index.css           # Estilos globais

public/
├── logos/              # Logos da Prospere
├── midia/              # Imagens de mídia
│   ├── ge-globo/
│   ├── cazetv/
│   └── sportv/
└── patrocinios/        # Imagens de patrocínios
```

## 🎨 Paleta de Cores

- **Preto**: `#000000`
- **Vermelho**: `#DC143C`
- **Branco**: `#FFFFFF`

## ✨ Funcionalidades

- ✅ Animações suaves com Framer Motion
- ✅ Contadores animados de resultados
- ✅ Design responsivo
- ✅ Navegação suave entre seções
- ✅ Cards interativos
- ✅ Linha do tempo de eventos
- ✅ Gráfico de ecossistema
- ✅ Seção de mídia com imagens
- ✅ Plano de carreira interativo

## 📝 Seções

1. **Hero Section** - Apresentação principal com logo
2. **Quem Somos** - Posicionamento como representante especializada
3. **Resultados Comprovados** - Números e estatísticas
4. **Impacto, Eventos e Esporte** - ProspereVida
5. **Prospere na Mídia** - Patrocínios e mídia (GE.Globo, CazéTV, SporTV)
6. **Plano de Carreira** - Comissionamento interativo
7. **Ecossistema de Indicações** - Fluxo visual
8. **Tecnologia & Portal** - Portal do cliente
9. **Prospere Vida** - Impacto social
10. **Chamada Final** - Call-to-action

## 📝 Notas

- A apresentação enfatiza que a Prospere é **representante especializada**, não administradora
- Todas as seções são interativas e animadas
- Layout otimizado para desktop e mobile

## 🔗 Deploy

Para fazer deploy, execute:
```bash
npm run build
```

Os arquivos estarão na pasta `dist/` prontos para deploy em qualquer servidor estático.
