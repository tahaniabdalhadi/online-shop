import React from 'react';

const priceRanges = [
  { id: 'price-all', label: 'All Price', count: 1000, checked: true },
  { id: 'price-1', label: '$0 - $100', count: 150 },
  { id: 'price-2', label: '$100 - $200', count: 295 },
  { id: 'price-3', label: '$200 - $300', count: 246 },
  { id: 'price-4', label: '$300 - $400', count: 145 },
  { id: 'price-5', label: '$400 - $500', count: 168 },
];

const PriceFilter = () => {
  return (
    <div>
      <h5 className="section-title position-relative text-uppercase mb-3">
        <span className="bg-secondary pr-3">Filter by price</span>
      </h5>
      <div className="bg-light p-4 mb-30">
        <form>
          {priceRanges.map((price) => (
            <div className="custom-control custom-checkbox d-flex align-items-center justify-content-between mb-3" key={price.id}>
              <input
                type="checkbox"
                className="custom-control-input"
                id={price.id}
                defaultChecked={price.checked}
              />
              <label className="custom-control-label" htmlFor={price.id}>
                {price.label}
              </label>
              <span className="badge border font-weight-normal">{price.count}</span>
            </div>
          ))}
        </form>
      </div>
    </div>
  );
};

export default PriceFilter;