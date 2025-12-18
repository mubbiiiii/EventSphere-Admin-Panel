import { useEffect, useState } from 'react'
import axios from 'axios'
import { Users, Store, LayoutGrid } from 'lucide-react'
import {
    ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, PieChart, Pie, Cell
} from 'recharts'

export default function AdminDashboard() {
    const [loading, setLoading] = useState(true)
    const [users, setUsers] = useState([])
    const [exhibitors, setExhibitors] = useState([])
    const [venues, setVenues] = useState([])
    const [activity, setActivity] = useState([])

    async function load() {
        const [u, e, v] = await Promise.all([
            axios.get('http://localhost:5000/api/auth/fetchUsers'),
            axios.get('http://localhost:5000/api/auth/fetchExhibitors'),
            axios.get('http://localhost:5000/api/venues'),
        ])

        setUsers(u.data || [])
        setExhibitors(e.data || [])
        setVenues(v.data?.venues || [])

        const weekly = Array(7).fill(0)
        u.data.forEach(user => {
            const d = new Date(user.createdAt).getDay()
            weekly[d]++
        })

        const formatted = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d, i) => ({
            day: d,
            value: weekly[i]
        }))

        setActivity(formatted)
        setLoading(false)
    }

    useEffect(() => { load() }, [])

    const stats = [
        { label: 'Users', value: users.length, icon: Users, color: 'bg-blue-600' },
        { label: 'Exhibitors', value: exhibitors.length, icon: Store, color: 'bg-purple-600' },
        { label: 'Venues', value: venues.length, icon: LayoutGrid, color: 'bg-green-600' },
    ]

    const venuePie = venues.map(v => ({
        name: v.name,
        value: v.halls?.reduce((acc, h) => acc + (h.booths?.length || 0), 0),
        color: `hsl(${Math.random() * 360},70%,55%)`
    }))

    if (loading) return <div className='p-10 text-center text-gray-600'>Loading...</div>

    return (
        <div className='p-6 space-y-8'>
            <div className='grid grid-cols-1 sm:grid-cols-3 gap-3'>
                {stats.map((s, i) => (
                    <div key={i} className='bg-white p-6 rounded-xl shadow flex justify-between'>
                        <div>
                            <p className='text-gray-500 text-sm'>{s.label}</p>
                            <h2 className='text-3xl font-bold'>{s.value}</h2>
                        </div>
                        <div className={`${s.color} p-4 rounded-xl`}>
                            <s.icon className='text-white w-6 h-6' />
                        </div>
                    </div>
                ))}
            </div>

            <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
                <div className='bg-white p-6 rounded-xl shadow lg:col-span-2'>
                    <p className='font-semibold text-lg mb-4'>User Signup Activity</p>
                    <ResponsiveContainer width='100%' height={280}>
                        <AreaChart data={activity}>
                            <CartesianGrid strokeDasharray='3 3' />
                            <XAxis dataKey='day' />
                            <YAxis />
                            <Tooltip />
                            <Area dataKey='value' stroke='#3b82f6' fill='#3b82f625' />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>

                <div className='bg-white p-6 rounded-xl shadow'>
                    <p className='font-semibold text-lg mb-4'>Venue Booth Overview</p>
                    <ResponsiveContainer width='100%' height={280}>
                        <PieChart>
                            <Pie data={venuePie} dataKey='value' innerRadius={60} outerRadius={100}>
                                {venuePie.map((v, i) => <Cell key={i} fill={v.color} />)}
                            </Pie>
                            <Tooltip />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    )
}
