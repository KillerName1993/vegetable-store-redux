// components/Cart/CartTotal.tsx
import classes from './CartTotal.module.css';

interface CartTotalProps {
   total: number;
}

export const CartTotal: React.FC<CartTotalProps> = ({ total }) => {
   return (
      <div className={classes.cartTotalContainer}>
         <div className={classes.cartDivider} />
         <div className={classes.totalContent}>
            <div className={classes.totalLabel}>Total</div>
            <div className={classes.totalValue}>${total.toFixed(2)}</div>
         </div>
      </div>
   );
};