// // 'use client';

// // import React, { useEffect, useState } from 'react';
// // import { LogOut, Plus, Eye, FileText, TrendingUp, Activity, Clock, CheckCircle } from 'lucide-react';
// // import axios from "axios";

// // interface User {
// //   username: string;
// //   email?: string;
// // }

// // export default function DashboardPage() {
// //   const [user, setUser] = useState<User | null>(null);
// //   const [loading, setLoading] = useState(true);
// //   const [open, setOpen] = useState(false);

// //   useEffect(() => {
// //     const checkAuth = async () => {
// //       const token = localStorage.getItem('authToken');
      
// //       const storedUser = localStorage.getItem('user');
// //       console.log("dashboard"+storedUser);
// //       if (!token) {
// //         window.location.href = 'http://localhost:5173/login';
// //         return;
// //       }

// //       if (storedUser) {
// //         try {
// //          setUser(JSON.parse(storedUser));
          
// //         } catch (e) {
// //           console.error('Error parsing user data:', e);
// //         }
// //       }

// //       setLoading(false);
// //     };

// //     checkAuth();
// //   }, []);

// //   const handleLogout = () => {
// //   const authAppUrl = process.env.NEXT_PUBLIC_AUTH_APP_URL;
// //   localStorage.removeItem('authToken');
// //   localStorage.removeItem('user');
// //   window.location.href = `${authAppUrl}/login`;
// // };
// // //     const handleLogout = async () => {
// // //     try {
// // //       await axios.post(
// // //         "http://127.0.0.1:8000/auth/logout",
// // //         {},
// // //         {
// // //           withCredentials: true, // needed if backend uses cookies
// // //           headers: {
// // //             Authorization: `Bearer ${localStorage.getItem("authToken")}`, // if required
// // //           },
// // //         }
// // //       );

// // //       // Clear local storage
// // //       localStorage.removeItem("authToken");
// // //       localStorage.removeItem("user");

// // //       // Redirect
// // //       window.location.href = "http://localhost:5173/login";
// // //     } catch (error) {
// // //       console.error("Logout error:", error);
// // //     }
// // //   };

// //   if (loading) {
// //     return (
// //       <div className="min-h-screen flex items-center justify-center">
// //         <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
// //       </div>
// //     );
// //   }

// //   // Your existing Dashboard JSX here (copy from Dashboard.tsx)
// //   return (
// //      <div className="min-h-screen bg-slate-50">
// //           {/* Header */}
// //           <header className="bg-white border-b border-gray-200">
// //             <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
// //               <div className="flex items-center space-x-2">
// //               <div className="text-2xl font-bold">
// //                 <img src="neev.avif" alt="Logo" width={200} height={200}  />
// //               </div>
// //             </div>
    
// //               <div className="flex items-center space-x-6">
// //                 <span className="text-gray-600">Welcome, {user?.email?.split('@')[0]}!</span>
// //                 <div className="relative">
// //                     {/* Profile Image */}
// //                     <img
// //                     src="PROFILE.PNG" // fallback avatar
// //                     alt="Profile"
// //                     className="w-10 h-10 rounded-full cursor-pointer border"
// //                     onClick={() => setOpen(!open)}
// //                     />
                    

// //                     {/* Dropdown Menu */}
// //                     {open && (
// //                     <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border p-2 z-50">
// //                         <button className="block w-full text-left px-4 py-2 rounded hover:bg-gray-100">
// //                         Edit Profile
// //                         </button>
// //                         <button className="block w-full text-left px-4 py-2 rounded hover:bg-gray-100">
// //                         Settings
// //                         </button>
// //                         <button onClick={handleLogout} className="block w-full text-left px-4 py-2 rounded text-red-600 hover:bg-gray-100">
// //                         Logout
// //                         </button>
// //                     </div>
// //                     )}
// //                 </div>
// //               </div>
// //             </div>
// //           </header>
    
