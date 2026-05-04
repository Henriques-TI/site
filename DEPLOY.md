# Guia de Implantação - SOS Informática Luanda

Este site foi construído com **React 19** e **Vite**. Para colocá-lo no ar no seu domínio `sosinformaticaluanda.kesug.com`, siga estes passos:

## 1. Gerar os arquivos de produção
No seu computador local (após baixar o código):
1. Instale as dependências: `npm install`
2. Gere os arquivos: `npm run build`

## 2. O que enviar para o Servidor?
Após o comando acima, aparecerá uma pasta chamada `dist`.
1. Abra o seu cliente FTP (como o **FileZilla**) ou o **Gerenciador de Arquivos** da Kesug/InfinityFree.
2. Navegue até a pasta `sosinformaticaluanda.kesug.com/htdocs`.
3. **Copie tudo o que estiver DENTRO da pasta `dist`** diretamente para a pasta `htdocs`.

## 3. Arquivos incluídos
- `index.html`: Ponto de entrada do site.
- `assets/`: Pasta com o CSS e JavaScript otimizados.
- `.htaccess`: Já configurado para evitar erros 404 ao navegar ou atualizar a página.

## 4. Notas sobre WordPress
Este projeto foi desenvolvido como uma **Single Page Application (SPA)** de alta performance para garantir o design sofisticado e animações fluidas que você viu. 

Se você precisar obrigatoriamente que ele rode **dentro** do painel do WordPress como um "Tema", ele precisaria ser convertido para PHP. No entanto, para o seu domínio atual (`kesug.com`), carregar os arquivos da pasta `dist` no `htdocs` é a forma mais rápida e profissional de ter o site exatamente como está no preview.
