// npm install && npm run build

const MODULE_NAME = 'Connect';

let context = (globalThis as any).SillyTavern.getContext();
let settings = getSettings();
let socket: WebSocket = new WebSocket(settings.url);

console.log(context);

socket.onopen = () => {
  console.log('WebSocket connected.');
};
socket.onmessage = async (event) => {
  context = (globalThis as any).SillyTavern.getContext();
  const data = JSON.parse(event.data);
  console.log(context);

  if (data.type === 'ping') {
    socket.send(
      JSON.stringify({
        type: 'pong',
        chat: context.chat,
      })
    );
  }

  if (data.type === 'chat') {
    let chat_id = data.chat;
    let group_id = '';
    let log: any[] = [];

    for (const group of context.groups) {
      if (group.chat_id === chat_id) {
        group_id = group.id;
      }
    }

    const getChat = await fetch('/api/chats/group/get', {
      method: 'POST',
      cache: 'no-cache',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: chat_id }),
    });
    if (getChat.ok) {
      log = await getChat.json();
      const mes = {
        name: data.user,
        mes: data.mes,
        send_date: new Date().toISOString(),
        is_user: true,
        is_system: false,
        force_avatar: '/thumbnail?type=persona&file=user-default.png',
        extra: {
          isSmallSys: false,
        },
      };
      if (data.user === 'Kenneth') {
        mes.force_avatar = '/thumbnail?type=persona&file=1764454600346-Kenneth.png';
      }
      log.push(mes);
      const saveChat = await fetch('/api/chats/group/save', {
        method: 'POST',
        cache: 'no-cache',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: chat_id, chat: [...log] }),
      });
      if (saveChat.ok) {
        await context.openGroupChat(group_id, chat_id);
        await context.generate('normal', { quietToLoud: true });
        await fetch('/api/chats/group/save', {
          method: 'POST',
          cache: 'no-cache',
          headers: context.getRequestHeaders(),
          body: JSON.stringify({ id: chat_id, chat: [...context.chat] }),
        });
      }
    }
    socket.send(
      JSON.stringify({
        type: 'reply',
        chat: context.chat,
      })
    );
  }
};
socket.onclose = () => {
  console.log('WebSocket connection closed.');
};
socket.onerror = (error) => {
  console.error(`WebSocket error: ${error}`);
};

// Define default settings
const defaultSettings = Object.freeze({
  url: 'ws://192.168.1.6:1880/api' as string,
});

async function handleUIChanges(): Promise<void> {
  const settingsHtml: string = await context.renderExtensionTemplateAsync(`third-party/SillyTavern-${MODULE_NAME}`, 'templates/settings');
  $('#extensions_settings').append(settingsHtml);

  settings = getSettings();
  $('#connect_url').val(settings.url);
  $('#connect_url').on('change', async function () {
    settings.url = $('#connect_url').val() as string;
    context.saveSettingsDebounced();
  });
}

// Define a function to get or initialize settings
function getSettings() {
  context = (globalThis as any).SillyTavern.getContext();
  // Initialize settings if they don't exist
  if (!context.extensionSettings[MODULE_NAME]) {
    context.extensionSettings[MODULE_NAME] = structuredClone(defaultSettings);
  }

  // // Ensure all default keys exist (helpful after updates)
  // for (const key of Object.keys(defaultSettings)) {
  //   if (!Object.hasOwn(context.extensionSettings[MODULE_NAME], key)) {
  //     context.extensionSettings[MODULE_NAME][key] = defaultSettings[key];
  //   }
  // }
  return context.extensionSettings[MODULE_NAME];
}

handleUIChanges();
