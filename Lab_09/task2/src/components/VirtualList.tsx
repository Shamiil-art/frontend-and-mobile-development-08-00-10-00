import { FixedSizeList as List } from 'react-window';
import { generateItems } from '../utils/generateItems';

const items = generateItems(10000); // Генерируем 10 000 штук

export function VirtualList() {
  // Эта функция отрисовывает одну строку
  // index - номер элемента, style - координаты (абсолютное позиционирование)
  const Row = ({ index, style }: { index: number; style: React.CSSProperties }) => (
    <div style={{ 
      ...style, 
      borderBottom: '1px solid #eee', 
      display: 'flex', 
      alignItems: 'center',
      padding: '0 10px'
    }}>
      <strong>{items[index].title}</strong>: {items[index].description}
    </div>
  );

  return (
    <div style={{ border: '2px solid #333', borderRadius: '8px' }}>
      <List
        height={500}         // Высота видимого "окна" списка
        itemCount={10000}    // Общее количество элементов
        itemSize={50}        // Высота одной строки в пикселях
        width={600}          // Ширина списка
      >
        {Row}
      </List>
    </div>
  );
}