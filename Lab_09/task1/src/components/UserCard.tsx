import { memo } from "react";

interface User {
  id: number;
  name: string;
  email: string;
}

export const UserCard = memo(function UserCard({ user }: { user: User }) {
  console.log("UserCard render"); // Лог для отчета
  return (
    <div className="card" style={{ border: '1px solid #ccc', padding: '10px', margin: '10px' }}>
      <h3>{user.name}</h3>
      <p>{user.email}</p>
    </div>
  );
});