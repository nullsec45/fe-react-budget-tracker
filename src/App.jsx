import React, { useState } from 'react';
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


import Navbar from './components/Navbar/Navbar'

function App() {
  const [budget, setBudget] = useState(1000000);
  const [tempBudget, setTempBudget] = useState(1000000);
  const [expenses, setExpenses] = useState([
    { id: 1, description: 'Makan siang', amount: 35000 },
    { id: 2, description: 'Kopi', amount: 25000 },
    { id: 3, description: 'Transport', amount: 15000 },
    { id: 4, description: 'Bensin', amount: 50000 },
  ]);

  const [newDesc, setNewDesc] = useState('');
  const [newAmount, setNewAmount] = useState('');

  const totalUsed = expenses.reduce((acc, curr) => acc + curr.amount, 0);
  const remaining = budget - totalUsed;
  const percentage = Math.round((totalUsed / budget) * 100) || 0;
  const isOverBudget = remaining < 0;

  const handleAddExpense = () => {
    if (!newDesc || !newAmount) return;
    
    const amount = parseInt(newAmount);
    setExpenses([...expenses, {
      id: Date.now(),
      description: newDesc,
      amount: amount
    }]);
    
    setNewDesc('');
    setNewAmount('');
  };

  const handleDelete = (id) => {
    setExpenses(expenses.filter(item => item.id !== id));
  };

  const handleUpdateBudget = () => {
    setBudget(parseInt(tempBudget) || 0);
  };

  return (
    <>
      <Navbar />
      <Container>
      
      <Title>Budget Bulanan:</Title>
      <Row>
        <Input 
          type="number"
          value={tempBudget} 
          onChange={(e) => setTempBudget(e.target.value)} 
        />
        <Button onClick={handleUpdateBudget}>Update Budget</Button>
      </Row>

      <ProgressBar percentage={percentage} />
      
      <div style={{ marginBottom: 20 }}>
        <div><strong>Terpakai:</strong> {formatCurrency(totalUsed)}</div>
        <div><strong>Sisa:</strong> {formatCurrency(remaining)}</div>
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
          value={newAmount}
          onChange={(e) => setNewAmount(e.target.value)}
        />
        <Button onClick={handleAddExpense}>Tambah Expense</Button>
      </Row>

      {isOverBudget && (
        <Alert 
          title="Error:" 
          message={`Expense melebihi sisa budget. Sisa budget: ${formatCurrency(remaining)}`} 
        />
      )}

      <SubTitle>Daftar Pengeluaran:</SubTitle>
      <TableComponent>
        <tbody>
          {expenses.map((item) => (
            <tr key={item.id}>
              <td>{item.description}</td>
              <td>{formatCurrency(item.amount)}</td>
              <td>
                <Button variant="icon" onClick={() => handleDelete(item.id)}>
                  🗑️
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </TableComponent>
      
      <TotalRowComponent>
        TOTAL EXPENSE: {formatCurrency(totalUsed)}
      </TotalRowComponent>

    </Container>
    </>
  )
}

export default App
