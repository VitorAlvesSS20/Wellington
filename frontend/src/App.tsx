import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './App.css';

// Importação dos arquivos locais dentro de src/assets
import paiJovemImg from './assets/pai_jovem.png';
import paiTrabalhoImg from './assets/pai_trabalho.png';
import familiaImg from './assets/familia.png';
import somMilhao from './assets/million.mp3';

interface TimeElapsed {
  years: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export default function App() {
  const [isLetterOpen, setIsLetterOpen] = useState<boolean>(false);
  const [activeQuality, setActiveQuality] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [timeElapsed, setTimeElapsed] = useState<TimeElapsed>({ years: 0, days: 0, hours: 0, minutes: 0, seconds: 0 });

  // Referência estável para o elemento de áudio
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Inicializa o áudio apenas uma vez
  useEffect(() => {
    audioRef.current = new Audio(somMilhao);
    audioRef.current.loop = true;

    // Limpa o áudio ao desmontar o componente para evitar vazamento de memória
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  // Alterna o estado do áudio de forma segura
  const toggleMusic = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch(err => {
        console.warn("Interação inicial do usuário necessária para tocar áudio:", err);
      });
    }
  };

  // Lógica do Contador de Tempo em Tempo Real (Desde 10/02/2006)
  useEffect(() => {
    const birthDate = new Date('2006-02-10T00:00:00');

    const calculateTime = () => {
      const now = new Date();
      const difference = now.getTime() - birthDate.getTime();

      const totalSeconds = Math.floor(difference / 1000);
      const totalMinutes = Math.floor(totalSeconds / 60);
      const totalHours = Math.floor(totalMinutes / 60);
      const totalDays = Math.floor(totalHours / 24);

      const years = Math.floor(totalDays / 365.25);
      const days = Math.floor(totalDays % 365.25);
      const hours = totalHours % 24;
      const minutes = totalMinutes % 60;
      const seconds = totalSeconds % 60;

      setTimeElapsed({ years, days, hours, minutes, seconds });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const qualidades = [
    { titulo: "Porto Seguro", desc: "Mesmo que vivamos em casas diferentes há um bom tempo, e que eu não seja um conversador assíduo pelas redes sociais, sei que o senhor sempre estará lá para me apoiar e me ajudar." },
    { titulo: "Grande Professor", desc: "Seus ensinamentos reais moldaram quem eu sou e servem como o meu principal guia para a vida inteira, não consigo imaginar quem eu seria se não tivesse ouvido alguns conselhos certeiros de ti." },
    { titulo: "Determinação Inabalável", desc: "Sua dedicação diária me ensina a nunca desistir e a continuar focado nos meus objetivos com a cabeça erguida, criar 5 filhos não é pra qualquer um." }
  ];

  return (
    <div className="app-container">
      <div className="background-glow" />

      {/* CONTROLE DE MÚSICA FIXO FLUTUANTE */}
      <div style={{ position: 'fixed', top: '20px', right: '20px', zIndex: 100 }}>
        <motion.button
          onClick={toggleMusic}
          style={{
            background: 'var(--dark-block-bg)',
            border: '2px solid var(--secondary-blue)',
            borderRadius: '30px',
            padding: '10px 20px',
            color: '#fff',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontWeight: 'bold',
            boxShadow: '0 4px 15px rgba(11,21,40,0.3)'
          }}
          whileHover={{ scale: 1.05, borderColor: 'var(--accent-cyan)' }}
          whileTap={{ scale: 0.95 }}
        >
          <span style={{ fontSize: '1.2rem' }}>{isPlaying ? '⏸️' : '🎵'}</span>
          {isPlaying ? 'Pausar Música' : 'Tocar Música'}
        </motion.button>
      </div>

      <main className="content-wrapper">
        
        {/* SEÇÃO 1: HERO / INTRODUÇÃO */}
        <motion.section 
          className="hero-section"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 100 }}
          >
            Wellington: O Melhor Pai do Mundo
          </motion.h1>
          <p className="subtitle">
            Pai, criei este espaço dedicado inteiramente a você. Uma homenagem sincera do seu filho Vitor para celebrarmos sua história e tudo o que você construiu.
          </p>
        </motion.section>

        {/* SEÇÃO 2: CONTADOR PROGRESSIVO */}
        <motion.section 
          className="counter-card"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <h2>Tempo de Aprendizado ao Seu Lado</h2>
          <p className="counter-desc">O tempo exato decorrido desde o meu nascimento em 2006:</p>
          
          <div className="grid-counter">
            <div className="counter-item"><span className="time-num">{timeElapsed.years}</span><span className="time-label">Anos</span></div>
            <div className="counter-item"><span className="time-num">{timeElapsed.days}</span><span className="time-label">Dias</span></div>
            <div className="counter-item"><span className="time-num">{timeElapsed.hours}</span><span className="time-label">Horas</span></div>
            <div className="counter-item"><span className="time-num">{timeElapsed.minutes}</span><span className="time-label">Minutos</span></div>
            <div className="counter-item highlighted"><span className="time-num">{timeElapsed.seconds}</span><span className="time-label">Segundos</span></div>
          </div>
        </motion.section>

        {/* SEÇÃO DO ÁLBUM / GALERIA DE FOTOS */}
        <section className="gallery-section">
          <h3>Momentos e Recordações</h3>
          <div className="gallery-grid">
            <motion.div 
              className="photo-card"
              whileHover={{ scale: 1.04, rotate: -1 }}
              transition={{ duration: 0.3 }}
            >
              <div className="image-container">
                <img src={paiJovemImg || undefined} alt="Pai Wellington Jovem" loading="eager" />
              </div>
              <h4>Origens</h4>
              <p>Jovem aventureiro vivendo a vida. O que o Pai andava em 1 ano nesas época eu não andei minha vida inteira.</p>
            </motion.div>

            <motion.div 
              className="photo-card"
              whileHover={{ scale: 1.04, rotate: 1 }}
              transition={{ duration: 0.3 }}
            >
              <div className="image-container">
                <img src={paiTrabalhoImg || undefined} alt="Pai Wellington no Trabalho" loading="eager" />
              </div>
              <h4>Exemplo de Dedicação</h4>
              <p>Admiro no senhor o Intelecto e a Determinação, passar em Primeiro em um concurso não é pra qualquer um, e quando eu me sinto inteligente fazendo alguma coisa lembro de quem puxei.</p>
            </motion.div>
          </div>
        </section>

        {/* SEÇÃO: EXEMPLO */}
        <motion.section 
          className="example-section"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <div className="example-card">
            <h3>Exemplo</h3>
            <p>
              Mais do que um pai, você é a minha maior referência de força e resiliência. Alguém que começou a trabalhar desde pequeno e nunca parou, enfrentando os desafios da vida de frente. Nascido em São Paulo, você expandiu seus horizontes e já viajou por quase toda a América do Sul, acumulando histórias e vivências únicas.
            </p>
            <p>
              Sua trajetória me ensina diariamente que a verdadeira força não está em não ter problemas, mas na firmeza de caráter para sempre buscar fazer o que é certo, independentemente das dificuldades no caminho. Me admiro com a capacidade do senhor de se manter íntegro e honesto, mesmo quando o mundo ao redor parece desmoronar. E é essa integridade que me inspira a ser uma pessoa melhor a cada dia.
            </p>
          </div>
        </motion.section>

        {/* SEÇÃO 3: QUALIDADES */}
        <section className="qualities-section">
          <h3>Seus Atributos Extraordinários</h3>
          <div className="qualities-grid">
            {qualidades.map((q, idx) => (
              <motion.div 
                key={idx}
                className={`quality-card ${activeQuality === idx ? 'active' : ''}`}
                whileHover={{ scale: 1.03, y: -5 }}
                onClick={() => setActiveQuality(activeQuality === idx ? null : idx)}
                layout
              >
                <h4>{q.titulo}</h4>
                <p>{q.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* SEÇÃO: FAMÍLIA COM IMAGEM DESTAQUE */}
        <motion.section 
          className="example-section"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <div className="example-card">
            <h3>Família</h3>
            
            <div className="family-image-container">
              <img src={familiaImg || undefined} alt="Nossa Família" className="family-large-image" loading="eager" />
            </div>

            <p>
              E é grande essa Familia! Fico feliz de fazer parte dela, e não trocaria por nenhuma outra nem por qualquer dinheiro do mundo.</p>
          </div>
        </motion.section>

        {/* SEÇÃO 4: A CARTA */}
        <section className="letter-section">
          <motion.button 
            className="btn-love"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsLetterOpen(!isLetterOpen)}
          >
            {isLetterOpen ? "Fechar Carta" : "Ler Carta"}
          </motion.button>

          <AnimatePresence>
            {isLetterOpen && (
              <motion.div 
                className="letter-paper"
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 30, scale: 0.9 }}
                transition={{ type: "spring", damping: 20 }}
              >
                <div className="letter-body">
                  <p>Querido Pai</p>
                  <p>
                    Olhando para aquele contador ali em cima, percebo que cada um desses anos foi muito melhor porque tive você ao meu lado. Desde que nasci, te vejo como um bom exemplo a ser seguido, e me pergunto diariamente se um dia serei uma versão melhor do que você, ou pelo menos tanto quanto.
                  </p>
                  <p>
                    Obrigado por todas as conversas sinceras, conselhos e por me apoiar quando as coisas parecem difíceis. Muitas vezes o senhor manda para mim no whatsapp os resultados de: caminhadas, jogos, torneios. E ver o seu esforço é sem dúvida uma grande motivação.
                  </p>
                  <p>
                    Se hoje sou o homem que sou, é porque você é o homem que é. Eu te amo! 💜
                  </p>
                  <p className="letter-signature"><br />De: Vitor.</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

      </main>

      <footer>
        <p>Desenvolvido por Vitor para Wellington</p>
      </footer>
    </div>
  );
}