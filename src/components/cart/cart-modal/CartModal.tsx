"use client";

import { IoCloseOutline } from "react-icons/io5";
import { LuShoppingCart } from "react-icons/lu";
import { useUIStore } from "@/store/ui/ui-store";
import clsx from "clsx";
import Link from "next/link";
import { ProductsInCart } from "../ui/ProductsInCart";
import { OrderSummary } from "../ui/OrderSummary";



export const CartModal = () =>{


    const isCartOpen = useUIStore(state=> state.isCartOpen);
    const closeCart = useUIStore(state=> state.closeCart);
    
  return (
    <div>
        {/* Overlay */}
        {isCartOpen &&(
                <div className="fixed top-0 left-0 w-screen h-screen z-[60] bg-black/30"></div>
            )
        }
        
        {/* Backdrop */}
        {isCartOpen &&(
            <div onClick={closeCart} className="fixed top-0 left-0 w-screen h-screen z-[60] backdrop-filter backdrop-blur-sm"></div>
        )}

      {/* Shopping Cart */}
      <div className={
        clsx(
            "fixed right-0 top-0 bottom-0 w-[450px] bg-white/95 backdrop-blur-lg z-[70] shadow-2xl border-l border-gray-100/50 rounded-l-2xl transform transition-all duration-300 flex flex-col",
            {
                "translate-x-full": !isCartOpen
            }
        )
      }>
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 pb-4 border-b border-gray-100">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-lime-400 to-emerald-500 rounded-lg flex items-center justify-center">
              <LuShoppingCart className="w-4 h-4 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                Shopping Cart
              </h2>
              {/* <p className="text-sm text-gray-500">
                {isCartEmpty ? "Your cart is empty" : `${cartItems.length} items`}
              </p> */}
            </div>
          </div>
          <IoCloseOutline
            size={32}
            className="cursor-pointer text-gray-400 hover:text-gray-600 transition-colors p-1 hover:bg-gray-100 rounded-lg"
            onClick={()=>{closeCart()}}
          />
        </div>

        {/* Cart Content */}
          
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              <ProductsInCart/>
            </div>

            {/* Total Section */}
            <div className="border-t border-gray-100 p-6">
                <OrderSummary/>

              {/* Checkout Button */}
              <div className="w-full flex justify-center text-center">
                <Link  href='./checkout/address' onClick={()=>{closeCart()}} className="w-full bg-gradient-to-r from-lime-400 to-emerald-500 hover:from-lime-500 hover:to-emerald-600 text-white py-4 rounded-xl font-semibold shadow-lg hover:shadow-lime-400/25 transition-all duration-300 transform hover:scale-[1.02]">
                    Proceed to Checkout
                </Link>
              </div>

              {/* Continue Shopping */}
              <button onClick={()=>{closeCart()}} className="w-full mt-3 text-gray-600 hover:text-gray-800 py-2 font-medium transition-colors">
                Continue Shopping
              </button>
            </div>
      </div>
    </div>
  );
};