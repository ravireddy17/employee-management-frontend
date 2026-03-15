import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {

  const [employees, setEmployees] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    department: "",
    phone: ""
  });

  // Fetch employees
  const fetchEmployees = () => {
    axios.get("http://localhost:8080/api/employees")
      .then(response => {
        setEmployees(response.data);
      })
      .catch(error => {
        toast.error("Something went wrong!");
      });
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  // Handle input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingId) {
      axios.put(`http://localhost:8080/api/employees/${editingId}`, formData)
        .then(() => {
          //toast.success("Employee added successfully!");
          toast.info("Employee updated successfully!");
          fetchEmployees();
          setEditingId(null);
          setFormData({
            name: "",
            email: "",
            department: "",
            phone: ""
          });
        })
        .catch(error => {
          toast.error("Something went wrong!");
        });
    } else {
      axios.post("http://localhost:8080/api/employees", formData)
        .then(() => {
          fetchEmployees();
          setFormData({
            name: "",
            email: "",
            department: "",
            phone: ""
          });
        })
        .catch(error => {
          toast.error("Something went wrong!");
        });
    }
  };

  const handleDelete = (id) => {
    axios.delete(`http://localhost:8080/api/employees/${id}`)
      .then(() => {
        toast.error("Employee deleted successfully!");
        fetchEmployees();
      })
      .catch(error => {
        toast.error("Something went wrong!");
      });
  };

  const filteredEmployees = employees.filter(emp => {
  if (!searchTerm) return true;

  return (
    emp.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );
});

  return (
    <>
      {/* Navbar */}
      <nav className="navbar navbar-dark px-4 shadow-sm" style={{ backgroundColor: "#1e293b" }}>
        <span className="navbar-brand fw-bold text-white">
          Employee Management Dashboard
        </span>
      </nav>

      <div className="container mt-5">
        <h2 className="text-center mb-4">Employee Management System</h2>

        {/* Form Card */}
        <div className="card p-4 mb-4 shadow-sm">
          <form onSubmit={handleSubmit}>
            <div className="row g-3">

              <div className="col-md-3">
                <input
                  type="text"
                  name="name"
                  className="form-control"
                  placeholder="Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-3">
                <input
                  type="email"
                  name="email"
                  className="form-control"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-2">
                <input
                  type="text"
                  name="department"
                  className="form-control"
                  placeholder="Department"
                  value={formData.department}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-2">
                <input
                  type="text"
                  name="phone"
                  className="form-control"
                  placeholder="Phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-2">
                <button type="submit" className="btn btn-primary w-100">
                  {editingId ? "Update" : "Add"}
                </button>
              </div>

            </div>
          </form>
        </div>

        <div className="card p-3 mb-3 shadow-sm">
          <input
            type="text"
            className="form-control"
            placeholder="Search by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Table */}
        <div className="card p-3 shadow-sm">
          <table className="table table-striped table-bordered">
            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Department</th>
                <th>Phone</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredEmployees.map(emp => (
                <tr key={emp.id}>
                  <td>{emp.id}</td>
                  <td>{emp.name}</td>
                  <td>{emp.email}</td>
                  <td>{emp.department}</td>
                  <td>{emp.phone}</td>
                  <td>
                    <button
                      className="btn btn-warning btn-sm me-2"
                      onClick={() => {
                        setEditingId(emp.id);
                        setFormData({
                          name: emp.name,
                          email: emp.email,
                          department: emp.department,
                          phone: emp.phone
                        });
                      }}
                    >
                      Edit
                    </button>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(emp.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>
      </div>
      <ToastContainer position="top-right" autoClose={2000} />
    </>
  );
}

export default App;