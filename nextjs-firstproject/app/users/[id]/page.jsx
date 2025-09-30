async function getUser(id) {
  const res = await fetch(`https://reqres.in/api/users/${id}`, { cache: "no-store" });
  if (!res.ok) return null; // si el usuario no existe
  const data = await res.json();
  return data.data;
}

async function UserPage({ params }) {
  const { id } = await params;
  const user = await getUser(id);

  if (!user) {
    return <div>Usuario no encontrado</div>; // evita crash si user es undefined
  }

  return (
    <div>
      <h1>{user.first_name} {user.last_name}</h1>
      <p>Email: {user.email}</p>
      <img src={user.avatar} alt="avatar" />
    </div>
  );
}

export default UserPage;
