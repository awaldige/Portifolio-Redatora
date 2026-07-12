'use client';

import React from 'react';
import { usePathname } from 'next/navigation'; // Hook do Next.js para ler a rota atual

export function WhatsAppButton() {
  const pathname = usePathname();

  // Se a rota atual começar com "/studio", o botão não renderiza nada (fica invisível no painel)
  if (pathname?.startsWith('/studio')) {
    return null;
  }

  const phoneNumber = '5511999999999'; 
  const message = encodeURIComponent(
    'Olá! Vi seu portfólio e gostaria de bater um papo sobre um projeto de copy.'
  );
  
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Fale comigo no WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition-all duration-300 hover:scale-110 hover:bg-[#20ba5a] active:scale-95"
    >
      <svg
        className="h-8 w-8 fill-current"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.713-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.965C16.528 1.977 14.07 .953 11.45.953 6.014.953 1.592 5.324 1.588 10.755c-.001 1.675.454 3.31 1.316 4.754l-.427 1.562 1.608-.421 1.562.42zM17.93 14.65c-.326-.163-1.927-.951-2.224-1.059-.297-.109-.513-.163-.73.163-.216.325-.838 1.059-1.027 1.276-.19.217-.379.244-.705.081-.326-.162-1.375-.507-2.622-1.62-1.01-.901-1.693-2.013-1.892-2.34-.198-.325-.021-.501.142-.662.147-.145.326-.379.489-.569.163-.189.217-.325.326-.541.109-.217.054-.407-.027-.57-.081-.162-.73-1.76-1.002-2.414-.265-.636-.53-.55-.73-.56-.19-.009-.407-.01-.624-.01s-.57.082-.868.407c-.297.325-1.14 1.112-1.14 2.712 0 1.6 1.167 3.146 1.329 3.363.163.217 2.295 3.504 5.56 4.917.777.336 1.383.537 1.856.687.781.248 1.492.213 2.054.129.627-.094 1.926-.788 2.197-1.518.271-.73.271-1.356.19-1.491-.08-.135-.297-.217-.624-.38z" />
      </svg>
    </a>
  );
}