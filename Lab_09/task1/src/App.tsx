import { useState, useCallback } from "react";
import { UserCard } from "./components/UserCard";
import { AnalyticsChart } from "./components/AnalyticsChart";
import { Button } from "./components/Button";

export default function App() {
  const [count, setCount] = useState(0);
  const [user] = useState({ id: 1, name: "Имя Студента", email: "student@example.com" });
  const [items] = useState(["Задание 1", "Задание 2", "Задание 3"]);

  const handleIncrement = useCallback(() => {
    setCount(c => c + 1);
  }, []);

  return (
    <div style={{ padding: '20px' }}>
      <h1>Лабораторная 9.1: Оптимизация</h1>
      <p>Счетчик: {count}</p>
      
   
      <Button onClick={handleIncrement} label="Увеличить счетчик" />
      
      <hr />
      
     
      <UserCard user={user} />
      <AnalyticsChart items={items} />
    </div>
  );
}
