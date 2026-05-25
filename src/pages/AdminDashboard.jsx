import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import toast from 'react-hot-toast';
import { auth } from '../firebase/config';
import { subscribeRegistrations, updateRegistration, deleteRegistration } from '../firebase/registrations';
import { COURSES, LEAD_STATUSES } from '../utils/constants';
import { openWhatsApp } from '../utils/whatsapp';

function exportCSV(data) {
  if (!data.length) { toast.error('No data to export'); return; }
  const headers = ['Student Name', 'Parent Name', 'Mobile', 'Email', 'Age', 'Course', 'Timing', 'Experience', 'Status', 'Address', 'Date'];
  const rows = data.map(r => [
    r.studentName, r.parentName, r.mobile, r.email || '',
    r.age, r.courseName || r.course, r.timing, r.experience,
    r.status, r.address,
    r.createdAt?.toDate ? r.createdAt.toDate().toLocaleDateString() : 'N/A',
  ]);
  const csv = [headers, ...rows].map(row => row.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url; a.download = 'mudra-registrations.csv'; a.click();
  URL.revokeObjectURL(url);
  toast.success('CSV exported!');
}

function StatCard({ label, value, icon, color }) {
  return (
    <div className={`bg-white rounded-2xl p-5 shadow-sm border border-gray-100`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-500 text-sm">{label}</p>
          <p className={`text-3xl font-bold mt-1 ${color}`}>{value}</p>
        </div>
        <div className="text-3xl">{icon}</div>
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  const s = LEAD_STATUSES.find(x => x.value === status) || LEAD_STATUSES[0];
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${s.color}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${s.dot}`}></span>
      {status}
    </span>
  );
}

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [registrations, setRegistrations] = useState([]);
  const [search, setSearch] = useState('');
  const [filterCourse, setFilterCourse] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selected, setSelected] = useState(null);
  const [broadcastMsg, setBroadcastMsg] = useState('');
  const [showBroadcast, setShowBroadcast] = useState(false);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, u => {
      setUser(u);
      setAuthLoading(false);
      if (!u) navigate('/admin/login');
    });
    return unsub;
  }, [navigate]);

  useEffect(() => {
    if (!user) return;
    const unsub = subscribeRegistrations(setRegistrations);
    return unsub;
  }, [user]);

  const filtered = useMemo(() => registrations.filter(r => {
    const matchSearch = !search ||
      r.studentName?.toLowerCase().includes(search.toLowerCase()) ||
      r.mobile?.includes(search) ||
      r.parentName?.toLowerCase().includes(search.toLowerCase());
    const matchCourse = filterCourse === 'all' || r.course === filterCourse;
    const matchStatus = filterStatus === 'all' || r.status === filterStatus;
    return matchSearch && matchCourse && matchStatus;
  }), [registrations, search, filterCourse, filterStatus]);

  const stats = useMemo(() => ({
    total: registrations.length,
    new: registrations.filter(r => r.status === 'New Inquiry').length,
    joined: registrations.filter(r => r.status === 'Joined').length,
    demo: registrations.filter(r => r.status === 'Demo Scheduled').length,
  }), [registrations]);

  const courseBreakdown = useMemo(() => {
    const counts = {};
    registrations.forEach(r => { counts[r.course] = (counts[r.course] || 0) + 1; });
    return counts;
  }, [registrations]);

  const updateStatus = async (id, status) => {
    try {
      await updateRegistration(id, { status });
      toast.success('Status updated');
      if (selected?.id === id) setSelected(s => ({ ...s, status }));
    } catch { toast.error('Update failed'); }
  };

  const deleteReg = async (id) => {
    if (!window.confirm('Delete this registration? This cannot be undone.')) return;
    try {
      await deleteRegistration(id);
      toast.success('Deleted');
      setSelected(null);
    } catch { toast.error('Delete failed'); }
  };

  const sendWhatsApp = (reg, message) => {
    openWhatsApp(message, `91${reg.mobile}`);
  };

  const sendBroadcast = () => {
    if (!broadcastMsg.trim()) { toast.error('Enter a message first'); return; }
    const targets = filtered;
    if (!targets.length) { toast.error('No matching registrations'); return; }
    targets.slice(0, 5).forEach(r => {
      setTimeout(() => openWhatsApp(broadcastMsg, `91${r.mobile}`), 500);
    });
    toast.success(`Opening WhatsApp for ${Math.min(targets.length, 5)} contacts`);
    setBroadcastMsg('');
    setShowBroadcast(false);
  };

  if (authLoading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      {/* Top Bar */}
      <div className="bg-white border-b border-gray-200 px-4 sm:px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-600 to-purple-700 flex items-center justify-center text-white font-bold text-sm">M</div>
          <div>
            <div className="font-semibold text-gray-900 text-sm">Mudra Academy Admin</div>
            <div className="text-xs text-gray-500">{user.email}</div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => exportCSV(filtered)}
            className="px-3 py-1.5 text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-medium flex items-center gap-1.5"
          >
            📥 Export CSV
          </button>
          <button
            onClick={() => setShowBroadcast(true)}
            className="px-3 py-1.5 text-sm bg-green-100 hover:bg-green-200 text-green-700 rounded-lg font-medium flex items-center gap-1.5"
          >
            📢 Broadcast
          </button>
          <button
            onClick={() => { signOut(auth); navigate('/admin/login'); }}
            className="px-3 py-1.5 text-sm text-gray-500 hover:text-gray-700 rounded-lg"
          >
            Sign Out
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <StatCard label="Total Registrations" value={stats.total} icon="👥" color="text-primary-600" />
          <StatCard label="New Inquiries" value={stats.new} icon="🆕" color="text-blue-600" />
          <StatCard label="Demo Scheduled" value={stats.demo} icon="🎯" color="text-purple-600" />
          <StatCard label="Students Joined" value={stats.joined} icon="✅" color="text-green-600" />
        </div>

        {/* Course Breakdown */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mb-6">
          <h3 className="font-semibold text-gray-800 mb-4">Registrations by Course</h3>
          <div className="flex flex-wrap gap-3">
            {COURSES.map(c => (
              <div key={c.id} className={`flex items-center gap-2 px-4 py-2 rounded-xl ${c.bg} border ${c.border}`}>
                <span>{c.icon}</span>
                <span className="font-medium text-gray-700 text-sm">{c.name}</span>
                <span className="bg-white px-2 py-0.5 rounded-full text-xs font-bold text-gray-600">
                  {courseBreakdown[c.id] || 0}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Filters & Search */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              className="form-input flex-1"
              placeholder="🔍 Search by name or mobile..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            <select className="form-input sm:w-44" value={filterCourse} onChange={e => setFilterCourse(e.target.value)}>
              <option value="all">All Courses</option>
              {COURSES.map(c => <option key={c.id} value={c.id}>{c.icon} {c.name}</option>)}
            </select>
            <select className="form-input sm:w-44" value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
              <option value="all">All Statuses</option>
              {LEAD_STATUSES.map(s => <option key={s.value} value={s.value}>{s.value}</option>)}
            </select>
          </div>
          <p className="text-xs text-gray-400 mt-2">{filtered.length} of {registrations.length} registrations shown</p>
        </div>

        {/* Table */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          {filtered.length === 0 ? (
            <div className="p-16 text-center text-gray-400">
              <div className="text-4xl mb-3">📋</div>
              <p>No registrations found</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100">
                    <th className="text-left px-4 py-3 font-semibold text-gray-600">Student</th>
                    <th className="text-left px-4 py-3 font-semibold text-gray-600 hidden sm:table-cell">Course</th>
                    <th className="text-left px-4 py-3 font-semibold text-gray-600 hidden md:table-cell">Mobile</th>
                    <th className="text-left px-4 py-3 font-semibold text-gray-600">Status</th>
                    <th className="text-left px-4 py-3 font-semibold text-gray-600 hidden lg:table-cell">Date</th>
                    <th className="text-left px-4 py-3 font-semibold text-gray-600">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {filtered.map(r => {
                    const course = COURSES.find(c => c.id === r.course);
                    return (
                      <tr
                        key={r.id}
                        onClick={() => setSelected(r)}
                        className="hover:bg-gray-50 cursor-pointer transition-colors"
                      >
                        <td className="px-4 py-3">
                          <div className="font-medium text-gray-900">{r.studentName}</div>
                          <div className="text-gray-400 text-xs">{r.parentName}</div>
                        </td>
                        <td className="px-4 py-3 hidden sm:table-cell">
                          <span>{course?.icon} {r.courseName || r.course}</span>
                        </td>
                        <td className="px-4 py-3 hidden md:table-cell text-gray-600">{r.mobile}</td>
                        <td className="px-4 py-3">
                          <StatusBadge status={r.status} />
                        </td>
                        <td className="px-4 py-3 hidden lg:table-cell text-gray-400 text-xs">
                          {r.createdAt?.toDate ? r.createdAt.toDate().toLocaleDateString('en-IN') : '—'}
                        </td>
                        <td className="px-4 py-3">
                          <button
                            onClick={ev => { ev.stopPropagation(); sendWhatsApp(r, `Hello ${r.studentName}, this is Mudra Academy. `); }}
                            className="p-1.5 hover:bg-green-100 text-green-600 rounded-lg"
                            title="WhatsApp"
                          >
                            💬
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Detail Drawer */}
      {selected && (
        <div className="fixed inset-0 z-50 flex">
          <div className="flex-1 bg-black/40" onClick={() => setSelected(null)} />
          <div className="w-full sm:w-96 bg-white shadow-2xl overflow-y-auto">
            <div className="p-5 border-b border-gray-100 flex items-center justify-between sticky top-0 bg-white z-10">
              <h3 className="font-bold text-gray-900">{selected.studentName}</h3>
              <button onClick={() => setSelected(null)} className="text-gray-400 hover:text-gray-600">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="p-5 space-y-4">
              {/* Info Grid */}
              <div className="space-y-2">
                {[
                  ['Parent', selected.parentName],
                  ['Mobile', selected.mobile],
                  ['Email', selected.email || '—'],
                  ['Age', selected.age],
                  ['Course', `${COURSES.find(c => c.id === selected.course)?.icon || ''} ${selected.courseName || selected.course}`],
                  ['Timing', selected.timing],
                  ['Experience', selected.experience],
                  ['Address', selected.address],
                  selected.notes && ['Notes', selected.notes],
                ].filter(Boolean).map(([label, value]) => (
                  <div key={label} className="flex gap-3 text-sm">
                    <span className="text-gray-400 w-24 flex-shrink-0">{label}</span>
                    <span className="text-gray-800 font-medium">{value}</span>
                  </div>
                ))}
              </div>

              {/* Update Status */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Update Status</label>
                <div className="space-y-1.5">
                  {LEAD_STATUSES.map(s => (
                    <button
                      key={s.value}
                      onClick={() => updateStatus(selected.id, s.value)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm flex items-center gap-2 transition-colors ${
                        selected.status === s.value
                          ? `${s.color} font-semibold`
                          : 'hover:bg-gray-50 text-gray-600'
                      }`}
                    >
                      <span className={`w-2 h-2 rounded-full ${s.dot}`}></span>
                      {s.value}
                    </button>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-2 pt-2 border-t border-gray-100">
                <button
                  onClick={() => sendWhatsApp(selected, `Hello ${selected.studentName}! This is Mudra Academy. `)}
                  className="w-full py-2.5 bg-green-500 hover:bg-green-600 text-white rounded-xl font-medium text-sm flex items-center justify-center gap-2"
                >
                  💬 WhatsApp Student/Parent
                </button>
                <button
                  onClick={() => deleteReg(selected.id)}
                  className="w-full py-2.5 border border-red-200 text-red-500 hover:bg-red-50 rounded-xl font-medium text-sm"
                >
                  🗑️ Delete Registration
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Broadcast Modal */}
      {showBroadcast && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl">
            <h3 className="font-bold text-gray-900 mb-2">📢 WhatsApp Broadcast</h3>
            <p className="text-sm text-gray-500 mb-4">
              Send a message to {filtered.length} filtered contacts (first 5 will open simultaneously)
            </p>
            <textarea
              className="form-input mb-4"
              rows={5}
              placeholder="Type your broadcast message here..."
              value={broadcastMsg}
              onChange={e => setBroadcastMsg(e.target.value)}
            />
            <div className="flex gap-3">
              <button onClick={() => setShowBroadcast(false)} className="flex-1 py-2.5 border border-gray-300 text-gray-600 rounded-xl">
                Cancel
              </button>
              <button onClick={sendBroadcast} className="flex-1 py-2.5 bg-green-500 hover:bg-green-600 text-white rounded-xl font-semibold">
                Send Broadcast
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
