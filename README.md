# ORU — Bijuterias Artesanais

Site institucional e vitrine online da **ORU**, marca de bijuterias feitas à mão
com significado. O projeto apresenta a história da marca, suas peças e canais
de contato, com compra finalizada pelo WhatsApp.

> **Status:** em desenvolvimento. A estrutura das páginas está pronta;
> produtos, fotos e parte das funcionalidades ainda são provisórios.

## Páginas

- **Início** — apresentação da marca, peças em destaque, categorias,
  diferenciais e Instagram
- **Coleção** — catálogo com filtros por categoria e preço, busca e ordenação
- **Sobre** — história e valores da ORU
- **Contato** — canais de atendimento e formulário de mensagem

## Funcionalidades planejadas

- [x] Estrutura visual das páginas Home, Coleção, Sobre e Contato
- [ ] Produtos cadastrados em banco de dados (Supabase)
- [ ] Filtros, busca e ordenação da Coleção funcionando
- [ ] Carrinho em gaveta lateral
- [ ] Finalização da compra pelo WhatsApp
- [ ] Login da administradora para cadastrar, editar e remover produtos
- [ ] Fotos e dados reais dos produtos
- [ ] Publicação com domínio próprio

## Tecnologias

- [React](https://react.dev/) + [Vite](https://vite.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Supabase](https://supabase.com/) — banco de dados PostgreSQL, autenticação
  e armazenamento de fotos (em implementação)

## Como rodar o projeto

Pré-requisitos: [Node.js](https://nodejs.org/) instalado.

```bash
# Instalar as dependências
npm install

# Rodar em desenvolvimento
npm run dev
```

O site abre em `http://localhost:5173`.

```bash
# Gerar a versão de produção
npm run build

# Pré-visualizar a versão de produção
npm run preview
```

## Variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto (ele não deve ser enviado ao GitHub):

```env
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
```

Use apenas a chave pública `anon` do Supabase no front-end.
A chave `service_role` nunca deve entrar no código do site.

## Estrutura do projeto

```text
src/
  pages/        # Home, Coleção, Sobre, Contato, Login e Admin
  components/   # Header, Footer, card de produto, carrinho
  lib/          # Conexão com o Supabase
```

## Contato

- Instagram: [@oru.joias](https://instagram.com/oru.joias)

---

Projeto desenvolvido para a ORU. Todos os direitos reservados.
