Documentação de Arquitetura: Backend NestJS com Microsserviços
Visão Geral
Este sistema consiste em um backend desenvolvido em NestJS que utiliza o padrão de Monorepo para gerenciar múltiplas aplicações em um único projeto. A arquitetura é baseada em microsserviços para garantir a separação de responsabilidades, escalabilidade e segurança, dividindo o sistema em duas camadas principais que se comunicam via protocolo TCP.

Estrutura e Camadas
1. API Gateway
O API Gateway é a interface pública do sistema. Ele é responsável por interceptar todas as requisições HTTP externas e atuar como um intermediário.

Responsabilidades Principais:

Recepção de Requisições: Expõe as rotas REST para os clientes (como aplicações web ou mobile).

Gerenciamento de CORS: Configurado para liberar o compartilhamento de recursos de origem cruzada, permitindo que interfaces externas consumam a API.

Roteamento Interno: Transforma as requisições HTTP em mensagens TCP e as delega para o microsserviço correspondente.

2. Microsserviço de Usuários e Autenticação
Este serviço opera de forma isolada do tráfego web direto. Ele escuta apenas conexões TCP internas provenientes do Gateway e é o núcleo das regras de negócio.

Responsabilidades Principais:

Lógica de Negócio: Processa as operações de validação e gerenciamento de contas.

Segurança de Dados: Aplica o hash bidirecional nas senhas (utilizando Bcrypt) antes de qualquer persistência.

Geração de Credenciais: Emite tokens de acesso seguros (JWT) baseados nas informações consolidadas do usuário.

Mapeamento de Funcionalidades (Endpoints)
O sistema expõe três fluxos principais através do Gateway:

Registro de Usuários (Cadastro): Recebe as credenciais iniciais do cliente (e-mail e senha). O Gateway repassa a ordem de criação ao microsserviço, que criptografa a senha e registra a nova conta, retornando os dados públicos do perfil criado.

Autenticação (Login): Recebe a tentativa de acesso do cliente. O microsserviço compara a senha fornecida com o hash armazenado na base de dados. Em caso de sucesso, gera um token JWT com validade definida (ex: 1 hora) e o devolve ao cliente para autorizar requisições futuras.

Consulta de Perfil: Permite a busca de informações de uma conta específica utilizando o endereço de e-mail como parâmetro de pesquisa. O microsserviço localiza o registro e devolve os dados, omitindo informações sensíveis como a senha criptografada.

Dinâmica de Execução
Para o funcionamento integral da arquitetura, ambas as aplicações (Gateway e Microsserviço) operam simultaneamente de forma independente. O Gateway fica alocado em uma porta de rede primária escutando o tráfego HTTP, enquanto o Microsserviço opera em uma porta secundária restrita à comunicação TCP interna.

Stack Tecnológica Principal
Framework: NestJS

Linguagem: TypeScript

Comunicação: TCP (via @nestjs/microservices)

Segurança e Criptografia: JWT (JSON Web Token) e Bcrypt
