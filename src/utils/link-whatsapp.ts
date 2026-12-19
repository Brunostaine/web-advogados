// Monta o link de conversa do WhatsApp com a mensagem já escrita.
// O texto é codificado para caber na URL (wa.me).
export function linkWhatsapp(numero: string, mensagem: string): string {
  const apenasDigitos = numero.replace(/\D/g, "");
  return `https://wa.me/${apenasDigitos}?text=${encodeURIComponent(mensagem)}`;
}
