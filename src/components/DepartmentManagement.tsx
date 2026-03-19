import { useState } from 'react';
import './DepartmentManagement.css';

// 定义员工接口
interface Employee {
  id: number;
  name: string;
  position: string;
  email: string;
  phone: string;
  department: string;
  joinDate: string;
  status: 'active' | 'inactive';
}

// 定义部门接口
interface Department {
  id: number;
  name: string;
  manager: string;
  employeeCount: number;
}

// 模拟部门数据
const initialDepartments: Department[] = [
  { id: 1, name: '技术部', manager: '张三', employeeCount: 15 },
  { id: 2, name: '市场部', manager: '李四', employeeCount: 8 },
  { id: 3, name: '人事部', manager: '王五', employeeCount: 5 },
  { id: 4, name: '财务部', manager: '赵六', employeeCount: 6 },
  { id: 5, name: '运营部', manager: '孙七', employeeCount: 12 },
];

// 模拟员工数据
const initialEmployees: Employee[] = [
  { id: 1, name: '张三', position: '技术总监', email: 'zhangsan@company.com', phone: '13800138001', department: '技术部', joinDate: '2020-01-15', status: 'active' },
  { id: 2, name: '李四', position: '市场经理', email: 'lisi@company.com', phone: '13800138002', department: '市场部', joinDate: '2019-06-20', status: 'active' },
  { id: 3, name: '王五', position: '人事经理', email: 'wangwu@company.com', phone: '13800138003', department: '人事部', joinDate: '2021-03-10', status: 'active' },
  { id: 4, name: '赵六', position: '财务经理', email: 'zhaoliu@company.com', phone: '13800138004', department: '财务部', joinDate: '2018-11-05', status: 'active' },
  { id: 5, name: '孙七', position: '运营总监', email: 'sunqi@company.com', phone: '13800138005', department: '运营部', joinDate: '2020-08-12', status: 'active' },
  { id: 6, name: '周八', position: '前端工程师', email: 'zhouba@company.com', phone: '13800138006', department: '技术部', joinDate: '2021-05-20', status: 'active' },
  { id: 7, name: '吴九', position: '后端工程师', email: 'wujiu@company.com', phone: '13800138007', department: '技术部', joinDate: '2022-02-15', status: 'active' },
  { id: 8, name: '郑十', position: '市场专员', email: 'zhengshi@company.com', phone: '13800138008', department: '市场部', joinDate: '2022-07-01', status: 'inactive' },
];

interface DepartmentManagementProps {
  adminUsername: string;
  onLogout: () => void;
}

