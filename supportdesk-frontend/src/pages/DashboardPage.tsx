import { useAuth } from "../context/AuthContext";
import { AgentForm } from "../components/AgentForm";

const roleLabels: Record<string, string> = {
  ADMIN: "Administrador",
  AGENTE: "Agente",
  SOLICITANTE: "Solicitante",
};

export default function DashboardPage() {
  const { user, logout } = useAuth();

  if (!user) {
    return null;
  }

  return (
    <main className="dashboard">
      <header className="dashboard-header">
        <div>
          <h1>SupportDesk Lite</h1>
          <p>
            {user.name} · {roleLabels[user.role]}
          </p>
        </div>
        <button type="button" onClick={logout}>
          Cerrar Sesión
        </button>
      </header>

      <h2>Panel de {roleLabels[user.role]}</h2>

      {user.role === "ADMIN" && <AgentForm />}

      {user.role === "AGENTE" && (
        <section className="card">
          <p>Aquí verás los tickets asignados cuando esté disponible el módulo de tickets.</p>
        </section>
      )}

      {user.role === "SOLICITANTE" && (
        <section className="card">
          <p>Aquí podrás crear y seguir tus tickets cuando esté disponible el módulo de tickets.</p>
        </section>
      )}
    </main>
  );
}
