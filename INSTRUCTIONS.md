## 🧩 Resumo do projeto — **PLaylist Syncer**

**Nome:** PLaylist Syncer
**Tipo:** Aplicativo desktop construído com **Electron + React**
**Licença:** Comercial (one-time payment)
**Propósito:** Sincronizar automaticamente playlists de vídeo (ex: YouTube) com uma pasta local ou na nuvem, baixando apenas vídeos novos, com interface moderna, intuitiva e “sem terminal”.

---

### 🎯 Objetivo

Criar uma **aplicação desktop plug-and-play** que permita ao usuário:

- adicionar URLs de playlists de vídeo (ex.: YouTube);
- baixar automaticamente novos vídeos detectados;
- armazenar os vídeos localmente ou enviar automaticamente para o **Google Drive** (via Drive desktop ou rclone);
- gerenciar downloads e logs de sincronização por meio de uma **UI moderna e minimalista**.

A proposta é eliminar a necessidade de linha de comando (`yt-dlp`, `ffmpeg`, `rclone`), oferecendo uma experiência de uso amigável e confiável.

---

### ⚙️ Stack técnica

- **Electron + React** → App desktop multiplataforma
- **yt-dlp** → Motor de download de vídeos (open source, embutido)
- **ffmpeg** → Transcodificação/merge de vídeo e áudio
- **rclone** → Upload automático e sincronização com provedores de nuvem (Google Drive, OneDrive, Dropbox, etc.)
- **SQLite ou JSON** → Armazenamento local de playlists, histórico e configurações
- **Node.js (backend interno do Electron)** → coordena processos, cronjobs, logs e subprocessos

---

### 🧠 Conceito central

O PLaylist Syncer é uma **interface visual sobre ferramentas poderosas**.
Ele usa tecnologias técnicas (yt-dlp, ffmpeg, rclone) que normalmente exigem terminal, mas fornece uma **camada de experiência humana** — intuitiva, visual e automatizada.
O usuário apenas configura uma vez e o app cuida do resto.

---

### 🚀 Funcionalidades principais

1. **Adicionar e remover playlists**
   - Suporte inicial: YouTube (expansível a outras fontes).

2. **Download incremental**
   - Detecta vídeos novos usando `--download-archive`.
   - Evita duplicados e mantém histórico local.

3. **Pasta de destino configurável**
   - Local ou dentro de pastas sincronizadas (Google Drive Desktop, etc.).

4. **Upload automático (opcional)**
   - via `rclone` ou integração futura com API do Drive.

5. **Agendamento automático**
   - Sincronizações periódicas (manual, diária, semanal).

6. **Logs e histórico**
   - Exibição de status, erros, datas e estatísticas.

7. **Notificações nativas**
   - “3 vídeos novos baixados da playlist X”.

8. **UI e UX moderna**
   - Tema escuro por padrão (cyan + slate)
   - Ícone animado com setas de sync e triângulo “play”
   - Interface limpa, no estilo VS Code / Obsidian.

---

### 💰 Modelo de negócio

- **Pagamento único (one-time)** — sem assinatura.
- Inclui **1 ano de updates gratuitos**.
- Atualizações adicionais opcionais por valor simbólico.
- Filosofia: “Pague uma vez, use pra sempre.”
- Posicionamento: anti-SaaS, UX premium e sem dependências na nuvem.

---

### 👥 Público-alvo

Usuários técnicos e semitécnicos que:

- baixam playlists de YouTube regularmente;
- querem backup automático local ou na nuvem;
- não querem lidar com terminal, cookies, formatos e erros.

Exemplos:

- Criadores de conteúdo
- Estudantes e pesquisadores
- Arquivistas
- Entusiastas de mídia offline

---

### 🔮 Roadmap futuro (após MVP funcional)

- Suporte a múltiplos provedores (OneDrive, Dropbox, S3, Nextcloud).
- Filtros avançados (ignorar shorts, limitar por duração, etc.).
- Conversão automática pós-download (ex.: H.265, MP3).
- Notificações via Discord/Telegram.
- UI de credenciais/cookies.
- Estatísticas e relatórios de espaço/uso.
- Licenciamento e atualização automática.

---

### 💬 Filosofia de produto

O PLaylist Syncer é parte de uma linha de **apps “one-time premium”** que transformam ferramentas técnicas open-source em **produtos visuais, acessíveis e elegantes**, com preços entre **$20–50**.

---

### 🧱 Essência para IA entender

> “Crie um aplicativo Electron + React chamado PLaylist Syncer, que oferece uma interface visual moderna para gerenciar e sincronizar playlists de vídeo (inicialmente YouTube).
> Ele usa yt-dlp internamente para baixar vídeos, ffmpeg para processar mídia, e rclone para enviar automaticamente arquivos para o Google Drive.
> O foco é automação, simplicidade e uma experiência de uso fluida — o usuário adiciona uma playlist e o app faz o resto.
> Visualmente, é moderno, minimalista e técnico, com tema escuro e acentos cyan.”
