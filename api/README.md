# DevBook API

Backend API RESTful para a plataforma DevBook - Rede Social para Desenvolvedores.

A API fornece todos os endpoints necessários para gerenciamento de usuários, autenticação, publicações e sistema de seguidores/seguindo da plataforma DevBook.

## 🎯 Características

- ✅ **Autenticação JWT** - Tokens seguros para acesso aos endpoints
- ✅ **Gerenciamento de Usuários** - CRUD completo com validações
- ✅ **Sistema de Publicações** - Criar, ler, atualizar e deletar publicações
- ✅ **Sistema de Seguidores** - Seguir e deixar de seguir usuários
- ✅ **Validação de Email** - Verificação de emails válidos
- ✅ **Criptografia de Senha** - Hash seguro com bcrypt
- ✅ **Middleware de Autenticação** - Proteção de rotas
- ✅ **Logging de Requisições** - Registro de todas as operações
- ✅ **Banco de Dados MySQL** - Persistência confiável de dados

## 🛠️ Tecnologias

- **Linguagem:** Go 1.25.5
- **Framework de Roteamento:** [Gorilla Mux](https://github.com/gorilla/mux)
- **Autenticação:** JWT com [dgrijalva/jwt-go](https://github.com/dgrijalva/jwt-go)
- **Banco de Dados:** MySQL com [go-sql-driver](https://github.com/go-sql-driver/mysql)
- **Criptografia:** golang.org/x/crypto (bcrypt)
- **Validação:** [badoux/checkmail](https://github.com/badoux/checkmail)
- **Variáveis de Ambiente:** [GoDotEnv](https://github.com/joho/godotenv)

## 📁 Estrutura do Projeto

```
api/
├── main.go                          # Ponto de entrada da aplicação
├── go.mod                           # Módulo Go e dependências
├── go.sum                           # Checksums das dependências
├── .env                             # Variáveis de ambiente (não versionado)
├── .gitignore                       # Configuração do Git
│
├── sql/                             # Scripts SQL
│   ├── sql.sql                      # Schema do banco de dados
│   └── dados.sql                    # Dados iniciais
│
└── src/
    ├── autenticacao/                # Lógica de autenticação
    │   └── token.go                 # Geração e validação de JWT
    │
    ├── banco/                       # Conexão com banco de dados
    │   └── banco.go                 # Pool de conexões MySQL
    │
    ├── config/                      # Configuração da aplicação
    │   └── config.go                # Carregamento de variáveis de ambiente
    │
    ├── controllers/                 # Controladores (handlers HTTP)
    │   ├── login.go                 # Autenticação de usuários
    │   ├── publicacoes.go           # Gerenciamento de publicações
    │   └── usuarios.go              # Gerenciamento de usuários
    │
    ├── middlewares/                 # Middlewares HTTP
    │   └── middlewares.go           # Middleware de autenticação e logging
    │
    ├── models/                      # Modelos de dados
    │   ├── DadosAutenticacao.go     # Estrutura de credenciais
    │   ├── Publicacao.go            # Estrutura de publicação
    │   ├── Senha.go                 # Estrutura de atualização de senha
    │   └── Usuario.go               # Estrutura de usuário
    │
    ├── repositories/                # Camada de acesso a dados
    │   ├── publicacoes.go           # Operações DB de publicações
    │   └── usuarios.go              # Operações DB de usuários
    │
    ├── respostas/                   # Formatação de respostas
    │   └── respostas.go             # Funções de resposta HTTP
    │
    ├── router/                      # Definição de rotas
    │   ├── router.go                # Configuração do roteador
    │   └── rotas/
    │       ├── login.go             # Rotas de autenticação
    │       ├── publicacoes.go       # Rotas de publicações
    │       ├── usuarios.go          # Rotas de usuários
    │       └── rotas.go             # Consolidação de rotas
    │
    └── seguranca/                   # Funções de segurança
        └── seguranca.go             # Validações e criptografia
```

## 🚀 Como Instalar e Executar

### Pré-requisitos

- Go 1.25.5 ou superior
- MySQL 8.0 ou superior
- Git

### 1. Configurar Banco de Dados

```bash
# Criar banco de dados
mysql -u root -p -e "CREATE DATABASE devbook;"

# Executar scripts SQL
mysql -u root -p devbook < sql/sql.sql
mysql -u root -p devbook < sql/dados.sql
```

### 2. Configurar Variáveis de Ambiente

Crie um arquivo `.env` na raiz da pasta `api/`:

```env
# Porta da API
PORTA=8080

# Configuração do Banco de Dados
BANCO_USUARIO=seu_usuario_mysql
BANCO_SENHA=sua_senha_mysql
BANCO_NOME=devbook
BANCO_HOST=localhost
BANCO_PORTA=3306

# Chave secreta para JWT
SECRET_KEY=sua_chave_secreta_super_segura_aqui_123456
```

### 3. Instalar Dependências

```bash
go mod download
```

### 4. Executar a API

```bash
go run main.go
```

A API estará disponível em: `http://localhost:8080`

## 📚 Documentação de Endpoints

### 🔐 Autenticação

#### Login
```http
POST /login
Content-Type: application/json

{
  "email": "usuario@exemplo.com",
  "senha": "senha123"
}
```

**Resposta (200 OK):**
```json
{
  "id": 1,
  "nome": "João Silva",
  "email": "usuario@exemplo.com",
  "token": "eyJhbGciOiJIUzI1NiIs..."
}
```

#### Registrar Usuário
```http
POST /usuarios
Content-Type: application/json

{
  "nome": "João Silva",
  "email": "joao@exemplo.com",
  "nick": "joaosilva",
  "senha": "senha123"
}
```

**Resposta (201 Created):**
```json
{
  "id": 1,
  "nome": "João Silva",
  "email": "joao@exemplo.com",
  "nick": "joaosilva"
}
```

---

### 👥 Usuários

#### Listar Todos os Usuários
```http
GET /usuarios
Authorization: Bearer {token}
```

**Resposta (200 OK):**
```json
[
  {
    "id": 1,
    "nome": "João Silva",
    "nick": "joaosilva",
    "email": "joao@exemplo.com",
    "criadoEm": "2024-01-15T10:30:00Z"
  }
]
```

#### Obter Detalhes de um Usuário
```http
GET /usuarios/:id
Authorization: Bearer {token}
```

**Resposta (200 OK):**
```json
{
  "id": 1,
  "nome": "João Silva",
  "nick": "joaosilva",
  "email": "joao@exemplo.com",
  "bio": "Desenvolvedor Full Stack",
  "criadoEm": "2024-01-15T10:30:00Z"
}
```

#### Atualizar Usuário
```http
PUT /usuarios/:id
Authorization: Bearer {token}
Content-Type: application/json

{
  "nome": "João Silva Santos",
  "nick": "joaosilva",
  "email": "joao.silva@exemplo.com",
  "bio": "Desenvolvedor full stack apaixonado por Go"
}
```

**Resposta (204 No Content)**

#### Deletar Usuário
```http
DELETE /usuarios/:id
Authorization: Bearer {token}
```

**Resposta (204 No Content)**

#### Seguir Usuário
```http
POST /usuarios/:id/seguir
Authorization: Bearer {token}
```

**Resposta (204 No Content)**

#### Deixar de Seguir Usuário
```http
POST /usuarios/:id/deixar-de-seguir
Authorization: Bearer {token}
```

**Resposta (204 No Content)**

#### Listar Seguidores
```http
GET /usuarios/:id/seguidores
Authorization: Bearer {token}
```

**Resposta (200 OK):**
```json
[
  {
    "id": 2,
    "nome": "Maria Silva",
    "nick": "mariasilva",
    "email": "maria@exemplo.com"
  }
]
```

#### Listar Seguindo
```http
GET /usuarios/:id/seguindo
Authorization: Bearer {token}
```

**Resposta (200 OK):**
```json
[
  {
    "id": 3,
    "nome": "Pedro Costa",
    "nick": "pedrocosta",
    "email": "pedro@exemplo.com"
  }
]
```

#### Atualizar Senha
```http
POST /usuarios/:id/atualizar-senha
Authorization: Bearer {token}
Content-Type: application/json

{
  "senhaAtual": "senha_antiga_123",
  "novaSenha": "nova_senha_456"
}
```

**Resposta (204 No Content)**

---

### 📝 Publicações

#### Listar Publicações
```http
GET /publicacoes
Authorization: Bearer {token}
```

**Resposta (200 OK):**
```json
[
  {
    "id": 1,
    "titulo": "Meu Primeiro Post",
    "conteudo": "Este é meu primeiro post na DevBook!",
    "autorId": 1,
    "autorNome": "João Silva",
    "criadoEm": "2024-01-15T14:30:00Z",
    "curtidas": 5
  }
]
```

#### Criar Publicação
```http
POST /publicacoes
Authorization: Bearer {token}
Content-Type: application/json

{
  "titulo": "Meu Primeiro Post",
  "conteudo": "Este é meu primeiro post na DevBook!"
}
```

**Resposta (201 Created):**
```json
{
  "id": 1,
  "titulo": "Meu Primeiro Post",
  "conteudo": "Este é meu primeiro post na DevBook!",
  "autorId": 1,
  "criadoEm": "2024-01-15T14:30:00Z"
}
```

#### Obter Publicação por ID
```http
GET /publicacoes/:id
Authorization: Bearer {token}
```

**Resposta (200 OK):**
```json
{
  "id": 1,
  "titulo": "Meu Primeiro Post",
  "conteudo": "Este é meu primeiro post na DevBook!",
  "autorId": 1,
  "autorNome": "João Silva",
  "criadoEm": "2024-01-15T14:30:00Z",
  "curtidas": 5
}
```

#### Atualizar Publicação
```http
PUT /publicacoes/:id
Authorization: Bearer {token}
Content-Type: application/json

{
  "titulo": "Meu Primeiro Post - Editado",
  "conteudo": "Este é meu primeiro post editado na DevBook!"
}
```

**Resposta (204 No Content)**

#### Deletar Publicação
```http
DELETE /publicacoes/:id
Authorization: Bearer {token}
```

**Resposta (204 No Content)**

#### Publicações por Usuário
```http
GET /publicacoes/usuario/:id
Authorization: Bearer {token}
```

**Resposta (200 OK):**
```json
[
  {
    "id": 1,
    "titulo": "Post 1",
    "conteudo": "Conteúdo do post 1",
    "autorId": 1,
    "criadoEm": "2024-01-15T14:30:00Z"
  }
]
```

---

## 🔒 Segurança

### Autenticação com JWT

Todos os endpoints (exceto `/login` e `/usuarios` POST) requerem autenticação via JWT.

Envie o token no header:
```
Authorization: Bearer seu_token_jwt_aqui
```

### Validações

- **Email:** Deve ser um email válido e único
- **Senha:** Mínimo de 6 caracteres, armazenada com hash bcrypt
- **Nick:** Deve ser único entre os usuários
- **CORS:** A API aceita requisições de qualquer origem (pode ser configurado)

### Boas Práticas

- Todas as senhas são hasheadas com bcrypt
- Tokens JWT expiram após período configurável
- Requisições são logadas para auditoria
- Validação de entrada em todos os endpoints

## 🧪 Testando a API

### Usando cURL

```bash
# Registrar usuário
curl -X POST http://localhost:8080/usuarios \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "João Silva",
    "email": "joao@exemplo.com",
    "nick": "joaosilva",
    "senha": "senha123"
  }'

# Login
curl -X POST http://localhost:8080/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "joao@exemplo.com",
    "senha": "senha123"
  }'

# Listar usuários (com token)
curl -X GET http://localhost:8080/usuarios \
  -H "Authorization: Bearer seu_token_aqui"
```

### Usando Postman

1. Abra o Postman
2. Crie uma nova collection "DevBook API"
3. Configure a variável de ambiente `base_url` como `http://localhost:8080`
4. Configure a variável `token` para armazenar o JWT após login
5. Use os exemplos acima para cada endpoint

### Usando Insomnia

1. Importe os endpoints desta documentação
2. Configure variáveis de ambiente para `BASE_URL` e `TOKEN`
3. Execute as requisições conforme necessário

## 📊 Modelos de Dados

### Usuário

```go
type Usuario struct {
    ID        uint64    `json:"id"`
    Nome      string    `json:"nome"`
    Nick      string    `json:"nick"`
    Email     string    `json:"email"`
    Senha     string    `json:"-"`
    Bio       string    `json:"bio"`
    CriadoEm  time.Time `json:"criadoEm"`
}
```

### Publicação

```go
type Publicacao struct {
    ID         uint64    `json:"id"`
    Titulo     string    `json:"titulo"`
    Conteudo   string    `json:"conteudo"`
    AutorID    uint64    `json:"autorId"`
    AutorNome  string    `json:"autorNome"`
    Curtidas   uint64    `json:"curtidas"`
    CriadoEm   time.Time `json:"criadoEm"`
    AtualizadoEm time.Time `json:"atualizadoEm"`
}
```

### Credenciais

```go
type DadosAutenticacao struct {
    Email string `json:"email"`
    Senha string `json:"senha"`
}
```

## 🔧 Configuração Avançada

### Variáveis de Ambiente Opcionais

```env
# Timeout das requisições (segundos)
TIMEOUT=30

# Logs detalhados
DEBUG=true


```

### Melhorias de Performance

- Use índices no banco de dados para queries frequentes
- Implemente cache para publicações populares
- Use connection pooling (já implementado)
- Configure paginação em endpoints de listagem

## 📝 Logging

A API registra todas as requisições HTTP com:
- Método (GET, POST, PUT, DELETE)
- Rota acessada
- Status da resposta
- Tempo de execução
- Erros, se ocorridos

Visite os logs em tempo real no terminal onde a API está rodando.

## 🚨 Tratamento de Erros

### Códigos de Status HTTP

| Código | Significado |
|--------|-------------|
| 200 | OK - Requisição realizada com sucesso |
| 201 | Created - Recurso criado com sucesso |
| 204 | No Content - Sucesso (sem conteúdo na resposta) |
| 400 | Bad Request - Dados inválidos |
| 401 | Unauthorized - Token inválido ou expirado |
| 404 | Not Found - Recurso não encontrado |
| 500 | Internal Server Error - Erro interno da API |

### Exemplo de Erro

```json
{
  "erro": "Email já está registrado"
}
```

## 🛠️ Desenvolvimento

### Executando Testes

```bash
go test ./...
```

### Formatando Código

```bash
go fmt ./...
```

### Gerando Build

```bash
go build -o devbook-api main.go
```

### Rodando em Background

```bash
./devbook-api &
```

## 📚 Documentação Adicional

- [Documentação Go](https://golang.org/doc/)
- [Gorilla Toolkit](https://www.gorillatoolkit.org/)
- [JWT Documentation](https://jwt.io/)
- [MySQL Documentation](https://dev.mysql.com/doc/)

## 🤝 Contribuindo

Para contribuir com a API:

1. Crie uma nova branch (`git checkout -b feature/nova-feature`)
2. Commit suas mudanças (`git commit -m 'Add nova-feature'`)
3. Push para a branch (`git push origin feature/nova-feature`)
4. Abra um Pull Request

## 📄 Licença

Este projeto está sob a Licença MIT.

## 📧 Suporte

Para dúvidas ou problemas:
- Abra uma issue no repositório
- Consulte a documentação do projeto principal
- Entre em contato com o time de desenvolvimento

---

**Desenvolvido com ❤️ em Go**
