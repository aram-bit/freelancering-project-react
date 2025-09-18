import React from "react";
import UsersTable from "../admin/users/UsersTable";

function Users() {
  return (
    <div>
      <h1 className="text-secondary-700 font-black text-xl mb-8">کاربران </h1>
      <UsersTable />
    </div>
  );
}

export default Users;
