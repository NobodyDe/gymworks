'use client';

import { useState, useEffect } from 'react';
import { typography } from '@/components/styles/typography';
import clsx from 'clsx';
import { button } from '@/components/styles/button';
import Link from 'next/link';
import api from '@/../lib/api';

export default function TraininPage() {
  const [treinos, setTreinos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    async function carregarTreinos() {
      try {
        const { data } = await api.get('/training');
        setTreinos(data);
        console.log(data);
      } catch (err) {
        setErro(err.message);
        console.error(err);
      } finally {
        setCarregando(false);
      }
    }
    carregarTreinos();
  }, []);

  if (carregando) return <p>carregando treinos...</p>;
  if (erro) return <p>{erro}</p>;
  if (treinos.length === 0) return <p>nenhum treino encontrado</p>;

  return (
    <section className="py-12 px-12 flex flex-col gap-12">
      <header>
        <h2 className={typography({ size: 'cardTitle', color: 'secondary', align: 'left' })}>
          ARSENAL / WORKOUTS
        </h2>
      </header>
      <div className="w-full h-75 bg-secondary flex flex-col items-center justify-center gap-12">
        <h1 className={typography({ size: 'subTitle', color: 'primary', align: 'left' })}>
          READY FOR THE VOID?
        </h1>
        <Link
          href="/"
          className={clsx(button({ size: 'bs', variant: 'fill' }), 'invert w-full sm:w-auto')}
        >
          START SESSION
        </Link>
      </div>
      <ul className="flex w-full justify-between">
        {treinos.map((item) => (
          <li
            key={item.name}
            className="max-w-sm w-full border-2 h-110 flex flex-col items-center justify-center"
          >
            <div className="flex flex-col items-center justify-center gap-8 px-10">
              <h4 className={typography({ size: 'cardTitle', color: 'secondary' })}>{item.name}</h4>
              <p className={typography({ size: 'sub', color: 'secondary' })}>{item.description}</p>
              <Link href="/" className={clsx(button({ size: 'bs', variant: 'fill' }))}>
                EXPLORE
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