// //           {/* Main Content */}
// //           <main className="max-w-7xl mx-auto px-6 py-10">
// //             <h1 className="text-4xl font-bold text-gray-900 mb-8">
// //               Welcome to your Dashboard!
// //             </h1>
    
// //             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
// //               {/* Project Stats */}
// //               <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
// //                 <h3 className="text-lg font-semibold text-gray-900 mb-4">Project Statistics</h3>
// //                 <div className="space-y-3">
// //                   <div className="flex justify-between items-center">
// //                     <span className="text-gray-600">Active Projects:</span>
// //                     <span className="font-semibold text-gray-900">12</span>
// //                   </div>
// //                   <div className="flex justify-between items-center">
// //                     <span className="text-gray-600">Completed:</span>
// //                     <span className="font-semibold text-emerald-600">45</span>
// //                   </div>
// //                   <div className="flex justify-between items-center">
// //                     <span className="text-gray-600">Time Saved:</span>
// //                     <span className="font-semibold text-indigo-600">90%</span>
// //                   </div>
// //                 </div>
// //               </div>
    
// //               {/* Recent Activity */}
// //               <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
// //                 <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
// //                   <Activity className="w-5 h-5 mr-2 text-indigo-600" />
// //                   Recent Activity
// //                 </h3>
// //                 <div className="space-y-4">
// //                   <div className="p-3 bg-slate-50 rounded-lg">
// //                     <div className="font-medium text-gray-900 text-sm">
// //                       Project "Downtown Plaza" completed
// //                     </div>
// //                     <div className="text-gray-500 text-xs mt-1">2 hours ago</div>
// //                   </div>
// //                   <div className="p-3 bg-slate-50 rounded-lg">
// //                     <div className="font-medium text-gray-900 text-sm">
// //                       New takeoff started for "Office Complex"
// //                     </div>
// //                     <div className="text-gray-500 text-xs mt-1">5 hours ago</div>
// //                   </div>
// //                   <div className="p-3 bg-slate-50 rounded-lg">
// //                     <div className="font-medium text-gray-900 text-sm">
// //                       AI analysis completed for "Residential Block"
// //                     </div>
// //                     <div className="text-gray-500 text-xs mt-1">1 day ago</div>
// //                   </div>
// //                 </div>
// //               </div>
    
// //               {/* Quick Actions */}
// //               <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
// //                 <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
// //                 <div className="space-y-3">
// //                   <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 px-4 rounded-lg font-medium transition-colors duration-200 flex items-center justify-center">
// //                     <Plus className="w-4 h-4 mr-2" />
// //                     Start New Takeoff
// //                   </button>
// //                   <button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 px-4 rounded-lg font-medium transition-colors duration-200 flex items-center justify-center">
// //                     <Eye className="w-4 h-4 mr-2" />
// //                     View All Projects
// //                   </button>
// //                   <button className="w-full bg-amber-500 hover:bg-amber-600 text-white py-3 px-4 rounded-lg font-medium transition-colors duration-200 flex items-center justify-center">
// //                     <FileText className="w-4 h-4 mr-2" />
// //                     Generate Report
// //                   </button>
// //                 </div>
// //               </div>
    
// //               {/* AI Insights */}
// //               <div className="bg-gradient-to-br from-indigo-600 to-purple-600 text-white p-6 rounded-xl shadow-sm">
// //                 <h3 className="text-lg font-semibold mb-4 flex items-center">
// //                   <TrendingUp className="w-5 h-5 mr-2" />
// //                   AI Insights
// //                 </h3>
// //                 <p className="text-sm opacity-90 leading-relaxed mb-4">
// //                   Your productivity has increased by 85% this month compared to traditional methods.
// //                 </p>
// //                 <div className="flex justify-between items-center">
// //                   <div>
// //                     <div className="text-2xl font-bold">2.3x</div>
// //                     <div className="text-xs opacity-80">Faster Processing</div>
// //                   </div>
// //                   <div>
// //                     <div className="text-2xl font-bold">94%</div>
// //                     <div className="text-xs opacity-80">Accuracy Rate</div>
// //                   </div>
// //                 </div>
// //               </div>
// //             </div>
    
