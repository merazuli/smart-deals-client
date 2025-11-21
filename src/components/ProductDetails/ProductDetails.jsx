import React, { use, useEffect, useRef, useState } from 'react';
import { useLoaderData } from 'react-router';
import { AuthContext } from '../contexts/AuthContext';
import Swal from 'sweetalert2';


const ProductDetails = () => {
    const { user } = use(AuthContext);
    const { _id: productId } = useLoaderData();
    const bidModalRef = useRef(null);
    const [bids, setBids] = useState([])
    // console.log('fetch after data', product)

    useEffect(() => {
        fetch(`http://localhost:3000/products/bids/${productId}`)
            .then(res => res.json())
            .then(data => {
                console.log('bids for this product', data)
                setBids(data);

            })
    }, [productId])

    // modal open 
    const handleBidModalOpen = () => {
        bidModalRef.current.showModal();
    }
    // bids submit 
    const handleBidSubmit = (e) => {
        e.preventDefault();
        const name = e.target.name.value;
        const email = e.target.email.value;
        const bid = e.target.bid.value;
        console.log(productId, name, email, bid)
        const newBid = {
            product: productId,
            buyer_name: name,
            buyer_email: email,
            buyer_image: user?.photoURL,
            bid_price: bid,
            status: "pending",


        }
        fetch('http://localhost:3000/bids', {
            method: 'POST',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(newBid)
        })
            .then(res => res.json())
            .then(data => {
                if (data.insertedId) {
                    bidModalRef.current.close()

                    Swal.fire({
                        position: "top-end",
                        icon: "success",
                        title: "Your bid has been placed",
                        showConfirmButton: false,
                        timer: 1500
                    });
                    // add the new bid the state 
                    newBid._id = data.insertedId;
                    const newBids = [...bids, newBid];
                    newBids.sort((a, b) => b.bid_price - a.bid_price);
                    setBids(newBids)
                }
            })

    }

    return (
        <div>
            <h1>Product details here</h1>
            {/* product info  */}

            <div>
                <div>

                </div>
                <div>
                    <button onClick={handleBidModalOpen} className="btn btn-primary">I Want To Buy This Product</button>

                    {/* Open the modal using document.getElementById('ID').showModal() method */}

                    <dialog ref={bidModalRef} className="modal modal-bottom sm:modal-middle">
                        <div className="modal-box">
                            <h3 className="font-bold text-lg">Give The Best Seller Offer!</h3>
                            <p className="py-4">Offer Something Seller Can Not Resist</p>
                            {/* form  */}
                            <form onSubmit={handleBidSubmit}>
                                <fieldset className="fieldset">
                                    {/* name  */}
                                    <label className="label">Buyer Name</label>
                                    <input type="text" className="input" name="name" defaultValue={user?.displayName} readOnly />
                                    {/* email */}
                                    <label className="label">Buyer Email</label>
                                    <input type="email" className="input" name='email' defaultValue={user?.email} readOnly />
                                    {/* bid amount  */}
                                    <label className="label">Bid</label>
                                    <input type="text" className="input" placeholder='Your Bid' name='bid' />
                                    <button className="btn btn-primary mt-4">Please Your Bid</button>
                                </fieldset>
                            </form>
                            <div className="modal-action">
                                <form method="dialog">
                                    {/* if there is a button in form, it will close the modal */}
                                    <button className="btn">Cancel</button>
                                </form>
                            </div>
                        </div>
                    </dialog>
                </div>
            </div>

            {/* bids for this products  */}
            <div>
                <h3 className='text-3xl'>Bids for this Products: <span className='text-primary font-semibold'>{bids.length}</span></h3>
                <div className="overflow-x-auto">
                    <table className="table">
                        {/* head */}
                        <thead>
                            <tr>
                                <th>
                                    SL No:
                                </th>
                                <th>Buyer Name</th>
                                <th>Buyer Email</th>
                                <th>Bid Price:</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {/* row 1 */}
                            {
                                bids.map((bid, index) => <tr key={index}>
                                    {/* sl no  */}
                                    <th>{index + 1} </th>
                                    <td>
                                        <div className="flex items-center gap-3">
                                            <div className="avatar">
                                                <div className="mask mask-squircle h-12 w-12">
                                                    <img
                                                        src="https://img.daisyui.com/images/profile/demo/2@94.webp"
                                                        alt="Avatar Tailwind CSS Component" />
                                                </div>
                                            </div>
                                            <div>
                                                <div className="font-bold">{bid.buyer_name}</div>
                                                <div className="text-sm opacity-50">United States</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td>
                                        {bid.buyer_email}

                                    </td>
                                    <td>{bid.bid_price}</td>
                                    <th>
                                        <button className="btn btn-ghost btn-xs">details</button>
                                    </th>
                                </tr>)
                            }
                        </tbody>

                    </table>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
