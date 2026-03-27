'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';

const API_BASE = 'http://localhost:3000/api/v1';

export default function Workouts() {
  const [treinos, setTreinos] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    async function carregarTreinos() {
      try {
        const { data } = await axios.get(`${API_BASE}/training`);
        setTreinos(data);
      } catch (err) {
        setErro(`erro ao carregar treinos ${err}`);
        console.error(err);
      } finally {
        setCarregando(false);
      }
    }
    carregarTreinos();
  }, []);

  if (carregando) return <p>carregando treinos...</p>;
  if (erro) return <p>{erro}</p>;
  if (!treinos) return <p>nenhum treino encontrado</p>;

  return (
    <div>
      <h1>Meus Treinos</h1>
      {treinos.workout_types.map((tipo) => (
        <div key={tipo.id}>
          <h2>{tipo.name}</h2>
          <p>{tipo.description}</p>

          {tipo.categories.map((categoria) => (
            <div key={categoria.id}>
              <h3>
                {categoria.name} — {categoria.label}
              </h3>

              {categoria.sessions.map((sessao) => (
                <div key={sessao.id}>
                  <h4>
                    {sessao.name} ({sessao.day_label})
                  </h4>

                  <ul>
                    {sessao.exercises.map((ex) => (
                      <li key={ex.order}>
                        {ex.exercise.name} — {ex.sets}x{ex.reps_min}-{ex.reps_max}(
                        {ex.exercise.muscle_group})
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