// //             {/* Recent Projects Table */}
// //             <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
// //               <div className="px-6 py-4 border-b border-gray-200">
// //                 <h3 className="text-xl font-semibold text-gray-900">Recent Projects</h3>
// //               </div>
              
// //               <div className="overflow-x-auto">
// //                 <table className="w-full">
// //                   <thead className="bg-slate-50">
// //                     <tr>
// //                       <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
// //                         Project Name
// //                       </th>
// //                       <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
// //                         Status
// //                       </th>
// //                       <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
// //                         Progress
// //                       </th>
// //                       <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
// //                         Last Updated
// //                       </th>
// //                       <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
// //                         Actions
// //                       </th>
// //                     </tr>
// //                   </thead>
// //                   {/* <tbody className="divide-y divide-gray-200">
// //                     {projects.map((project, index) => (
// //                       <tr key={index} className="hover:bg-slate-50 transition-colors">
// //                         <td className="px-6 py-4 text-sm font-medium text-gray-900">
// //                           {project.name}
// //                         </td>
// //                         <td className="px-6 py-4">
// //                           <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getStatusStyles(project.statusColor)}`}>
// //                             {project.status === 'Completed' && <CheckCircle className="w-3 h-3 mr-1" />}
// //                             {project.status === 'In Progress' && <Clock className="w-3 h-3 mr-1" />}
// //                             {project.status === 'Planning' && <Activity className="w-3 h-3 mr-1" />}
// //                             {project.status}
// //                           </span>
// //                         </td>
// //                         <td className="px-6 py-4">
// //                           <div className="flex items-center space-x-3">
// //                             <div className="flex-1 bg-gray-200 rounded-full h-2 max-w-[100px]">
// //                               <div 
// //                                 className={`h-2 rounded-full transition-all duration-300 ${getProgressColor(project.statusColor)}`}
// //                                 style={{ width: `${project.progress}%` }}
// //                               ></div>
// //                             </div>
// //                             <span className="text-sm text-gray-500 min-w-[35px]">
// //                               {project.progress}%
// //                             </span>
// //                           </div>
// //                         </td>
// //                         <td className="px-6 py-4 text-sm text-gray-500">
// //                           {project.updated}
// //                         </td>
// //                         <td className="px-6 py-4">
// //                           <button className="text-indigo-600 hover:text-indigo-700 border border-indigo-200 hover:border-indigo-300 px-3 py-1 rounded-md text-sm font-medium transition-colors duration-200">
// //                             View Details
// //                           </button>
// //                         </td>
// //                       </tr>
// //                     ))}
// //                   </tbody> */}
// //                 </table>
// //               </div>
// //             </div>
// //           </main>
// //         </div>
// //   );
// // }

// 'use client';

// import React, { useEffect, useState } from 'react';
// import { LogOut, Plus, Eye, FileText, TrendingUp, Activity, Clock, CheckCircle } from 'lucide-react';
// import axios from "axios";

// interface User {
//   username: string;
//   email?: string;
// }

// export default function DashboardPage() {
//   const [user, setUser] = useState<User | null>(null);
//   const [loading, setLoading] = useState(true);
//   const [open, setOpen] = useState(false);

//   useEffect(() => {
//     const checkAuth = async () => {
//       const token = localStorage.getItem('authToken');
      
//       const storedUser = localStorage.getItem('user');
//       console.log("dashboard"+storedUser);
//       if (!token) {
//         window.location.href = 'http://localhost:5173/login';
//         return;
//       }

//       if (storedUser) {
//         try {
//          setUser(JSON.parse(storedUser));
          
