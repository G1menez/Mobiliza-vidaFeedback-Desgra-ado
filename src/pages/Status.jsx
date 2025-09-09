import { useState, useEffect } from 'react'
import styles from './status.module.css'
import CabecalhoSou from '../components/CabecalhoSou/CabecalhoSou.jsx';

// Componente de Estrelas de Avaliação
const StarRating = ({ rating, setRating, interactive = true }) => {
  const ratingMessages = [
    "Péssimo",
    "Ruim",
    "Regular",
    "Bom",
    "Excelente"
  ]

  const handleClick = (value) => {
    if (interactive) {
      setRating(value)
    }
  }

  const handleMouseOver = (value) => {
    if (interactive) {
      // Efeito visual ao passar o mouse
      const stars = document.querySelectorAll(`.${styles.star}`)
      stars.forEach(star => {
        const starValue = parseInt(star.getAttribute('data-value'))
        if (starValue <= value) {
          star.style.transform = 'scale(1.2)'
          star.style.color = '#ffc107'
        }
      })
    }
  }

  const handleMouseOut = () => {
    if (interactive) {
      // Restaurar estado original
      const stars = document.querySelectorAll(`.${styles.star}`)
      stars.forEach(star => {
        const starValue = parseInt(star.getAttribute('data-value'))
        star.style.transform = 'scale(1)'
        
        if (starValue > rating) {
          star.style.color = '#ddd'
        }
      })
    }
  }

  return (
    <div className={styles.ratingSystem}>
      <div className={styles.stars}>
        {[1, 2, 3, 4, 5].map((value) => (
          <span
            key={value}
            className={`${styles.star} ${value <= rating ? styles.starActive : ''}`}
            data-value={value}
            onClick={() => handleClick(value)}
            onMouseOver={() => handleMouseOver(value)}
            onMouseOut={handleMouseOut}
          >
            ★
          </span>
        ))}
      </div>
      <p>{ratingMessages[rating - 1] || 'Clique nas estrelas para avaliar'}</p>
    </div>
  )
}

// Componente de Formulário de Feedback
const FeedbackForm = ({ onSubmit, onCancel }) => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [category, setCategory] = useState('')
  const [message, setMessage] = useState('')
  const [rating, setRating] = useState(0)

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (rating === 0) {
      alert('Por favor, selecione uma avaliação com as estrelas.')
      return
    }

    const feedbackData = {
      name,
      email,
      category,
      message,
      rating,
      date: new Date().toISOString()
    }

    onSubmit(feedbackData)
  }

  return (
    <div className={`${styles.card} ${styles.feedbackForm}`}>
      <h2>Deixe seu feedback</h2>
      <form onSubmit={handleSubmit}>
        <div className={styles.formGroup}>
          <label className={styles.label} htmlFor="name">Nome</label>
          <input
            className={styles.input}
            type="text"
            id="name"
            placeholder="Seu nome"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div className={styles.formGroup}>
          <label className={styles.label} htmlFor="email">Email</label>
          <input
            className={styles.input}
            type="email"
            id="email"
            placeholder="Seu melhor email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className={styles.formGroup}>
          <label className={styles.label} htmlFor="category">Categoria</label>
          <select
            className={styles.select}
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            required
          >
            <option value="">Selecione uma categoria</option>
            <option value="service">Atendimento</option>
            <option value="product">Produto</option>
            <option value="website">Site</option>
            <option value="other">Outro</option>
          </select>
        </div>
        <div className={styles.formGroup}>
          <StarRating rating={rating} setRating={setRating} />
        </div>
        <div className={styles.formGroup}>
          <label className={styles.label} htmlFor="message">Mensagem</label>
          <textarea
            className={styles.textarea}
            id="message"
            placeholder="Conte-nos sobre sua experiência..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          ></textarea>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button type="submit" className={styles.btn}>Enviar Feedback</button>
          {onCancel && (
            <button type="button" className={`${styles.btn} ${styles.btnSecondary}`} onClick={onCancel}>
              Cancelar
            </button>
          )}
        </div>
      </form>
    </div>
  )
}

