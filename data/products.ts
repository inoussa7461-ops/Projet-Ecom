import { Product, LocalizedString } from '../types';

const name = (fr: string, en: string, es: string, de: string): LocalizedString => ({ fr, en, es, de });
const description = (fr: string, en: string, es: string, de: string): LocalizedString => ({ fr, en, es, de });

export const mockProducts: Product[] = [
  { id: 1, name: name("T-shirt en Coton Bio", "Organic Cotton T-shirt", "Camiseta de Algodón Orgánico", "Bio-Baumwoll-T-Shirt"), category: "Hauts", parentCategories: ['Mode Homme', 'Mode Femme'], price: 15.99, imageUrl: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=400&h=400&fit=crop", rating: 4.5, reviews: 120, stock: 150, description: description("Un t-shirt classique et confortable, fabriqué à partir de coton 100% biologique. Parfait pour un usage quotidien.", "A classic and comfortable t-shirt, made from 100% organic cotton. Perfect for everyday use.", "Una camiseta clásica y cómoda, hecha de algodón 100% orgánico. Perfecta para el uso diario.", "Ein klassisches und bequemes T-Shirt aus 100% Bio-Baumwolle. Perfekt für den täglichen Gebrauch.") },
  { id: 2, name: name("Jean Slim Délavé", "Slim-Fit Washed Jeans", "Vaqueros Slim Lavados", "Gewaschene Slim-Fit-Jeans"), category: "Pantalons", parentCategories: ['Mode Femme'], price: 39.99, salePrice: 29.99, imageUrl: "https://images.unsplash.com/photo-1560243563-062bfc001d68?q=80&w=400&h=400&fit=crop", gallery: ["https://images.unsplash.com/photo-1604176354204-926873782855?q=80&w=400&h=400&fit=crop", "https://images.unsplash.com/photo-1560243563-062bfc001d68?q=80&w=400&h=400&fit=crop", "https://images.unsplash.com/photo-1598554463428-334497b39678?q=80&w=400&h=400&fit=crop"], rating: 4.7, reviews: 250, stock: 75, description: description("Un jean slim moderne avec un délavage tendance. Sa coupe ajustée met en valeur la silhouette tout en assurant un grand confort.", "A modern slim-fit jean with a trendy wash. Its tailored cut enhances the figure while ensuring great comfort.", "Un vaquero slim moderno con un lavado de moda. Su corte ajustado realza la figura garantizando una gran comodidad.", "Eine moderne Slim-Fit-Jeans mit trendiger Waschung. Ihr taillierter Schnitt betont die Figur und sorgt für hohen Tragekomfort.") },
  { id: 3, name: name("Robe d'Été Florale", "Floral Summer Dress", "Vestido Floral de Verano", "Geblümtes Sommerkleid"), category: "Robes", parentCategories: ['Mode Femme'], price: 29.90, imageUrl: "https://media.istockphoto.com/id/1031330314/photo/summer-long-dress-of-jersey-white-blue-dress-on-mannequin-female-sarafan-made-of-natural.jpg?s=1024x1024&w=is&k=20&c=SJV-WWkC4RQYLV3iCuhpXNk5feBTRj2QrpVGCNVEwrc=", gallery: ["https://media.istockphoto.com/id/1031330314/photo/summer-long-dress-of-jersey-white-blue-dress-on-mannequin-female-sarafan-made-of-natural.jpg?s=1024x1024&w=is&k=20&c=SJV-WWkC4RQYLV3iCuhpXNk5feBTRj2QrpVGCNVEwrc=", "https://media.istockphoto.com/id/1031330314/photo/summer-long-dress-of-jersey-white-blue-dress-on-mannequin-female-sarafan-made-of-natural.jpg?s=1024x1024&w=is&k=20&c=SJV-WWkC4RQYLV3iCuhpXNk5feBTRj2QrpVGCNVEwrc="], rating: 4.8, reviews: 95, stock: 60, description: description("Légère et aérienne, cette robe florale est idéale pour les journées ensoleillées. Son tissu fluide accompagne chacun de vos mouvements.", "Light and airy, this floral dress is ideal for sunny days. Its fluid fabric follows your every move.", "Ligero y vaporoso, este vestido floral es ideal para los días soleados. Su tela fluida acompaña cada uno de tus movimientos.", "Leicht und luftig, dieses geblümte Kleid ist ideal für sonnige Tage. Sein fließender Stoff begleitet jede Ihrer Bewegungen.") },
  { id: 4, name: name("Veste en Cuir Végan", "Vegan Leather Jacket", "Chaqueta de Cuero Vegano", "Vegane Lederjacke"), category: "Vestes", parentCategories: ['Mode Femme'], price: 69.99, salePrice: 54.99, imageUrl: "https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=400&h=400&fit=crop", gallery: ["https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=400&h=400&fit=crop"], rating: 4.9, reviews: 180, stock: 40, description: description("Adoptez un look rock et responsable avec cette veste en cuir végan de haute qualité. Finitions soignées et coupe parfaite.", "Adopt a rock and responsible look with this high-quality vegan leather jacket. Neat finishes and a perfect cut.", "Adopta un look rockero y responsable con esta chaqueta de cuero vegano de alta calidad. Acabados cuidados y un corte perfecto.", "Setzen Sie auf einen rockigen und verantwortungsbewussten Look mit dieser hochwertigen veganen Lederjacke. Sorgfältige Verarbeitung und perfekter Schnitt.") },
  { id: 5, name: name("Baskets Urbaines Blanches", "White Urban Sneakers", "Zapatillas Urbanas Blancas", "Weiße Urban-Sneaker"), category: "Chaussures", parentCategories: ['Mode Femme', 'Mode Homme', 'Accessoires'], price: 54.90, imageUrl: "https://images.unsplash.com/photo-1600269452121-4f2416e55c28?q=80&w=400&h=400&fit=crop", rating: 4.6, reviews: 310, stock: 200, description: description("Les baskets blanches incontournables pour un style urbain et décontracté. Confortables et faciles à associer.", "The essential white sneakers for a casual urban style. Comfortable and easy to pair.", "Las zapatillas blancas imprescindibles para un estilo urbano y casual. Cómodas y fáciles de combinar.", "Die unverzichtbaren weißen Sneaker für einen lässigen urbanen Stil. Bequem und einfach zu kombinieren.") },
  { id: 6, name: name("Pull en Laine Mérinos", "Merino Wool Sweater", "Jersey de Lana Merino", "Merinowollpullover"), category: "Pulls", parentCategories: ['Mode Homme'], price: 59.99, imageUrl:"https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=400&h=400&fit=crop", gallery: ["https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=400&h=400&fit=crop", "https://images.unsplash.com/photo-1620799139828-452f16557345?q=80&w=400&h=400&fit=crop"], rating: 4.8, reviews: 150, stock: 80, description: description("Un pull doux et chaud en pure laine mérinos, parfait pour affronter l'hiver avec élégance. Ne pique pas et régule la température.", "A soft and warm sweater in pure merino wool, perfect for facing winter with elegance. Does not itch and regulates temperature.", "Un jersey suave y cálido de pura lana merina, perfecto para afrontar el invierno con elegancia. No pica y regula la temperatura.", "Ein weicher und warmer Pullover aus reiner Merinowolle, perfekt, um dem Winter mit Eleganz zu trotzen. Er kratzt nicht und reguliert die Temperatur.") },
  { id: 7, name: name("Chemise en Lin", "Linen Shirt", "Camisa de Lino", "Leinenhemd"), category: "Chemises", parentCategories: ['Mode Homme'], price: 34.99, imageUrl:"https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=400&h=400&fit=crop", gallery: ["https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=400&h=400&fit=crop", "https://images.unsplash.com/photo-1596755094514-7e72a5b82bda?q=80&w=400&h=400&fit=crop"], rating: 4.6, reviews: 88, stock: 120, description: description("Une chemise légère et respirante en pur lin, parfaite pour les journées chaudes. Son style décontracté et élégant s'adapte à toutes les occasions.", "A light and breathable shirt in pure linen, perfect for hot days. Its casual and elegant style adapts to all occasions.", "Una camisa ligera y transpirable de lino puro, perfecta para los días calurosos. Su estilo casual y elegante se adapta a todas las ocasiones.", "Ein leichtes und atmungsaktives Hemd aus reinem Leinen, perfekt für heiße Tage. Sein lässiger und eleganter Stil passt zu allen Anlässen.") },
  { 
    id: 16,
    name: name("Montre Chronographe Élégante", "Elegant Chronograph Watch", "Reloj Cronógrafo Elegante", "Elegante Chronographenuhr"), 
    category: "Accessoires", 
    parentCategories: ['Mode Homme', 'Accessoires'], 
    price: 129.99, 
    imageUrl: "https://images.unsplash.com/photo-1533139502658-0198f920d8e8?q=80&w=400&h=400&fit=crop", 
    gallery: ["https://images.unsplash.com/photo-1533139502658-0198f920d8e8?q=80&w=400&h=400&fit=crop"],
    rating: 4.8, 
    reviews: 190, 
    stock: 45,
    description: description(
      "Une montre chronographe sophistiquée avec un bracelet en acier inoxydable. Parfaite pour les occasions formelles et professionnelles.", 
      "A sophisticated chronograph watch with a stainless steel bracelet. Perfect for formal and professional occasions.", 
      "Un sofisticado reloj cronógrafo con brazalete de acero inoxidable. Perfecto para ocasiones formales y profesionales.", 
      "Eine anspruchsvolle Chronographenuhr mit einem Edelstahlarmband. Perfekt für formelle und geschäftliche Anlässe."
    ) 
  },
  {
    id: 21,
    name: name("Sweat à Capuche Gris", "Gray Hoodie", "Sudadera con Capucha Gris", "Grauer Kapuzenpullover"),
    category: "Pulls",
    parentCategories: ['Mode Homme'],
    price: 39.99,
    imageUrl: "https://images.unsplash.com/photo-1621072156002-e2fccdc0b176?q=80&w=400&h=400&fit=crop",
    gallery: ["https://images.unsplash.com/photo-1621072156002-e2fccdc0b176?q=80&w=400&h=400&fit=crop"],
    rating: 4.7,
    reviews: 180,
    stock: 90,
    description: description(
        "Un sweat à capuche confortable et stylé, parfait pour un look décontracté. Le tissu est doux et de haute qualité.",
        "A comfortable and stylish hoodie, perfect for a casual look. The fabric is soft and high-quality.",
        "Una sudadera con capucha cómoda y elegante, perfecta para un look casual. El tejido es suave y de alta calidad.",
        "Ein bequemer und stylischer Kapuzenpullover, perfekt für einen lässigen Look. Der Stoff ist weich und hochwertig."
    )
  },
  { 
    id: 22,
    name: name("Écharpe en Soie Colorée", "Colorful Silk Scarf", "Bufanda de Seda Colorida", "Bunter Seidenschal"), 
    category: "Accessoires", 
    parentCategories: ['Mode Femme', 'Accessoires'], 
    price: 24.99, 
    imageUrl: "https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?q=80&w=400&h=400&fit=crop",
    rating: 4.6, 
    reviews: 78, 
    stock: 110,
    description: description(
      "Une écharpe légère et douce en pure soie, avec des motifs colorés pour égayer n'importe quelle tenue.", 
      "A light and soft scarf in pure silk, with colorful patterns to brighten up any outfit.", 
      "Una bufanda ligera y suave de pura seda, con estampados coloridos para alegrar cualquier atuendo.", 
      "Ein leichter und weicher Schal aus reiner Seide mit bunten Mustern, um jedes Outfit aufzuhellen."
    ) 
  },
  { 
    id: 25,
    name: name("Mocassins en Daim", "Suede Loafers", "Mocasines de Ante", "Wildleder-Loafer"), 
    category: "Chaussures", 
    parentCategories: ['Mode Homme'], 
    price: 65.00, 
    imageUrl: "https://images.unsplash.com/photo-1603808033192-082d6919d3e1?q=80&w=400&h=400&fit=crop",
    rating: 4.9, 
    reviews: 130, 
    stock: 55,
    description: description(
      "Des mocassins classiques et confortables en daim véritable. Parfaits pour un look élégant mais décontracté.", 
      "Classic and comfortable loafers in genuine suede. Perfect for a smart yet casual look.", 
      "Mocasines clásicos y cómodos en ante genuino. Perfectos para un look elegante pero informal.", 
      "Klassische und bequeme Slipper aus echtem Wildleder. Perfekt für einen eleganten und dennoch lässigen Look."
    ) 
  },
  { 
    id: 28,
    name: name("Polo en Coton Piqué", "Piqué Cotton Polo Shirt", "Polo de Algodón Piqué", "Piqué-Baumwoll-Polohemd"), 
    category: "Chemises", 
    parentCategories: ['Mode Homme'], 
    price: 29.99, 
    imageUrl: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=400&h=400&fit=crop",
    rating: 4.7, 
    reviews: 140, 
    stock: 130,
    description: description(
      "Un polo classique et élégant, fabriqué en coton piqué respirant. Idéal pour un look décontracté-chic.", 
      "A classic and elegant polo shirt, made of breathable piqué cotton. Ideal for a smart-casual look.", 
      "Un polo clásico y elegante, confeccionado en algodón piqué transpirable. Ideal para un look casual-chic.", 
      "Ein klassisches und elegantes Poloshirt aus atmungsaktiver Piqué-Baumwolle. Ideal für einen Smart-Casual-Look."
    ) 
  },
  { 
    id: 32,
    name: name("Lunettes de Soleil Aviateur", "Aviator Sunglasses", "Gafas de Sol de Aviador", "Piloten-Sonnenbrille"), 
    category: "Accessoires", 
    parentCategories: ['Mode Homme', 'Mode Femme', 'Accessoires'], 
    price: 34.50, 
    imageUrl: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=400&h=400&fit=crop",
    rating: 4.5, 
    reviews: 280, 
    stock: 150,
    description: description(
      "Des lunettes de soleil classiques de style aviateur avec protection UV400.", 
      "Classic aviator-style sunglasses with UV400 protection.", 
      "Gafas de sol clásicas estilo aviador con protección UV400.", 
      "Klassische Sonnenbrille im Pilotenstil mit UV400-Schutz."
    ) 
  },
  { 
    id: 33,
    name: name("Trench-coat Classique", "Classic Trench Coat", "Gabardina Clásica", "Klassischer Trenchcoat"), 
    category: "Manteaux", 
    parentCategories: ['Mode Femme'], 
    price: 89.99, 
    imageUrl: "https://images.unsplash.com/photo-1572804013427-4d7ca7268217?q=80&w=400&h=400&fit=crop",
    rating: 4.7, 
    reviews: 150, 
    stock: 50,
    description: description(
      "Un trench-coat intemporel et élégant, parfait pour la mi-saison. Son tissu imperméable et sa coupe classique en font un essentiel de la garde-robe.", 
      "A timeless and elegant trench coat, perfect for mid-season. Its waterproof fabric and classic cut make it a wardrobe essential.", 
      "Una gabardina atemporal y elegante, perfecta para el entretiempo. Su tejido impermeable y su corte clásico la convierten en un básico de armario.", 
      "Ein zeitloser und eleganter Trenchcoat, perfekt für die Übergangszeit. Sein wasserdichtes Gewebe und sein klassischer Schnitt machen ihn zu einem unverzichtbaren Garderobenstück."
    ) 
  },
  {
    id: 42,
    name: name("Robe Portefeuille à Pois", "Polka Dot Wrap Dress", "Vestido Cruzado de Lunares", "Wickelkleid mit Punkten"),
    category: "Robes",
    parentCategories: ['Mode Femme'],
    price: 35.00,
    salePrice: 27.50,
    imageUrl: "https://images.unsplash.com/photo-1589465885857-44edb59bbff2?q=80&w=400&h=400&fit=crop",
    rating: 4.8,
    reviews: 85,
    stock: 65,
    description: description(
        "Une robe portefeuille féminine et légère avec un imprimé à pois classique. Parfaite pour les beaux jours.",
        "A feminine and light wrap dress with a classic polka dot print. Perfect for sunny days.",
        "Un vestido cruzado femenino y ligero con un clásico estampado de lunares. Perfecto para los días de sol.",
        "Ein feminines und leichtes Wickelkleid mit klassischem Pünktchenmuster. Perfekt für sonnige Tage."
    )
  },
  { 
    id: 44,
    name: name("Chaussures Oxford en Cuir", "Leather Oxford Shoes", "Zapatos Oxford de Cuero", "Leder-Oxford-Schuhe"), 
    category: "Chaussures", 
    parentCategories: ['Mode Homme'], 
    price: 85.00, 
    salePrice: 69.99,
    imageUrl: "https://images.unsplash.com/photo-1549298916-f52d724204b4?q=80&w=400&h=400&fit=crop",
    gallery: ["https://images.unsplash.com/photo-1549298916-f52d724204b4?q=80&w=400&h=400&fit=crop", "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=400&h=400&fit=crop"],
    rating: 4.9, 
    reviews: 150, 
    stock: 40,
    description: description(
      "Des chaussures oxford élégantes en cuir véritable, parfaites pour le bureau ou les occasions spéciales. Confort et style assurés.", 
      "Elegant genuine leather oxford shoes, perfect for the office or special occasions. Comfort and style guaranteed.", 
      "Elegantes zapatos oxford de cuero genuino, perfectos para la oficina u ocasiones especiales. Comodidad y estilo garantizados.", 
      "Elegante Oxford-Schuhe aus echtem Leder, perfekt für das Büro oder besondere Anlässe. Komfort und Stil garantiert."
    ) 
  },
  {
    id: 48,
    name: name("Polo Lacoste L.12.12", "Lacoste L.12.12 Polo Shirt", "Polo Lacoste L.12.12", "Lacoste L.12.12 Poloshirt"),
    category: "Chemises",
    parentCategories: ['Mode Homme'],
    price: 90.00,
    imageUrl: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=400&h=400&fit=crop",
    rating: 4.8,
    reviews: 1100,
    stock: 150,
    description: description(
      "Le polo L.12.12 original, créé par René Lacoste. Un classique sportif et élégant en petit piqué de coton, reconnaissable à son crocodile brodé.",
      "The original L.12.12 polo shirt, created by René Lacoste. A sporty and elegant classic in petit piqué cotton, recognizable by its embroidered crocodile.",
      "El polo L.12.12 original, creado por René Lacoste. Un clásico deportivo y elegante en petit piqué de algodón, reconocible por su cocodrilo bordado.",
      "Das originale L.12.12 Poloshirt, entworfen von René Lacoste. Ein sportlich-eleganter Klassiker aus Petit-Piqué-Baumwolle, erkennbar an seinem gestickten Krokodil."
    )
  },
  {
    id: 49,
    name: name("Montre Connectée Sport", "Sport Smartwatch", "Reloj Inteligente Deportivo", "Sport-Smartwatch"),
    category: "Accessoires",
    parentCategories: ['Mode Homme', 'Mode Femme', 'Accessoires'],
    price: 149.99,
    salePrice: 119.99,
    imageUrl: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?q=80&w=400&h=400&fit=crop",
    rating: 4.7,
    reviews: 320,
    stock: 60,
    description: description(
        "Suivez votre activité physique, votre sommeil et recevez vos notifications avec style. Étanche et autonome.",
        "Track your physical activity, sleep, and receive your notifications in style. Waterproof and long-lasting battery.",
        "Monitorea tu actividad física, sueño y recibe tus notificaciones con estilo. Resistente al agua y de larga duración.",
        "Verfolgen Sie Ihre körperliche Aktivität, Ihren Schlaf und erhalten Sie stilvoll Ihre Benachrichtigungen. Wasserdicht und langlebig."
    )
  }
];