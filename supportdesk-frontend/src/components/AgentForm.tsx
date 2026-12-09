import { FormEvent, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { createAgentRequest } from "../services/auth.service";

export function AgentForm() {
  const { token } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!token) {
      return;
    }

    setMessage("");

    try {
      const result = await createAgentRequest(token, { name, email, password });
      setMessage(`Agente registrado: ${result.user.email}`);
      setName("");
      setEmail("");
      setPassword("");
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "No se pudo registrar el agente");
    }
  }

  return (
    <section className="card">
      <h2>Registrar agente</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="agent-name">Nombre</label>
        <input
          id="agent-name"
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
        />

        <label htmlFor="agent-email">Correo</label>
        <input
          id="agent-email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />

        <label htmlFor="agent-password">Contraseña</label>
        <input
          id="agent-password"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          minLength={6}
          required
        />

        <button type="submit">Registrar Agente</button>
        {message && <p className="message">{message}</p>}
      </form>
    </section>
  );
}
