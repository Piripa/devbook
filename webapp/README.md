# DevBook - Rede Social para Desenvolvedores

Uma aplicação web desenvolvida em **Go** para criar uma rede social conectando desenvolvedores. O projeto permite que usuários se autentiquem, gerenciem perfis, sigam outros desenvolvedores e compartilhem publicações.

## 📋 Características

- ✅ **Autenticação de Usuários** - Login e logout com sessões seguras
- ✅ **Gerenciamento de Perfil** - Editar informações pessoais e senha
- ✅ **Sistema de Publicações** - Criar, atualizar e deletar publicações
- ✅ **Seguidores e Seguindo** - Sistema de conexões entre usuários
- ✅ **Middleware de Autenticação** - Proteção de rotas que requerem autenticação
- ✅ **Logging de Requisições** - Registro de todas as requisições HTTP

## 🛠️ Tecnologias Utilizadas

- **Linguagem:** Go 1.25.5
- **Framework de Roteamento:** [Gorilla Mux](https://github.com/gorilla/mux)
- **Gerenciamento de Cookies:** [Gorilla Securecookie](https://github.com/gorilla/securecookie)
- **Variáveis de Ambiente:** [GoDotEnv](https://github.com/joho/godotenv)
- **Frontend:** HTML, CSS (Bootstrap), JavaScript (jQuery)

## 📁 Estrutura do Projeto

```
webapp/
├── main.go                          # Ponto de entrada da aplicação
├── go.mod                           # Módulo Go e dependências
├── go.sum                           # Checksums das dependências
├── README.md                        # Documentação do projeto
├── .env                             # Variáveis de ambiente (não versionado)
├── .env-example                     # Exemplo de variáveis de ambiente
├── .gitignore                       # Configuração do Git
│
├── src/                             # Código-fonte da aplicação
│   ├── config/                      # Configuração da aplicação
│   │   └── config.go                # Carregamento de variáveis de ambiente
│   │
│   ├── controllers/                 # Controladores (lógica de negócio)
│   │   ├── login.go                 # Autenticação de usuários
│   │   ├── logout.go                # Saída de usuários
│   │   ├── paginas.go               # Páginas estáticas
│   │   ├── publicacoes.go           # Gerenciamento de publicações
│   │   └── usuarios.go              # Gerenciamento de usuários
│   │
│   ├── cookies/                     # Gerenciamento de sessões
│   │   └── cookies.go               # Configuração de cookies seguros
│   │
│   ├── middlewares/                 # Middlewares HTTP
│   │   └── middleware.go            # Autenticação e logging
│   │
│   ├── models/                      # Modelos de dados
│   │   ├── DadosAutenticacao.go     # Dados de login
│   │   ├── Publicacao.go            # Estrutura de publicação
│   │   └── Usuario.go               # Estrutura de usuário
│   │
│   ├── requisicoes/                 # Requisições HTTP
│   │   └── requisicoes.go           # Funções auxiliares de HTTP
│   │
│   ├── respostas/                   # Respostas HTTP
│   │   └── respostas.go             # Funções auxiliares de resposta
│   │
│   ├── router/                      # Roteamento da aplicação
│   │   ├── router.go                # Configuração do router
│   │   └── rotas/                   # Definição de rotas
│   │       ├── rotas.go             # Configuração principal
│   │       ├── home.go              # Rotas da página inicial
│   │       ├── login.go             # Rotas de login
│   │       ├── logout.go            # Rotas de logout
│   │       ├── publicacoes.go       # Rotas de publicações
│   │       └── usuarios.go          # Rotas de usuários
│   │
│   └── utils/                       # Utilitários
│       └── templates.go             # Carregamento de templates
│
├── views/                           # Templates HTML
│   ├── atualizar-publicacao.html    # Página para atualizar publicação
│   ├── atualizar-senha.html         # Página para atualizar senha
│   ├── cadastro.html                # Página de cadastro
│   ├── editar-usuario.html          # Página para editar perfil
│   ├── home.html                    # Página inicial
│   ├── login.html                   # Página de login
│   ├── perfil.html                  # Página de perfil
│   ├── usuario.html                 # Página de usuário
│   ├── usuarios.html                # Página de listagem de usuários
│   │
│   └── templates/                   # Componentes reutilizáveis
│       ├── cabecalho.html           # Header da aplicação
│       ├── rodape.html              # Footer da aplicação
│       ├── publicacoes.html         # Template de publicações
│       ├── modal-seguidores.html    # Modal de seguidores
│       ├── modal-seguindo.html      # Modal de seguindo
│       └── scripts.html             # Scripts compartilhados
│
└── assets/                          # Arquivos estáticos
    ├── css/                         # Estilos CSS
    │   ├── bootstrap.css            # Framework Bootstrap
    │   └── login.css                # Estilos customizados
    │
    └── js/                          # JavaScript
        ├── bootstrap.js             # JavaScript do Bootstrap
        ├── jquery.min.js            # Biblioteca jQuery
        ├── login.js                 # Scripts de login
        ├── cadastro.js              # Scripts de cadastro
        ├── usuario.js               # Scripts de usuário
        └── publicacoes.js           # Scripts de publicações
```

## 🚀 Como Executar

### Pré-requisitos

- Go 1.25.5 ou superior instalado
- Variáveis de ambiente configuradas em `.env`

### Instalação

1. **Clone ou navegue até o diretório do projeto:**
   ```bash
   cd c:\Users\vini_\OneDrive\Desktop\golang\devbook\webapp
   ```

2. **Configure as variáveis de ambiente:**
   - Copie o arquivo `.env-example` para `.env`:
   ```bash
   cp .env-example .env
   ```
   - Edite o arquivo `.env` com suas configurações:
   ```env
   PORTA=8080
   API_URL=http://localhost:8000
   HASH_KEY=sua_hash_key_aqui
   BLOCK_KEY=sua_block_key_aqui
   ```

   > **Nota:** Para gerar HASH_KEY e BLOCK_KEY seguras, descomente a função `init()` temporariamente no `main.go`

3. **Baixe as dependências:**
   ```bash
   go mod download
   ```

4. **Execute a aplicação:**
   ```bash
   go run main.go
   ```

   A aplicação estará disponível em `http://localhost:8080`

## 📚 Funcionalidades Principais

### 🔐 Autenticação
- Login com email e senha
- Logout seguro
- Sessões com cookies criptografados
- Middleware de proteção de rotas

### 👤 Gerenciamento de Usuários
- Cadastro de novos usuários
- Edição de perfil
- Alteração de senha
- Visualização de perfil

### 📝 Publicações
- Criar novas publicações
- Editar publicações existentes
- Deletar publicações
- Feed de publicações

### 🔗 Conexões Sociais
- Seguir/Deixar de seguir usuários
- Visualizar lista de seguidores
- Visualizar lista de seguindo

## 🔒 Segurança

- Cookies criptografados com `Gorilla Securecookie`
- Middleware de autenticação para rotas protegidas
- Validação de requisições HTTP
- Proteção CSRF através de tokens de sessão

## 📝 Variáveis de Ambiente

| Variável | Descrição |
|----------|-----------|
| `PORTA` | Porta em que a aplicação rodará (padrão: 8080) |
| `API_URL` | URL da API backend |
| `HASH_KEY` | Chave para autenticação de cookies |
| `BLOCK_KEY` | Chave para criptografia de cookies |

## 🤝 Contributor

Projeto desenvolvido como parte do aprendizado em Go.

## 📄 Licença

Este projeto é fornecido como está, sem licença específica.

---

**Última atualização:** Março 2026
