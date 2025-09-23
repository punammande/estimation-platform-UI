import React from 'react';
import { LogOut, Plus, Eye, FileText, TrendingUp, Activity, Clock, CheckCircle } from 'lucide-react';

interface DashboardProps {
  user: { username: string; email?: string } | null;
  onLogout: () => void;
}

interface Project {
  name: string;
  status: 'Completed' | 'In Progress' | 'Planning';
  progress: number;
  updated: string;
  statusColor: 'completed' | 'progress' | 'planning';
}

const Dashboard: React.FC<DashboardProps> = ({ user, onLogout }) => {
  const projects: Project[] = [
    { name: 'Downtown Plaza', status: 'Completed', progress: 100, updated: '2 hours ago', statusColor: 'completed' },
    { name: 'Office Complex', status: 'In Progress', progress: 75, updated: '5 hours ago', statusColor: 'progress' },
    { name: 'Residential Block', status: 'In Progress', progress: 45, updated: '1 day ago', statusColor: 'progress' },
    { name: 'Shopping Center', status: 'Planning', progress: 15, updated: '2 days ago', statusColor: 'planning' }
  ];

  const getStatusStyles = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-emerald-100 text-emerald-700';
      case 'progress':
        return 'bg-amber-100 text-amber-700';
      case 'planning':
        return 'bg-gray-100 text-gray-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getProgressColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-emerald-500';
      case 'progress':
        return 'bg-amber-500';
      case 'planning':
        return 'bg-gray-500';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
          <div className="text-2xl font-bold">
            <span className="text-emerald-500">BE</span>
            <span className="text-gray-800">AM</span>
            <span className="text-gray-600 ml-2">Dashboard</span>
          </div>

          <div className="flex items-center space-x-6">
            <span className="text-gray-600">Welcome, {user?.username}!</span>
            <button
              onClick={onLogout}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200 flex items-center"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-10">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">
          Welcome to your Dashboard!
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {/* Project Stats */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Project Statistics</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Active Projects:</span>
                <span className="font-semibold text-gray-900">12</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Completed:</span>
                <span className="font-semibold text-emerald-600">45</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Time Saved:</span>
                <span className="font-semibold text-indigo-600">90%</span>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <Activity className="w-5 h-5 mr-2 text-indigo-600" />
              Recent Activity
            </h3>
            <div className="space-y-4">
              <div className="p-3 bg-slate-50 rounded-lg">
                <div className="font-medium text-gray-900 text-sm">
                  Project "Downtown Plaza" completed
                </div>
                <div className="text-gray-500 text-xs mt-1">2 hours ago</div>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg">
                <div className="font-medium text-gray-900 text-sm">
                  New takeoff started for "Office Complex"
                </div>
                <div className="text-gray-500 text-xs mt-1">5 hours ago</div>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg">
                <div className="font-medium text-gray-900 text-sm">
                  AI analysis completed for "Residential Block"
                </div>
                <div className="text-gray-500 text-xs mt-1">1 day ago</div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 px-4 rounded-lg font-medium transition-colors duration-200 flex items-center justify-center">
                <Plus className="w-4 h-4 mr-2" />
                Start New Takeoff
              </button>
              <button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 px-4 rounded-lg font-medium transition-colors duration-200 flex items-center justify-center">
                <Eye className="w-4 h-4 mr-2" />
                View All Projects
              </button>
              <button className="w-full bg-amber-500 hover:bg-amber-600 text-white py-3 px-4 rounded-lg font-medium transition-colors duration-200 flex items-center justify-center">
                <FileText className="w-4 h-4 mr-2" />
                Generate Report
              </button>
            </div>
          </div>

          {/* AI Insights */}
          <div className="bg-gradient-to-br from-indigo-600 to-purple-600 text-white p-6 rounded-xl shadow-sm">
            <h3 className="text-lg font-semibold mb-4 flex items-center">
              <TrendingUp className="w-5 h-5 mr-2" />
              AI Insights
            </h3>
            <p className="text-sm opacity-90 leading-relaxed mb-4">
              Your productivity has increased by 85% this month compared to traditional methods.
            </p>
            <div className="flex justify-between items-center">
              <div>
                <div className="text-2xl font-bold">2.3x</div>
                <div className="text-xs opacity-80">Faster Processing</div>
              </div>
              <div>
                <div className="text-2xl font-bold">94%</div>
                <div className="text-xs opacity-80">Accuracy Rate</div>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Projects Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-xl font-semibold text-gray-900">Recent Projects</h3>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                    Project Name
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                    Progress
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                    Last Updated
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {projects.map((project, index) => (
                  <tr key={index} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">
                      {project.name}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getStatusStyles(project.statusColor)}`}>
                        {project.status === 'Completed' && <CheckCircle className="w-3 h-3 mr-1" />}
                        {project.status === 'In Progress' && <Clock className="w-3 h-3 mr-1" />}
                        {project.status === 'Planning' && <Activity className="w-3 h-3 mr-1" />}
                        {project.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-3">
                        <div className="flex-1 bg-gray-200 rounded-full h-2 max-w-[100px]">
                          <div 
                            className={`h-2 rounded-full transition-all duration-300 ${getProgressColor(project.statusColor)}`}
                            style={{ width: `${project.progress}%` }}
                          ></div>
                        </div>
                        <span className="text-sm text-gray-500 min-w-[35px]">
                          {project.progress}%
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {project.updated}
                    </td>
                    <td className="px-6 py-4">
                      <button className="text-indigo-600 hover:text-indigo-700 border border-indigo-200 hover:border-indigo-300 px-3 py-1 rounded-md text-sm font-medium transition-colors duration-200">
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;