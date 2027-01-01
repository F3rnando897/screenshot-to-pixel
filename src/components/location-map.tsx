// Source: Google Maps Platform Code Assist
import { useEffect, useState } from 'react';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { contact } from '@/components/define-content';

export function LocationMap() {
 const [available, setAvailable] = useState(false);
 const [message, setMessage] = useState('Carregando mapa…');
 const browserKey = import.meta.env['VITE_LOVABLE_CONNECTOR_GOOGLE_MAPS_BROWSER_KEY'];

 useEffect(() => {
  const host = window.location.hostname;
  // Local tests and credential-bearing hosts must never send Maps requests.
  if (host === 'localhost' || host === '127.0.0.1' || host === '[::1]' || host.includes('-devserver-')) {
   setMessage('O mapa está disponível na prévia do site e na versão publicada.');
  } else if (!browserKey) {
   setMessage('Mapa indisponível. Abra o endereço no Google Maps pelo botão abaixo.');
  } else {
   setAvailable(true);
  }
 }, [browserKey]);

 const params = new URLSearchParams({
  key: browserKey ?? '',
  q: contact.address,
  zoom: '16',
  language: 'pt-BR',
  region: 'BR',
  solution_id: 'gmp_lovable_agentskills_v1',
 });
 const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(contact.address)}`;

 return <section className="location-map" aria-label="Localização da Construtora Define">
  <div className="location-map-frame">
   {available ? <iframe
    title="Mapa da Construtora Define em Tietê"
    src={`https://www.google.com/maps/embed/v1/place?${params}`}
    width="100%"
    height="300"
    loading="lazy"
    allowFullScreen
    referrerPolicy="strict-origin-when-cross-origin"
   /> : <div className="location-map-fallback" role="status"><MapPin size={30}/><span>{message}</span></div>}
  </div>
  <div className="location-map-caption"><span>{contact.address}</span><a className="text-link" href={directions} target="_blank" rel="noopener noreferrer">Como chegar <ArrowUpRight size={17}/></a></div>
 </section>;
}