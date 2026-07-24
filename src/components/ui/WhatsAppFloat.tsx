import { MessageCircle } from 'lucide-react'

export function WhatsAppFloat() {
  const phoneNumber = '56946620933'
  const message = encodeURIComponent('Hola, me interesa cotizar una página web o sistema para mi negocio.')

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contacto por WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center p-4 bg-emerald-600 text-white rounded-full shadow-2xl hover:bg-emerald-700 hover:scale-110 transition-all duration-300"
    >
      <MessageCircle className="size-6" />
    </a>
  )
}
