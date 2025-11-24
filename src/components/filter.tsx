import React from 'react';

interface FilterProps {
  search: string;
  setSearch: (val: string) => void;
  category: string;
  setCategory: (val: string) => void;
  minPrice: string;
  setMinPrice: (val: string) => void;
  maxPrice: string;
  setMaxPrice: (val: string) => void;
}

const FilterBar = ({
  search, setSearch, category, setCategory, minPrice, setMinPrice, maxPrice, setMaxPrice
}) => {
  return (
    <div className="bg-gray-100 p-4 rounded mb-6 flex flex-wrap gap-4 items-end">
      <div className="flex-1 min-w-[200px]">
        <label className="block text-sm font-medium mb-1">Tìm tên sản phẩm</label>
        <input
          type="text"
          placeholder="Tìm kiếm..."
          className="w-full border p-2 rounded"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      
      <div className="w-[150px]">
        <label className="block text-sm font-medium mb-1">Danh mục</label>
        <select 
          className="w-full border p-2 rounded"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">Tất cả</option>
          {['Điện tử', 'Quần áo', 'Đồ ăn', 'Sách', 'Khác'].map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
        </select>
      </div>

      <div className="flex gap-2 items-end">
        <div>
          <label className="block text-sm font-medium mb-1">Giá từ</label>
          <input type="number" className="w-24 border p-2 rounded" value={minPrice} onChange={e => setMinPrice(e.target.value)} />
        </div>
        <div>
           <label className="block text-sm font-medium mb-1">Đến</label>
           <input type="number" className="w-24 border p-2 rounded" value={maxPrice} onChange={e => setMaxPrice(e.target.value)} />
        </div>
      </div>
    </div>
  );
};

export default FilterBar;