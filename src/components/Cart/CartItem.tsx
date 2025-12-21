import { Image } from '@mantine/core';
import type { CartItem as CartItemType } from '../../types';
import classes from './CartItem.module.css';

interface CartItemProps {
   item: CartItemType;
   onIncrease: () => void;
   onDecrease: () => void;
}

export const CartItem: React.FC<CartItemProps> = ({
   item,
   onIncrease,
   onDecrease
}) => {
   const getCleanProductName = (name: string) => {
      return name.replace(' - 1 Kg', '').replace(' - 1kg', '');
   };

   return (
      <div className={classes.cartItemContainer}>
         <div className={classes.cartItemContent}>
            {/* Картинка товара */}
            <div className={classes.itemImageContainer}>
               <Image
                  src={item.product.image}
                  alt={item.product.name}
                  className={classes.itemImage}
               />
            </div>

            {/* Информация о товаре */}
            <div className={classes.itemInfo}>
               {/* Первое поле: Название и вес */}
               <div className={classes.nameWeightContainer}>
                  <div className={classes.nameWeightContent}>
                     <div className={classes.productName}>
                        {getCleanProductName(item.product.name)}
                     </div>
                     <div className={classes.productWeight}>
                        1 kg
                     </div>
                  </div>
               </div>

               {/* Второе поле: Цена и управление количеством */}
               {/* Второе поле: Цена и управление количеством */}
               <div className={classes.priceQuantityContainer}>
                  <div className={classes.productPrice}>
                     ${item.product.price.toFixed(2)}
                  </div>

                  <div className={classes.quantityControl}>
                     {/* Кнопка минуса */}
                     <button
                        className={classes.decreaseButton}
                        onClick={onDecrease}
                        type="button"
                     >
                        <div className={classes.buttonIconContainer}>
                           <div className={classes.minusIcon} />
                        </div>
                     </button>

                     {/* Отображение количества (пока заглушка) */}
                     <div className={classes.quantityDisplay}>
                        {item.quantity}
                     </div>

                     {/* Кнопка плюса */}
                     <button
                        className={classes.increaseButton}
                        onClick={onIncrease}
                        type="button"
                     >
                        <div className={classes.buttonIconContainer}>
                           <div className={classes.plusIcon} />
                        </div>
                     </button>
                  </div>
               </div>
            </div>
         </div>
      </div>
   );
};