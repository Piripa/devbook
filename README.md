# DevBook - Rede Social para Desenvolvedores

Uma aplicação web desenvolvida em **Go** para criar uma rede social conectando desenvolvedores. O projeto permite que usuários se autentiquem, gerenciem perfis, sigam outros desenvolvedores e compartilhem publicações.

## 📋 Visão Geral

DevBook é uma plataforma de rede social completa com backend API e frontend web, desenvolvidos em Go. A aplicação oferece funcionalidades essenciais para uma rede social, como autenticação de usuários, gerenciamento de perfis, sistema de publicações e conexões entre usuários.

## 🎯 Características Principais

- ✅ **Autenticação de Usuários** - Login e logout com tokens JWT seguros
- ✅ **Gerenciamento de Perfil** - Editar informações pessoais, foto e senha
- ✅ **Sistema de Publicações** - Criar, atualizar, deletar e visualizar publicações
- ✅ **Sistema de Seguidores** - Seguir/deixar de seguir desenvolvedores
- ✅ **Validação de Email** - Verificação de emails válidos durante registro
- ✅ **Criptografia de Senha** - Hasheamento seguro com bcrypt
- ✅ **Sessões Seguras** - Cookies criptografados com Gorilla SecureCookie
- ✅ **Middleware de Autenticação** - Proteção de rotas que requerem autenticação
- ✅ **Banco de Dados MySQL** - Persistência de dados confiável

## 🛠️ Tecnologias Utilizadas

