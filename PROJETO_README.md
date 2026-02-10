# 🎨 Mostruário - Sistema de Portfólio/Showcase

Sistema moderno de portfólio e showcase desenvolvido com Laravel, React, Inertia.js e TailwindCSS.

## ✨ Funcionalidades

### Área Pública
- **Página Inicial**: Design moderno com efeitos glassmorphism e animações
- **Listagem de Produtos**: Grid responsivo com filtros e busca
- **Detalhes do Produto**: Visualização completa com galeria de imagens
- **Categorias**: Navegação por categorias ativas
- **Sistema de Busca e Filtros**:
  - Busca por nome/descrição
  - Filtro por categoria
  - Filtro por produtos em destaque
  - Ordenação (padrão, recentes, nome, preço)

### Painel Administrativo
- **Autenticação**: Login/logout seguro com Laravel Breeze
- **Dashboard**: Visão geral do sistema
- **Gerenciamento de Produtos**:
  - CRUD completo
  - Upload de múltiplas imagens
  - Preview de imagens antes do upload
  - Status (publicado, rascunho, arquivado)
  - Destaque de produtos
  - Ordenação personalizada
  - Busca e filtros avançados
- **Gerenciamento de Categorias**:
  - CRUD completo
  - Sistema ativo/inativo
  - Validação de exclusão (protege categorias com produtos)
  - Busca e filtros

### Interface & UX
- **Design Ultra-Moderno**:
  - Efeitos glassmorphism
  - Animações suaves
  - Gradientes dinâmicos
  - Hover effects avançados
- **Componentes Reutilizáveis**:
  - LoadingSpinner (4 tamanhos)
  - LoadingOverlay (tela cheia com backdrop blur)
  - FlashMessage (notificações de sucesso/erro)
- **Páginas de Erro Personalizadas**:
  - 404 - Página não encontrada
  - 500 - Erro interno
  - 403 - Acesso negado
- **Totalmente Responsivo**: Mobile-first design

## 🚀 Tecnologias

- **Backend**: Laravel 12.48.1 + PHP
- **Frontend**: React 18.2 + Inertia.js 2.0
- **Estilização**: TailwindCSS 3.2.1
- **Build Tool**: Vite 5.4.21
- **Banco de Dados**: MySQL
- **Autenticação**: Laravel Breeze

## 📋 Pré-requisitos

- PHP >= 8.1
- Composer
- Node.js >= 18.x
- MySQL >= 8.0

## 🛠️ Instalação

### 1. Clone o repositório
```bash
git clone https://github.com/OdaiasFellipe/mostruario.git
cd mostruario
```

### 2. Instale as dependências
```bash
composer install
npm install
```

### 3. Configure o ambiente
```bash
cp .env.example .env
php artisan key:generate
```

### 4. Configure o banco de dados (.env)
```env
DB_CONNECTION=mysql
DB_DATABASE=mostruario
DB_USERNAME=seu_usuario
DB_PASSWORD=sua_senha
```

### 5. Execute as migrações e seeders
```bash
php artisan migrate:fresh --seed
php artisan storage:link
```

## 🎯 Executar

### Desenvolvimento
```bash
# Terminal 1
npm run dev

# Terminal 2
php artisan serve --port=8001
```

Acesse: http://127.0.0.1:8001

**Admin**: admin@mostruario.com / password

### Produção
```bash
npm run build
php artisan config:cache
php artisan route:cache
```

## 📝 Recursos Implementados

✅ Sistema de autenticação  
✅ CRUD completo de produtos  
✅ CRUD completo de categorias  
✅ Upload de múltiplas imagens  
✅ Sistema de busca e filtros  
✅ Loading states e spinners  
✅ Flash messages (sucesso/erro)  
✅ Páginas de erro personalizadas  
✅ Design responsivo  
✅ Validação de formulários  

## 👨‍💻 Autor

**Odaias Fellipe**  
GitHub: [@OdaiasFellipe](https://github.com/OdaiasFellipe)

---

**Feito com ❤️ usando Laravel + React + Inertia.js**