export default function DepartmentManagement({ adminUsername, onLogout }: DepartmentManagementProps) {
  const [departments, setDepartments] = useState<Department[]>(initialDepartments);
  const [employees, setEmployees] = useState<Employee[]>(initialEmployees);
  const [activeTab, setActiveTab] = useState<'departments' | 'employees'>('departments');
  const [selectedDepartment, setSelectedDepartment] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState<'add' | 'edit'>('add');
  const [currentItem, setCurrentItem] = useState<Employee | Department | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // 过滤员工
  const filteredEmployees = employees.filter(emp => {
    const matchesDepartment = selectedDepartment === 'all' || emp.department === selectedDepartment;
    const matchesSearch = emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         emp.position.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         emp.email.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesDepartment && matchesSearch;
  });

  // 打开添加模态框
  const openAddModal = () => {
    setModalType('add');
    setCurrentItem(null);
    setShowModal(true);
  };

  // 打开编辑模态框
  const openEditModal = (item: Employee | Department) => {
    setModalType('edit');
    setCurrentItem(item);
    setShowModal(true);
  };

  // 关闭模态框
  const closeModal = () => {
    setShowModal(false);
    setCurrentItem(null);
  };

  // 删除员工
  const deleteEmployee = (id: number) => {
    if (confirm('确定要删除该员工吗？')) {
      setEmployees(employees.filter(emp => emp.id !== id));
    }
  };

  // 删除部门
  const deleteDepartment = (id: number) => {
    if (confirm('确定要删除该部门吗？')) {
      setDepartments(departments.filter(dept => dept.id !== id));
    }
  };

  // 切换员工状态
  const toggleEmployeeStatus = (id: number) => {
    setEmployees(employees.map(emp => 
      emp.id === id ? { ...emp, status: emp.status === 'active' ? 'inactive' : 'active' } : emp
    ));
  };

  // 获取部门员工数量
  const getDepartmentEmployeeCount = (deptName: string) => {
    return employees.filter(emp => emp.department === deptName).length;
  };

  // 分页计算
  const totalPages = Math.ceil(filteredEmployees.length / itemsPerPage);
  const paginatedEmployees = filteredEmployees.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // 切换页码
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  // 当过滤条件改变时重置到第一页
  const handleFilterChange = (type: 'department' | 'search', value: string) => {
    if (type === 'department') {
      setSelectedDepartment(value);
    } else {
      setSearchTerm(value);
    }
    setCurrentPage(1);
  };

  return (
    <div className="department-management">
      <header className="header">
        <div className="header-left">
          <h1>部门人员管理系统</h1>
          <div className="admin-info">
            <span className="admin-label">当前管理员：</span>
            <span className="admin-name">{adminUsername}</span>
          </div>
        </div>
        <div className="header-right">
          <div className="header-stats">
            <div className="stat-card">
              <span className="stat-value">{departments.length}</span>
              <span className="stat-label">部门总数</span>
            </div>
            <div className="stat-card">
              <span className="stat-value">{employees.length}</span>
              <span className="stat-label">员工总数</span>
            </div>
            <div className="stat-card">
              <span className="stat-value">{employees.filter(e => e.status === 'active').length}</span>
              <span className="stat-label">在职员工</span>
            </div>
          </div>
          <button className="logout-btn" onClick={onLogout}>
            退出登录
          </button>
        </div>
      </header>

      <div className="tabs">
        <button 
          className={`tab ${activeTab === 'departments' ? 'active' : ''}`}
          onClick={() => setActiveTab('departments')}
        >
          部门管理
        </button>
        <button 
          className={`tab ${activeTab === 'employees' ? 'active' : ''}`}
          onClick={() => setActiveTab('employees')}
        >
          人员管理
        </button>
      </div>

      <div className="content">
        {activeTab === 'departments' ? (
          <div className="department-section">
            <div className="toolbar">
              <button className="btn btn-primary" onClick={openAddModal}>
                + 添加部门
              </button>
            </div>
            <div className="department-grid">
              {departments.map(dept => (
                <div key={dept.id} className="department-card">
                  <div className="department-header">
                    <h3>{dept.name}</h3>
                    <div className="department-actions">
                      <button className="btn-icon" onClick={() => openEditModal(dept)}>✏️</button>
                      <button className="btn-icon" onClick={() => deleteDepartment(dept.id)}>🗑️</button>
                    </div>
                  </div>
                  <div className="department-info">
                    <div className="info-row">
                      <span className="info-label">部门经理:</span>
                      <span className="info-value">{dept.manager}</span>
                    </div>
                    <div className="info-row">
                      <span className="info-label">员工人数:</span>
                      <span className="info-value">{getDepartmentEmployeeCount(dept.name)} 人</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="employee-section">
            <div className="toolbar">
              <div className="filter-group">
                <select 
                  value={selectedDepartment} 
                  onChange={(e) => handleFilterChange('department', e.target.value)}
                  className="select"
                >
                  <option value="all">全部部门</option>
                  {departments.map(dept => (
                    <option key={dept.id} value={dept.name}>{dept.name}</option>
                  ))}
                </select>
                <input
                  type="text"
                  placeholder="搜索姓名、职位或邮箱..."
                  value={searchTerm}
                  onChange={(e) => handleFilterChange('search', e.target.value)}
                  className="search-input"
                />
              </div>
              <button className="btn btn-primary" onClick={openAddModal}>
                + 添加员工
              </button>
            </div>
            <div className="table-container">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>姓名</th>
                    <th>职位</th>
                    <th>部门</th>
                    <th>邮箱</th>
                    <th>电话</th>
                    <th>入职日期</th>
                    <th>状态</th>
                    <th>操作</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedEmployees.map(emp => (
                    <tr key={emp.id}>
                      <td>{emp.name}</td>
                      <td>{emp.position}</td>
                      <td>{emp.department}</td>
                      <td>{emp.email}</td>
                      <td>{emp.phone}</td>
                      <td>{emp.joinDate}</td>
                      <td>
                        <span className={`status-badge ${emp.status}`}>
                          {emp.status === 'active' ? '在职' : '离职'}
                        </span>
                      </td>
                      <td>
                        <div className="action-buttons">
                          <button className="btn-icon" onClick={() => openEditModal(emp)}>✏️</button>
                          <button className="btn-icon" onClick={() => toggleEmployeeStatus(emp.id)}>
                            {emp.status === 'active' ? '🚫' : '✅'}
                          </button>
                          <button className="btn-icon" onClick={() => deleteEmployee(emp.id)}>🗑️</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* 分页控件 */}
            {totalPages > 1 && (
              <div className="pagination">
                <div className="pagination-info">
                  共 {filteredEmployees.length} 条记录，第 {currentPage}/{totalPages} 页
                </div>
                <div className="pagination-buttons">
                  <button
                    className="page-btn"
                    onClick={() => handlePageChange(1)}
                    disabled={currentPage === 1}
                  >
                    首页
                  </button>
                  <button
                    className="page-btn"
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                  >
                    上一页
                  </button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                    <button
                      key={page}
                      className={`page-btn ${currentPage === page ? 'active' : ''}`}
                      onClick={() => handlePageChange(page)}
                    >
                      {page}
                    </button>
                  ))}
                  <button
                    className="page-btn"
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                  >
                    下一页
                  </button>
                  <button
                    className="page-btn"
                    onClick={() => handlePageChange(totalPages)}
                    disabled={currentPage === totalPages}
                  >
                    末页
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {showModal && (
        <Modal 
          type={modalType}
          item={currentItem}
          departments={departments}
          onClose={closeModal}
          onSave={(data) => {
            if (activeTab === 'employees') {
              if (modalType === 'add') {
                const newEmployee: Employee = {
                  ...data as Employee,
                  id: Math.max(...employees.map(e => e.id)) + 1,
                };
                setEmployees([...employees, newEmployee]);
              } else {
                setEmployees(employees.map(emp => 
                  emp.id === (data as Employee).id ? data as Employee : emp
                ));
              }
            } else {
              if (modalType === 'add') {
                const newDepartment: Department = {
                  ...data as Department,
                  id: Math.max(...departments.map(d => d.id)) + 1,
                };
                setDepartments([...departments, newDepartment]);
              } else {
                setDepartments(departments.map(dept => 
                  dept.id === (data as Department).id ? data as Department : dept
                ));
              }
            }
            closeModal();
          }}
        />
      )}
    </div>
  );
}

// 模态框组件
interface ModalProps {
  type: 'add' | 'edit';
  item: Employee | Department | null;
  departments: Department[];
  onClose: () => void;
  onSave: (data: Employee | Department) => void;
}

function Modal({ type, item, departments, onClose, onSave }: ModalProps) {
  const isEmployee = 'email' in (item || {});
  const [formData, setFormData] = useState(() => {
    if (item) return item;
    if (isEmployee || !item) {
      return {
        id: 0,
        name: '',
        position: '',
        email: '',
        phone: '',
        department: departments[0]?.name || '',
        joinDate: new Date().toISOString().split('T')[0],
        status: 'active' as const,
      } as Employee;
    }
    return {
      id: 0,
      name: '',
      manager: '',
      employeeCount: 0,
    } as Department;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{type === 'add' ? '添加' : '编辑'}{isEmployee ? '员工' : '部门'}</h2>
          <button className="btn-close" onClick={onClose}>×</button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="form-group">
              <label>名称</label>
              <input
                type="text"
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>
            {isEmployee ? (
              <>
                <div className="form-group">
                  <label>职位</label>
                  <input
                    type="text"
                    value={(formData as Employee).position}
                    onChange={e => setFormData({ ...formData, position: e.target.value } as Employee)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>部门</label>
                  <select
                    value={(formData as Employee).department}
                    onChange={e => setFormData({ ...formData, department: e.target.value } as Employee)}
                    required
                  >
                    {departments.map(dept => (
                      <option key={dept.id} value={dept.name}>{dept.name}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>邮箱</label>
                  <input
                    type="email"
                    value={(formData as Employee).email}
                    onChange={e => setFormData({ ...formData, email: e.target.value } as Employee)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>电话</label>
                  <input
                    type="tel"
                    value={(formData as Employee).phone}
                    onChange={e => setFormData({ ...formData, phone: e.target.value } as Employee)}
                    required
                  />
                </div>
              </>
            ) : (
              <div className="form-group">
                <label>部门经理</label>
                <input
                  type="text"
                  value={(formData as Department).manager}
                  onChange={e => setFormData({ ...formData, manager: e.target.value } as Department)}
                  required
                />
              </div>
            )}
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              取消
            </button>
            <button type="submit" className="btn btn-primary">
              保存
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
