import { useEffect, useState } from 'react'
import { Megaphone, CalendarDays, Bell, RefreshCw } from 'lucide-react'
import API from '../services/api'

const Announcements = () => {
  const [announcements, setAnnouncements] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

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
        <div className="announcement-header-icon">
          <Megaphone size={25} />
        </div>
      </header>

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
            <article className="announcement-card redesigned-announcement-card" key={announcement._id}>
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
            </article>
          ))}
        </div>
      )}
    </div>
  )
}

export default Announcements
