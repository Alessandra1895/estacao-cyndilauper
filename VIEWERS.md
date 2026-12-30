# Contador de pessoas na estação

O ícone mostra o número de abas visíveis com a estação aberta. Cada aba conta uma vez. A presença é renovada a cada 20 segundos e expira após 45 segundos sem renovação. O número é aproximado e pode demorar a diminuir após fechar uma aba.

## Ativação na Vercel

1. Conecte um banco Upstash Redis ao projeto na integração da Vercel.
2. Disponibilize `UPSTASH_REDIS_REST_URL` e `UPSTASH_REDIS_REST_TOKEN` nas variáveis de ambiente do projeto. Também são aceitos `KV_REST_API_URL` e `KV_REST_API_TOKEN`.
3. Faça um novo deploy após configurar as variáveis.

O endpoint `/api/viewers` mantém a presença compartilhada. Sem a conexão com o banco, o ícone fica oculto para evitar números fictícios. As variáveis são usadas apenas no servidor.
