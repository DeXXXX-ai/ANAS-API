import React, { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import '../pages/styles/Menu.css';
import '../index.css';

type Plan = {
  id: number;
  name: string;
  platform: string;
  budget: string;
  status: string;
  color: string;
  objectives: string;
  audience: string;
  duration: string;
  channels: string;
  kpis: string;
  description: string;
};

const plans: Plan[] = [
  {
    id: 1,
    name: 'Social Media Blast',
    platform: 'Instagram, Facebook',
    budget: '$500',
    status: 'Active',
    color: '#43a047',
    objectives: 'Increase brand awareness and drive engagement.',
    audience: '18-35, urban, foodies',
    duration: '2 weeks',
    channels: 'Instagram Stories, Facebook Posts',
    kpis: 'Reach, Engagement Rate, Follower Growth',
    description: 'A focused campaign with daily posts, stories, and interactive polls to boost visibility and engagement.'
  },
  {
    id: 2,
    name: 'Google Ads Campaign',
    platform: 'Google',
    budget: '$1200',
    status: 'Paused',
    color: '#ff9800',
    objectives: 'Drive website traffic and online orders.',
    audience: '25-45, local residents, online shoppers',
    duration: '1 month',
    channels: 'Google Search, Display Network',
    kpis: 'Clicks, CTR, Conversion Rate',
    description: 'Targeted ads for local searches and retargeting previous visitors to increase online sales.'
  },
  {
    id: 3,
    name: 'Local Radio Spot',
    platform: 'FM 101.2',
    budget: '$300',
    status: 'Completed',
    color: '#1976d2',
    objectives: 'Promote new menu launch.',
    audience: 'All ages, local community',
    duration: '1 week',
    channels: 'Radio',
    kpis: 'Estimated Reach, Promo Code Redemptions',
    description: 'Short radio ads during peak hours to announce and promote the new menu items.'
  },
  {
    id: 4,
    name: 'Influencer Partnership',
    platform: 'Instagram',
    budget: '$800',
    status: 'Active',
    color: '#43a047',
    objectives: 'Leverage influencer audience for credibility and reach.',
    audience: '18-30, trend followers',
    duration: '3 weeks',
    channels: 'Influencer Posts, Stories',
    kpis: 'Mentions, Engagement, Promo Code Usage',
    description: 'Collaboration with local food influencers to create authentic content and drive new customers.'
  },
  {
    id: 5,
    name: 'Billboard Downtown',
    platform: 'Outdoor',
    budget: '$2000',
    status: 'Planned',
    color: '#bdbdbd',
    objectives: 'Maximize local visibility and brand recall.',
    audience: 'Commuters, city residents',
    duration: '1 month',
    channels: 'Billboard',
    kpis: 'Impressions, Brand Recall Survey',
    description: 'Large-format billboard in high-traffic area to reinforce brand presence.'
  },
];

const statusColors: Record<string, string> = {
  'Active': '#43a047',
  'Paused': '#ff9800',
  'Completed': '#1976d2',
  'Planned': '#bdbdbd',
};

const AdvertisementPlans: React.FC = () => {
  const { user } = useContext(AuthContext);
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  if (!user || user.role !== 'ADVERTISING_MANAGER') return null;
  return (
    <div className="menu-page premium-bg" style={{maxWidth:'1100px',margin:'56px auto',background:'rgba(255,255,255,0.98)',borderRadius:28,boxShadow:'0 12px 48px #1a237e22',padding:'3.5rem 3rem',border:'2px solid #e0e0e0',position:'relative'}}>
      <h2 className="premium-title" style={{marginBottom:'2.8rem'}}>Advertisement Plans</h2>
      <table className="menu-table premium-table" style={{width:'100%',borderCollapse:'separate',borderSpacing:'0 16px',background:'none'}}>
        <thead>
          <tr style={{background:'rgba(26,35,126,0.09)'}}>
            <th style={{padding:'18px 12px',fontWeight:800,color:'#1a237e',fontSize:'1.18rem',borderTopLeftRadius:16}}>Plan</th>
            <th style={{padding:'18px 12px',fontWeight:800,color:'#1a237e',fontSize:'1.18rem'}}>Platform</th>
            <th style={{padding:'18px 12px',fontWeight:800,color:'#1a237e',fontSize:'1.18rem'}}>Budget</th>
            <th style={{padding:'18px 12px',fontWeight:800,color:'#1a237e',fontSize:'1.18rem'}}>Status</th>
            <th style={{padding:'18px 12px',fontWeight:800,color:'#1a237e',fontSize:'1.18rem',borderTopRightRadius:16}}>Details</th>
          </tr>
        </thead>
        <tbody>
          {plans.map(plan => (
            <tr key={plan.id} style={{background:'#fff',boxShadow:'0 4px 18px #28359311',borderRadius:18,transition:'box-shadow 0.2s',borderBottom:'none'}}>
              <td style={{padding:'16px 12px',fontWeight:700,fontSize:'1.13rem',color:'#23243a'}}>{plan.name}</td>
              <td style={{padding:'16px 12px',color:'#3949ab',fontWeight:600}}>{plan.platform}</td>
              <td style={{padding:'16px 12px',color:'#2e7d32',fontWeight:800,fontSize:'1.12rem'}}>{plan.budget}</td>
              <td style={{padding:'16px 12px'}}>
                <span style={{
                  display:'inline-block',
                  padding:'8px 22px',
                  borderRadius:28,
                  background: statusColors[plan.status] || '#bdbdbd',
                  color:'#fff',
                  fontWeight:800,
                  fontSize:'1.09rem',
                  letterSpacing:0.8,
                  boxShadow:'0 2px 10px #28359322'
                }}>{plan.status}</span>
              </td>
              <td style={{padding:'16px 12px'}}>
                <button className="premium-btn" onClick={() => setSelectedPlan(plan)}>View Details</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {selectedPlan && (
        <div className="premium-modal-overlay" onClick={()=>setSelectedPlan(null)}>
          <div className="premium-modal" onClick={e=>e.stopPropagation()}>
            <h3 style={{color:'#1a237e',marginBottom:22,fontWeight:900,fontSize:'2.2rem',textShadow:'0 2px 8px #bdbdbd'}}>{selectedPlan.name}</h3>
            <div style={{marginBottom:14,fontSize:'1.13rem'}}><b>Platform:</b> <span style={{color:'#3949ab'}}>{selectedPlan.platform}</span></div>
            <div style={{marginBottom:14,fontSize:'1.13rem'}}><b>Budget:</b> <span style={{color:'#2e7d32'}}>{selectedPlan.budget}</span></div>
            <div style={{marginBottom:14,fontSize:'1.13rem'}}><b>Status:</b> <span style={{background: statusColors[selectedPlan.status] || '#bdbdbd',color:'#fff',padding:'2px 14px',borderRadius:12,marginLeft:8}}>{selectedPlan.status}</span></div>
            <div style={{marginBottom:14,fontSize:'1.13rem'}}><b>Objectives:</b> {selectedPlan.objectives}</div>
            <div style={{marginBottom:14,fontSize:'1.13rem'}}><b>Target Audience:</b> {selectedPlan.audience}</div>
            <div style={{marginBottom:14,fontSize:'1.13rem'}}><b>Duration:</b> {selectedPlan.duration}</div>
            <div style={{marginBottom:14,fontSize:'1.13rem'}}><b>Channels:</b> {selectedPlan.channels}</div>
            <div style={{marginBottom:14,fontSize:'1.13rem'}}><b>KPIs:</b> {selectedPlan.kpis}</div>
            <div style={{marginBottom:14,fontSize:'1.13rem'}}><b>Description:</b> {selectedPlan.description}</div>
            <button className="premium-btn" style={{marginTop:22,padding:'10px 32px',fontSize:'1.13rem'}} onClick={()=>setSelectedPlan(null)}>Close</button>
          </div>
        </div>
      )}
      <div style={{marginTop:'3.5rem',textAlign:'center',color:'#3949ab',fontSize:'1.22rem',fontWeight:600,letterSpacing:0.7}}>
        <span role="img" aria-label="megaphone" style={{fontSize:'2.3rem',verticalAlign:'middle',marginRight:10}}>📢</span>
        <span>Manage and track all your advertising campaigns here. Click <b>View Details</b> for a full marketing plan.</span>
      </div>
      <div style={{position:'absolute',top:0,left:0,width:'100%',height:'100%',zIndex:-1,background:'linear-gradient(135deg,#e3e6f3 0%,#f5f7fa 100%)',borderRadius:28}}></div>
    </div>
  );
};

export default AdvertisementPlans;