//         } catch (e) {
//           console.error('Error parsing user data:', e);
//         }
//       }

//       setLoading(false);
//     };

//     checkAuth();
//   }, []);

//   const handleLogout = () => {
//   const authAppUrl = process.env.NEXT_PUBLIC_AUTH_APP_URL;
//   localStorage.removeItem('authToken');
//   localStorage.removeItem('user');
//   window.location.href = `${authAppUrl}/login`;
// };
// //     const handleLogout = async () => {
// //     try {
// //       await axios.post(
// //         "http://127.0.0.1:8000/auth/logout",
// //         {},
// //         {
// //           withCredentials: true, // needed if backend uses cookies
// //           headers: {
// //             Authorization: `Bearer ${localStorage.getItem("authToken")}`, // if required
// //           },
// //         }
// //       );

// //       // Clear local storage
// //       localStorage.removeItem("authToken");
// //       localStorage.removeItem("user");

// //       // Redirect
// //       window.location.href = "http://localhost:5173/login";
// //     } catch (error) {
// //       console.error("Logout error:", error);
// //     }
// //   };

//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
//       </div>
//     );
//   }

//   // Your existing Dashboard JSX here (copy from Dashboard.tsx)
//   return (
//      <div className="min-h-screen bg-slate-50">
//           {/* Header */}
//           <header className="bg-white border-b border-gray-200">
//             <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
//               <div className="flex items-center space-x-2">
//               <div className="text-2xl font-bold">
//                 <img src="neev.avif" alt="Logo" width={200} height={200}  />
//               </div>
//             </div>
    
//               <div className="flex items-center space-x-6">
//                 <span className="text-gray-600">Welcome, {user?.email?.split('@')[0]}!</span>
//                 <div className="relative">
//                     {/* Profile Image */}
//                     <img
//                     src="PROFILE.PNG" // fallback avatar
//                     alt="Profile"
//                     className="w-10 h-10 rounded-full cursor-pointer border"
//                     onClick={() => setOpen(!open)}
//                     />
                    

//                     {/* Dropdown Menu */}
//                     {open && (
//                     <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border p-2 z-50">
//                         <button className="block w-full text-left px-4 py-2 rounded hover:bg-gray-100">
//                         Edit Profile
//                         </button>
//                         <button className="block w-full text-left px-4 py-2 rounded hover:bg-gray-100">
//                         Settings
//                         </button>
//                         <button onClick={handleLogout} className="block w-full text-left px-4 py-2 rounded text-red-600 hover:bg-gray-100">
//                         Logout
//                         </button>
//                     </div>
//                     )}
//                 </div>
//               </div>
//             </div>
//           </header>
    
//           {/* Main Content */}
//           <main className="max-w-7xl mx-auto px-6 py-10">
//             <h1 className="text-4xl font-bold text-gray-900 mb-8">
//               Welcome to your Dashboard!
//             </h1>
    
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
//               {/* Project Stats */}
//               <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
//                 <h3 className="text-lg font-semibold text-gray-900 mb-4">Project Statistics</h3>
//                 <div className="space-y-3">
//                   <div className="flex justify-between items-center">
//                     <span className="text-gray-600">Active Projects:</span>
//                     <span className="font-semibold text-gray-900">12</span>
//                   </div>
//                   <div className="flex justify-between items-center">
//                     <span className="text-gray-600">Completed:</span>
//                     <span className="font-semibold text-emerald-600">45</span>
//                   </div>
//                   <div className="flex justify-between items-center">
//                     <span className="text-gray-600">Time Saved:</span>
//                     <span className="font-semibold text-indigo-600">90%</span>
//                   </div>
//                 </div>
//               </div>
    
