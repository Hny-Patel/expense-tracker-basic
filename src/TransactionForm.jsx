import { useState } from 'react'
import { CATEGORIES } from './constants/categories'

function TransactionForm({ onAdd }) {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense");
  const [category, setCategory] = useState("food");
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!description.trim()) newErrors.description = "Description is required.";
    if (!amount) newErrors.amount = "Amount is required.";
    else if (parseFloat(amount) <= 0) newErrors.amount = "Amount must be greater than zero.";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onAdd({
      id: Date.now(),
      description: description.trim(),
      amount: parseFloat(amount),
      type,
      category,
      date: new Date().toISOString().split('T')[0],
    });

    setDescription("");
    setAmount("");
    setType("expense");
    setCategory("food");
    setErrors({});
  };

  return (
    <div className="add-transaction">
      <h2>Add Transaction</h2>
      <form onSubmit={handleSubmit}>
        <div className="field">
          <input
            type="text"
            placeholder="Description"
            value={description}
            onChange={(e) => { setDescription(e.target.value); setErrors(p => ({ ...p, description: undefined })); }}
            className={errors.description ? "input-error" : ""}
          />
          {errors.description && <span className="error-msg">{errors.description}</span>}
        </div>
        <div className="field">
          <input
            type="number"
            placeholder="Amount"
            value={amount}
            min="0.01"
            step="0.01"
            onChange={(e) => { setAmount(e.target.value); setErrors(p => ({ ...p, amount: undefined })); }}
            className={errors.amount ? "input-error" : ""}
          />
          {errors.amount && <span className="error-msg">{errors.amount}</span>}
        </div>
        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          {CATEGORIES.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
        <button type="submit">Add</button>
      </form>
    </div>
  );
}

export default TransactionForm
