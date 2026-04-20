import { useState, useMemo, useContext } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { TripContext } from '../context/TripContext';
import { AuthContext } from '../context/AuthContext';
import toast from 'react-hot-toast';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#ffc658'];
const MOCK_CURRENCIES = { USD: 1, EUR: 0.92, GBP: 0.79, TRY: 32.50 }; // Conversion to base USD

export default function ExpenseDashboard() {
  const { expenses, addExpense } = useContext(TripContext);
  const { role } = useContext(AuthContext);
  
  const [newExpense, setNewExpense] = useState({ title: '', amount: '', category: 'Food', currency: 'USD' });
  const [budgetLimit, setBudgetLimit] = useState(2000); // hardcoded budget for mock

  const categories = ['Accommodation', 'Transport', 'Food', 'Activities', 'Other'];

  const normalizedExpenses = useMemo(() => {
    return expenses.map(exp => ({
      ...exp,
      usdValue: (parseFloat(exp.amount) / MOCK_CURRENCIES[exp.currency || 'USD']) || 0
    }));
  }, [expenses]);

  const totalSpent = useMemo(() => {
    return normalizedExpenses.reduce((sum, item) => sum + item.usdValue, 0);
  }, [normalizedExpenses]);

  const categoryData = useMemo(() => {
    const map = {};
    normalizedExpenses.forEach(exp => {
      map[exp.category] = (map[exp.category] || 0) + exp.usdValue;
    });
    return Object.keys(map).map(category => ({
      name: category,
      value: map[category]
    }));
  }, [normalizedExpenses]);

  const handleAddExpense = async (e) => {
    e.preventDefault();
    if (!newExpense.title || !newExpense.amount) return;

    try {
      await addExpense(newExpense);
      setNewExpense({ title: '', amount: '', category: 'Food', currency: 'USD' });
      toast.success("Expense logged!");
      // Check budget limit constraint
      const simulatedTotal = totalSpent + (parseFloat(newExpense.amount) / MOCK_CURRENCIES[newExpense.currency]);
      if (simulatedTotal > budgetLimit) {
        toast.error(`Budget alert! You have exceeded the $${budgetLimit} limit.`, { duration: 5000 });
      }
    } catch (e) {
      toast.error("Failed to add expense");
    }
  };

  const isEditor = role === 'Trip Planner' || role === 'Admin' || role === 'Traveler';

  return (
    <div className="expense-dashboard">
      <div className="expense-header">
        <h2>Expense Analytics</h2>
        <div className="budget-summary">
          <p>Total Spent: <strong>${totalSpent.toFixed(2)} USD</strong></p>
          <p>Budget Limit: <strong>${budgetLimit} USD</strong></p>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${Math.min((totalSpent / budgetLimit) * 100, 100)}%`, backgroundColor: totalSpent > budgetLimit ? '#e74c3c' : '#3498db' }}></div>
          </div>
        </div>
      </div>

      <div className="charts-container">
        <div className="chart-box">
          <h3>Spending by Category</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={categoryData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => `$${value.toFixed(2)}`} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        
        <div className="chart-box">
          <h3>Category Bar Chart</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={categoryData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip formatter={(value) => `$${value.toFixed(2)}`} />
              <Bar dataKey="value" fill="#8884d8">
                {categoryData.map((entry, index) => (
                   <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {isEditor && (
        <div className="add-expense-section">
          <h3>Log New Expense</h3>
          <form className="add-item-form" onSubmit={handleAddExpense}>
            <div className="form-row">
              <input 
                className="input-field" 
                type="text" 
                placeholder="Expense Title" 
                required 
                value={newExpense.title} 
                onChange={e => {
                  e.target.setCustomValidity("");
                  setNewExpense({...newExpense, title: e.target.value});
                }}
                onInvalid={(e) => e.target.setCustomValidity("Please fill out this field.")}
              />
              <input 
                className="input-field" 
                type="number" 
                placeholder="Amount" 
                required 
                value={newExpense.amount} 
                onChange={e => {
                  e.target.setCustomValidity("");
                  setNewExpense({...newExpense, amount: e.target.value});
                }}
                onInvalid={(e) => e.target.setCustomValidity("Please fill out this field.")}
              />
            </div>
            <div className="form-row">
              <select className="input-field" value={newExpense.category} onChange={e => setNewExpense({...newExpense, category: e.target.value})}>
                {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
              <select className="input-field" value={newExpense.currency} onChange={e => setNewExpense({...newExpense, currency: e.target.value})}>
                {Object.keys(MOCK_CURRENCIES).map(curr => <option key={curr} value={curr}>{curr}</option>)}
              </select>
            </div>
            <button className="btn btn-primary" type="submit">Add Expense</button>
          </form>
        </div>
      )}
    </div>
  );
}
