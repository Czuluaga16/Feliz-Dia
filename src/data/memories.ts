export interface MemoryPhoto {
  id: string;
  src: string;
  title: string;
  caption: string;
  momentTag: string;
  aspect: 'portrait' | 'square' | 'landscape';
  objectPosition?: string;
  featuredInFan?: boolean;
}

export const BIRTHDAY_MEMORIES: MemoryPhoto[] = [
  {
    id: 'velitas-pasos',
    src: '/assets/aistudio/image_8f1e0f20.png',
    title: 'Día de las Velitas',
    caption: 'Un buen rato en la noche de velitas.',
    momentTag: 'Velitas',
    aspect: 'portrait',
    objectPosition: 'center center',
    featuredInFan: true,
  },
  {
    id: 'krater-pie',
    src: '/assets/aistudio/image_3536cfbf.png',
    title: 'En el Parque del Café',
    caption: 'Foto en el parque.',
    momentTag: 'Parque del Café',
    aspect: 'portrait',
    objectPosition: 'center 48%',
    featuredInFan: true,
  },
  {
    id: 'luces-estrellas-1',
    src: '/assets/aistudio/image_90e2070f.png',
    title: 'En los alumbrados',
    caption: 'Foto en los alumbrados de diciembre.',
    momentTag: 'Diciembre',
    aspect: 'landscape',
    objectPosition: 'center 20%',
    featuredInFan: true,
  },
  {
    id: 'krater-ilustracion',
    src: '/src/assets/images/krater_cartoon_clean_1798478509711.jpg',
    title: 'En versión dibujo',
    caption: 'La foto del parque hecha dibujo.',
    momentTag: 'Caricatura',
    aspect: 'square',
    objectPosition: 'center center',
    featuredInFan: true,
  },
  {
    id: 'retrato-especial',
    src: '/assets/aistudio/image_a2bbb4ac.png',
    title: 'Buena foto',
    caption: 'La cumpleañera.',
    momentTag: 'La cumpleañera',
    aspect: 'portrait',
    objectPosition: 'center 22%',
    featuredInFan: true,
  },
  {
    id: 'krater-sentados',
    src: '/assets/aistudio/image_5dd4d581.png',
    title: 'Sentados en Krater',
    caption: 'Descansando un rato en el Parque del Café.',
    momentTag: 'Parque del Café',
    aspect: 'portrait',
    objectPosition: 'center 25%',
  },
  {
    id: 'rapidos-aventura',
    src: '/assets/aistudio/image_e3aaff2c.png',
    title: 'En los Rápidos',
    caption: 'Buena mojada en los Rápidos.',
    momentTag: 'Los Rápidos',
    aspect: 'portrait',
    objectPosition: 'center 35%',
  },
  {
    id: 'luces-estrellas-2',
    src: '/assets/aistudio/image_e2e599c5.png',
    title: 'Otra de diciembre',
    caption: 'Otra foto viendo los alumbrados.',
    momentTag: 'Diciembre',
    aspect: 'landscape',
    objectPosition: 'center 30%',
  },
];

export const BIRTHDAY_LETTER = {
  eyebrow: 'Para tu cumpleaños',
  greeting: '¡Feliz cumpleaños!',
  lead: 'Quise hacerte este detalle para desearte un muy feliz día y agradecerte por todos los buenos momentos que hemos compartido.',
  paragraphs: [
    'No hacen falta grandes planes para pasarla bien: basta una salida, reírnos un rato, tomarnos una foto o simplemente conversar. Gracias por esos pequeños momentos y por ser siempre tan buena gente.',
    'Quiero que sepas que siempre puedes contar con mi amistad y con lo que necesites, ya sea para celebrar, para charlar o si en algún momento necesitas una mano.',
    'Espero que este nuevo año te traiga mucha salud, tranquilidad y cosas buenas. Que pases un cumpleaños muy bueno, rodeada de las personas que quieres.',
  ],
  closing: '¡Pásala muy bien en tu día!',
  signature: 'Siempre cuenta conmigo',
};
