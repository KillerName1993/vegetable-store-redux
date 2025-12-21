import { useState } from 'react';
import type { CartState } from '../../types';
import { useAppDispatch } from '../../hooks/redux';
import { updateQuantity, removeFromCart } from '../../features/cart/cartSlice';
import { Logo } from './Logo';
import { CartItem } from '../Cart/CartItem';
import { CartTotal } from '../Cart/CartTotal';
import classes from './Header.module.css';

interface HeaderProps {
   cart: CartState;
}

export const Header: React.FC<HeaderProps> = ({ cart }) => {
   const [cartOpened, setCartOpened] = useState(false);
   const dispatch = useAppDispatch();

   const handleIncrease = (productId: number, currentQuantity: number) => {
      dispatch(updateQuantity({ productId, quantity: currentQuantity + 1 }));
   };

   const handleDecrease = (productId: number, currentQuantity: number) => {
      if (currentQuantity <= 1) {
         dispatch(removeFromCart(productId));
      } else {
         dispatch(updateQuantity({ productId, quantity: currentQuantity - 1 }));
      }
   };

   const toggleCart = () => {
      setCartOpened((prev) => !prev);
   };

   return (
      <header className={classes.header}>
         <div className={classes.logoWrapper}>
            <Logo />
         </div>

         <div className={classes.cartContainer}>
            <button
               className={`${classes.cartButton} ${cart.itemCount > 0 ? classes.hasItems : ''}`}
               onClick={toggleCart}
               type="button"
            >
               {cart.itemCount > 0 && (
                  <div className={classes.cartItemsBadge}>
                     <div className={classes.cartBadgeNumber}>
                        {cart.itemCount}
                     </div>
                  </div>
               )}

               <span className={classes.cartButtonText}>Cart</span>

               <div className={classes.cartIconContainer}>
                  <div className={classes.cartIcon} />
               </div>
            </button>

            {/* Выпадающая корзина - закрывается только при клике на кнопку Cart */}
            <div className={`${classes.cartDropdown} ${cartOpened ? classes.cartDropdownOpen : ''}`}>
               <div className={classes.cartContent}>
                  {cart.items.length === 0 ? (
                     <div className={classes.emptyCartContainer}>
                        <div className={classes.emptyCartImage} />
                        <div className={classes.emptyCartText}>You cart is empty!</div>
                     </div>
                  ) : (
                     <>
                        <div className={classes.cartItemsContainer}>
                           {cart.items.map((item, index) => (
                              <div key={item.product.id}>
                                 <CartItem
                                    item={item}
                                    onIncrease={() => handleIncrease(item.product.id, item.quantity)}
                                    onDecrease={() => handleDecrease(item.product.id, item.quantity)}
                                 />
                                 {index < cart.items.length - 1 && (
                                    <div className={classes.cartDivider} />
                                 )}
                              </div>
                           ))}
                        </div>

                        <CartTotal total={cart.total} />
                     </>
                  )}
               </div>
            </div>
         </div>
      </header>
   );
};