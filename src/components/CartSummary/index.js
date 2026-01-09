import {Component} from 'react'
import CartContext from '../../context/CartContext'

import './index.css'

class CartSummary extends Component {
  render() {
    return (
      <CartContext.Consumer>
        {value => {
          const {cartList} = value

          // Calculate total directly
          const totalOrderPrice = cartList.reduce(
            (acc, eachProduct) =>
              acc + eachProduct.price * eachProduct.quantity,
            0,
          )

          return (
            <div className="cart-summary-container">
              <h1>Order Total: Rs {totalOrderPrice}/-</h1>
              <p>{cartList.length} items in cart</p>
              <button type="button" className="check-out">
                Checkout
              </button>
            </div>
          )
        }}
      </CartContext.Consumer>
    )
  }
}

export default CartSummary