//               {/* Recent Activity */}
//               <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
//                 <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
//                   <Activity className="w-5 h-5 mr-2 text-indigo-600" />
//                   Recent Activity
//                 </h3>
//                 <div className="space-y-4">
//                   <div className="p-3 bg-slate-50 rounded-lg">
//                     <div className="font-medium text-gray-900 text-sm">
//                       Project "Downtown Plaza" completed
//                     </div>
//                     <div className="text-gray-500 text-xs mt-1">2 hours ago</div>
//                   </div>
//                   <div className="p-3 bg-slate-50 rounded-lg">
//                     <div className="font-medium text-gray-900 text-sm">
//                       New takeoff started for "Office Complex"
//                     </div>
//                     <div className="text-gray-500 text-xs mt-1">5 hours ago</div>
//                   </div>
//                   <div className="p-3 bg-slate-50 rounded-lg">
//                     <div className="font-medium text-gray-900 text-sm">
//                       AI analysis completed for "Residential Block"
//                     </div>
//                     <div className="text-gray-500 text-xs mt-1">1 day ago</div>
//                   </div>
//                 </div>
//               </div>
    
//               {/* Quick Actions */}
//               <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
//                 <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
//                 <div className="space-y-3">
//                   <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 px-4 rounded-lg font-medium transition-colors duration-200 flex items-center justify-center">
//                     <Plus className="w-4 h-4 mr-2" />
//                     Start New Takeoff
//                   </button>
//                   <button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 px-4 rounded-lg font-medium transition-colors duration-200 flex items-center justify-center">
//                     <Eye className="w-4 h-4 mr-2" />
//                     View All Projects
//                   </button>
//                   <button className="w-full bg-amber-500 hover:bg-amber-600 text-white py-3 px-4 rounded-lg font-medium transition-colors duration-200 flex items-center justify-center">
//                     <FileText className="w-4 h-4 mr-2" />
//                     Generate Report
//                   </button>
//                 </div>
//               </div>
    
//               {/* AI Insights */}
//               <div className="bg-gradient-to-br from-indigo-600 to-purple-600 text-white p-6 rounded-xl shadow-sm">
//                 <h3 className="text-lg font-semibold mb-4 flex items-center">
//                   <TrendingUp className="w-5 h-5 mr-2" />
//                   AI Insights
//                 </h3>
//                 <p className="text-sm opacity-90 leading-relaxed mb-4">
//                   Your productivity has increased by 85% this month compared to traditional methods.
//                 </p>
//                 <div className="flex justify-between items-center">
//                   <div>
//                     <div className="text-2xl font-bold">2.3x</div>
//                     <div className="text-xs opacity-80">Faster Processing</div>
//                   </div>
//                   <div>
//                     <div className="text-2xl font-bold">94%</div>
//                     <div className="text-xs opacity-80">Accuracy Rate</div>
//                   </div>
//                 </div>
//               </div>
//             </div>
    
//             {/* Recent Projects Table */}
//             <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
//               <div className="px-6 py-4 border-b border-gray-200">
//                 <h3 className="text-xl font-semibold text-gray-900">Recent Projects</h3>
//               </div>
              
