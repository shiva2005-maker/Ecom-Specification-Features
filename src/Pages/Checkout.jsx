import React, { useState } from 'react'
import { useCart } from '../Context/CartContext'
import { useNavigate } from 'react-router-dom';
import Layout from '../Components/Layout/Layout';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import Button from '@mui/material/Button';
const Checkout = () => {

    const { cart, clearCart } = useCart();

    const navigate = useNavigate();

    const [name, setName] = useState();
    const [phone, setPhone] = useState();
    const [address, setAddress] = useState();
    const [payment, setPayment] = useState("COD");


    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    const handlePlaceOrder = () => {
        if (!name || !phone || !address) {
            alert("please fill the details")
            return
        }
        clearCart();
        navigate("/success")
    }

    

    const paymenttype = ['COD', 'UPI', 'CARD', 'NET BANKING']
    return (
        <>
            <Layout>
                {cart.length ===0 
                ?<div>
                    <h1>Checkout</h1>
                    <p>cart empty. Add products first</p>
                </div>
                :<div className='p-4 w-full'>
                    <div className='flex flex-row justify-between my-[15px] mx-[30px]'>
                        <h1 className='text-xl font-bold'>check out</h1>
                        <p className='text-xl'>Total: ${total}</p>
                    </div>
                    <div >
                        <h2 className='text-lg font-medium text-center underline'>Order summary</h2>
                        {cart.map((item) => (
                            <div key={item.id} className='flex flex-row justify-between m-2 text-md '>
                                <p>{item.title}(X {item.qty})</p>
                                <p>${item.price * item.qty}</p>

                            </div>
                        ))}
                        <hr />
                        <div className='flex flex-row justify-between m-2'>
                            <p>Total</p>
                            <p>${total}</p>
                        </div>
                    </div>
                    {/* addressform */}
                    <div className=' m-[10px] mt-[30px] flex  flex-col lg:flex-row  min-w-[250px] md:w-[100%] justify-center  gap-4'>
                        <div className='flex flex-col md:flex-row flex-wrap gap-2'>
                        <Box
                            component="form"
                            sx={{ '& .MuiTextField-root': { m: 1, width: '25ch' } }}
                            noValidate
                            autoComplete="off"
                        ></Box>

                        <TextField id="filled-basic" label="name" variant="filled" type="text" value={name} onChange={(e) => setName(e.target.value)} />
                        <TextField id="filled-basic" label="phone" variant="filled" type="text" value={phone} onChange={(e) => setPhone(e.target.value)} />

                        <TextField id="filled-multiline-flexible"
                            label="Address"
                            multiline
                            maxRows={4}
                            variant="filled"
                            type="textarea"
                            value={address}
                            onChange={(e) => setAddress(e.target.value)} />

                        <TextField
                            id="filled-select-currency"
                            select
                            label="Select"
                            defaultValue="COD"
                            variant="filled"
                            value={payment} onChange={(e) => setPayment(e.target.value)}>
                            {paymenttype.map((option) => (
                                <MenuItem key={option} value={option}>
                                    {option}
                                </MenuItem>
                            ))}
                        </TextField>
                        </div>
                        <div>
                        <Button size="large" variant='contained' color="primary" onClick={handlePlaceOrder}>Place Order</Button>
                        </div>
                    </div>
                </div>}
            </Layout>
        </>
    )
}

export default Checkout
