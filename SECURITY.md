# Política de Segurança

## Versões Suportadas

Atualmente, as seguintes versões do projeto recebem atualizações de segurança:

| Versão | Suportada          |
| ------ | ------------------ |
| 1.0.x  | :white_check_mark: |

## Reportando uma Vulnerabilidade

A segurança dos nossos usuários é uma prioridade. Se você descobrir uma vulnerabilidade de segurança, por favor, siga estas diretrizes:

### Como Reportar

1. **NÃO** abra uma issue pública sobre a vulnerabilidade
2. Envie um email para: **contato@docenobre.com**
3. Inclua as seguintes informações:
   - Descrição detalhada da vulnerabilidade
   - Passos para reproduzir o problema
   - Possível impacto da vulnerabilidade
   - Sugestões de correção (se houver)

### O Que Esperar

- **Confirmação:** Você receberá uma resposta dentro de 48 horas
- **Atualizações:** Manteremos você informado sobre o progresso
- **Correção:** Trabalharemos para corrigir a vulnerabilidade o mais rápido possível
- **Crédito:** Se desejar, você será creditado na correção

### Práticas de Segurança do Projeto

Este projeto segue as seguintes práticas de segurança:

#### Frontend
- Sanitização de inputs do usuário
- Proteção contra XSS (Cross-Site Scripting)
- Uso de HTTPS para links externos
- Validação de dados no cliente

#### Dados Pessoais
- Não coletamos dados pessoais sem consentimento
- Não armazenamos informações sensíveis
- Links externos usam `rel="noreferrer"` quando apropriado

#### Dependências
- Uso mínimo de dependências externas
- AOS (Animate On Scroll) - CDN oficial
- Google Fonts - CDN oficial

### Boas Práticas para Contribuidores

Se você está contribuindo com o projeto:

1. Nunca commite informações sensíveis (senhas, tokens, chaves de API)
2. Use `.gitignore` para arquivos de ambiente
3. Valide e sanitize inputs do usuário
4. Mantenha dependências atualizadas
5. Revise o código antes de fazer commit

### Contato

Para questões de segurança relacionadas a este projeto:
- Email: contato@docenobre.com
- Para vulnerabilidades urgentes, marque o email com [SEGURANÇA] no assunto

---

**Obrigado por ajudar a manter nosso projeto seguro!**