### Backend (API)
- **Linguagem:** Go 1.25.5
- **Framework de Roteamento:** [Gorilla Mux](https://github.com/gorilla/mux)
- **Autenticação:** JWT (JSON Web Tokens) com [dgrijalva/jwt-go](https://github.com/dgrijalva/jwt-go)
- **Banco de Dados:** MySQL com [go-sql-driver](https://github.com/go-sql-driver/mysql)
- **Criptografia:** golang.org/x/crypto
- **Validação de Email:** [badoux/checkmail](https://github.com/badoux/checkmail)
- **Variáveis de Ambiente:** [GoDotEnv](https://github.com/joho/godotenv)

### Frontend (WebApp)
- **Linguagem:** Go 1.25.5
- **Framework de Roteamento:** [Gorilla Mux](https://github.com/gorilla/mux)
- **Gerenciamento de Sessões:** [Gorilla SecureCookie](https://github.com/gorilla/securecookie)
- **Variáveis de Ambiente:** [GoDotEnv](https://github.com/joho/godotenv)
- **HTML Dinâmico:** html/template
- **Frontend:** HTML5, CSS (Bootstrap), JavaScript (jQuery)

## 📁 Estrutura do Projeto

```
devbook/
├── api/                             # Backend API
│   ├── main.go                      # Ponto de entrada da API
│   ├── go.mod                       # Dependências da API
│   ├── sql/                         # Scripts SQL
│   │   ├── dados.sql                # Dados iniciais
│   │   └── sql.sql                  # Schema do banco de dados
│   │
│   └── src/
│       ├── autenticacao/            # Lógica de autenticação
│       │   └── token.go             # Geração e validação de JWT
│       │
│       ├── banco/                   # Conexão com banco de dados
│       │   └── banco.go
│       │
│       ├── config/                  # Configuração da aplicação
│       │   └── config.go
│       │
│       ├── controllers/             # Controladores (handlers)
│       │   ├── login.go             # Login de usuários
│       │   ├── publicacoes.go       # Gerenciamento de publicações
│       │   └── usuarios.go          # Gerenciamento de usuários
│       │
│       ├── middlewares/             # Middlewares HTTP
│       │   └── middlewares.go
│       │
│       ├── models/                  # Modelos de dados
│       │   ├── DadosAutenticacao.go
│       │   ├── Publicacao.go
│       │   ├── Senha.go
│       │   └── Usuario.go
│       │
│       ├── repositories/            # Acesso a dados
│       │   ├── publicacoes.go
│       │   └── usuarios.go
│       │
│       ├── respostas/               # Formatação de respostas
│       │   └── respostas.go
│       │
│       ├── router/                  # Definição de rotas
│       │   ├── router.go
│       │   └── rotas/
│       │       ├── login.go
│       │       ├── publicacoes.go
│       │       ├── usuarios.go
│       │       └── rotas.go
│       │
│       └── seguranca/               # Funções de segurança
│           └── seguranca.go
│
└── webapp/                          # Frontend Web
    ├── main.go                      # Ponto de entrada do webapp
    ├── go.mod                       # Dependências do webapp
    ├── README.md                    # Documentação detalhada do webapp
    ├── assets/                      # Arquivos estáticos
    │   ├── css/
    │   │   ├── bootstrap.css
    │   │   └── login.css
    │   └── js/
    │       ├── bootstrap.js
    │       ├── jquery.min.js
    │       ├── login.js
    │       ├── cadastro.js
    │       ├── usuario.js
    │       └── publicacoes.js
    │
    ├── src/
    │   ├── config/                  # Configuração da aplicação
    │   │   └── config.go
    │   │
    │   ├── controllers/             # Controladores (handlers)
    │   │   ├── login.go
    │   │   ├── logout.go
    │   │   ├── paginas.go
    │   │   ├── publicacoes.go
    │   │   └── usuarios.go
    │   │
    │   ├── cookies/                 # Gerenciamento de sessões
    │   │   └── cookies.go
    │   │
    │   ├── middlewares/             # Middlewares HTTP
    │   │   └── middleware.go
    │   │
    │   ├── models/                  # Modelos de dados
    │   │   ├── DadosAutenticacao.go
    │   │   ├── Publicacao.go
    │   │   └── Usuario.go
    │   │
    │   ├── requisicoes/             # Comunicação com API
    │   │   └── requisicoes.go
    │   │
    │   ├── respostas/               # Modelo de respostas
    │   │   └── respostas.go
    │   │
    │   ├── router/                  # Definição de rotas
    │   │   ├── router.go
    │   │   └── rotas/
    │   │       ├── home.go
    │   │       ├── login.go
    │   │       ├── logout.go
    │   │       ├── publicacoes.go
    │   │       ├── usuarios.go
    │   │       └── rotas.go
    │   │
    │   ├── utils/                   # Funções utilitárias
    │   │   └── templates.go         # Carregamento de templates
    │   │
    │   └── requisicoes/             # Requisições HTTP
    │       └── requisicoes.go
    │
    └── views/                       # Templates HTML
        ├── login.html
        ├── cadastro.html
        ├── home.html
        ├── perfil.html
        ├── usuario.html
        ├── usuarios.html
        ├── editar-usuario.html
        ├── atualizar-senha.html
        ├── atualizar-publicacao.html
        └── templates/               # Templates reutilizáveis
            ├── cabecalho.html
            ├── rodape.html
            ├── scripts.html
            ├── publicacoes.html
            ├── modal-seguidores.html
            └── modal-seguindo.html
```

## 🚀 Como Instalar e Executar

### Pré-requisitos

- Go 1.25.5 ou superior instalado
- MySQL 8.0 ou superior
- Git

### Configuração do Banco de Dados

1. Crie um banco de dados MySQL:
```sql
CREATE DATABASE devbook;
```

2. Execute os scripts SQL fornecidos em `api/sql/`:
```bash
mysql -u seu_usuario -p devbook < api/sql/sql.sql
mysql -u seu_usuario -p devbook < api/sql/dados.sql
```

### Configuração das Variáveis de Ambiente

1. **Para a API** (`api/.env`):
```
PORTA=8080
BANCO_USUARIO=seu_usuario_mysql
BANCO_SENHA=sua_senha_mysql
BANCO_NOME=devbook
SECRET_KEY=sua_chave_secreta_jwt
```

2. **Para o WebApp** (`webapp/.env`):
```
PORTA=3000
API_URL=http://localhost:8080
SECRET_KEY=sua_chave_secreta_cookies
```

### Instalação das Dependências

```bash
# API
cd api
go mod download

# WebApp
cd ../webapp
go mod download
```

### Iniciar a Aplicação

**Terminal 1 - API:**
```bash
cd api
go run main.go
```
A API estará disponível em `http://localhost:8080`

**Terminal 2 - WebApp:**
```bash
cd webapp
go run main.go
```
O WebApp estará disponível em `http://localhost:3000`

## 📚 Endpoints da API

### Autenticação
- `POST /login` - Autenticar usuário
- `POST /usuarios` - Registrar novo usuário

### Usuários
- `GET /usuarios` - Listar todos os usuários
- `GET /usuarios/:id` - Obter detalhes de um usuário
- `PUT /usuarios/:id` - Atualizar usuário
- `DELETE /usuarios/:id` - Deletar usuário
- `POST /usuarios/:id/seguir` - Seguir usuário
- `POST /usuarios/:id/deixar-de-seguir` - Deixar de seguir
- `GET /usuarios/:id/seguidores` - Listar seguidores
- `GET /usuarios/:id/seguindo` - Listar quem está seguindo

### Publicações
- `GET /publicacoes` - Listar publicações
- `POST /publicacoes` - Criar nova publicação
- `PUT /publicacoes/:id` - Atualizar publicação
- `DELETE /publicacoes/:id` - Deletar publicação

## 🔒 Segurança

- **JWT:** Tokens JWT são utilizados para autenticação na API
- **Senhas:** Hasheadas com bcrypt para proteção
- **Cookies:** Criptografados com SecureCookie no frontend
- **Validação:** Email validado durante registro de usuário
- **HTTPS:** Recomenda-se usar HTTPS em produção

## 📝 Fluxo da Aplicação

1. **Usuário acessa o WebApp** em `http://localhost:3000`
2. **Realiza Login/Cadastro** através da interface web
3. **WebApp valida credenciais** contra a API
4. **API gera JWT** após autenticação bem-sucedida
5. **WebApp armazena JWT** em cookie seguro
6. **Usuário acessa funcionalidades** (publicações, perfil, etc)
7. **Cada requisição ao backend** inclui o JWT para autenticação

## 🛠️ Desenvolvimento

### Estrutura de Commits
- Use mensagens de commit descritivas em português
- Mantenha commits atômicos e focados

### Padrões de Código
- Siga as convenções de nomenclatura Go (CamelCase para exportados)
- Use `gofmt` para formatação de código
- Adicione testes unitários quando possível

### Logs e Debugging
- Use `log.Println()` para informações gerais
- Use `log.Fatal()` para erros críticos
- Adicione logs em pontos críticos do código

## 📦 Dependências Externas

- [Gorilla Toolkit](https://www.gorillatoolkit.org/) - Roteamento e segurança
- [JWT-Go](https://github.com/dgrijalva/jwt-go) - Autenticação com tokens
- [go-sql-driver](https://github.com/go-sql-driver/mysql) - Driver MySQL
- [GoDotEnv](https://github.com/joho/godotenv) - Variáveis de ambiente
- [checkmail](https://github.com/badoux/checkmail) - Validação de email
- [Bootstrap](https://getbootstrap.com/) - Framework CSS
- [jQuery](https://jquery.com/) - Biblioteca JavaScript

## 🤝 Contribuindo

Para contribuir com o projeto:

1. Faça um fork do repositório
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a Licença MIT - veja o arquivo LICENSE para detalhes.

## 📧 Contato

Para dúvidas ou sugestões sobre o projeto, abra uma issue no repositório ou entre em contato com os desenvolvedores.

---

**Desenvolvido com ❤️ em Go**
