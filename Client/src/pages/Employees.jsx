import { useEffect, useMemo, useState } from 'react'
import { Users, RefreshCw, Search, Building2, Mail } from 'lucide-react'
import API from '../services/api'

const Employees = () => {
  const [employees, setEmployees] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [department, setDepartment] = useState('All Departments')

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

        <button onClick={fetchEmployees} className="refresh-button" disabled={loading}>
          <RefreshCw size={17} className={loading ? 'spin' : ''} />
          Refresh
        </button>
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
