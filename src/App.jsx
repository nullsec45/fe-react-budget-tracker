import React, { useState, useEffect } from 'react';
import { formatCurrency } from './utils/formatter';
import { 
  Container, 
  Title, 
  SubTitle, 
  Row, 
  Divider,
  Input,
  Button,
  ProgressBar,
  Alert,
  TableComponent,
  TotalRowComponent 
} from './components/';
import Navbar from './components/Navbar/Navbar.jsx';
import useBudgetActions from './hooks/hook-budget-action.js'; 
import { FaTrash} from 'react-icons/fa';


function App() {
  const [budget, setBudget] = useState(0);
  const [expenses, setExpenses] = useState([]);
  const [summary, setSummary] = useState(null);

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [titleError, setTitleError]=useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const [tempBudget, setTempBudget] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [amountExpense, setAmountExpense] = useState('');

  const [totalUsed, setTotalUsed]=useState(0);
  const [remaining, setRemaining]=useState(0);
  const [percentage, setPercentage]=useState(0);
  const [status, setStatus]=useState('');
  const [safeExpenses, setSafeExpenses]=useState([]);
  const [totalBudget, setTotalBudget]=useState(0);

  const { fetchInitialData, updateBudget, addExpense, deleteExpense } = useBudgetActions();

  const init = async () => {
    try {
        const data = await fetchInitialData();
        setBudget(data.budget);
        setExpenses(data.expenses);
        setSummary(data.summary);
        setTempBudget(data.budget);
    } catch (err) {
        setError(err.message || "Gagal memuat data");
    } finally {
        setIsLoading(false);
    }
  };

  useEffect(() => {
    setIsLoading(true);
    init();  
  }, [fetchInitialData]);

  useEffect(() => {
    if (summary) {
        const used = summary.total_expenses || summary.totalExpense || 0;
        const statusSummary = summary?.status;
        const sisa = summary.remaining || 0;
        const percen = summary.percentage ? parseFloat(summary.percentage) : 0;

        setTotalUsed(used);
        setRemaining(sisa);
        setPercentage(percen);
        setStatus(statusSummary);
        setTotalBudget(summary.budget);
    }

    if (expenses) {
        setSafeExpenses(expenses);
    }
  }, [summary, expenses]);

  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => {
        setError(null);
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [error]);

  const handleUpdateBudget = async () => {
    const amount = parseInt(tempBudget);
    if (!amount || amount <= 0)   { 
      setTitleError('Validation Error'); 
      setError("Budget harus valid"); 
      return;
    };

    setIsLoading(true);

    try {
      await updateBudget(amount);
      setSuccessMessage("Budget berhasil diupdate!");
      await init();
    } catch (err) {
      setTitleError('API Error');
      setError(err.message);
    } finally {
      setIsLoading(false);
      setTimeout(() => setSuccessMessage(''), 3000);
    }
  };

  const handleAddExpense = async () => {
    if (!newDesc || !amountExpense) {
      setTitleError('Validation Error'); 
      setError("Isi deskripsi dan jumlah!");
      return;
    }

    setIsLoading(true);
    try {
      await addExpense({
          description: newDesc,
          amount_expense: parseInt(amountExpense)
      });

      setNewDesc('');
      setAmountExpense('');
      setSuccessMessage("Expense berhasil ditambah!");
      await init();
    } catch (err) {
      setTitleError('API Error');
      setError(err.message);
    } finally {
      setIsLoading(false);
      setTimeout(() => setSuccessMessage(''), 3000);
    }
  };

  const handleDelete = async (id) => {
    if(!window.confirm("Yakin ingin hapus?")) return;

    setIsLoading(true);
    try {
      await deleteExpense(id);
      await init(); 
    } catch (err) {
      alert("Gagal hapus: " + err.message);
      setIsLoading(false);
    }
  };



  return (
    <>
      <Navbar />
      <Container>
        {error && <Alert title={titleError} message={error}/>}
        {successMessage && <div style={{color: 'green', marginBottom: 15, fontWeight: 'bold'}}>{successMessage}</div>}

        <Title>Budget Bulanan:</Title>
        <Row>
          <Input 
            type="number"
            value={tempBudget} 
            onChange={(e) => setTempBudget(e.target.value)}
            placeholder="50000" 
            min="1"
          />
          <Button onClick={handleUpdateBudget} disabled={isLoading}>
            {isLoading ? '...' : 'Update Budget'}
          </Button>
        </Row>

        <ProgressBar percentage={percentage}  status={status} />
        
        <div style={{ marginBottom: 20, display: 'flex', justifyContent: 'space-between' }}>
          <div><strong>Total Budget:</strong> {formatCurrency(totalBudget)}</div>
        </div>
        <div style={{ marginBottom: 20, display: 'flex', justifyContent: 'space-between' }}>
          <div><strong>Terpakai:</strong> {formatCurrency(totalUsed)}</div>
          <div><strong>Sisa:</strong> <span style={{color: status == 'danger' ? 'red' : 'green'}}>{formatCurrency(remaining)}</span></div>
        </div>

        <Divider />

        <SubTitle>Tambah Pengeluaran:</SubTitle>
        <Row>
          <Input 
            label="Deskripsi:" 
            placeholder="Nama pengeluaran" 
            value={newDesc}
            onChange={(e) => setNewDesc(e.target.value)}
          />
          <Input 
            label="Jumlah:" 
            type="number" 
            placeholder="0" 
            value={amountExpense}
            min="1"
            onChange={(e) => setAmountExpense(e.target.value)}
          />
          <Button onClick={handleAddExpense} disabled={isLoading}>
             {isLoading ? '...' : 'Tambah Expense'}
          </Button>
        </Row>

        {status == 'danger' && (
          <Alert 
            title="Warning:" 
            message={`Expense melebihi budget! Minus: ${formatCurrency(remaining)}`} 
          />
        )}

        <SubTitle>Daftar Pengeluaran:</SubTitle>
        <TableComponent>
          <tbody>
            {safeExpenses.length > 0 ? (
              safeExpenses.map((item) => (
                <tr key={item.id}>
                  <td>{item.description}</td>
                  <td>{formatCurrency(item.amount)}</td>
                  <td>
                    <Button variant="icon" onClick={() => handleDelete(item.id)} disabled={isLoading}>
                      <FaTrash size={20} />
                    </Button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="3" style={{textAlign: 'center', padding: '20px'}}>
                  {isLoading ? 'Mengambil data...' : 'Belum ada pengeluaran'}
                </td>
              </tr>
            )}
          </tbody>
        </TableComponent>
        
        <TotalRowComponent>
          TOTAL EXPENSE: {formatCurrency(totalUsed)}
        </TotalRowComponent>
      </Container>
    </>
  )
}

export default App;