// Componente de Item de Feedback
const FeedbackItem = ({ feedback }) => {
  const getCategoryName = (category) => {
    const categories = {
      'service': 'Atendimento',
      'product': 'Produto',
      'website': 'Site',
      'other': 'Outro'
    }
    return categories[category] || 'Outro'
  }

  const formattedDate = new Date(feedback.date).toLocaleDateString('pt-BR')

  return (
    <div className={styles.feedbackItem}>
      <div className={styles.feedbackHeader}>
        <div className={styles.userInfo}>
          <div className={styles.avatar}>{feedback.name.charAt(0)}</div>
          <div>
            <strong>{feedback.name}</strong>
            <div>{getCategoryName(feedback.category)}</div>
          </div>
        </div>
        <div className={styles.feedbackRating}>
          {[...Array(5)].map((_, i) => (
            <span key={i} style={{ color: i < feedback.rating ? '#ffc107' : '#ddd' }}>
              {i < feedback.rating ? '★' : '☆'}
            </span>
          ))}
        </div>
      </div>
      <div className={styles.feedbackContent}>
        <p>{feedback.message}</p>
      </div>
      <div className={styles.feedbackDate}>{formattedDate}</div>
    </div>
  )
}

// Componente de Lista de Feedbacks
const FeedbackList = ({ feedbacks, filter, setFilter }) => {
  const categories = [
    { id: 'all', name: 'Todos' },
    { id: 'service', name: 'Atendimento' },
    { id: 'product', name: 'Produto' },
    { id: 'website', name: 'Site' },
    { id: 'other', name: 'Outro' }
  ]

  const filteredFeedbacks = filter === 'all' 
    ? feedbacks 
    : feedbacks.filter(feedback => feedback.category === filter)

  return (
    <section>
      <h2>Feedbacks Recentes</h2>
      
      <div className={styles.filters}>
        {categories.map(cat => (
          <button
            key={cat.id}
            className={filter === cat.id ? styles.filterBtnActive : styles.filterBtn}
            onClick={() => setFilter(cat.id)}
          >
            {cat.name}
          </button>
        ))}
      </div>
      
      <div className={styles.feedbackList}>
        {filteredFeedbacks.length === 0 ? (
          <p>Nenhum feedback encontrado para esta categoria.</p>
        ) : (
          filteredFeedbacks.map(feedback => (
            <FeedbackItem key={feedback.date} feedback={feedback} />
          ))
        )}
      </div>
    </section>
  )
}

// Componente Principal da Aplicação
function App() {
  const [feedbacks, setFeedbacks] = useState([])
  const [showThankYou, setShowThankYou] = useState(false)
  const [filter, setFilter] = useState('all')

  // Carregar feedbacks do localStorage ao inicializar
  useEffect(() => {
    const savedFeedbacks = JSON.parse(localStorage.getItem('feedbacks')) || []
    setFeedbacks(savedFeedbacks)
  }, [])

  // Salvar feedbacks no localStorage sempre que houver mudanças
  useEffect(() => {
    localStorage.setItem('feedbacks', JSON.stringify(feedbacks))
  }, [feedbacks])

  const handleSubmitFeedback = (feedbackData) => {
    const updatedFeedbacks = [...feedbacks, feedbackData]
    setFeedbacks(updatedFeedbacks)
    setShowThankYou(true)
  }

  const handleNewFeedback = () => {
    setShowThankYou(false)
  }

  return (
    <div className={styles.app}>
      <>
      <CabecalhoSou />
      </>

      <main className={`${styles.main} ${styles.container}`}>
        {!showThankYou ? (
          <>
            <div className={`${styles.card} ${styles.ratingSystem}`}>
              <h2 className={styles.ratingTitle}>Avalie nossa plataforma</h2>
              <StarRating rating={0} setRating={() => {}} interactive={false} />
            </div>
            
            <FeedbackForm onSubmit={handleSubmitFeedback} />
          </>
        ) : (
          <div className={styles.thankYouMessage}>
            <h2>Obrigado pelo seu feedback!</h2>
            <p>Sua opinião é muito valiosa para continuarmos melhorando nossos serviços.</p>
            <button className={styles.btn} onClick={handleNewFeedback}>
              Enviar novo feedback
            </button>
          </div>
        )}
        
        <FeedbackList 
          feedbacks={feedbacks} 
          filter={filter} 
          setFilter={setFilter} 
        />
      </main>
    </div>
  )
}

export default App