
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import OverviewIcon from "../assets/icons/overview.svg?react";
import { useEffect, useState } from "react";
import TemplateMain from "../components/templates/TemplateMain";
import AtomIcon from "../components/atoms/AtomIcon";
import {
  ArrowLeftRight,
  Wallet,
  ChartNoAxesColumnIncreasing,
  UserRound,
} from "lucide-react";

function PageDashboard({ user, onLogout, onUpdateUser }) {
  const storageKey = `transactions_${user.email}`;
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterCategory, setFilterCategory] = useState("all");

  const [profileForm, setProfileForm] = useState({
    name: user.name,
    email: user.email,
    currentPassword: "",
    newPassword: "",
  });

  const [settingsMessage, setSettingsMessage] = useState("");
  const [settingsError, setSettingsError] = useState("");

  const initialTransactions = [
    {
      id: 1,
      name: "Gaji Bulanan",
      category: "Salary",
      date: "2026-12-18",
      amount: 8500000,
      type: "income",
    },
    {
      id: 2,
      name: "Belanja Bulanan",
      category: "Shopping",
      date: "2026-12-17",
      amount: 750000,
      type: "expense",
    },
    {
      id: 3,
      name: "Internet",
      category: "Bills",
      date: "2026-12-16",
      amount: 350000,
      type: "expense",
    },
    {
      id: 4,
      name: "Freelance Project",
      category: "Income",
      date: "2026-12-15",
      amount: 2000000,
      type: "income",
    },
  ];

  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem(storageKey);
    return saved ? JSON.parse(saved) : initialTransactions;
  });

  const goalsKey = `goals_${user.email}`;
  const billsKey = `bills_${user.email}`;

  const [goals, setGoals] = useState(() => {
    return JSON.parse(localStorage.getItem(goalsKey) || "[]");
  });

  const [bills, setBills] = useState(() => {
    return JSON.parse(localStorage.getItem(billsKey) || "[]");
  });

  const [goalForm, setGoalForm] = useState({
    name: "",
    target: "",
    saved: "",
  });

  const [billForm, setBillForm] = useState({
    name: "",
    amount: "",
    dueDate: "",
  });

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(transactions));
  }, [transactions, storageKey]);

  useEffect(() => {
    localStorage.setItem(goalsKey, JSON.stringify(goals));
  }, [goals, goalsKey]);

  useEffect(() => {
    localStorage.setItem(billsKey, JSON.stringify(bills));
  }, [bills, billsKey]);

  const [activePage, setActivePage] = useState("Dashboard");
  const [selectedPeriod, setSelectedPeriod] = useState("daily");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    category: "Food",
    date: new Date().toISOString().slice(0, 10),
    amount: "",
    type: "expense",
  });

  const [error, setError] = useState("");
  const income = transactions
    .filter(item => item.type === "income")
    .reduce((total, item) => total + item.amount, 0);

  const expense = transactions
    .filter(item => item.type === "expense")
    .reduce((total, item) => total + item.amount, 0);

  // Saldo awal
  const openingBalance = 15450000;

  const balance = openingBalance + income - expense;

  const savings = balance - openingBalance;

  const formatRupiah = (value) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(value);

  const formatDate = (date) =>
    new Date(date + "T00:00:00").toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  
  
  const weeklyStats = (() => {
    const today = new Date();
    const buckets = [];

    if (selectedPeriod === "daily") {
      for (let i = 6; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(today.getDate() - i);

        buckets.push({
          label: date.toLocaleDateString("en-US", {
            weekday: "short",
          }),
          start: new Date(date.setHours(0, 0, 0, 0)),
          end: new Date(date.setHours(23, 59, 59, 999)),
        });
      }
    } else if (selectedPeriod === "weekly") {
      const currentMonday = new Date(today);
      currentMonday.setHours(0, 0, 0, 0);
      currentMonday.setDate(
        currentMonday.getDate() - ((currentMonday.getDay() + 6) % 7)
      );

      for (let i = 3; i >= 0; i--) {
        const start = new Date(currentMonday);
        start.setDate(start.getDate() - i * 7);

        const end = new Date(start);
        end.setDate(end.getDate() + 6);
        end.setHours(23, 59, 59, 999);

        buckets.push({
          label: `Week ${4 - i}`,
          start,
          end,
        });
      }
    } else {
      for (let i = 5; i >= 0; i--) {
        const start = new Date(
          today.getFullYear(),
          today.getMonth() - i,
          1
        );

        const end = new Date(
          today.getFullYear(),
          today.getMonth() - i + 1,
          0,
          23, 59, 59, 999
        );

        buckets.push({
          label: start.toLocaleDateString("en-US", {
            month: "short",
          }),
          start,
          end,
        });
      }
    }

    return buckets.map(bucket => {
      const items = transactions.filter(item => {
        const date = new Date(item.date + "T00:00:00");
        return date >= bucket.start && date <= bucket.end;
      });

      return {
        label: bucket.label,
        income: items
          .filter(item => item.type === "income")
          .reduce((sum, item) => sum + item.amount, 0),
        expense: items
          .filter(item => item.type === "expense")
          .reduce((sum, item) => sum + item.amount, 0),
      };
    });
  })();

  const maxChartValue = Math.max(
    ...weeklyStats.flatMap(day => [day.income, day.expense]),
    1
  );

  const openAddForm = () => {
    setEditingId(null);
    setError("");
    setForm({
      name: "",
      category: "Food",
      date: new Date().toISOString().slice(0, 10),
      amount: "",
      type: "expense",
    });
    setShowForm(true);
  };

  const openEditForm = (item) => {
    setEditingId(item.id);
    setError("");
    setForm({
      name: item.name,
      category: item.category,
      date: item.date,
      amount: String(item.amount),
      type: item.type,
    });
    setShowForm(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const name = form.name.trim();
    const amount = Number(form.amount);

    if (!name) {
      setError("Nama transaksi wajib diisi.");
      return;
    }

    if (
      form.amount === "" ||
      !Number.isFinite(amount) ||
      amount <= 0
    ) {
      setError("Nominal harus berupa angka lebih dari 0.");
      return;
    }

    if (!form.date || isNaN(Date.parse(form.date))) {
      setError("Tanggal transaksi wajib diisi dengan benar.");
      return;
    }

    if (!["income", "expense"].includes(form.type)) {
      setError("Jenis transaksi tidak valid.");
      return;
    }

    if (!form.category.trim()) {
      setError("Kategori transaksi wajib dipilih.");
      return;
    }

    const transactionData = {
      ...form,
      name,
      amount,
      category: form.category.trim(),
    };

    if (editingId !== null) {
      setTransactions(prev =>
        prev.map(item =>
          item.id === editingId
            ? { ...transactionData, id: editingId }
            : item
        )
      );
    } else {
      setTransactions(prev => [
        { ...transactionData, id: Date.now() },
        ...prev,
      ]);
    }

    setShowForm(false);
    setEditingId(null);
    setError("");
  };

  const handleDelete = (id) => {
    if (window.confirm("Yakin ingin menghapus transaksi ini?")) {
      setTransactions(prev => prev.filter(item => item.id !== id));
    }
  };

  const handleAddGoal = (e) => {
    e.preventDefault();

    const target = Number(goalForm.target);
    const saved = Number(goalForm.saved || 0);

    if (!goalForm.name.trim() || target <= 0 || saved < 0 || saved > target) {
      alert("Periksa nama dan nominal goal.");
      return;
    }

    setGoals(prev => [
      ...prev,
      {
        id: Date.now(),
        name: goalForm.name.trim(),
        target,
        saved,
      },
    ]);

    setGoalForm({ name: "", target: "", saved: "" });
  };

  const handleAddBill = (e) => {
    e.preventDefault();

    const amount = Number(billForm.amount);

    if (!billForm.name.trim() || amount <= 0 || !billForm.dueDate) {
      alert("Lengkapi data tagihan.");
      return;
    }

    setBills(prev => [
      ...prev,
      {
        id: Date.now(),
        name: billForm.name.trim(),
        amount,
        dueDate: billForm.dueDate,
      },
    ]);

    setBillForm({ name: "", amount: "", dueDate: "" });
  };

  const handleDeleteGoal = (id) => {
    setGoals(prev => prev.filter(item => item.id !== id));
  };

  const handleDeleteBill = (id) => {
    setBills(prev => prev.filter(item => item.id !== id));
  };

  const handleUpdateGoal = (id) => {
    const goal = goals.find(item => item.id === id);
    if (!goal) return;

    const input = window.prompt(
      `Berapa dana yang ingin ditambahkan ke ${goal.name}?`
    );

    if (input === null) return;

    const amount = Number(input);

    if (!Number.isFinite(amount) || amount <= 0) {
      alert("Masukkan nominal yang valid.");
      return;
    }

    setGoals(prev =>
      prev.map(item =>
        item.id === id
          ? {
              ...item,
              saved: Math.min(
                Number(item.target),
                Number(item.saved || 0) + amount
              ),
            }
          : item
      )
    );
  };

  const menuItems = [
    "Dashboard",
    "Transactions",
    "My Wallet",
    "Statistics",
    "Settings",
  ];

  const handleUpdateProfile = (e) => {
    e.preventDefault();

    const savedUser = JSON.parse(
      localStorage.getItem("registeredUser") || "null"
    );

    if (!savedUser) {
      setSettingsError("Data akun tidak ditemukan.");
      return;
    }

    if (!profileForm.name.trim() || !profileForm.email.trim()) {
      setSettingsError("Nama dan email wajib diisi.");
      return;
    }

    if (
      profileForm.newPassword &&
      profileForm.currentPassword !== savedUser.password
    ) {
      setSettingsError("Password saat ini salah.");
      return;
    }

    if (
      profileForm.newPassword &&
      profileForm.newPassword.length < 8
    ) {
      setSettingsError("Password baru minimal 8 karakter.");
      return;
    }

    const updatedUser = {
      ...savedUser,
      name: profileForm.name.trim(),
      email: profileForm.email.trim(),
      password: profileForm.newPassword || savedUser.password,
    };

    if (user.email !== updatedUser.email) {
      const oldKey = `transactions_${user.email}`;
      const newKey = `transactions_${updatedUser.email}`;

      if (!localStorage.getItem(newKey)) {
        const oldTransactions = localStorage.getItem(oldKey);

        if (oldTransactions) {
          localStorage.setItem(newKey, oldTransactions);
        }
      }

      localStorage.removeItem(oldKey);
    }

    onUpdateUser(updatedUser);

    setProfileForm({
      name: updatedUser.name,
      email: updatedUser.email,
      currentPassword: "",
      newPassword: "",
    });

    setSettingsError("");
    setSettingsMessage("Profil berhasil diperbarui!");
  };

  const renderTransactionList = (items) => (
    <div className="transaction-list">
      {items.length === 0 ? (
        <p className="empty-transactions">
          Belum ada transaksi.
        </p>
      ) : (
        items.map(item => (
          <div className="transaction-item" key={item.id}>
            <div className={`transaction-icon ${item.type}`}>
              {item.type === "income" ? "↗" : "↘"}
            </div>

            <div className="transaction-detail">
              <strong>{item.name}</strong>
              <small>
                {item.category} · {formatDate(item.date)}
              </small>
            </div>

            <strong className={item.type}>
              {item.type === "income" ? "+" : "-"}
              {" "}{formatRupiah(item.amount)}
            </strong>

            <div className="transaction-actions">
              <button
                type="button"
                onClick={() => openEditForm(item)}
                title="Edit"
              >
                ✎
              </button>
              <button
                type="button"
                onClick={() => handleDelete(item.id)}
                title="Hapus"
              >
                ×
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );

  const filteredTransactions = transactions.filter(item => {
    const matchName = item.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchType =
      filterType === "all" || item.type === filterType;

    const matchCategory =
      filterCategory === "all" ||
      item.category === filterCategory;

    return matchName && matchType && matchCategory;
  });

  const renderContent = () => {
    switch (activePage) {
      
      case "Transactions":
        return (
          <section className="dashboard-panel">
            <div className="panel-heading">
              <div>
                <h3>All Transactions</h3>
                <p>Manage your financial activities</p>
              </div>

              <button
                className="add-transaction-button"
                onClick={openAddForm}
              >
                + Add Transaction
              </button>
            </div>

            <div className="transaction-filters">
              <input
                type="text"
                placeholder="Search transaction..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
              />

              <select
                value={filterType}
                onChange={e => setFilterType(e.target.value)}
              >
                <option value="all">All Types</option>
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>

              <select
                value={filterCategory}
                onChange={e => setFilterCategory(e.target.value)}
              >
                <option value="all">All Categories</option>
                <option value="Salary">Salary</option>
                <option value="Food">Food</option>
                <option value="Shopping">Shopping</option>
                <option value="Bills">Bills</option>
                <option value="Transport">Transport</option>
                <option value="Entertainment">Entertainment</option>
                <option value="Health">Health</option>
                <option value="Education">Education</option>
                <option value="Freelance">Freelance</option>
                <option value="Other">Other</option>
              </select>

              <button
                type="button"
                onClick={() => {
                  setSearchTerm("");
                  setFilterType("all");
                  setFilterCategory("all");
                }}
              >
                Reset
              </button>
            </div>

            {renderTransactionList(filteredTransactions)}
          </section>
        );

      case "My Wallet":
        return (
          <>
            <section className="balance-card">
              <div>
                <p>My Total Wallet Balance</p>
                <h2>{formatRupiah(balance)}</h2>
                <span>Available balance</span>
              </div>
              <div className="balance-icon">◈</div>
            </section>

            <section className="summary-grid">
              <div className="summary-card">
                <span>Total Income</span>
                <h2>{formatRupiah(income)}</h2>
              </div>
              <div className="summary-card">
                <span>Total Expense</span>
                <h2>{formatRupiah(expense)}</h2>
              </div>
              <div className="summary-card">
                <span>Opening Balance</span>
                <h2>{formatRupiah(openingBalance)}</h2>
              </div>
            </section>
          </>
        );

      
      case "Statistics":
        return (
          <>
            <section className="summary-grid">
              <div className="summary-card">
                <span>Total Income</span>
                <h2>{formatRupiah(income)}</h2>
              </div>

              <div className="summary-card">
                <span>Total Expense</span>
                <h2>{formatRupiah(expense)}</h2>
              </div>

              <div className="summary-card">
                <span>Net Income</span>
                <h2>{formatRupiah(income - expense)}</h2>
              </div>
            </section>

            <section className="dashboard-panel">
              <h3>Financial Statistics</h3>
              <p>Income and expense overview</p>

              <div className="statistics-filter">
                <select
                  value={selectedPeriod}
                  onChange={e => setSelectedPeriod(e.target.value)}
                >
                  <option value="daily">Daily</option>
                  <option value="weekly">Weekly</option>
                  <option value="monthly">Monthly</option>
                </select>
              </div>

              <div className="chart">
                {weeklyStats.map((day, index) => (
                  <div className="chart-column" key={index}>
                    <div className="chart-bars">
                      <div
                        className="chart-bar income-bar"
                        style={{
                          height: `${(day.income / maxChartValue) * 100}%`,
                        }}
                        data-tooltip={`Income: ${formatRupiah(day.income)}`}
                      />

                      <div
                        className="chart-bar expense-bar"
                        style={{
                          height: `${(day.expense / maxChartValue) * 100}%`,
                        }}
                        data-tooltip={`Expense: ${formatRupiah(day.expense)}`}
                      />
                    </div>
                    <small>{day.label}</small>
                  </div>
                ))}
              </div>

              <div className="chart-legend">
                <span><i className="legend-income" /> Income</span>
                <span><i className="legend-expense" /> Expense</span>
              </div>
            </section>
          </>
        );
      
      case "Settings":
        return (
          <>
            <section className="dashboard-panel settings-panel">
              <h3>Account Settings</h3>
              <p>Manage your account information.</p>

              <form onSubmit={handleUpdateProfile}>
                <label>Full Name</label>
                <input
                  type="text"
                  value={profileForm.name}
                  onChange={e =>
                    setProfileForm({
                      ...profileForm,
                      name: e.target.value,
                    })
                  }
                />

                <label>Email Address</label>
                <input
                  type="email"
                  value={profileForm.email}
                  onChange={e =>
                    setProfileForm({
                      ...profileForm,
                      email: e.target.value,
                    })
                  }
                />

                <h3>Change Password</h3>

                <label>Current Password</label>
                <input
                  type="password"
                  value={profileForm.currentPassword}
                  onChange={e =>
                    setProfileForm({
                      ...profileForm,
                      currentPassword: e.target.value,
                    })
                  }
                  placeholder="Enter current password"
                />

                <label>New Password</label>
                <input
                  type="password"
                  value={profileForm.newPassword}
                  onChange={e =>
                    setProfileForm({
                      ...profileForm,
                      newPassword: e.target.value,
                    })
                  }
                  placeholder="Enter new password"
                />

                {settingsError && (
                  <p className="settings-error">{settingsError}</p>
                )}

                {settingsMessage && (
                  <p className="settings-success">{settingsMessage}</p>
                )}

                <button type="submit" className="add-transaction-button">
                  Save Changes
                </button>
              </form>
            </section>

            <section className="settings-logout">
              <button
                type="button"
                className="logout-button"
                onClick={onLogout}
              >
                ↪ Logout
              </button>
            </section>
          </>
        );

      default:
        return (
          <>
            <section className="balance-card dashboard-hero">
              <div>
                <span className="dashboard-eyebrow">YOUR TOTAL BALANCE</span>
                <h2>{formatRupiah(balance)}</h2>
                <p>Available balance in your account</p>
              </div>
              <div className="balance-icon">◈</div>
            </section>

            <section className="summary-grid">
              <div className="summary-card">
                <span>↗ Total Income</span>
                <h2>{formatRupiah(income)}</h2>
                <small>All recorded income</small>
              </div>

              <div className="summary-card">
                <span>↘ Total Expense</span>
                <h2>{formatRupiah(expense)}</h2>
                <small>All recorded expenses</small>
              </div>

              <div className="summary-card">
                <span>▣ Total Savings</span>
                <h2>{formatRupiah(savings)}</h2>
                <small>Net balance change</small>
              </div>
            </section>

            <section className="dashboard-content">
              <div className="dashboard-panel">
                <div className="panel-heading">
                  <div>
                    <h3>Financial Overview</h3>
                    <p>Your income and expense summary</p>
                  </div>
                  <span>Overview</span>
                </div>

                <div className="overview-item">
                  <div>
                    <span>Income</span>
                    <strong className="income">
                      {formatRupiah(income)}
                    </strong>
                  </div>
                  <div className="overview-track">
                    <div
                      className="overview-fill income-fill"
                      style={{
                        width: `${income + expense === 0 ? 0 : (income / (income + expense)) * 100}%`,
                      }}
                    />
                  </div>
                </div>

                <div className="overview-item">
                  <div>
                    <span>Expense</span>
                    <strong className="expense">
                      {formatRupiah(expense)}
                    </strong>
                  </div>
                  <div className="overview-track">
                    <div
                      className="overview-fill expense-fill"
                      style={{
                        width: `${income + expense === 0 ? 0 : (expense / (income + expense)) * 100}%`,
                      }}
                    />
                  </div>
                </div>

                <div className="overview-footer">
                  <span>Opening Balance</span>
                  <strong>{formatRupiah(openingBalance)}</strong>
                </div>
              </div>

              <div className="dashboard-panel">
                <div className="panel-heading">
                  <div>
                    <h3>Recent Transactions</h3>
                    <p>Your latest activities</p>
                  </div>

                  <button
                    className="view-all-button"
                    onClick={() => setActivePage("Transactions")}
                    type="button"
                  >
                    View All →
                  </button>
                </div>

                {renderTransactionList(transactions.slice(0, 4))}
              </div>
            </section>
          
            <section className="dashboard-content dashboard-extra">
              <div className="dashboard-panel">
                <div className="panel-heading">
                  <div>
                    <h3>My Goals</h3>
                    <p>Track your savings targets</p>
                  </div>
                </div>

                <form className="mini-form" onSubmit={handleAddGoal}>
                  <input
                    type="text"
                    placeholder="Goal name"
                    value={goalForm.name}
                    onChange={e => setGoalForm({ ...goalForm, name: e.target.value })}
                  />

                  <input
                    type="number"
                    min="1"
                    placeholder="Target amount (Rp)"
                    value={goalForm.target}
                    onChange={e => setGoalForm({ ...goalForm, target: e.target.value })}
                  />

                  <input
                    type="number"
                    min="0"
                    placeholder="Already saved (Rp)"
                    value={goalForm.saved}
                    onChange={e => setGoalForm({ ...goalForm, saved: e.target.value })}
                  />

                  <button type="submit" className="add-transaction-button">
                    + Add Goal
                  </button>
                </form>

                <div className="extra-list">
                  {goals.length === 0 ? (
                    <p className="empty-transactions">Belum ada goal.</p>
                  ) : (
                    goals.map(goal => {
                      const progress = Math.min((goal.saved / goal.target) * 100, 100);

                      return (
                        <div className="extra-item" key={goal.id}>
                          <div className="extra-item-heading">
                            <strong>{goal.name}</strong>
                            <button type="button" onClick={() => handleDeleteGoal(goal.id)}>×</button>
                          </div>
                          <div className="extra-meta">
                            <span>{formatRupiah(goal.saved)}</span>
                            <span>{Math.round(progress)}%</span>
                          </div>
                          <div className="overview-track">
                            <div className="overview-fill income-fill" style={{ width: `${progress}%` }} />
                          </div>
                          <small>Target: {formatRupiah(goal.target)}</small>
                          
                          <button
                            type="button"
                            className="add-transaction-button"
                            onClick={() => handleUpdateGoal(goal.id)}
                            disabled={Number(goal.saved) >= Number(goal.target)}
                          >
                            {Number(goal.saved) >= Number(goal.target) ? "Goal Completed" : "+ Add Funds"}
                          </button>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>

              <div className="dashboard-panel">
                <div className="panel-heading">
                  <div>
                    <h3>Upcoming Bills</h3>
                    <p>Keep track of your bills</p>
                  </div>
                </div>

                <form className="mini-form" onSubmit={handleAddBill}>
                  <input
                    type="text"
                    placeholder="Bill name"
                    value={billForm.name}
                    onChange={e => setBillForm({ ...billForm, name: e.target.value })}
                  />

                  <input
                    type="number"
                    min="1"
                    placeholder="Bill amount (Rp)"
                    value={billForm.amount}
                    onChange={e => setBillForm({ ...billForm, amount: e.target.value })}
                  />

                  <input
                    type="date"
                    value={billForm.dueDate}
                    onChange={e => setBillForm({ ...billForm, dueDate: e.target.value })}
                  />

                  <button type="submit" className="add-transaction-button">
                    + Add Bill
                  </button>
                </form>

                <div className="extra-list">
                  {bills.length === 0 ? (
                    <p className="empty-transactions">Belum ada tagihan.</p>
                  ) : (
                    bills
                      .slice()
                      .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
                      .map(bill => (
                        <div className="extra-item bill-item" key={bill.id}>
                          <div className="extra-item-heading">
                            <strong>{bill.name}</strong>
                            <button type="button" onClick={() => handleDeleteBill(bill.id)}>×</button>
                          </div>
                          <strong>{formatRupiah(bill.amount)}</strong>
                          <small>Due: {formatDate(bill.dueDate)}</small>
                        </div>
                      ))
                  )}
                </div>
              </div>
            </section>

            <section className="dashboard-panel dashboard-trend">
              <div className="panel-heading">
                <div>
                  <h3>Financial Trends</h3>
                  <p>Income and expense activity</p>
                </div>

                <button
                  className="view-all-button"
                  onClick={() => setActivePage("Statistics")}
                  type="button"
                >
                  View Statistics →
                </button>
              </div>

              <div className="chart">
                {weeklyStats.map((day, index) => (
                  <div className="chart-column" key={index}>
                    <div className="chart-bars">
                      <div
                        className="chart-bar income-bar"
                        style={{
                          height: `${(day.income / maxChartValue) * 100}%`,
                        }}
                        title={`Income: ${formatRupiah(day.income)}`}
                      />
                      <div
                        className="chart-bar expense-bar"
                        style={{
                          height: `${(day.expense / maxChartValue) * 100}%`,
                        }}
                        title={`Expense: ${formatRupiah(day.expense)}`}
                      />
                    </div>
                    <small>{day.label}</small>
                  </div>
                ))}
              </div>

              <div className="chart-legend">
                <span><i className="legend-income" /> Income</span>
                <span><i className="legend-expense" /> Expense</span>
              </div>
            </section>
          </>
        );
    }
  };

  return (
    <TemplateMain
      sidebar={
        <aside className="dashboard-sidebar">
          <h2 className="dashboard-logo">◈ FINEbank</h2>

          <p className="sidebar-label">MENU</p>

          {menuItems.slice(0, 4).map(item => {
            const Icon = {
              Dashboard: OverviewIcon,
              Transactions: ArrowLeftRight,
              "My Wallet": Wallet,
              Statistics: ChartNoAxesColumnIncreasing,
            }[item];

            return (
              <button
                key={item}
                className={`sidebar-link ${activePage === item ? "active" : ""}`}
                onClick={() => setActivePage(item)}
                type="button"
                aria-label={item}
                title={item}
              >
                <AtomIcon
                  icon={Icon}
                  className="sidebar-icon"
                  size={22}
                />
                <span className="sidebar-link-label">{item}</span>
              </button>
            );
          })}

          <div className="sidebar-bottom">
            <p className="sidebar-label">ACCOUNT</p>

            <button
              className={`sidebar-link ${activePage === "Settings" ? "active" : ""}`}
              onClick={() => setActivePage("Settings")}
              type="button"
              aria-label="Settings"
              title="Settings"
            >
              <AtomIcon
                icon={UserRound}
                className="sidebar-icon"
                size={22}
                strokeWidth={1.9}
              />
              <span className="sidebar-link-label">Settings</span>
            </button>
          </div>
        </aside>
      }
      header={
        <header className="dashboard-header">
          <div>
            <h1>{activePage}</h1>
            <p>Welcome back, {user.name}!</p>
          </div>

          <div className="profile-info">
            <div className="profile-avatar">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <span>{user.name}</span>
          </div>
        </header>
      }
      overlay={
        showForm && (
          <div className="transaction-modal-overlay">
            <div className="transaction-modal">
              <div className="panel-heading">
                <div>
                  <h3>{editingId ? "Edit Transaction" : "Add Transaction"}</h3>
                  <p>Enter your transaction details</p>
                </div>

                <button
                  className="modal-close"
                  onClick={() => setShowForm(false)}
                  type="button"
                >
                  ×
                </button>
              </div>

              <form onSubmit={handleSubmit}>
                <label>Transaction Type</label>
                <select
                  value={form.type}
                  onChange={e => setForm({ ...form, type: e.target.value })}
                >
                  <option value="income">Income</option>
                  <option value="expense">Expense</option>
                </select>

                <label>Transaction Name</label>
                <input
                  type="text"
                  placeholder="Example: Monthly Salary"
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                />

                <label>Category</label>
                <select
                  value={form.category}
                  onChange={e => setForm({ ...form, category: e.target.value })}
                >
                  <option value="Salary">Salary</option>
                  <option value="Food">Food</option>
                  <option value="Shopping">Shopping</option>
                  <option value="Bills">Bills</option>
                  <option value="Transport">Transport</option>
                  <option value="Entertainment">Entertainment</option>
                  <option value="Health">Health</option>
                  <option value="Education">Education</option>
                  <option value="Freelance">Freelance</option>
                  <option value="Other">Other</option>
                </select>

                <label>Amount (Rupiah)</label>
                <input
                  type="number"
                  min="1"
                  placeholder="Example: 500000"
                  value={form.amount}
                  onChange={e => setForm({ ...form, amount: e.target.value })}
                />

                <label>Date</label>
                <input
                  type="date"
                  value={form.date}
                  onChange={e => setForm({ ...form, date: e.target.value })}
                />

                {error && <p className="transaction-error">{error}</p>}

                <div className="modal-actions">
                  <button
                    type="button"
                    className="modal-cancel"
                    onClick={() => setShowForm(false)}
                  >
                    Cancel
                  </button>

                  <button type="submit" className="modal-submit">
                    {editingId ? "Save Changes" : "Save Transaction"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )
      }
    >
      {renderContent()}
    </TemplateMain>
  );
}

export default PageDashboard;
