export interface IconAsset {
  name: string;
  category: string;
}

export class AssetService {
  private static readonly ICONS: IconAsset[] = [
    // Finanzas
    { name: 'Wallet', category: 'finanzas' },
    { name: 'Banknote', category: 'finanzas' },
    { name: 'CreditCard', category: 'finanzas' },
    { name: 'Coins', category: 'finanzas' },
    { name: 'PiggyBank', category: 'finanzas' },
    { name: 'TrendingUp', category: 'finanzas' },
    { name: 'Receipt', category: 'finanzas' },
    
    // Transporte
    { name: 'Bus', category: 'transporte' },
    { name: 'Car', category: 'transporte' },
    { name: 'Bike', category: 'transporte' },
    { name: 'Train', category: 'transporte' },
    { name: 'Plane', category: 'transporte' },
    { name: 'Fuel', category: 'transporte' },
    { name: 'MapPin', category: 'transporte' },

    // Compras
    { name: 'ShoppingBag', category: 'compras' },
    { name: 'ShoppingCart', category: 'compras' },
    { name: 'Tag', category: 'compras' },
    { name: 'Gift', category: 'compras' },
    { name: 'Package', category: 'compras' },

    // Comida y Bebida
    { name: 'Utensils', category: 'comida y bebida' },
    { name: 'Coffee', category: 'comida y bebida' },
    { name: 'Pizza', category: 'comida y bebida' },
    { name: 'Beer', category: 'comida y bebida' },
    { name: 'Wine', category: 'comida y bebida' },
    { name: 'Apple', category: 'comida y bebida' },

    // Casa
    { name: 'Home', category: 'casa' },
    { name: 'Bed', category: 'casa' },
    { name: 'Lamp', category: 'casa' },
    { name: 'Sofa', category: 'casa' },
    { name: 'Bath', category: 'casa' },

    // Salud
    { name: 'Heart', category: 'salud' },
    { name: 'Stethoscope', category: 'salud' },
    { name: 'Pill', category: 'salud' },
    { name: 'Activity', category: 'salud' },

    // Belleza
    { name: 'Sparkles', category: 'belleza' },
    { name: 'Scissors', category: 'belleza' },
    { name: 'Flower2', category: 'belleza' },

    // Entretenimiento
    { name: 'Gamepad2', category: 'entretenimiento' },
    { name: 'Ticket', category: 'entretenimiento' },
    { name: 'Music', category: 'entretenimiento' },
    { name: 'Tv', category: 'entretenimiento' },
    { name: 'Camera', category: 'entretenimiento' },

    // Cuentas
    { name: 'FileText', category: 'cuentas' },
    { name: 'Landmark', category: 'cuentas' },
    { name: 'Calculator', category: 'cuentas' },

    // Rutina
    { name: 'Repeat', category: 'rutina' },
    { name: 'Calendar', category: 'rutina' },
    { name: 'Clock', category: 'rutina' },
    { name: 'Dumbbell', category: 'rutina' },

    // Relax
    { name: 'Palmtree', category: 'relax' },
    { name: 'Umbrella', category: 'relax' },
    { name: 'Sun', category: 'relax' },

    // Educacion
    { name: 'GraduationCap', category: 'educacion' },
    { name: 'Book', category: 'educacion' },
    { name: 'Pencil', category: 'educacion' },

    // Familia/Hijos
    { name: 'Users', category: 'familia/hijos' },
    { name: 'Baby', category: 'familia/hijos' },

    // Granja
    { name: 'Dog', category: 'granja' },
    { name: 'Cat', category: 'granja' },
    { name: 'Bird', category: 'granja' },

    // Otros
    { name: 'MoreHorizontal', category: 'otros' },
    { name: 'HelpCircle', category: 'otros' },
    { name: 'Smartphone', category: 'otros' },
  ];

  public getIcons() {
    return AssetService.ICONS;
  }

  public getIconsByCategory(category: string) {
    return AssetService.ICONS.filter(icon => icon.category === category);
  }

  public getCategories() {
    return Array.from(new Set(AssetService.ICONS.map(icon => icon.category)));
  }

  public getIconsRegistry() {
    return AssetService.ICONS.reduce((acc, icon) => {
      if (!acc[icon.category]) {
        acc[icon.category] = [];
      }
      acc[icon.category].push(icon.name);
      return acc;
    }, {} as Record<string, string[]>);
  }
}
