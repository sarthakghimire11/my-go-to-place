import { useEffect, useState } from 'react';

const columnsFor = (width) => (width >= 1280 ? 4 : width >= 800 ? 3 : 2);

/**
 * Pinterest-style layout. Each item goes to the shortest column, using the image
 * size stored by the API, so "load more" never reshuffles what is already shown.
 */
export default function Masonry({ items, getImage, renderItem }) {
  const [count, setCount] = useState(() => columnsFor(window.innerWidth));

  useEffect(() => {
    const onResize = () => setCount(columnsFor(window.innerWidth));
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const columns = Array.from({ length: count }, () => ({ height: 0, items: [] }));
  items.forEach((item, index) => {
    const { width, height } = getImage(item) ?? {};
    const shortest = columns.reduce((a, b) => (b.height < a.height ? b : a));
    shortest.items.push({ item, index });
    shortest.height += height && width ? height / width : 1;
  });

  return (
    <div className="flex items-start gap-3 md:gap-4">
      {columns.map((column, i) => (
        <div key={i} className="min-w-0 flex-1 space-y-3 md:space-y-4">
          {column.items.map(({ item, index }) => renderItem(item, index))}
        </div>
      ))}
    </div>
  );
}
