import React, { useState } from 'react';
import { Search, UserPlus, MoreVertical, ShieldCheck } from 'lucide-react';

const usersData = [
  { id: 1, name: 'Sarah Johnson', email: 'sarah.j@algoryx.io', role: 'Admin', status: 'Active', joined: 'May 12, 2026' },
  { id: 2, name: 'Alex Rivera', email: 'a.rivera@algoryx.io', role: 'Developer', status: 'Active', joined: 'May 18, 2026' },
  { id: 3, name: 'Elena Rostova', email: 'elena.r@algoryx.io', role: 'Designer', status: 'Inactive', joined: 'Jun 02, 2026' },
  { id: 4, name: 'David Chen', email: 'd.chen@algoryx.io', role: 'Manager', status: 'Active', joined: 'Jun 15, 2026' },
];

const Users = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredUsers = usersData.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-4 sm:p-8 space-y-6 bg-[#0d0e12] min-h-screen text-slate-200">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Users Management</h1>
          <p className="text-xs text-slate-400 mt-1">Manage team roles, access permissions, and account statuses.</p>
        </div>
        <button className="flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-lg shadow-purple-600/30 transition-all w-full sm:w-auto">
          <UserPlus size={16} /> Add New User
        </button>
      </div>

      <div className="bg-[#12131b] border border-slate-800/80 rounded-2xl overflow-hidden">
        <div className="p-4 border-b border-slate-800/80">
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search user name or email..."
              className="w-full bg-[#0d0e12] text-xs text-white placeholder-slate-500 rounded-xl pl-9 pr-4 py-2 border border-slate-800/80 focus:outline-none focus:border-purple-500"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs min-w-[600px]">
            <thead className="bg-[#0b0c10] text-slate-400 uppercase tracking-wider text-[10px]">
              <tr>
                <th className="px-6 py-3.5">User</th>
                <th className="px-6 py-3.5">Role</th>
                <th className="px-6 py-3.5">Status</th>
                <th className="px-6 py-3.5">Joined</th>
                <th className="px-6 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-300">
              {filteredUsers.map((user) => (
                <tr key={user.id} className="hover:bg-[#181a26] transition-colors">
                  <td className="px-6 py-4 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-purple-600/20 text-purple-400 border border-purple-500/30 flex items-center justify-center font-bold text-xs shrink-0">
                      {user.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-semibold text-white">{user.name}</div>
                      <div className="text-[11px] text-slate-400">{user.email}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-1 font-medium text-slate-300">
                      <ShieldCheck size={13} className="text-purple-400" /> {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-semibold ${
                      user.status === 'Active' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-slate-700/30 text-slate-400'
                    }`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-400">{user.joined}</td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-slate-400 hover:text-white p-1 rounded-lg">
                      <MoreVertical size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Users;