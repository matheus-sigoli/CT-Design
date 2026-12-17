// Ícone genérico de conversa (balão com três pontos) para os botões de WhatsApp.
export function WhatsAppIcone() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        d="M12 3C6.9 3 3 6.6 3 11.1c0 2.4 1.1 4.5 2.9 6L5 21l4.2-2.2c.9.3 1.8.4 2.8.4 5.1 0 9-3.6 9-8.1S17.1 3 12 3Z"
        fill="currentColor"
      />
      <circle cx="8" cy="11.2" r="1.3" fill="var(--icone-pontos, #3dff7a)" />
      <circle cx="12" cy="11.2" r="1.3" fill="var(--icone-pontos, #3dff7a)" />
      <circle cx="16" cy="11.2" r="1.3" fill="var(--icone-pontos, #3dff7a)" />
    </svg>
  );
}
