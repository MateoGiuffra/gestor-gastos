const iconModules = import.meta.glob('/data/assets/icons/*.svg', { eager: true, query: '?url', import: 'default' });

const icons: string[] = Object.values(iconModules) as string[];

export const assetService = {
  getIcons: async (): Promise<string[]> => {
    return Promise.resolve(icons);
  },
};