//               <div className="overflow-x-auto">
//                 <table className="w-full">
//                   <thead className="bg-slate-50">
//                     <tr>
//                       <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
//                         Project Name
//                       </th>
//                       <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
//                         Status
//                       </th>
//                       <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
//                         Progress
//                       </th>
//                       <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
//                         Last Updated
//                       </th>
//                       <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
//                         Actions
//                       </th>
//                     </tr>
//                   </thead>
//                   {/* <tbody className="divide-y divide-gray-200">
//                     {projects.map((project, index) => (
//                       <tr key={index} className="hover:bg-slate-50 transition-colors">
//                         <td className="px-6 py-4 text-sm font-medium text-gray-900">
//                           {project.name}
//                         </td>
//                         <td className="px-6 py-4">
//                           <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getStatusStyles(project.statusColor)}`}>
//                             {project.status === 'Completed' && <CheckCircle className="w-3 h-3 mr-1" />}
//                             {project.status === 'In Progress' && <Clock className="w-3 h-3 mr-1" />}
//                             {project.status === 'Planning' && <Activity className="w-3 h-3 mr-1" />}
//                             {project.status}
//                           </span>
//                         </td>
//                         <td className="px-6 py-4">
//                           <div className="flex items-center space-x-3">
//                             <div className="flex-1 bg-gray-200 rounded-full h-2 max-w-[100px]">
//                               <div 
//                                 className={`h-2 rounded-full transition-all duration-300 ${getProgressColor(project.statusColor)}`}
//                                 style={{ width: `${project.progress}%` }}
//                               ></div>
//                             </div>
//                             <span className="text-sm text-gray-500 min-w-[35px]">
//                               {project.progress}%
//                             </span>
//                           </div>
//                         </td>
//                         <td className="px-6 py-4 text-sm text-gray-500">
//                           {project.updated}
//                         </td>
//                         <td className="px-6 py-4">
//                           <button className="text-indigo-600 hover:text-indigo-700 border border-indigo-200 hover:border-indigo-300 px-3 py-1 rounded-md text-sm font-medium transition-colors duration-200">
//                             View Details
//                           </button>
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody> */}
//                 </table>
//               </div>
//             </div>
//           </main>
//         </div>
//   );
// }

'use client';

import React, { useEffect, useState } from 'react';
import { LogOut, Plus, Eye, FileText, TrendingUp, Activity, Clock, CheckCircle, LayoutDashboard, FolderOpen, Settings, Users, BarChart3, FileStack, HelpCircle, Menu, X, Filter, MoreVertical, Search, Bell } from 'lucide-react';
import axios from "axios";

