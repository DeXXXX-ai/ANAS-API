import React from 'react';
import '../index.css';

const branches = [
  {
    name: 'Steakz Downtown',
    address: '123 Main St, Downtown City',
    phone: '(555) 123-4567',
    hours: 'Mon-Sun: 11:00 AM - 11:00 PM',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80',
    map: 'https://goo.gl/maps/abc123',
    revenue: 45200.75,
    expenses: 31200.50,
    profit: 14000.25,
    orders: 1200,
  },
  {
    name: 'Steakz Riverside',
    address: '456 River Rd, Riverside',
    phone: '(555) 987-6543',
    hours: 'Mon-Sun: 12:00 PM - 12:00 AM',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=600&q=80',
    map: 'https://goo.gl/maps/def456',
    revenue: 38900.10,
    expenses: 26500.00,
    profit: 12400.10,
    orders: 980,
  },
  {
    name: 'Steakz Uptown',
    address: '789 Uptown Ave, Uptown',
    phone: '(555) 246-8101',
    hours: 'Mon-Sat: 10:00 AM - 10:00 PM',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
    map: 'https://goo.gl/maps/ghi789',
    revenue: 50100.00,
    expenses: 34000.00,
    profit: 16100.00,
    orders: 1350,
  },
];

// TypeScript interfaces for data
interface Worker {
  name: string;
  role: string;
  salary: number;
  paymentDate: string;
}

interface SupplierPayment {
  supplier: string;
  amount: number;
  paymentDate: string;
}

interface ExpenseItem {
  label: string;
  value: number;
}

const workersData: Record<string, Worker[]> = {
  'Steakz Downtown': [
    { name: 'Pedro Silva', role: 'Chef', salary: 3200, paymentDate: '2025-06-01' },
    { name: 'Anna Lee', role: 'Server', salary: 2100, paymentDate: '2025-06-01' },
    { name: 'John Smith', role: 'Host', salary: 1800, paymentDate: '2025-06-01' },
  ],
  'Steakz Riverside': [
    { name: 'Thiago Costa', role: 'Chef', salary: 3100, paymentDate: '2025-06-01' },
    { name: 'Maria Gomez', role: 'Server', salary: 2050, paymentDate: '2025-06-01' },
    { name: 'Emily Clark', role: 'Bartender', salary: 2000, paymentDate: '2025-06-01' },
  ],
  'Steakz Uptown': [
    { name: 'Yamale Ben', role: 'Chef', salary: 3300, paymentDate: '2025-06-01' },
    { name: 'Lucas Brown', role: 'Server', salary: 2150, paymentDate: '2025-06-01' },
    { name: 'Sophie Turner', role: 'Hostess', salary: 1850, paymentDate: '2025-06-01' },
  ],
};

const suppliersData: Record<string, SupplierPayment[]> = {
  'Steakz Downtown': [
    { supplier: 'FreshMeat Co.', amount: 4200, paymentDate: '2025-06-10' },
    { supplier: 'Veggie World', amount: 1200, paymentDate: '2025-06-12' },
  ],
  'Steakz Riverside': [
    { supplier: 'RiverSeafood', amount: 3500, paymentDate: '2025-06-11' },
    { supplier: 'Bakery Bros', amount: 900, paymentDate: '2025-06-13' },
  ],
  'Steakz Uptown': [
    { supplier: 'Uptown Farms', amount: 4600, paymentDate: '2025-06-09' },
    { supplier: 'Dairy Best', amount: 1100, paymentDate: '2025-06-14' },
  ],
};

const expensesBreakdown: Record<string, ExpenseItem[]> = {
  'Steakz Downtown': [
    { label: 'Food & Beverage Supplies', value: 5400 },
    { label: 'Staff Salaries', value: 7100 },
    { label: 'Utilities', value: 1200 },
    { label: 'Rent', value: 3200 },
    { label: 'Marketing', value: 700 },
    { label: 'Maintenance', value: 600 },
    { label: 'Other', value: 900 },
  ],
  'Steakz Riverside': [
    { label: 'Food & Beverage Supplies', value: 4400 },
    { label: 'Staff Salaries', value: 6500 },
    { label: 'Utilities', value: 1100 },
    { label: 'Rent', value: 2900 },
    { label: 'Marketing', value: 600 },
    { label: 'Maintenance', value: 500 },
    { label: 'Other', value: 800 },
  ],
  'Steakz Uptown': [
    { label: 'Food & Beverage Supplies', value: 5700 },
    { label: 'Staff Salaries', value: 7300 },
    { label: 'Utilities', value: 1300 },
    { label: 'Rent', value: 3400 },
    { label: 'Marketing', value: 800 },
    { label: 'Maintenance', value: 700 },
    { label: 'Other', value: 1100 },
  ],
};

