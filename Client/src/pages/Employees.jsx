import { useEffect, useMemo, useState } from 'react'
import { Users, RefreshCw, Search, Building2, Mail, Plus, Pencil, Trash2, X, Save } from 'lucide-react'
import API from '../services/api'
import { useAuth } from '../context/AuthContext'

const Employees = () => {
  const { user } = useAuth()
  const isHR = user?.role === 'HR'
  const [employees, setEmployees] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [department, setDepartment] = useState('All Departments')
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [saving, setSaving] = useState(false)
  const [formError, setFormError] = useState('')
  const [formData, setFormData] = useState({
    employeeId: '',
    firstName: '',
    lastName: '',
    name: '',
    email: '',
    department: '',
    designation: '',
    joiningDate: '',
    salary: ''
  })

  const fetchEmployees = async () => {
    try {
      setLoading(true)
      setError('')
      const response = await API.get('/employees')
      setEmployees(response.data.employees || [])
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to load employees.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchEmployees()
  }, [])

  const resetForm = () => {
    setFormData({
      employeeId: '',
      firstName: '',
      lastName: '',
      name: '',
      email: '',
      department: '',
      designation: '',
      joiningDate: '',
      salary: ''
    })
    setEditingId(null)
    setFormError('')
    setShowForm(false)
  }

  const openAddForm = () => {
    resetForm()
    setShowForm(true)
  }

  const openEditForm = (employee) => {
    setFormData({
      employeeId: employee.employeeId || '',
      firstName: employee.firstName || '',
      lastName: employee.lastName || '',
      name: employee.name || '',
      email: employee.email || '',
      department: employee.department || '',
      designation: employee.designation || '',
      joiningDate: employee.joiningDate
        ? employee.joiningDate.slice(0, 10)
        : '',
      salary: employee.salary ?? ''
    })
    setEditingId(employee._id)
    setFormError('')
    setShowForm(true)
  }

  const handleFormChange = (event) => {
    const { name, value } = event.target
    setFormData((previous) => ({ ...previous, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    try {
      setSaving(true)
      setFormError('')

      const payload = {
        ...formData,
        salary: formData.salary === '' ? undefined : Number(formData.salary)
      }

      if (editingId) {
        await API.put(`/employees/${editingId}`, payload)
      } else {
        await API.post('/employees', payload)
      }

      resetForm()
      await fetchEmployees()
    } catch (err) {
      setFormError(
        err.response?.data?.message || 'Unable to save employee details.'
      )
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (employee) => {
    const confirmed = window.confirm(
      `Delete the employee record for ${employee.name}?`
    )
    if (!confirmed) return

    try {
      setError('')
      await API.delete(`/employees/${employee._id}`)
      await fetchEmployees()
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to delete employee.')
    }
  }

  const departments = useMemo(
    () => ['All Departments', ...new Set(
      employees.map((employee) => employee.department).filter(Boolean)
    )],
    [employees]
  )

  const filteredEmployees = useMemo(() => {
    const term = search.toLowerCase().trim()

    return employees.filter((employee) => {
      const matchesSearch = [
        employee.name,
        employee.employeeId,
        employee.email,
        employee.department,
        employee.designation,
      ].some((value) => value?.toLowerCase().includes(term))

      const matchesDepartment =
        department === 'All Departments' ||
        employee.department === department

      return matchesSearch && matchesDepartment
    })
  }, [employees, search, department])

  const getInitials = (name = 'Employee') =>
    name.split(' ').map((part) => part[0]).join('').slice(0, 2).toUpperCase()

  return (
    <div className="content-page">
      <header className="page-header">
        <div>
          <span className="section-eyebrow">PEOPLE MANAGEMENT</span>
          <h1>Employees</h1>
          <p>Manage your workforce and employee information.</p>
        </div>

        <div className="employee-header-actions">
          {isHR && (
            <button onClick={openAddForm} className="employee-add-button">
              <Plus size={17} />
              Add Employee
            </button>
          )}

          <button onClick={fetchEmployees} className="refresh-button" disabled={loading}>
            <RefreshCw size={17} className={loading ? 'spin' : ''} />
            Refresh
          </button>
        </div>
      </header>

      <div className="employee-overview">
        <div className="employee-overview-icon">
          <Users size={23} />
        </div>
        <div>
          <span>Total employees</span>
          <strong>{employees.length}</strong>
          <small>Registered employee records</small>
        </div>
      </div>

      {showForm && isHR && (
        <section className="employee-form-card">
          <div className="employee-form-heading">
            <div>
              <h2>{editingId ? 'Edit Employee' : 'Add New Employee'}</h2>
              <p>
                {editingId
                  ? 'Update the employee information below.'
                  : 'Create an employee profile and login account.'}
              </p>
            </div>
            <button type="button" className="employee-close-button" onClick={resetForm}>
              <X size={19} />
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="employee-form-grid">
              <label>
                Employee ID *
                <input name="employeeId" value={formData.employeeId}
                  onChange={handleFormChange} required />
              </label>

              <label>
                First Name
                <input name="firstName" value={formData.firstName}
                  onChange={handleFormChange} />
              </label>

              <label>
                Last Name
                <input name="lastName" value={formData.lastName}
                  onChange={handleFormChange} />
              </label>

              <label>
                Full Name *
                <input name="name" value={formData.name}
                  onChange={handleFormChange} required />
              </label>

              <label>
                Email Address *
                <input type="email" name="email" value={formData.email}
                  onChange={handleFormChange} required />
              </label>

              <label>
                Department *
                <input name="department" value={formData.department}
                  onChange={handleFormChange} required />
              </label>

              <label>
                Designation
                <input name="designation" value={formData.designation}
                  onChange={handleFormChange} />
              </label>

              <label>
                Joining Date
                <input type="date" name="joiningDate" value={formData.joiningDate}
                  onChange={handleFormChange} />
              </label>

              <label>
                Salary
                <input type="number" name="salary" min="0" value={formData.salary}
                  onChange={handleFormChange} />
              </label>
            </div>

            {formError && (
              <p className="employee-form-error">{formError}</p>
            )}

            <div className="employee-form-actions">
              <button type="button" className="employee-cancel-button"
                onClick={resetForm}>
                Cancel
              </button>
              <button type="submit" className="employee-save-button"
                disabled={saving}>
                <Save size={16} />
                {saving ? 'Saving...' : editingId ? 'Update Employee' : 'Create Employee'}
              </button>
            </div>
          </form>
        </section>
      )}

      <section className="employee-directory">
        <div className="directory-heading">
          <div>
            <h2>Employee directory</h2>
            <p>Browse and search employee records.</p>
          </div>
          <span className="directory-count">
            {filteredEmployees.length} of {employees.length}
          </span>
        </div>

        <div className="employee-filters">
          <div className="employee-search">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search name, ID, email or department..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <select
            value={department}
            onChange={(event) => setDepartment(event.target.value)}
          >
            {departments.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
        </div>

        {loading ? (
          <div className="employee-empty">Loading employee records...</div>
        ) : error ? (
          <div className="employee-empty error-message">{error}</div>
        ) : filteredEmployees.length === 0 ? (
          <div className="employee-empty">
            <Users size={30} />
            <strong>No employees found</strong>
            <span>Try changing your search or department filter.</span>
          </div>
        ) : (
          <div className="employee-table-wrapper">
            <table className="employee-table">
              <thead>
                <tr>
                  <th>EMPLOYEE</th>
                  <th>EMPLOYEE ID</th>
                  <th>DEPARTMENT</th>
                  <th>DESIGNATION</th>
                  <th>EMAIL ADDRESS</th>
                  {isHR && <th>ACTIONS</th>}
                </tr>
              </thead>
              <tbody>
                {filteredEmployees.map((employee) => (
                  <tr key={employee._id}>
                    <td>
                      <div className="employee-name-cell">
                        <div className="employee-avatar">
                          {getInitials(employee.name)}
                        </div>
                        <strong>{employee.name}</strong>
                      </div>
                    </td>
                    <td>
                      <span className="employee-id">{employee.employeeId}</span>
                    </td>
                    <td>
                      <span className="department-cell">
                        <Building2 size={15} />
                        {employee.department}
                      </span>
                    </td>
                    <td>{employee.designation || '—'}</td>
                    <td>
                      <span className="employee-email">
                        <Mail size={14} />
                        {employee.email}
                      </span>
                    </td>
                    {isHR && (
                      <td>
                        <div className="employee-row-actions">
                          <button
                            type="button"
                            className="employee-edit-button"
                            onClick={() => openEditForm(employee)}
                            title="Edit employee"
                          >
                            <Pencil size={15} />
                            Edit
                          </button>
                          <button
                            type="button"
                            className="employee-delete-button"
                            onClick={() => handleDelete(employee)}
                            title="Delete employee"
                          >
                            <Trash2 size={15} />
                            Delete
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  )
}

export default Employees
