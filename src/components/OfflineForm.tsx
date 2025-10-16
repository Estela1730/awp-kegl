import React, { useState } from "react";
import { saveRecord } from "../utils/idb.ts";

const OfflineForm: React.FC = () => {
  const [title, setTitle] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [status, setStatus] = useState<string>("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const record = { title, description, date: new Date().toISOString() };
    await saveRecord(record); 
    setStatus(" Guardado offline");
    setTitle("");
    setDescription("");

    // Registrar Background Sync si está disponible
    if ("serviceWorker" in navigator && "SyncManager" in window) {
      try {
        const registration = await navigator.serviceWorker.ready;
        // Casting seguro para que TypeScript no dé error
        const syncReg = registration as ServiceWorkerRegistration & { sync: SyncManager };
        await syncReg.sync.register("sync-entries");
        console.log(" Sync registrado para enviar registros cuando haya conexión");
      } catch (err) {
        console.error("Error registrando Background Sync:", err);
      }
    } else {
      console.log(" Background Sync no soportado en este navegador");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Título"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <textarea
        placeholder="Descripción"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
      />
      <button type="submit">Guardar</button>
      <p>{status}</p>
    </form>
  );
};

export default OfflineForm;
