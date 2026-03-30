import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Activity, Cpu, Thermometer, HardDrive, Zap, Shield } from 'lucide-react';

function App() {
  const [data, setData] = useState({ cpu: 0, temp: 50, ram: 0, health: 100, prediction: 50 });
  const [history, setHistory] = useState([]);

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 1000);
    return () => clearInterval(interval);
  }, []);

  const fetchData = async () => {
    try {
      const res = await axios.get('/api/metrics');
      setData(res.data);
      setHistory(prev => [...prev.slice(-29), {
        time: new Date().toLocaleTimeString(),
        temp: res.data.temp,
        pred: res.data.prediction
      }]);
    } catch (err) {
      console.error('Error fetching metrics:', err);
    }
  };

  const startStress = () => axios.post('/start-stress');
  const stopStress = () => axios.post('/stop-stress');
  const optimize = () => axios.post('/optimize');

  return (
    <div className="min-h-screen p-8">
      <h1 className="text-4xl font-bold text-center bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent mb-8">
        🚀 SIE - Sustained Intelligence Engine
      </h1>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-6xl mx-auto mb-8">
        <div className="bg-gradient-to-br from-cyan-600 to-cyan-800 rounded-xl p-6 text-center">
          <Cpu className="mx-auto mb-2" size={32} />
          <div className="text-3xl font-bold">{data.cpu}%</div>
          <div className="text-sm opacity-80">CPU</div>
        </div>
        <div className={`bg-gradient-to-br rounded-xl p-6 text-center ${data.temp > 70 ? 'from-red-600 to-red-800' : 'from-orange-600 to-orange-800'}`}>
          <Thermometer className="mx-auto mb-2" size={32} />
          <div className="text-3xl font-bold">{data.temp}°C</div>
          <div className="text-sm opacity-80">Temperature</div>
        </div>
        <div className="bg-gradient-to-br from-purple-600 to-purple-800 rounded-xl p-6 text-center">
          <HardDrive className="mx-auto mb-2" size={32} />
          <div className="text-3xl font-bold">{data.ram}%</div>
          <div className="text-sm opacity-80">RAM</div>
        </div>
        <div className="bg-gradient-to-br from-green-600 to-green-800 rounded-xl p-6 text-center">
          <Activity className="mx-auto mb-2" size={32} />
          <div className="text-3xl font-bold">{data.health}%</div>
          <div className="text-sm opacity-80">Health Score</div>
        </div>
      </div>
      
      <div className="flex justify-center gap-4 mb-8">
        <button onClick={startStress} className="px-6 py-3 bg-red-600 hover:bg-red-700 rounded-lg font-bold flex items-center gap-2 transition-all">
          <Zap size={20} /> Start Stress Test
        </button>
        <button onClick={stopStress} className="px-6 py-3 bg-gray-600 hover:bg-gray-700 rounded-lg font-bold flex items-center gap-2 transition-all">
          Stop Stress Test
        </button>
        <button onClick={optimize} className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-bold flex items-center gap-2 transition-all">
          <Shield size={20} /> Optimize Now
        </button>
      </div>
      
      <div className="bg-gray-800/50 backdrop-blur rounded-xl p-6 max-w-6xl mx-auto">
        <h3 className="text-lg font-semibold mb-4">📈 Temperature Trend with AI Prediction</h3>
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={history}>
            <CartesianGrid strokeDasharray="3 3" stroke="#333" />
            <XAxis dataKey="time" stroke="#888" />
            <YAxis stroke="#888" domain={[30, 100]} />
            <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #06b6d4' }} />
            <Line type="monotone" dataKey="temp" stroke="#06b6d4" name="Actual Temperature" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="pred" stroke="#a855f7" name="AI Prediction" strokeWidth={2} strokeDasharray="5 5" dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
      
      <div className="text-center mt-8 text-gray-500 text-sm">
        <p>SIE - Sustained Intelligence Engine | AI-Powered Performance Monitoring</p>
      </div>
    </div>
  );
}

export default App;