const BranchesManager: React.FC = () => {
  return (
    <div className="premium-bg" style={{maxWidth:'1100px',margin:'48px auto',padding:'2.5rem 2rem',borderRadius:24,boxShadow:'0 8px 40px #7b3f0022',border:'2px solid #e0e0e0'}}>
      <h2 className="premium-title" style={{marginBottom:'2.2rem'}}>Branch Financial Analysis</h2>
      <div style={{display:'flex',flexWrap:'wrap',gap:'2.5rem',justifyContent:'center'}}>
        {branches.map((branch, idx) => (
          <div key={idx} className="premium-card" style={{width:370,minHeight:420,display:'flex',flexDirection:'column',alignItems:'center',background:'#fffbe7'}}>
            <img src={branch.image} alt={branch.name} style={{width:'100%',height:160,objectFit:'cover',borderRadius:14,marginBottom:18,boxShadow:'0 2px 12px #7b3f0022'}} />
            <h3 style={{color:'#7b3f00',fontWeight:800,fontSize:'1.35rem',marginBottom:8,fontFamily:'Georgia,serif'}}>{branch.name}</h3>
            <div style={{color:'#23243a',fontWeight:600,marginBottom:6}}>{branch.address}</div>
            <div style={{color:'#7b3f00',marginBottom:6}}><b>Phone:</b> {branch.phone}</div>
            <div style={{color:'#7b3f00',marginBottom:6}}><b>Hours:</b> {branch.hours}</div>
            <div style={{margin:'10px 0',width:'90%'}}>
              <table style={{width:'100%',background:'#fff',borderRadius:8,boxShadow:'0 1px 6px #b71c1c11',fontSize:'1.05rem',marginBottom:12}}>
                <tbody>
                  <tr><td style={{fontWeight:600}}>Revenue</td><td style={{color:'#1976d2',fontWeight:700}}>${branch.revenue.toLocaleString()}</td></tr>
                  <tr><td style={{fontWeight:600}}>Expenses</td><td style={{color:'#b71c1c',fontWeight:700}}>${branch.expenses.toLocaleString()}</td></tr>
                  <tr><td style={{fontWeight:600}}>Profit</td><td style={{color:'#388e3c',fontWeight:700}}>${branch.profit.toLocaleString()}</td></tr>
                  <tr><td style={{fontWeight:600}}>Orders</td><td style={{color:'#7b3f00',fontWeight:700}}>{branch.orders}</td></tr>
                </tbody>
              </table>
              {/* Expenses Breakdown */}
              <div style={{marginBottom:10}}>
                <b style={{color:'#b71c1c'}}>Expenses Breakdown:</b>
                <ul style={{margin:'8px 0 0 0',padding:'0 0 0 18px',fontSize:'0.98rem',color:'#333'}}>
                  {expensesBreakdown[branch.name].map((exp: ExpenseItem, i: number) => (
                    <li key={i}><b>{exp.label}:</b> ${exp.value.toLocaleString()}</li>
                  ))}
                </ul>
              </div>
              {/* Workers List */}
              <div style={{marginBottom:10}}>
                <b style={{color:'#1976d2'}}>Workers:</b>
                <ul style={{margin:'8px 0 0 0',padding:'0 0 0 18px',fontSize:'0.98rem',color:'#333'}}>
                  {workersData[branch.name].map((w: Worker, i: number) => (
                    <li key={i}><b>{w.name}</b> ({w.role}) - Salary: ${w.salary.toLocaleString()} (Paid: {w.paymentDate})</li>
                  ))}
                </ul>
              </div>
              {/* Suppliers Payments */}
              <div>
                <b style={{color:'#388e3c'}}>Supplier Payments:</b>
                <ul style={{margin:'8px 0 0 0',padding:'0 0 0 18px',fontSize:'0.98rem',color:'#333'}}>
                  {suppliersData[branch.name].map((s: SupplierPayment, i: number) => (
                    <li key={i}><b>{s.supplier}</b> - Amount: ${s.amount.toLocaleString()} (Due: {s.paymentDate})</li>
                  ))}
                </ul>
              </div>
            </div>
            <a href={branch.map} target="_blank" rel="noopener noreferrer" className="premium-btn" style={{marginTop:10,padding:'7px 18px',fontSize:'1rem',background:'linear-gradient(90deg,#ffd600 60%,#fffde7 100%)',color:'#7b3f00',fontWeight:800}}>View on Map</a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BranchesManager;
