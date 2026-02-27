# 🤝 Contribuindo para o Doce Nobre

Obrigado por considerar contribuir com o projeto Doce Nobre! Este documento fornece diretrizes para contribuir com o projeto.

---

## 📋 Como Posso Contribuir?

### 🐛 Reportando Bugs

Se você encontrou um bug, por favor:

1. Verifique se o bug já não foi reportado nas [Issues](https://github.com/seu-usuario/doce-nobre/issues)
2. Se não foi, crie uma nova issue incluindo:
   - Descrição clara do problema
   - Passos para reproduzir
   - Comportamento esperado vs. comportamento atual
   - Screenshots (se aplicável)
   - Navegador e versão do sistema operacional

### ✨ Sugerindo Melhorias

Para sugerir melhorias:

1. Abra uma issue descrevendo a melhoria
2. Explique por que essa melhoria seria útil
3. Forneça exemplos de uso, se possível

### 🔧 Pull Requests

Para submeter código:

1. **Fork** o repositório
2. **Clone** seu fork localmente:
   ```bash
   git clone https://github.com/seu-usuario/doce-nobre.git
   ```
3. Crie uma **branch** para sua feature:
   ```bash
   git checkout -b feature/minha-feature
   ```
4. Faça suas alterações seguindo o [Guia de Estilo](#-guia-de-estilo)
5. **Commit** suas mudanças com mensagens descritivas:
   ```bash
   git commit -m "feat: adiciona nova funcionalidade X"
   ```
6. **Push** para sua branch:
   ```bash
   git push origin feature/minha-feature
   ```
7. Abra um **Pull Request** para a branch `main`

---

## 📝 Guia de Estilo

### HTML

- Use indentação de 4 espaços
- Use tags semânticas (`<section>`, `<article>`, `<nav>`, etc.)
- Adicione atributos `alt` em todas as imagens
- Use `data-i18n` para textos que precisam de tradução
- Mantenha os atributos em ordem alfabética quando possível

### CSS

- Use a metodologia BEM ou classes descritivas
- Mantenha as variáveis CSS em `:root`
- Organize o código por seções com comentários
- Use unidades relativas (`rem`, `em`, `%`) quando possível
- Mobile-first: escreva estilos mobile primeiro, depois adicione media queries

### JavaScript

- Use `const` e `let`, evite `var`
- Nomes de variáveis e funções em camelCase
- Nomes de constantes em UPPER_CASE
- Adicione comentários para lógica complexa
- Use arrow functions quando apropriado
- Mantenha funções pequenas e com responsabilidade única

---

## 🎨 Padrão de Commits

Use o padrão [Conventional Commits](https://www.conventionalcommits.org/):

- `feat:` - Nova funcionalidade
- `fix:` - Correção de bug
- `docs:` - Apenas documentação
- `style:` - Mudanças de formatação/estilo
- `refactor:` - Refatoração de código
- `perf:` - Melhorias de performance
- `test:` - Adição ou correção de testes
- `chore:` - Tarefas de manutenção

**Exemplos:**
```
feat: adiciona sistema de carrinho de compras
fix: corrige bug no carousel de depoimentos
docs: atualiza README com instruções de deploy
style: formata código CSS seguindo padrão BEM
```

---

## 🌍 Contribuindo com Traduções

Para adicionar ou melhorar traduções:

1. Edite o objeto `translations` em `script.js`
2. Adicione as novas chaves de tradução
3. Atualize o HTML com os atributos `data-i18n` correspondentes
4. Teste todas as traduções no navegador

---

## ✅ Checklist Antes de Enviar PR

Antes de submeter seu Pull Request, verifique:

- [ ] O código segue o guia de estilo do projeto
- [ ] Comentários foram adicionados onde necessário
- [ ] As mudanças foram testadas em diferentes navegadores
- [ ] O site é responsivo em mobile, tablet e desktop
- [ ] Não há erros no console do navegador
- [ ] As imagens foram otimizadas (se aplicável)
- [ ] A documentação foi atualizada (se aplicável)
- [ ] Os commits seguem o padrão estabelecido

---

## 🚀 Configuração do Ambiente de Desenvolvimento

1. Clone o repositório
2. Abra o projeto no seu editor favorito (VS Code recomendado)
3. Instale a extensão **Live Server** (opcional, mas recomendado)
4. Abra `index.html` com Live Server ou diretamente no navegador
5. Faça suas alterações e teste

### Extensões VS Code Recomendadas

- Live Server
- Prettier - Code formatter
- Auto Rename Tag
- IntelliSense for CSS class names

---

## 📞 Dúvidas?

Se você tiver qualquer dúvida sobre como contribuir, sinta-se à vontade para:

- Abrir uma issue
- Entrar em contato por email: contato@docenobre.com

---

**Obrigado por contribuir! 💖**
