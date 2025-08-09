import React from 'react';

const colorOptions = [
  { id: 'color-all', label: 'All Color', count: 1000, checked: true },
  { id: 'color-1', label: 'Black', count: 150 },
  { id: 'color-2', label: 'White', count: 295 },
  { id: 'color-3', label: 'Red', count: 246 },
  { id: 'color-4', label: 'Blue', count: 145 },
  { id: 'color-5', label: 'Green', count: 168 },
];

const ColorFilter = () => {
  return (
    <div>
      <h5 className="section-title position-relative text-uppercase mb-3">
        <span className="bg-secondary pr-3">Filter by color</span>
      </h5>
      <div className="bg-light p-4 mb-30">
        <form>
          {colorOptions.map(color => (
            <div className="custom-control custom-checkbox d-flex align-items-center justify-content-between mb-3" key={color.id}>
              <input
                type="checkbox"
                className="custom-control-input"
                id={color.id}
                defaultChecked={color.checked}
              />
              <label className="custom-control-label" htmlFor={color.id}>
                {color.label}
              </label>
              <span className="badge border font-weight-normal">{color.count}</span>
            </div>
          ))}
        </form>
      </div>
    </div>
  );
};

export default ColorFilter;