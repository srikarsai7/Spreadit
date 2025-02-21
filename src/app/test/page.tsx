import prisma from "@/lib/prisma";
import type { User } from "@prisma/client";

export default async function TestPage() {
  const users: User[] = await prisma.user.findMany();

  return (
    <div>
      <h1>Prisma DB Test Page</h1>
      <p>
        This page fetches users from the database using Prisma on the server
        side.
      </p>
      {users.length === 0 ? (
        <p>No users found.</p>
      ) : (
        <ul>
          {users.map((user) => (
            <li key={user.id}>
              {user.name ?? "No Name"} - {user.email}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