interface User {
  username: string;
  email?: string;
}

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');

  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem('authToken');
      
      const storedUser = localStorage.getItem('user');
      console.log("dashboard"+storedUser);
      if (!token) {
        window.location.href = 'http://localhost:5173/login';
        return;
      }

      if (storedUser) {
        try {
         setUser(JSON.parse(storedUser));
          
        } catch (e) {
          console.error('Error parsing user data:', e);
        }
      }

      setLoading(false);
    };

    checkAuth();
  }, []);

  const handleLogout = () => {
    const authAppUrl = process.env.NEXT_PUBLIC_AUTH_APP_URL;
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
    window.location.href = `${authAppUrl}/login`;
  };

  const menuItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'projects', icon: FolderOpen, label: 'Projects' },
    { id: 'takeoff', icon: FileStack, label: 'Takeoff' },
    { id: 'analytics', icon: BarChart3, label: 'Analytics' },
    { id: 'team', icon: Users, label: 'Team' },
    { id: 'settings', icon: Settings, label: 'Settings' },
  ];

  // Mock project data
  const projects = [
    { name: 'Downtown Plaza', lead: 'Abu Bin', team: 3, progress: 3, deadline: '20 Days Left', color: 'bg-purple-500' },
    { name: 'Redesign Website', lead: 'Newman John', team: 2, progress: 10, deadline: '5 Days Left', color: 'bg-yellow-500', urgent: true },
    { name: 'Keyword Research for SEO', lead: 'Abu Bin', team: 1, progress: 13, deadline: 'Due Tomorrow', color: 'bg-cyan-500', overdue: true },
    { name: 'Office Complex', lead: 'Newman John', team: 2, progress: 67, deadline: '5 Days Left', color: 'bg-red-500', urgent: true },
    { name: 'Residential Block', lead: 'Joshua Wilson', team: 2, progress: 8, deadline: '11 Days Left', color: 'bg-cyan-500' },
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className={`${sidebarOpen ? 'w-64' : 'w-0'} bg-white border-r border-gray-200 transition-all duration-300 ease-in-out overflow-hidden flex flex-col fixed h-full z-30`}>
        {/* Logo Section */}
        <div className="h-16 px-6 flex items-center border-b border-gray-100">
          <img src="neev.avif" alt="NeevIQ Logo" className="h-7" />
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-6 overflow-y-auto">
          <div className="space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                    activeTab === item.id
                      ? 'bg-blue-50 text-blue-600'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <Icon className="mr-3 w-5 h-5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </nav>

        {/* Bottom Section */}
        <div className="p-3 border-t border-gray-100">
          <button className="w-full flex items-center px-4 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-all duration-200">
            <HelpCircle className="mr-3 w-5 h-5" />
            <span>Help & Support</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className={`flex-1 flex flex-col min-h-screen transition-all duration-300 ${sidebarOpen ? 'ml-64' : 'ml-0'}`}>
        {/* Header */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 sticky top-0 z-20">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <Menu className="w-5 h-5 text-gray-600" />
            </button>
            <h1 className="text-xl font-semibold text-gray-900">Dashboard</h1>
          </div>

          <div className="flex items-center space-x-4">
            <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
              <Bell className="w-5 h-5 text-gray-600" />
            </button>
            <span className="text-sm text-gray-600">
              Welcome, <span className="font-semibold text-gray-900">{user?.email?.split('@')[0]}</span>!
            </span>
            <div className="relative">
              <img
                src="PROFILE.PNG"
                alt="Profile"
                className="w-9 h-9 rounded-full cursor-pointer border-2 border-gray-200 hover:border-blue-400 transition-colors"
                onClick={() => setOpen(!open)}
              />

              {open && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                  <button className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                    Edit Profile
                  </button>
                  <button className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                    Settings
                  </button>
                  <div className="border-t border-gray-200 my-1"></div>
                  <button onClick={handleLogout} className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors">
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto">
            {activeTab === 'dashboard' && (
              <>
                {/* Page Title */}
                <div className="mb-8">
                  <h2 className="text-2xl font-bold text-gray-900">Welcome back!</h2>
                  <p className="text-gray-600 mt-1">Here's what's happening with your projects today.</p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                  {/* Project Stats */}
                  <div className="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-md transition-shadow">
                    <h3 className="text-sm font-semibold text-gray-600 mb-4">Project Statistics</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Active Projects:</span>
                        <span className="text-lg font-bold text-gray-900">12</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Completed:</span>
                        <span className="text-lg font-bold text-emerald-600">45</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Time Saved:</span>
                        <span className="text-lg font-bold text-blue-600">90%</span>
                      </div>
                    </div>
                  </div>

                  {/* Recent Activity */}
                  <div className="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-md transition-shadow">
                    <h3 className="text-sm font-semibold text-gray-600 mb-4 flex items-center">
                      <Activity className="w-5 h-5 mr-2 text-blue-600" />
                      Recent Activity
                    </h3>
                    <div className="space-y-3">
                      <div className="pb-3 border-b border-gray-100 last:border-0 last:pb-0">
                        <div className="text-sm font-medium text-gray-900">
                          Project "Downtown Plaza" completed
                        </div>
                        <div className="text-xs text-gray-500 mt-1">2 hours ago</div>
                      </div>
                      <div className="pb-3 border-b border-gray-100 last:border-0 last:pb-0">
                        <div className="text-sm font-medium text-gray-900">
                          New takeoff started for "Office Complex"
                        </div>
                        <div className="text-xs text-gray-500 mt-1">5 hours ago</div>
                      </div>
                      <div className="pb-3 border-b border-gray-100 last:border-0 last:pb-0">
                        <div className="text-sm font-medium text-gray-900">
                          AI analysis completed for "Residential Block"
                        </div>
                        <div className="text-xs text-gray-500 mt-1">1 day ago</div>
                      </div>
                    </div>
                  </div>

                  {/* Quick Actions */}
                  <div className="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-md transition-shadow">
                    <h3 className="text-sm font-semibold text-gray-600 mb-4">Quick Actions</h3>
                    <div className="space-y-2.5">
                      <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2.5 px-4 rounded-lg text-sm font-medium transition-colors duration-200 flex items-center justify-center">
                        <Plus className="w-4 h-4 mr-2" />
                        Start New Takeoff
                      </button>
                      <button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-2.5 px-4 rounded-lg text-sm font-medium transition-colors duration-200 flex items-center justify-center">
                        <Eye className="w-4 h-4 mr-2" />
                        View All Projects
                      </button>
                      <button className="w-full bg-amber-500 hover:bg-amber-600 text-white py-2.5 px-4 rounded-lg text-sm font-medium transition-colors duration-200 flex items-center justify-center">
                        <FileText className="w-4 h-4 mr-2" />
                        Generate Report
                      </button>
                    </div>
                  </div>

                  {/* AI Insights */}
                  <div className="bg-gradient-to-br from-blue-600 to-purple-600 text-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                    <h3 className="text-sm font-semibold mb-3 flex items-center">
                      <TrendingUp className="w-5 h-5 mr-2" />
                      AI Insights
                    </h3>
                    <p className="text-sm opacity-90 leading-relaxed mb-4">
                      Your productivity has increased by 85% this month compared to traditional methods.
                    </p>
                    <div className="flex justify-between items-center mt-4">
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
              </>
            )}

            {/* Projects View */}
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              {/* Projects Header */}
              <div className="px-6 py-4 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">Projects</h2>
                    <p className="text-sm text-gray-500 mt-1">You have total {projects.length} projects</p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <button className="flex items-center px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                      <Filter className="w-4 h-4 mr-2" />
                      Filtered By
                    </button>
                    <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                      <Plus className="w-4 h-4 mr-2" />
                      Add Project
                    </button>
                  </div>
                </div>
              </div>

              {/* Projects Table */}
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-200">
                      <th className="w-12 px-6 py-3">
                        <input type="checkbox" className="w-4 h-4 rounded border-gray-300" />
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Project Name
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Project Lead
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Team
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Progress
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Deadline
                      </th>
                      <th className="w-12 px-6 py-3"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white">
                    {projects.map((project, idx) => (
                      <tr key={idx} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4">
                          <input type="checkbox" className="w-4 h-4 rounded border-gray-300" />
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center">
                            <div className={`w-10 h-10 ${project.color} rounded-lg flex items-center justify-center text-white font-bold text-sm mr-3`}>
                              {project.name.split(' ').map(w => w[0]).join('').slice(0, 2)}
                            </div>
                            <span className="text-sm font-semibold text-gray-900">{project.name}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-sm text-gray-600">{project.lead}</span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center -space-x-2">
                            {[...Array(Math.min(project.team, 3))].map((_, i) => (
                              <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 border-2 border-white flex items-center justify-center text-white text-xs font-semibold">
                                {String.fromCharCode(65 + i)}
                              </div>
                            ))}
                            {project.team > 3 && (
                              <div className="w-8 h-8 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-gray-600 text-xs font-semibold">
                                +{project.team - 3}
                              </div>
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center space-x-3">
                            <div className="flex-1 bg-gray-200 rounded-full h-2 max-w-[100px]">
                              <div 
                                className="h-2 rounded-full bg-blue-600 transition-all duration-300"
                                style={{ width: `${project.progress}%` }}
                              ></div>
                            </div>
                            <span className="text-sm text-gray-600 min-w-[35px]">
                              {project.progress}%
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center text-sm">
                            <Clock className={`w-4 h-4 mr-1.5 ${project.overdue ? 'text-red-500' : project.urgent ? 'text-yellow-500' : 'text-gray-400'}`} />
                            <span className={project.overdue ? 'text-red-600 font-medium' : project.urgent ? 'text-yellow-600 font-medium' : 'text-gray-600'}>
                              {project.deadline}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                            <MoreVertical className="w-5 h-5 text-gray-400" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}