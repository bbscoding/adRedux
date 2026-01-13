import { useDispatch, useSelector } from 'react-redux';
import { toggleCartActions } from '../../store/slices/toggleCartSlice';
import classes from './CartButton.module.css';

const CartButton = (props) => {
  const dispatch = useDispatch()
  const totalQuantity = useSelector(state => state.cart.totalQuantity)

  const showCart = () => {
    dispatch(toggleCartActions.handleShow())
  }
  return (
    <button className={classes.button} onClick={showCart}>
      <span>My Cart</span>
      <span className={classes.badge}>{totalQuantity}</span>
    </button>
  );
};

export default CartButton;
