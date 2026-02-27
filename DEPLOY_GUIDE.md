# Guia de Deploy - GitHub

Este guia mostra como subir o projeto para o GitHub.

## Passos Básicos

### 1. Criar Repositório no GitHub
- Acesse github.com
- Clique em "New repository"
- Nomeie como "doce-nobre"
- Não adicione README (já temos)
- Clique em "Create repository"

### 2. Inicializar Git Local

```bash
cd "c:\Users\Volmaster T.I\Desktop\backup\projeto bolos 2"
git init
git add .
git commit -m "feat: versão inicial do projeto"
```

### 3. Conectar ao GitHub

```bash
git remote add origin https://github.com/SEU-USUARIO/doce-nobre.git
git branch -M main
git push -u origin main
```

## GitHub Pages

Para hospedar gratuitamente:
1. Settings → Pages
2. Source: Deploy from branch
3. Branch: main
4. Save

Site estará em: https://SEU-USUARIO.github.io/doce-nobre/

## Comandos Git Úteis

```bash
git status          # Ver status
git add .           # Adicionar mudanças
git commit -m ""    # Commitar
git push            # Enviar para GitHub
git pull            # Atualizar do GitHub
```
