import {Component} from 'react'
import {Route, Switch, Redirect} from 'react-router-dom'

import LoginForm from './components/LoginForm'
import Home from './components/Home'
import Products from './components/Products'
import ProductItemDetails from './components/ProductItemDetails'
import Cart from './components/Cart'
import NotFound from './components/NotFound'
import ProtectedRoute from './components/ProtectedRoute'
import CartContext from './context/CartContext'

import './App.css'

class App extends Component {
  state = {
    cartList: [],
  }

  //   TODO: Add your code for remove all cart items, increment cart item quantity, decrement cart item quantity, remove cart item

  addCartItem = product => {
    const {cartList} = this.state

    const isPresent = cartList.some(
      eachProduct => eachProduct.id === product.id,
    )

    if (isPresent) {
      // Update quantity
      this.setState(prevState => ({
        cartList: prevState.cartList.map(eachProduct => {
          if (eachProduct.id === product.id) {
            return {
              ...eachProduct,
              quantity: eachProduct.quantity + 1,
              price: eachProduct.price * eachProduct.quantity,
            }
          }
          return eachProduct
        }),
      }))
    } else {
      // Add new product with quantity 1
      this.setState(prevState => ({
        cartList: [...prevState.cartList, {...product, quantity: 1}],
      }))
    }
  }

  incrementCartItemQuantity = id => {
    this.setState(prevState => ({
      cartList: prevState.cartList.map(eachProduct => {
        if (eachProduct.id === id) {
          return {
            ...eachProduct,
            quantity: eachProduct.quantity + 1,
          }
        }
        return eachProduct
      }),
    }))
  }

  decrementCartItemQuantity = id => {
    this.setState(prevState => {
      const cartItem = prevState.cartList.find(item => item.id === id)

      // If quantity is 1 → remove the item
      if (cartItem.quantity === 1) {
        return {
          cartList: prevState.cartList.filter(item => item.id !== id),
        }
      }

      // Otherwise → decrement
      return {
        cartList: prevState.cartList.map(item => {
          if (item.id === id) {
            return {
              ...item,
              quantity: item.quantity - 1,
            }
          }
          return item
        }),
      }
    })
  }

  removeCartItem = id => {
    this.setState(prevState => ({
      cartList: prevState.cartList.filter(eachProduct => eachProduct.id !== id),
    }))
  }

  removeAllCartItems = () => {
    this.setState({cartList: []})
  }

  render() {
    const {cartList} = this.state

    console.log(cartList)

    return (
      <CartContext.Provider
        value={{
          cartList,
          addCartItem: this.addCartItem,
          removeCartItem: this.removeCartItem,
          incrementCartItemQuantity: this.incrementCartItemQuantity,
          decrementCartItemQuantity: this.decrementCartItemQuantity,
          removeAllCartItems: this.removeAllCartItems,
        }}
      >
        <Switch>
          <Route exact path="/login" component={LoginForm} />
          <ProtectedRoute exact path="/" component={Home} />
          <ProtectedRoute exact path="/products" component={Products} />
          <ProtectedRoute
            exact
            path="/products/:id"
            component={ProductItemDetails}
          />
          <ProtectedRoute exact path="/cart" component={Cart} />
          <Route path="/not-found" component={NotFound} />
          <Redirect to="not-found" />
        </Switch>
      </CartContext.Provider>
    )
  }
}

export default App
