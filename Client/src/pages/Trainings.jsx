import { useEffect, useState } from 'react'
import {
  GraduationCap,
  CalendarDays,
  Clock,
  Users,
  RefreshCw,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react'
import API from '../services/api'

const formatDate = (date) => {
  if (!date) return 'Date not specified'

  const parsedDate = new Date(date)

  if (Number.isNaN(parsedDate.getTime())) return 'Date not specified'

  return parsedDate.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

const Trainings = () => {
  const [trainings, setTrainings] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [registeringId, setRegisteringId] = useState('')

  const currentUser = JSON.parse(localStorage.getItem('user') || '{}')
  const currentUserId = currentUser._id || currentUser.id

  const fetchTrainings = async () => {
    setError('')

    try {
      const response = await API.get('/trainings')
      setTrainings(response.data.trainings || [])
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to load training programs.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchTrainings()
  }, [])

  const registerForTraining = async (trainingId) => {
    setError('')
    setMessage('')
    setRegisteringId(trainingId)

    try {
      await API.post(`/trainings/${trainingId}/register`)
      setMessage('You have successfully registered for the training.')
      await fetchTrainings()
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to register for training.')
    } finally {
      setRegisteringId('')
    }
  }

  const registeredCount = trainings.filter((training) =>
    training.participants?.some((participant) => {
      const participantId =
        typeof participant === 'object' ? participant._id : participant

      return String(participantId) === String(currentUserId)
    })
  ).length

  return (
    <div className="content-page training-page">
      <div className="training-page-heading">
        <div>
          <span className="section-eyebrow">LEARNING & DEVELOPMENT</span>
          <h1>Training Programs</h1>
          <p>Build new skills and grow your professional knowledge.</p>
        </div>

        <button
          className="training-refresh"
          onClick={fetchTrainings}
          disabled={loading}
          aria-label="Refresh training programs"
        >
          <RefreshCw size={17} />
          Refresh
        </button>
      </div>

      <section className="training-overview">
        <div className="training-overview-icon">
          <GraduationCap size={28} />
        </div>
        <div>
          <span>AVAILABLE PROGRAMS</span>
          <strong>{trainings.length}</strong>
        </div>
        <div className="training-overview-divider" />
        <div>
          <span>MY REGISTRATIONS</span>
          <strong>{registeredCount}</strong>
        </div>
      </section>

      {message && (
        <div className="training-alert training-alert-success">
          <CheckCircle2 size={18} />
          {message}
        </div>
      )}

      {error && (
        <div className="training-alert training-alert-error">
          {error}
        </div>
      )}

      <div className="training-section-heading">
        <div>
          <h2>Explore programs</h2>
          <p>Choose a program and reserve your place.</p>
        </div>
        <span>{trainings.length} programs</span>
      </div>

      {loading ? (
        <div className="training-empty">
          <GraduationCap size={32} />
          <p>Loading training programs...</p>
        </div>
      ) : trainings.length === 0 ? (
        <div className="training-empty">
          <GraduationCap size={36} />
          <h3>No training programs yet</h3>
          <p>New learning opportunities will appear here.</p>
        </div>
      ) : (
        <div className="training-grid">
          {trainings.map((training) => {
            const isRegistered = training.participants?.some((participant) => {
              const participantId =
                typeof participant === 'object' ? participant._id : participant

              return String(participantId) === String(currentUserId)
            })

            return (
              <article className="training-program-card" key={training._id}>
                <div className="training-card-top">
                  <div className="training-card-icon">
                    <GraduationCap size={24} />
                  </div>
                  <span className="training-category">LEARNING PROGRAM</span>
                </div>

                <h3>{training.title}</h3>
                <p className="training-description">
                  {training.description || 'Details for this training program will be available soon.'}
                </p>

                <div className="training-card-details">
                  <div>
                    <CalendarDays size={17} />
                    <span>{formatDate(training.date)}</span>
                  </div>
                  <div>
                    <Clock size={17} />
                    <span>{training.duration || 'Duration not specified'}</span>
                  </div>
                  <div>
                    <Users size={17} />
                    <span>
                      {training.participants?.length || 0} registered
                    </span>
                  </div>
                </div>

                <div className="training-card-footer">
                  <div className="training-trainer">
                    <span>TRAINER</span>
                    <strong>{training.trainer || 'HR Department'}</strong>
                  </div>

                  <button
                    className={`training-register-button ${isRegistered ? 'registered' : ''}`}
                    onClick={() => registerForTraining(training._id)}
                    disabled={isRegistered || registeringId === training._id}
                  >
                    {registeringId === training._id
                      ? 'Registering...'
                      : isRegistered
                        ? 'Registered'
                        : 'Register'}
                    {isRegistered ? (
                      <CheckCircle2 size={16} />
                    ) : (
                      <ArrowRight size={16} />
                    )}
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default Trainings
