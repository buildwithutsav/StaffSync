import { useEffect, useState } from 'react'
import {
  Megaphone,
  CalendarDays,
  Bell,
  RefreshCw,
  Plus,
  Pencil,
  Trash2,
  X,
  Save
} from 'lucide-react'
import API from '../services/api'
import { useAuth } from '../context/AuthContext'

const Announcements = () => {
  const { user } = useAuth()
  const isHR = user?.role === 'HR'

  const [announcements, setAnnouncements] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [saving, setSaving] = useState(false)
  const [formError, setFormError] = useState('')
  const [formData, setFormData] = useState({
    title: '',
    message: ''
  })

  const fetchAnnouncements = async () => {
    try {
      setLoading(true)
      setError('')
      const response = await API.get('/announcements')
      setAnnouncements(response.data.announcements || [])
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to load announcements.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchAnnouncements()
  }, [])

  const resetForm = () => {
    setFormData({ title: '', message: '' })
    setEditingId(null)
    setFormError('')
    setShowForm(false)
  }

  const openAddForm = () => {
    resetForm()
    setShowForm(true)
  }

  const openEditForm = (announcement) => {
    setFormData({
      title: announcement.title || '',
      message: announcement.message || ''
    })
    setEditingId(announcement._id)
    setFormError('')
    setShowForm(true)
  }

  const handleFormChange = (event) => {
    const { name, value } = event.target
    setFormData((previous) => ({
      ...previous,
      [name]: value
    }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    try {
      setSaving(true)
      setFormError('')

      if (editingId) {
        await API.put(`/announcements/${editingId}`, formData)
      } else {
        await API.post('/announcements', formData)
      }

      resetForm()
      await fetchAnnouncements()
    } catch (err) {
      setFormError(
        err.response?.data?.message || 'Unable to save announcement.'
      )
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (announcement) => {
    const confirmed = window.confirm(
      `Delete the announcement "${announcement.title}"?`
    )

    if (!confirmed) return

    try {
      setError('')
      await API.delete(`/announcements/${announcement._id}`)
      await fetchAnnouncements()
    } catch (err) {
      setError(
        err.response?.data?.message || 'Unable to delete announcement.'
      )
    }
  }

  const formatDate = (value) =>
    new Date(value).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    })

  return (
    <div className="content-page">
      <header className="page-header">
        <div>
          <span className="section-eyebrow">COMPANY COMMUNICATION</span>
          <h1>Announcements</h1>
          <p>Important updates and news from your organisation.</p>
        </div>

        <div className="announcement-header-actions">
          {isHR && (
            <button
              onClick={openAddForm}
              className="announcement-add-button"
            >
              <Plus size={17} />
              New Announcement
            </button>
          )}

          <div className="announcement-header-icon">
            <Megaphone size={25} />
          </div>
        </div>
      </header>

      {showForm && isHR && (
        <section className="announcement-form-card">
          <div className="announcement-form-heading">
            <div>
              <h2>{editingId ? 'Edit Announcement' : 'Create Announcement'}</h2>
              <p>Share an important update with your organisation.</p>
            </div>

            <button
              type="button"
              className="announcement-close-button"
              onClick={resetForm}
            >
              <X size={19} />
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <label>
              Announcement Title *
              <input
                name="title"
                value={formData.title}
                onChange={handleFormChange}
                placeholder="Enter announcement title"
                required
              />
            </label>

            <label>
              Announcement Message *
              <textarea
                name="message"
                value={formData.message}
                onChange={handleFormChange}
                placeholder="Write your announcement..."
                rows={5}
                required
              />
            </label>

            {formError && (
              <p className="announcement-form-error">{formError}</p>
            )}

            <div className="announcement-form-actions">
              <button
                type="button"
                className="announcement-cancel-button"
                onClick={resetForm}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="announcement-save-button"
                disabled={saving}
              >
                <Save size={16} />
                {saving
                  ? 'Saving...'
                  : editingId
                    ? 'Update Announcement'
                    : 'Publish Announcement'}
              </button>
            </div>
          </form>
        </section>
      )}

      <div className="announcement-intro">
        <div className="announcement-intro-icon">
          <Bell size={23} />
        </div>
        <div>
          <span>STAFFSYNC NOTICE BOARD</span>
          <h2>Stay in the loop.</h2>
          <p>Read the latest updates, notices and messages shared with your team.</p>
        </div>
        <div className="announcement-total">
          <strong>{announcements.length}</strong>
          <span>Published notices</span>
        </div>
      </div>

      <div className="announcement-section-heading">
        <div>
          <h2>Latest announcements</h2>
          <p>Updates shared by your organisation.</p>
        </div>

        <button
          className="announcement-refresh"
          onClick={fetchAnnouncements}
          disabled={loading}
        >
          <RefreshCw size={15} />
          Refresh
        </button>
      </div>

      {loading ? (
        <div className="announcement-empty">Loading announcements...</div>
      ) : error ? (
        <div className="announcement-empty announcement-error">{error}</div>
      ) : announcements.length === 0 ? (
        <div className="announcement-empty">
          <Megaphone size={32} />
          <strong>No announcements yet</strong>
          <span>New company updates will appear here.</span>
        </div>
      ) : (
        <div className="announcement-list redesigned-announcement-list">
          {announcements.map((announcement) => (
            <article
              className="announcement-card redesigned-announcement-card"
              key={announcement._id}
            >
              <div className="announcement-card-top">
                <div className="announcement-card-icon">
                  <Megaphone size={19} />
                </div>
                <span className="announcement-label">COMPANY UPDATE</span>
                <time>{formatDate(announcement.createdAt)}</time>
              </div>

              <h2>{announcement.title}</h2>
              <p className="announcement-message">{announcement.message}</p>

              <div className="announcement-card-footer">
                <div className="announcement-author">
                  <div className="announcement-author-avatar">
                    {(announcement.createdBy?.name || 'HR').charAt(0).toUpperCase()}
                  </div>
                  <span>
                    <small>Published by</small>
                    <strong>{announcement.createdBy?.name || 'StaffSync Team'}</strong>
                  </span>
                </div>

                <div className="announcement-date">
                  <CalendarDays size={14} />
                  {formatDate(announcement.createdAt)}
                </div>
              </div>

              {isHR && (
                <div className="announcement-row-actions">
                  <button
                    type="button"
                    className="announcement-edit-button"
                    onClick={() => openEditForm(announcement)}
                  >
                    <Pencil size={15} />
                    Edit
                  </button>

                  <button
                    type="button"
                    className="announcement-delete-button"
                    onClick={() => handleDelete(announcement)}
                  >
                    <Trash2 size={15} />
                    Delete
                  </button>
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  )
}

export default Announcements
