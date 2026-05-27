# Guia de Deploy - Manual de Alagoas

Este documento serve como referência para futuras IAs ou desenvolvedores entenderem o fluxo exato de deploy (publicação) do projeto "Manual de Alagoas" no servidor de produção.

## 1. Arquitetura e Ambiente

- **Arquivo Principal:** O código-fonte da landing page fica em `ManualAlagoas.jsx` na raiz deste repositório (`/home/fernandoamrico/Documentos/projetos/rudson/`).
- **Ambiente de Build:** É utilizada a pasta `preview/` para realizar o empacotamento com o **Vite**.
- **Caminho Base (Base URL):** O arquivo `preview/vite.config.js` possui a configuração `base: '/manual-de-alagoas-roteiro/'` para garantir que os assets (JS/CSS/Imagens) carreguem corretamente na subpasta.

## 2. Fluxo de Publicação

Sempre que alterar o código do `ManualAlagoas.jsx` ou adicionar novas imagens (em `.webp`), siga o fluxo abaixo:

1. **Atualize a pasta de preview:** Copie o código e os assets modificados para a pasta do Vite.
   - `cp ManualAlagoas.jsx preview/src/`
   - Se adicionou imagens: `cp *.webp preview/public/`

2. **Crie a build de produção:**
   - Acesse a pasta `preview`: `cd preview`
   - Execute o build: `npm run build`

3. **Envie para o Servidor (SCP):**
   - O usuário possui o alias SSH configurado como `cpanel` (em `~/.ssh/config`).
   - O domínio em questão **NÃO** fica dentro do `public_html`, mas sim num diretório próprio.
   - **Comando de Deploy:** 
     `scp -r dist/* cpanel:~/oquefazermaceio.com.br/manual-de-alagoas-roteiro/`

## 3. Resumo dos Comandos

Você pode rodar todo o processo de deploy encadeando os comandos na raiz do projeto (`rudson`):

```bash
cp ManualAlagoas.jsx preview/src/ && \
cp *.webp preview/public/ 2>/dev/null || true && \
cd preview && \
npm run build && \
scp -r dist/* cpanel:~/oquefazermaceio.com.br/manual-de-alagoas-roteiro/
```

## 4. Avisos Importantes
- **Imagens:** Utilize sempre imagens no formato `.webp` para otimização e carregue-as do servidor ou certifique-se de que estão na pasta `preview/public/` no momento do build.
- **CSS Global:** Foi removido/esvaziado o arquivo `preview/src/index.css` porque os temas *Dark Mode* padrões do Vite forçavam textos brancos na landing page, que possui um fundo claro (`var(--areia)`). Os estilos de reset e fontes são injetados diretamente no `<style>` do próprio componente `ManualAlagoas.jsx`.
- **Rotas e Wordpress:** O site principal `oquefazermaceio.com.br` é em WordPress. Cuidar para fazer deploy **estritamente** dentro da subpasta `manual-de-alagoas-roteiro/` para não sobrescrever arquivos do CMS.
