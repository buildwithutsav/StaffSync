import { useEffect, useState } from 'react'
import {
  GraduationCap,
  CalendarDays,
  Clock,
  Users,
  RefreshCw,
  CheckCircle2,
  ArrowRight,
  Plus,
  X,
  UserPlus,
} from 'lucide-react'
import API from '../services/api'
import { useAuth } from '../context/AuthContext'

const formatDate = (date) => {
  if (!date) return 'Date not specified'

  const parsedDate = new Date(date)

  if (Number.isNaN(parsedDate.getTime())) return 'Date not specified'

  return parsedDate.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

const Trainings = () => {
  const { user } = useAuth()
  const canManage = ['HR', 'Manager'].includes(user?.role)

  const [trainings, setTrainings] = useState([])
  const [employees, setEmployees] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [registeringId, setRegisteringId] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [saving, setSaving] = useState(false)
  const [assigningId, setAssigningId] = useState('')
  const [selectedEmployees, setSelectedEmployees] = useState({})
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    trainer: '',
    date: '',
    duration: '',
  })

  const currentUserId = user?._id || user?.id

  const fetchTrainings = async () => {
    try {
      setError('')
      const response = await API.get('/trainings')
      setTrainings(response.data.trainings || [])
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to load training programs.')
    } finally {
      setLoading(false)
    }
  }

  const fetchEmployees = async () => {
    try {
      const response = await API.get('/employees')
      setEmployees(response.data.employees || [])
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to load employees for assignment.')
    }
  }

  useEffect(() => {
    fetchTrainings()

    if (canManage) {
      fetchEmployees()
    }
  }, [canManage])

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      trainer: '',
      date: '',
      duration: '',
    })
    setShowForm(false)
  }

  const createTraining = async (event) => {
    event.preventDefault()
    setError('')
    setMessage('')

    try {
      setSaving(true)
      await API.post('/trainings', formData)
      setMessage('Training program created successfully.')
      resetForm()
      await fetchTrainings()
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to create training program.')
    } finally {
      setSaving(false)
    }
  }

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

  const assignEmployee = async (trainingId) => {
    const employeeId = selectedEmployees[trainingId]

    if (!employeeId) {
      setError('Please select an employee before assigning training.')
      return
    }

    setError('')
    setMessage('')
    setAssigningId(trainingId)

    try {
      await API.post(`/trainings/${trainingId}/assign`, { employeeId })
      setMessage('Employee assigned to training successfully.')
      setSelectedEmployees((previous) => ({
        ...previous,
        [trainingId]: '',
      }))
      await fetchTrainings()
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to assign employee.')
    } finally {
      setAssigningId('')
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
          <h1>{canManage ? 'Training Management' : 'Training Programs'}</h1>
          <p>
            {canManage
              ? 'Create learning programs and assign employees to develop their skills.'
              : 'Build new skills and grow your professional knowledge.'}
          </p>
        </div>

        <div className="training-heading-actions">
          {canManage && (
            <button
              className="training-create-button"
              onClick={() => setShowForm((previous) => !previous)}
            >
              {showForm ? <X size={17} /> : <Plus size={17} />}
              {showForm ? 'Close' : 'Create Training'}
            </button>
          )}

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
      </div>

      {showForm && canManage && (
        <section className="training-create-card">
          <h2>Create a training program</h2>
          <p>Add the program details for your employees.</p>

          <form onSubmit={createTraining}>
            <div className="training-form-grid">
              <label>
                Program title *
                <input
                  value={formData.title}
                  onChange={(event) => setFormData({
                    ...formData,
                    title: event.target.value,
                  })}
                  placeholder="e.g. Workplace Communication"
                  required
                />
              </label>

              <label>
                Trainer *
                <input
                  value={formData.trainer}
                  onChange={(event) => setFormData({
                    ...formData,
                    trainer: event.target.value,
                  })}
                  placeholder="Trainer name"
                  required
                />
              </label>

              <label>
                Training date *
                <input
                  type="date"
                  value={formData.date}
                  onChange={(event) => setFormData({
                    ...formData,
                    date: event.target.value,
                  })}
                  required
                />
              </label>

              <label>
                Duration
                <input
                  value={formData.duration}
                  onChange={(event) => setFormData({
                    ...formData,
                    duration: event.target.value,
                  })}
                  placeholder="e.g. 2 hours"
                />
              </label>
            </div>

            <label>
              Description
              <textarea
                value={formData.description}
                onChange={(event) => setFormData({
                  ...formData,
                  description: event.target.value,
                })}
                placeholder="Describe the training program..."
                rows={4}
              />
            </label>

            <div className="training-form-actions">
              <button
                type="button"
                className="training-cancel-button"
                onClick={resetForm}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="training-create-button"
                disabled={saving}
              >
                <Plus size={16} />
                {saving ? 'Creating...' : 'Create Program'}
              </button>
            </div>
          </form>
        </section>
      )}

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
          <h2>{canManage ? 'Manage programs' : 'Explore programs'}</h2>
          <p>
            {canManage
              ? 'Review programs and assign employees.'
              : 'Choose a program and reserve your place.'}
          </p>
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

            const assignedEmployeeIds = training.participants?.map((participant) =>
              String(typeof participant === 'object' ? participant._id : participant)
            ) || []

            const availableEmployees = employees.filter((employee) => {
              const linkedUserId = employee.user?._id || employee.user
              return linkedUserId && !assignedEmployeeIds.includes(String(linkedUserId))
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
                    <span>{training.participants?.length || 0} registered</span>
                  </div>
                </div>

                <div className="training-card-footer">
                  <div className="training-trainer">
                    <span>TRAINER</span>
                    <strong>{training.trainer || 'HR Department'}</strong>
                  </div>

                  {!canManage && (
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
                  )}
                </div>

                {canManage && (
                  <div className="training-assignment-panel">
                    <label>
                      Assign an employee
                      <select
                        value={selectedEmployees[training._id] || ''}
                        onChange={(event) => setSelectedEmployees((previous) => ({
                          ...previous,
                          [training._id]: event.target.value,
                        }))}
                      >
                        <option value="">Select employee</option>
                        {availableEmployees.map((employee) => {
                          const linkedUserId = employee.user?._id || employee.user
                          return (
                            <option key={employee._id} value={linkedUserId}>
                              {employee.name} — {employee.email}
                            </option>
                          )
                        })}
                      </select>
                    </label>

                    <button
                      type="button"
                      className="training-assign-button"
                      onClick={() => assignEmployee(training._id)}
                      disabled={
                        !selectedEmployees[training._id] ||
                        assigningId === training._id
                      }
                    >
                      <UserPlus size={15} />
                      {assigningId === training._id ? 'Assigning...' : 'Assign Employee'}
                    </button>
                  </div>
                )}
              </article>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default Trainings
