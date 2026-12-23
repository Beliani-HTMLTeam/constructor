import React, { useMemo, useState } from 'react';

import { getShopCountry } from '@/main/products/sellers.js';
import { getState } from '@/main/state/appState.js';

import { Icon } from './Icon.jsx';
import { ProductRow } from './ProductRow.jsx';
import { FILTERS, matchesSearch, sortRows } from './productView.js';

const COLUMNS = [
  { key: 'name', label: 'Product' },
  { key: 'price', label: 'Price', descendingFirst: false },
  { key: 'discount', label: 'Discount', descendingFirst: true },
  { key: 'markets', label: 'Markets' },
];

const NO_SORT = { key: null, descending: false };

// first click sorts, second reverses, third goes back to the campaign order
function nextSort(sort, { key, descendingFirst = false }) {
  if (sort.key !== key) return { key, descending: descendingFirst };
  if (sort.descending === descendingFirst) return { key, descending: !descendingFirst };
  return NO_SORT;
}

function SortableHeader({ column, sort, onSort }) {
  const active = sort.key === column.key;

  return (
    <th aria-sort={active ? (sort.descending ? 'descending' : 'ascending') : 'none'}>
      <button type="button" className={active && !sort.descending ? 'is-ascending' : ''} onClick={() => onSort(column)}>
        {column.label}
        {active && <Icon name="chevron-down" size={14} />}
      </button>
    </th>
  );
}

export function ProductTable({ rows }) {
  const [filterKey, setFilterKey] = useState('all');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState(NO_SORT);
  const [expandedId, setExpandedId] = useState(null);
  const [country, setCountry] = useState(() => getShopCountry(getState('shop')));

  const countries = useMemo(
    () => [...new Set([country, ...rows.flatMap(({ markets }) => markets.map((market) => market.country))])].sort(),
    [rows, country]
  );

  const searchedRows = rows.filter((row) => matchesSearch(row, search));
  const filters = FILTERS.map((filter) => ({
    ...filter,
    count: searchedRows.filter((row) => filter.matches(row, country)).length,
  })).filter(({ key, count }) => key === 'all' || key === filterKey || count > 0);
  const { matches } = FILTERS.find(({ key }) => key === filterKey);
  const visibleRows = sortRows(
    searchedRows.filter((row) => matches(row, country)),
    sort,
    country
  );

  const reset = () => {
    setFilterKey('all');
    setSearch('');
  };

  return (
    <div className="products-table">
      <div className="products-table__toolbar">
        <label className="products-table__search">
          <Icon name="search" />
          <input
            type="search"
            placeholder="Search names or IDs"
            aria-label="Search names or IDs"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </label>

        <div className="products-table__filters" role="group" aria-label="Filter products">
          {filters.map(({ key, label, count }) => (
            <button
              key={key}
              type="button"
              className={`is-${key}`}
              aria-pressed={key === filterKey}
              onClick={() => setFilterKey(key)}
            >
              {label} <b>{count}</b>
            </button>
          ))}
        </div>

        <label className="products-table__market">
          Market
          <select value={country} onChange={(event) => setCountry(event.target.value)}>
            {countries.map((code) => (
              <option key={code}>{code}</option>
            ))}
          </select>
        </label>
      </div>

      <div className="products-table__scroll">
        <table>
          <thead>
            <tr>
              {COLUMNS.map((column) => (
                <SortableHeader
                  key={column.key}
                  column={column}
                  sort={sort}
                  onSort={(picked) => setSort(nextSort(sort, picked))}
                />
              ))}
              <th />
            </tr>
          </thead>
          <tbody>
            {visibleRows.map((row) => (
              <ProductRow
                key={row.id}
                row={row}
                country={country}
                expanded={row.id === expandedId}
                onToggle={() => setExpandedId(row.id === expandedId ? null : row.id)}
              />
            ))}
          </tbody>
        </table>

        {visibleRows.length === 0 && (
          <div className="products-dashboard__empty">
            <p>No products match.</p>
            <button type="button" onClick={reset}>
              Clear filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
