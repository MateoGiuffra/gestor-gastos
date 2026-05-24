import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CategoryItem } from './CategoryItem';
import { Category } from '../../hooks/useCategories';

interface CategoryGridProps {
  categories: Category[];
}

export const CategoryGrid: React.FC<CategoryGridProps> = ({ categories }) => {
  return (
    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 gap-y-8 gap-x-4 p-4">
      <AnimatePresence mode="popLayout">
        {categories.map((category, index) => (
          <motion.div
            key={category.id}
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            transition={{ 
              duration: 0.3, 
              delay: index * 0.03, // Staggered entrance
              ease: [0.23, 1, 0.32, 1]
            }}
          >
            <CategoryItem 
              name={category.name}
              icon={category.icon}
              color={category.color}
              isCustom={category.isCustom}
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
