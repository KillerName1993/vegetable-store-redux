import { useState } from 'react';
import {
   Card,
   Image,
   Text,
   Group,
   Badge,
   Button,
   ActionIcon,
   Center,
   Skeleton,
} from '@mantine/core';
import { IconPlus, IconMinus } from '@tabler/icons-react';
import type { Product } from '../../types';
import classes from './ProductCard.module.css';

interface ProductCardProps {
   product: Product | null;
   onAddToCart: (product: Product, quantity: number) => void;
   loading?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
   product,
   onAddToCart,
   loading = false,
}) => {
   const [quantity, setQuantity] = useState(1);
   const [imageLoaded, setImageLoaded] = useState(false);

   const handleIncrement = () => {
      setQuantity((prev) => prev + 1);
   };

   const handleDecrement = () => {
      setQuantity((prev) => Math.max(1, prev - 1));
   };

   const handleAddToCart = () => {
      if (product) {
         onAddToCart(product, quantity);
         setQuantity(1);
      }
   };

   const handleImageLoad = () => {
      setImageLoaded(true);
   };

   // Если карточка загружается, показываем скелетон
   if (loading || !product) {
      return (
         <Card className={classes.skeletonCard}>
            <Card.Section className={classes.imageSection}>
               <Center>
                  <Skeleton height={200} width="100%" radius="md" />
               </Center>
            </Card.Section>

            <div style={{ flex: 1 }}>
               <Group justify="space-between" wrap="nowrap">
                  <div style={{ flex: 1 }}>
                     <Skeleton height={20} width="80%" radius="sm" />
                     <Skeleton height={16} width="40%" mt="xs" radius="sm" />
                  </div>
                  <Group gap="xs" wrap="nowrap">
                     <Skeleton height={32} width={32} radius="sm" />
                     <Skeleton height={32} width={40} radius="sm" />
                     <Skeleton height={32} width={32} radius="sm" />
                  </Group>
               </Group>

               <Group justify="space-between" mt="sm" wrap="nowrap" gap="md">
                  <div style={{ flexShrink: 0 }}>
                     <Skeleton height={28} width={60} radius="sm" />
                     <Skeleton height={20} width={80} mt="xs" radius="sm" />
                  </div>
                  <Skeleton height={36} width={120} radius="md" />
               </Group>
            </div>

            <Center>
               <div className={classes.loadingDots}>
                  {[0, 1, 2].map((index) => (
                     <div
                        key={index}
                        className={classes.loadingDot}
                        style={{ animationDelay: `${index * 0.16}s` }}
                     />
                  ))}
               </div>
            </Center>
         </Card>
      );
   }

   const getCleanProductName = (name: string) => {
      return name.replace(' - 1 Kg', '').replace(' - 1kg', '');
   };

   return (
      <Card className={classes.card}>
         <Card.Section className={classes.imageSection}>
            <Center>
               {!imageLoaded && (
                  <Skeleton height={200} width="100%" radius="md" />
               )}
               <Image
                  src={product.image}
                  width="100%"
                  height={200}
                  alt={product.name}
                  fit="contain"
                  className={classes.productImage}
                  style={{ display: imageLoaded ? 'block' : 'none' }}
                  onLoad={handleImageLoad}
               />
            </Center>
         </Card.Section>

         <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <Group justify="space-between" wrap="nowrap" mb="md">
               <div style={{ flex: 1 }}>
                  <Text className={classes.productName} lineClamp={1}>
                     <span>{getCleanProductName(product.name)}</span>
                     <Text span className={classes.productWeight}>
                        1kg
                     </Text>
                  </Text>
               </div>

               <Group gap="xs" wrap="nowrap">
                  <ActionIcon
                     className={classes.quantityButton}
                     variant="light"
                     color="dark"
                     onClick={handleDecrement}
                     disabled={quantity <= 1}
                     aria-label="decrement"
                  >
                     <IconMinus size={14} />
                  </ActionIcon>

                  <Text className={classes.quantityText}>
                     {quantity}
                  </Text>

                  <ActionIcon
                     className={classes.quantityButton}
                     variant="light"
                     color="dark"
                     onClick={handleIncrement}
                     aria-label="increment"
                  >
                     <IconPlus size={14} />
                  </ActionIcon>
               </Group>
            </Group>

            <div style={{ marginTop: 'auto' }}>
               <Group justify="space-between" wrap="nowrap" gap="md">
                  <div>
                     <Text className={classes.productPrice}>
                        ${product.price}
                     </Text>
                     {product.bestseller && (
                        <Badge color="green" variant="light" size="sm">
                           Bestseller
                        </Badge>
                     )}
                  </div>

                  <Button
                     className={classes.addToCartButton}
                     onClick={handleAddToCart}
                     rightSection={
                        <div className={classes.cartIconContainer}>
                           <div className={classes.cartIcon} />
                        </div>
                     }
                  >
                     Add to Cart
                  </Button>
               </Group>
            </div>
         </div>
      </Card>
   );
};