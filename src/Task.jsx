import React from 'react'
import Button from './Task/Button';
    const arr = ["Apple", "Banana", "Cherry"];

function Task({name,isAdmin, user}) {
  return (
    <section>
      <h1>
        Welcome back, {name}!{isAdmin && "[Admin]"}
      </h1>

      <Button bgColor={"green"} text={"success"} />
      <ul>
        {arr.map((name, id) => (<li key={id}>{name}</li>)
        )}
      </ul>
      <div>
        {user.name} | {user.party}
      </div>
    </section>
  );
}

export default Task
