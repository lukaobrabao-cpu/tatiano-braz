import React, { useRef, useEffect, useState } from 'react';
import styles from './VideoTestimonials.module.css';

// ─── Configure os vídeos aqui ─────────────────────────────────────────────────
const VIDEO_DESTAQUE = { type: 'file', id: 'video1.mp4', name: 'Cesar Oliveira', tag: 'Transformação Real' };

// ─── Card de vídeo individual ─────────────────────────────────────────────────
function VideoCard({ video }) {
    return (
        <div className={styles.card}>
            {/* Badge da tag emocional */}
            <div className={styles.tag}>
                <span className={styles.tagDot} />
                {video.tag}
            </div>

            {/* Player de vídeo nativo */}
            <div className={styles.videoWrap}>
                <video
                    className={styles.videoEl}
                    src={`/videos/${video.id}`}
                    controls
                    playsInline
                    preload="metadata"
                />
            </div>

            {/* Nome do cliente */}
            <div className={styles.cardFooter}>
                <div className={styles.avatar}>
                    {video.name.charAt(0)}
                </div>
                <div>
                    <p className={styles.clientName}>{video.name}</p>
                    <p className={styles.clientSub}>Cliente verificado ✓</p>
                </div>
            </div>
        </div>
    );
}

// ─── Seção principal ──────────────────────────────────────────────────────────
export default function VideoTestimonials() {
    return (
        <section className={styles.section} id="depoimentos-video">
            <div className="wrapper">

                {/* Cabeçalho persuasivo */}
                <div className={styles.header}>
                    <span className="section-label">Prova Social Real</span>
                    <h2 className="section-title">
                        Eles tinham as mesmas{' '}
                        <span className="gold-text">dúvidas que você</span>
                    </h2>
                    <div className="divider-gold" />
                    <p className={styles.subtitle}>
                        Veja o que nossos clientes dizem após a transformação.
                        Sem edição, sem filtro — experiências reais de pessoas reais.
                    </p>
                </div>

                {/* Dores em blocos grandes */}
                <div className={styles.objections}>
                    {[
                        {
                            icon: '😔',
                            pain: '"E as pessoas vao perceber?"',
                            answer: 'Ninguém percebe. A prótese é idêntica ao seu cabelo.',
                            client: 'Carlos tinha esse medo. Hoje ri da situação.',
                        },
                        {
                            icon: '💸',
                            pain: '"Vale o investimento?"',
                            answer: 'O que custa mais: investir na autoestima ou viver com vergonha?',
                            client: 'José hesitou 2 anos. Se arrepende de não ter feito antes.',
                        },
                        {
                            icon: '😰',
                            pain: '"E se eu me arrepender?"',
                            answer: 'Em 10+ anos, nenhum cliente pediu para desfazer.',
                            client: 'Elsio disse isso antes da avaliação gratuita.',
                        },
                        {
                            icon: '⏳',
                            pain: '"Não tenho tempo para manutenção."',
                            answer: 'Você vai ao estúdio menos do que ao barbeiro.',
                            client: 'Roberto encaixa na hora do almoço.',
                        },
                    ].map((o, i) => (
                        <div key={i} className={styles.objectionItem}>
                            <div className={styles.objectionTop}>
                                <span className={styles.objectionIcon}>{o.icon}</span>
                                <p className={styles.objectionPain}>{o.pain}</p>
                            </div>
                            <p className={styles.objectionAnswer}>{o.answer}</p>
                            <p className={styles.objectionClient}>💬 {o.client}</p>
                        </div>
                    ))}
                </div>

                {/* Destaque de vídeo único */}
                <div className={styles.grid}>
                    <VideoCard video={VIDEO_DESTAQUE} index={0} />
                </div>

            </div>
        </section>
    );
}
