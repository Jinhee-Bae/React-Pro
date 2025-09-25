import React from 'react';
import useProducts from '../../hooks/use-products';

export default function Products() {
  const [checked, setChecked] = React.useState(false);
  const [loading, error, products] = useProducts({salesOnly: checked});
  const hadleChange = () => setChecked((prev) => !prev);

  if (loading) return <p>로딩중...</p>;
  if (error) return <p>{error}</p>;

  return (
  <>
    <input type='checkbox' value={checked} onChange={hadleChange} />
    <label htmlFor='checkbox'>Show only hot sale Products</label>
    <ul>
      {products.map((product) => (
        <li key={product.id}>
          <article>
            <h3>{product.name}</h3>
            <p>{product.price}</p>
          </article>
        </li>
      ))}
    </ul>
  </>
  );
}
