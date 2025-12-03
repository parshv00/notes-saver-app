import React from "react";
import NotesList from "../components/NotesList";
import { Navigate } from "react-router-dom";

export default function Home({ user }) {
  if (!user) return <Navigate to="/login" />;

  return (
    <div className="main">
      <h2>Welcome, {user.name}</h2>
      <NotesList user={user} />
    </div>
  );
}
