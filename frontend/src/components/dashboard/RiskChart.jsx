import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';

export default function RiskChart({ data }) {
    // Mock data format if nothing is passed: 
    // const mockData = [{ time: '10:00', score: 20 }, { time: '10:05', score: 85 }];
    
    const chartData = data && data.length > 0 ? data : [
        { time: '10:00', score: 12 },
        { time: '10:05', score: 25 },
        { time: '10:10', score: 18 },
        { time: '10:15', score: 92 }, // Fraud spike!
        { time: '10:20', score: 15 },
        { time: '10:25', score: 30 }
    ];

    // Custom Tooltip to make it look professional
    const CustomTooltip = ({ active, payload, label }) => {
        if (active && payload && payload.length) {
            const score = payload[0].value;
            const riskColor = score > 70 ? 'text-red-500' : score > 40 ? 'text-yellow-500' : 'text-green-500';
            
            return (
                <div className="bg-gray-900 border border-gray-700 p-3 rounded shadow-lg">
                    <p className="text-gray-300 text-sm">{`Time: ${label}`}</p>
                    <p className={`font-bold text-lg ${riskColor}`}>
                        {`Risk Score: ${score}/100`}
                    </p>
                </div>
            );
        }
        return null;
    };

    return (
        <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
                    <XAxis dataKey="time" stroke="#9CA3AF" tick={{fill: '#9CA3AF'}} />
                    <YAxis stroke="#9CA3AF" tick={{fill: '#9CA3AF'}} domain={[0, 100]} />
                    <Tooltip content={<CustomTooltip />} />
                    
                    {/* The Danger Zone Line */}
                    <ReferenceLine y={70} label={{ position: 'top', value: 'High Risk Threshold', fill: '#EF4444', fontSize: 12 }} stroke="#EF4444" strokeDasharray="3 3" />
                    
                    <Line 
                        type="monotone" 
                        dataKey="score" 
                        stroke="#3B82F6" 
                        strokeWidth={3}
                        dot={{ r: 4, fill: '#1D4ED8', strokeWidth: 2, stroke: '#fff' }} 
                        activeDot={{ r: 8, fill: '#EF4444' }} 
                    />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
}
