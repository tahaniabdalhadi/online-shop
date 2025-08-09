import React, { useState } from 'react';

const Checkout = () => {
    const [shippingAddress, setShippingAddress] = useState(false);
    const [createAccount, setCreateAccount] = useState(false);

    return (
        <div className="container-fluid">
            <div className="row px-xl-5">
                <div className="col-lg-8">
                    <h5 className="section-title position-relative text-uppercase mb-3">
                        <span className="bg-secondary pr-3">Billing Address</span>
                    </h5>
                    <div className="bg-light p-30 mb-5">
                        <div className="row">
                            {['First Name', 'Last Name', 'E-mail', 'Mobile No', 'Address Line 1', 'Address Line 2', 'City', 'State', 'ZIP Code'].map((label, index) => (
                                <div className="col-md-6 form-group" key={index}>
                                    <label>{label}</label>
                                    <input className="form-control" type="text" placeholder={label} />
                                </div>
                            ))}
                            <div className="col-md-6 form-group">
                                <label>Country</label>
                                <select className="custom-select">
                                    <option selected>United States</option>
                                    <option>Afghanistan</option>
                                    <option>Albania</option>
                                    <option>Algeria</option>
                                </select>
                            </div>
                            <div className="col-md-12 form-group">
                                <div className="custom-control custom-checkbox">
                                    <input
                                        type="checkbox"
                                        className="custom-control-input"
                                        id="newaccount"
                                        checked={createAccount}
                                        onChange={() => setCreateAccount(!createAccount)}
                                    />
                                    <label className="custom-control-label" htmlFor="newaccount">Create an account</label>
                                </div>
                            </div>
                            <div className="col-md-12">
                                <div className="custom-control custom-checkbox">
                                    <input
                                        type="checkbox"
                                        className="custom-control-input"
                                        id="shipto"
                                        onChange={() => setShippingAddress(!shippingAddress)}
                                    />
                                    <label className="custom-control-label" htmlFor="shipto" data-toggle="collapse" data-target="#shipping-address">
                                        Ship to different address
                                    </label>
                                </div>
                            </div>
                        </div>
                    </div>
                    {shippingAddress && (
                        <div className="collapse mb-5" id="shipping-address">
                            <h5 className="section-title position-relative text-uppercase mb-3">
                                <span className="bg-secondary pr-3">Shipping Address</span>
                            </h5>
                            <div className="bg-light p-30">
                                <div className="row">
                                    {['First Name', 'Last Name', 'E-mail', 'Mobile No', 'Address Line 1', 'Address Line 2', 'City', 'State', 'ZIP Code'].map((label, index) => (
                                        <div className="col-md-6 form-group" key={index}>
                                            <label>{label}</label>
                                            <input className="form-control" type="text" placeholder={label} />
                                        </div>
                                    ))}
                                    <div className="col-md-6 form-group">
                                        <label>Country</label>
                                        <select className="custom-select">
                                            <option selected>United States</option>
                                            <option>Afghanistan</option>
                                            <option>Albania</option>
                                            <option>Algeria</option>
                                        </select>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
                <div className="col-lg-4">
                    <h5 className="section-title position-relative text-uppercase mb-3">
                        <span className="bg-secondary pr-3">Order Total</span>
                    </h5>
                    <div className="bg-light p-30 mb-5">
                        <div className="border-bottom">
                            <h6 className="mb-3">Products</h6>
                            {['Product Name 1', 'Product Name 2', 'Product Name 3'].map((product, index) => (
                                <div className="d-flex justify-content-between" key={index}>
                                    <p>{product}</p>
                                    <p>$150</p>
                                </div>
                            ))}
                        </div>
                        <div className="border-bottom pt-3 pb-2">
                            <div className="d-flex justify-content-between mb-3">
                                <h6>Subtotal</h6>
                                <h6>$150</h6>
                            </div>
                            <div className="d-flex justify-content-between">
                                <h6 className="font-weight-medium">Shipping</h6>
                                <h6 className="font-weight-medium">$10</h6>
                            </div>
                        </div>
                        <div className="pt-2">
                            <div className="d-flex justify-content-between mt-2">
                                <h5>Total</h5>
                                <h5>$160</h5>
                            </div>
                        </div>
                    </div>
                    <div className="mb-5">
                        <h5 className="section-title position-relative text-uppercase mb-3">
                            <span className="bg-secondary pr-3">Payment</span>
                        </h5>
                        <div className="bg-light p-30">
                            {['Paypal', 'Direct Check', 'Bank Transfer'].map((method, index) => (
                                <div className="form-group" key={index}>
                                    <div className="custom-control custom-radio">
                                        <input type="radio" className="custom-control-input" name="payment" id={method.replace(/\s+/g, '').toLowerCase()} />
                                        <label className="custom-control-label" htmlFor={method.replace(/\s+/g, '').toLowerCase()}>{method}</label>
                                    </div>
                                </div>
                            ))}
                            <button className="btn btn-block btn-primary font-weight-bold py-3">Place Order</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;