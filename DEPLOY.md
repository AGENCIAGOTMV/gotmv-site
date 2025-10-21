# 🚀 Guia de Deploy - GO TMV Site

Este guia vai te ajudar a colocar o site da GO TMV no ar usando o **Render.com** (hospedagem gratuita e permanente).

## 📋 Pré-requisitos

Você já tem:
- ✅ Conta no GitHub (username: **Painel**)
- ✅ Conta no Render.com

## 🔧 Passo a Passo

### 1️⃣ Criar Repositório no GitHub

1. Acesse: https://github.com/new
2. Preencha os dados:
   - **Repository name:** `gotmv-site`
   - **Description:** Site institucional da GO TMV - Trade, Marketing & Vendas
   - **Visibility:** Escolha **Public** ou **Private** (ambos funcionam)
   - **NÃO** marque "Add a README file" (já temos um)
3. Clique em **Create repository**

### 2️⃣ Fazer Upload do Código

Após criar o repositório, o GitHub mostrará instruções. **Copie o link do repositório** (algo como `https://github.com/Painel/gotmv-site.git`).

**No terminal/linha de comando do seu computador:**

```bash
# Navegue até a pasta do projeto
cd /caminho/para/gotmv-site

# Configure o repositório remoto (substitua pela URL do seu repositório)
git remote add origin https://github.com/Painel/gotmv-site.git

# Envie o código para o GitHub
git branch -M main
git push -u origin main
```

**OU**, se preferir usar a interface do GitHub:
1. Na página do repositório recém-criado, clique em **uploading an existing file**
2. Arraste todos os arquivos do projeto (exceto `node_modules`)
3. Clique em **Commit changes**

### 3️⃣ Deploy no Render.com

1. Acesse: https://dashboard.render.com
2. Faça login na sua conta
3. Clique em **New +** → **Static Site**
4. Conecte seu GitHub (se ainda não conectou)
5. Selecione o repositório **gotmv-site**
6. Preencha as configurações:
   - **Name:** `gotmv-site` (ou outro nome de sua preferência)
   - **Branch:** `main`
   - **Build Command:** `pnpm install && pnpm build`
   - **Publish Directory:** `client/dist`
7. Clique em **Create Static Site**

### 4️⃣ Aguarde o Deploy

O Render vai:
- ✅ Instalar as dependências
- ✅ Compilar o projeto
- ✅ Publicar o site

Isso leva cerca de **3-5 minutos**.

### 5️⃣ Acessar o Site

Quando terminar, o Render vai fornecer uma URL como:
```
https://gotmv-site.onrender.com
```

**Pronto! Seu site está no ar! 🎉**

## 🔄 Atualizações Futuras

Sempre que você quiser atualizar o site:

1. Faça as alterações nos arquivos
2. Commit e push para o GitHub:
   ```bash
   git add .
   git commit -m "Descrição da alteração"
   git push
   ```
3. O Render vai **automaticamente** detectar a mudança e fazer o deploy da nova versão

## 🆓 Plano Gratuito

O Render oferece:
- ✅ Hospedagem gratuita permanente
- ✅ SSL/HTTPS automático
- ✅ Deploy automático a cada push
- ✅ 100GB de largura de banda por mês

**Limitação:** Sites gratuitos podem "dormir" após 15 minutos de inatividade. Quando alguém acessar, ele "acorda" em alguns segundos.

## 🌐 Domínio Personalizado (Opcional)

Se você quiser usar um domínio próprio (ex: `www.agenciagotmv.com.br`):

1. No painel do Render, vá em **Settings** → **Custom Domain**
2. Adicione seu domínio
3. Configure os DNS conforme as instruções do Render

## 📞 Precisa de Ajuda?

Se tiver alguma dúvida durante o processo, entre em contato:
- **WhatsApp:** (19) 9 9219-3173
- **E-mail:** daniel@agenciagotmv.com

---

**Boa sorte com o lançamento do site! 🚀**

