
import { Testimonial, LocalizedString } from '../types';

const name = (fr: string, en: string, es: string, de: string): LocalizedString => ({ fr, en, es, de });
const quote = (fr: string, en: string, es: string, de: string): LocalizedString => ({ fr, en, es, de });

export const mockTestimonials: Testimonial[] = [
  {
    id: 3,
    customerName: 'Fatima B.',
    customerAvatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&h=150&fit=crop&facepad=2&facearea=75",
    rating: 4,
    productImageUrl: "https://images.unsplash.com/photo-1591047139829-d916bb69a4c3?q=80&w=400&h=400&fit=crop",
    quote: quote(
        "Très satisfaite de ma 'Veste en Cuir Végan'. Le style est top et la qualité est au rendez-vous pour un prix très correct. Un petit bémol sur le délai de livraison, mais ça valait l'attente.",
        "Very satisfied with my 'Vegan Leather Jacket'. The style is great and the quality is there for a very fair price. A small downside on the delivery time, but it was worth the wait.",
        "Muy satisfecha con mi 'Chaqueta de Cuero Vegano'. El estilo es genial y la calidad está a la altura por un precio muy justo. Un pequeño inconveniente en el tiempo de entrega, pero valió la pena la espera.",
        "Sehr zufrieden mit meiner 'Veganen Lederjacke'. Der Stil ist großartig und die Qualität stimmt für einen sehr fairen Preis. Ein kleiner Nachteil bei der Lieferzeit, aber das Warten hat sich gelohnt."
    ),
    productName: name("Veste en Cuir Végan", "Vegan Leather Jacket", "Chaqueta de Cuero Vegano", "Vegane Lederjacke"),
  },
  {
    id: 4,
    customerName: 'Karim B.',
    customerAvatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&h=150&fit=crop&facepad=2&facearea=75",
    rating: 5,
    productImageUrl: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=400&h=400&fit=crop",
    quote: quote(
        "Les 'Baskets Urbaines Blanches' sont juste parfaites. Elles vont avec tout et sont super confortables. Je les porte tous les jours !",
        "The 'White Urban Sneakers' are just perfect. They go with everything and are super comfortable. I wear them every day!",
        "Las 'Zapatillas Urbanas Blancas' son simplemente perfectas. Van con todo y son súper cómodas. ¡Las uso todos los días!",
        "Die 'Weißen Urban-Sneaker' sind einfach perfekt. Sie passen zu allem und sind super bequem. Ich trage sie jeden Tag!"
    ),
    productName: name("Baskets Urbaines Blanches", "White Urban Sneakers", "Zapatillas Urbanas Blancas", "Weiße Urban-Sneaker"),
  },
  {
    id: 5,
    customerName: 'Chloé L.',
    customerAvatarUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=150&h=150&fit=crop&facepad=2&facearea=75",
    rating: 5,
    productImageUrl: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=400&h=400&fit=crop",
    quote: quote(
        "Ce 'Pull en Laine Mérinos' est d'une douceur incroyable. Il tient chaud sans être trop épais. La couleur est magnifique. Achat parfait pour l'hiver.",
        "This 'Merino Wool Sweater' is incredibly soft. It keeps you warm without being too thick. The color is beautiful. Perfect purchase for winter.",
        "Este 'Jersey de Lana Merino' es increíblemente suave. Te mantiene abrigado sin ser demasiado grueso. El color es precioso. Compra perfecta para el invierno.",
        "Dieser 'Merinowollpullover' ist unglaublich weich. Er hält warm, ohne zu dick zu sein. Die Farbe ist wunderschön. Perfekter Kauf für den Winter."
    ),
    productName: name("Pull en Laine Mérinos", "Merino Wool Sweater", "Jersey de Lana Merino", "Merinowollpullover"),
  },
  {
    id: 6,
    customerName: 'Camille L.',
    customerAvatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&h=150&fit=crop&facepad=2&facearea=75",
    rating: 5,
    productImageUrl: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=400&h=400&fit=crop",
    quote: quote(
        "Ce 'Jean Slim Délavé' est tout simplement parfait. La coupe est flatteuse et le tissu est de grande qualité. Il est devenu un basique de ma garde-robe.",
        "This 'Slim-Fit Washed Jean' is just perfect. The fit is flattering and the fabric is high quality. It has become a staple in my wardrobe.",
        "Este 'Vaquero Slim Lavado' es simplemente perfecto. El corte es favorecedor y la tela es de alta calidad. Se ha convertido en un básico de mi armario.",
        "Diese 'Slim-Fit Washed Jeans' ist einfach perfekt. Die Passform ist schmeichelhaft und der Stoff ist von hoher Qualität. Sie ist zu einem festen Bestandteil meiner Garderobe geworden."
    ),
    productName: name("Jean Slim Délavé", "Slim-Fit Washed Jeans", "Vaqueros Slim Lavados", "Gewaschene Slim-Fit-Jeans"),
  },
  {
    id: 7,
    customerName: 'Thomas G.',
    customerAvatarUrl: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=150&h=150&fit=crop&facepad=2&facearea=75",
    rating: 5,
    productImageUrl: "https://images.unsplash.com/photo-1633939954238-59b36640c497?q=80&w=400&h=400&fit=crop",
    quote: quote(
        "Un polo classique et élégant. La qualité du coton piqué est au rendez-vous. Idéal pour un look à la fois chic et décontracté. Je recommande !",
        "A classic and elegant polo shirt. The quality of the piqué cotton is excellent. Ideal for a look that is both chic and casual. I recommend!",
        "Un polo clásico y elegante. La calidad del algodón piqué es excelente. Ideal para un look chic y casual a la vez. ¡Lo recomiendo!",
        "Ein klassisches und elegantes Poloshirt. Die Qualität der Piqué-Baumwolle ist ausgezeichnet. Ideal für einen schicken und gleichzeitig lässigen Look. Ich empfehle es!"
    ),
    productName: name("Polo en Coton Piqué", "Piqué Cotton Polo Shirt", "Polo de Algodón Piqué", "Piqué-Baumwoll-Polohemd"),
  }
];
