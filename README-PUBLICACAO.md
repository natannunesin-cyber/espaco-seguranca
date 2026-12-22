# Espaço Segurança do Trabalho — versão preparada para publicação

## O que foi ajustado
- A página institucional original foi preservada em `public/site.html` e é servida pela rota inicial do Next.js.
- Os acessos Cliente/Admin permanecem visíveis, mas desativados nesta etapa.
- O formulário de orçamento permanece visível, mas desativado e sem salvar dados de demonstração.
- As rotas `/login`, `/app` e `/admin` exibem uma página de funcionalidade em implantação, sem autenticação fictícia ou dados simulados.
- Os helpers e dependências do Supabase foram mantidos; nenhuma tabela, credencial ou variável de ambiente foi alterada.

## Publicação segura
1. Faça backup da branch atual antes de substituir arquivos.
2. Substitua o conteúdo da branch `nova-versao-nextjs` pelos arquivos deste pacote.
3. Mantenha as variáveis `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_ANON_KEY` já cadastradas na Vercel. Não publique chaves `service_role` no frontend.
4. Confirme o Root Directory do projeto na Vercel e execute o deploy de preview antes de promover para produção.
5. Preserve o domínio atual associado ao projeto Vercel.

## Observação
Esta versão é a etapa visual/institucional. Orçamentos, autenticação e dados administrativos reais ainda não estão integrados ao Supabase.
