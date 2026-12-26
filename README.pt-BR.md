# 🎬 AutoShorts para YouTube - Scroll automático para YouTube Shorts

Uma extensão leve e de código aberto para **navegadores baseados em Chromium** (Chrome, Edge, Brave, Opera, Vivaldi, etc.) e **Firefox** que rola automaticamente para o próximo YouTube Short assim que o vídeo atual termina de tocar completamente.

---

## ✨ Funcionalidades

* **Detecção 100% precisa de reprodução:** Detecta o momento exato em que um vídeo termina o seu loop completo (sem cortar o áudio ou os frames finais) e avança suavemente para o próximo Short.
* **Suporte a navegação SPA:** Funciona perfeitamente tanto ao abrir um link `/shorts/...` direto quanto ao navegar internamente pela página inicial do YouTube sem recarregar.
* **Botão flutuante na tela:** Ative ou desative a rolagem automática rapidamente com um clique direto no player de Shorts.
* **Pausa inteligente nos comentários:** Pausa automaticamente a rolagem enquanto o painel de comentários estiver aberto para você ler ou responder sem interrupções.
* **Popup de configuração limpo:** Personalize todas as opções facilmente pelo ícone da extensão na barra de ferramentas.
* **Privacidade em primeiro lugar:** Zero rastreamento, zero analytics e nenhuma requisição de rede externa.

---

## 📥 Downloads Oficiais

* **Microsoft Edge (Edge Add-ons):** `[https://microsoftedge.microsoft.com/addons/detail/ngapdmnhbhgnbflghinpolphgighpalg](https://microsoftedge.microsoft.com/addons/detail/ngapdmnhbhgnbflghinpolphgighpalg)`
* **Mozilla Firefox (Firefox Add-ons / AMO):** `[https://addons.mozilla.org/en-US/firefox/addon/autoshorts-for-youtube/](https://addons.mozilla.org/en-US/firefox/addon/autoshorts-for-youtube/)`
* **Chrome e outros navegadores Chromium:** Compatível com a Chrome Web Store (e com a instalação manual abaixo).

---

## 🚀 Instalação Manual (Modo Desenvolvedor)

1. Baixe ou clone este repositório:
   ```bash
   git clone https://github.com/renan-rs/autoshorts
   ```

### Navegadores Chromium (Chrome, Edge, Brave, etc.):
1. Abra `chrome://extensions` (Chrome), `edge://extensions` (Edge) ou `brave://extensions` (Brave).
2. Ative o **Modo do desenvolvedor** no canto superior.
3. Clique em **Carregar sem compactação** e selecione a pasta do projeto.

### Mozilla Firefox:
1. Abra `about:debugging#/runtime/this-firefox`.
2. Clique em **Carregar extensão temporária...**.
3. Selecione o arquivo `manifest.json` dentro da pasta do projeto.

---

## ⚙️ Configurações do Popup

Clique no ícone da extensão na barra de ferramentas do navegador para configurar:

* **Ativar rolagem automática:** Liga ou desliga o comportamento de rolagem automática.
* **Mostrar botão flutuante na tela:** Exibe ou oculta o botão rápido (`Auto Scroll: ON / OFF`) no canto inferior direito do player de Shorts.
* **Pausar quando os comentários estiverem abertos:** Impede que o vídeo avance enquanto a seção de comentários estiver expandida.

Você pode fixar a extensão na barra de ferramentas para facilitar o acesso.

---

## 📁 Estrutura do Projeto

```text
├── icons/              # Ícones da extensão (16x16, 48x48, 96x96, 128x128)
├── content.js          # Lógica de monitoramento do vídeo e rolagem automática
├── manifest.json       # Configuração e permissões da extensão (Manifest V3)
├── popup.html          # Interface do popup de configurações
├── popup.js            # Lógica de armazenamento local das preferências (storage.local)
├── PRIVACY.js          # Política de Privacidade
├── LICENSE             # Licença MIT
└── README.md           # Documentação do projeto
```

---

## 🔒 Privacidade

Esta extensão usa apenas a permissão `storage` (`chrome.storage.local`) para salvar suas preferências localmente no seu dispositivo. Nenhum dado pessoal ou histórico de navegação é coletado, armazenado externamente ou compartilhado.

---

## 📄 Licença

Este projeto está licenciado sob a Licença MIT. Sinta-se à vontade para usar, modificar e contribuir.
