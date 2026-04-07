import React from 'react';
import styles from './Freedom.module.css';

const LF_ITEMS = [
    {
        title: 'Esportes de Alta Intensidade',
        text: 'Academia, corrida ou esportes de contato. A fixação extra forte acompanha o seu ritmo sem descolar.',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5M9 11.25v1.5M12 9v3.75m3-6v6" />
            </svg>
        )
    },
    {
        title: 'Mergulho e Piscina',
        text: 'Você pode nadar no mar e mergulhar em piscinas. O material resiste perfeitamente à água e ao sal.',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l7.5-7.5 7.5 7.5m-15 6l7.5-7.5 7.5 7.5" />
            </svg>
        )
    },
    {
        title: 'Resistência ao Vento',
        text: 'Ande de moto, pilote barcos e encare ventos fortes. O implante não sai do lugar e age como o seu cabelo natural.',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 10.5h11.25m-11.25 3h6m-6 3h8.25M3.75 6.75h16.5M3.75 14.25h1.5M3.75 17.75h1.5" />
            </svg>
        )
    },
    {
        title: 'Banho Diário',
        text: 'Lave a cabeça no banho normalmente. A prótese respira e permite uma higiene perfeita da sua pele.',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
            </svg>
        )
    }
];

export default function Freedom() {
    return (
        <section className={styles.section} id="liberdade">
            <div className="wrapper">
                <div className={styles.header}>
                    <span className="section-label">Estilo de Vida</span>
                    <h2 className="section-title">
                        Uma Vida Sem <span className="gold-text">Limitações</span>
                    </h2>
                    <div className="divider-gold" />
                    <p className={styles.subtitle}>
                        A nossa prótese capilar foi desenhada para acompanhar a sua rotina. Viva intensamente, sem medo, sem dor e sem preocupações.
                    </p>
                </div>

                <div className={styles.grid}>
                    {LF_ITEMS.map((item, i) => (
                        <div key={i} className={styles.card}>
                            <div className={styles.icon} aria-hidden="true">
                                {item.icon}
                            </div>
                            <h3 className={styles.title}>{item.title}</h3>
                            <p className={styles.text}>{item.text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
