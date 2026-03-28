import { VirtualList } from "./components/VirtualList";

function App() {
  return (
    <div style={{ padding: '40px' }}>
      <h1>Lab 9.2: Виртуализация списка</h1>
      <p>Ниже список из 10 000 элементов, но он работает плавно!</p>
      <VirtualList />
    </div>
  );
}

export default App;