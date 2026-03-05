import React, { useState } from 'react';
import {
  LayoutDashboard,
  Settings,
  Calendar,
  FileText,
  BarChart3,
  Users,
  CreditCard,
  BookOpen,
  Clock,
  Ticket,
  CheckCircle,
  AlertCircle,
  Search,
  Bell,
  ChevronDown,
  Menu,
  X,
  Plus,
  Edit2,
  Trash2,
  Download,
  Eye,
  Printer,
  Save,
  Filter,
  MoreVertical,
  ArrowRight,
  CheckSquare,
  XSquare,
  UserCheck,
  GraduationCap,
  Layers,
  FileSpreadsheet
} from 'lucide-react';

// --- Mock Data ---

const MOCK_STUDENTS = [
  { id: 'STU001', name: 'Alice Johnson', regNo: '2023001', course: 'B.Sc. CS', year: '2nd', status: 'Eligible' },
  { id: 'STU002', name: 'Bob Smith', regNo: '2023002', course: 'B.Sc. CS', year: '2nd', status: 'Hold' },
  { id: 'STU003', name: 'Charlie Brown', regNo: '2023003', course: 'B.Com', year: '1st', status: 'Eligible' },
  { id: 'STU004', name: 'Diana Prince', regNo: '2023004', course: 'B.A. Eng', year: '3rd', status: 'Eligible' },
  { id: 'STU005', name: 'Evan Wright', regNo: '2023005', course: 'B.Sc. Math', year: '1st', status: 'Fees Pending' },
];

const MOCK_EXAMS = [
  { id: 1, name: 'Semester 1 Finals', type: 'Regular', status: 'Active', startDate: '2023-11-15', endDate: '2023-11-30' },
  { id: 2, name: 'Mid-Term Assessment', type: 'Internal', status: 'Upcoming', startDate: '2024-01-10', endDate: '2024-01-15' },
  { id: 3, name: 'Supplementary Exam', type: 'Arrears', status: 'Completed', startDate: '2023-09-01', endDate: '2023-09-10' },
];

const MOCK_TIMETABLE = [
  { id: 1, date: '2023-11-15', time: '10:00 AM - 01:00 PM', subject: 'Data Structures', code: 'CS201', venue: 'Hall A' },
  { id: 2, date: '2023-11-17', time: '10:00 AM - 01:00 PM', subject: 'Database Systems', code: 'CS202', venue: 'Hall B' },
  { id: 3, date: '2023-11-20', time: '10:00 AM - 01:00 PM', subject: 'Operating Systems', code: 'CS203', venue: 'Hall A' },
];

// --- Reusable Components ---

const Card = ({ children, className = '' }: { children: React.ReactNode; className?: string; key?: any }) => (
  <div className={`bg-white rounded-xl border border-slate-200 shadow-sm ${className}`}>
    {children}
  </div>
);

const SectionTitle = ({ title, subtitle, action }: { title: string; subtitle?: string; action?: React.ReactNode }) => (
  <div className="flex justify-between items-start mb-6">
    <div>
      <h2 className="text-2xl font-bold text-slate-800">{title}</h2>
      {subtitle && <p className="text-slate-500 mt-1">{subtitle}</p>}
    </div>
    {action && <div>{action}</div>}
  </div>
);

const Btn = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  icon: Icon, 
  className = '', 
  onClick,
  disabled
}: { 
  children?: React.ReactNode; 
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'outline'; 
  size?: 'sm' | 'md' | 'lg'; 
  icon?: any; 
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
}) => {
  const baseStyles = "inline-flex items-center justify-center font-medium transition-colors rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-1 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500",
    secondary: "bg-blue-50 text-blue-700 hover:bg-blue-100 focus:ring-blue-500",
    ghost: "text-slate-600 hover:bg-slate-100 focus:ring-slate-400",
    danger: "bg-red-50 text-red-600 hover:bg-red-100 focus:ring-red-500",
    outline: "border border-slate-300 text-slate-700 hover:bg-slate-50 focus:ring-slate-400"
  };
  
  const sizes = {
    sm: "px-3 py-1.5 text-xs",
    md: "px-4 py-2 text-sm",
    lg: "px-6 py-3 text-base"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      {Icon && <Icon className={`w-4 h-4 ${children ? 'mr-2' : ''}`} />}
      {children}
    </button>
  );
};

const Badge = ({ children, color = 'blue', className = '' }: { children: React.ReactNode; color?: 'blue' | 'green' | 'amber' | 'red' | 'slate'; className?: string }) => {
  const colors = {
    blue: "bg-blue-100 text-blue-700 border-blue-200",
    green: "bg-emerald-100 text-emerald-700 border-emerald-200",
    amber: "bg-amber-100 text-amber-700 border-amber-200",
    red: "bg-red-100 text-red-700 border-red-200",
    slate: "bg-slate-100 text-slate-700 border-slate-200"
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${colors[color]} ${className}`}>
      {children}
    </span>
  );
};

const Input = ({ label, type = "text", placeholder, className = "" }: { label?: string; type?: string; placeholder?: string; className?: string }) => (
  <div className={`w-full ${className}`}>
    {label && <label className="block text-sm font-medium text-slate-700 mb-1.5">{label}</label>}
    <input 
      type={type} 
      className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm shadow-sm placeholder-slate-400
      focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
      placeholder={placeholder}
    />
  </div>
);

const Select = ({ label, options, className = "" }: { label?: string; options: string[]; className?: string }) => (
  <div className={`w-full ${className}`}>
    {label && <label className="block text-sm font-medium text-slate-700 mb-1.5">{label}</label>}
    <div className="relative">
      <select className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm shadow-sm appearance-none focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500">
        {options.map((opt, i) => <option key={i}>{opt}</option>)}
      </select>
      <ChevronDown className="absolute right-3 top-2.5 w-4 h-4 text-slate-400 pointer-events-none" />
    </div>
  </div>
);

const StatCard = ({ title, value, icon: Icon, trend, color = "blue" }: { title: string; value: string; icon: any; trend?: string; color?: "blue" | "green" | "amber" | "red" }) => {
  const colorStyles = {
    blue: "bg-blue-50 text-blue-600",
    green: "bg-emerald-50 text-emerald-600",
    amber: "bg-amber-50 text-amber-600",
    red: "bg-red-50 text-red-600"
  };

  return (
    <Card className="p-5">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <h3 className="text-2xl font-bold text-slate-800 mt-1">{value}</h3>
          {trend && <p className="text-xs text-emerald-600 mt-1 font-medium flex items-center">
            <ArrowRight className="w-3 h-3 mr-1 rotate-[-45deg]" /> {trend}
          </p>}
        </div>
        <div className={`p-3 rounded-lg ${colorStyles[color]}`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
    </Card>
  );
};

// --- Page Components ---

const Dashboard = () => (
  <div className="space-y-6">
    <SectionTitle title="Exam Dashboard" subtitle="Overview of current examination activities" />
    
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard title="Active Exams" value="3" icon={ActivityIcon} trend="+1 this month" color="blue" />
      <StatCard title="Upcoming" value="5" icon={Calendar} trend="Next: Nov 15" color="amber" />
      <StatCard title="Registrations" value="1,248" icon={Users} trend="+12% vs last sem" color="green" />
      <StatCard title="Pending Marks" value="12" icon={FileText} color="red" />
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-6">
        <Card className="p-0 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center">
            <h3 className="font-semibold text-slate-800">Active Examinations</h3>
            <Btn variant="ghost" size="sm">View All</Btn>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-slate-500 font-medium">
                <tr>
                  <th className="px-6 py-3">Exam Name</th>
                  <th className="px-6 py-3">Type</th>
                  <th className="px-6 py-3">Date Range</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {MOCK_EXAMS.map((exam) => (
                  <tr key={exam.id} className="hover:bg-slate-50">
                    <td className="px-6 py-3 font-medium text-slate-800">{exam.name}</td>
                    <td className="px-6 py-3 text-slate-600">{exam.type}</td>
                    <td className="px-6 py-3 text-slate-600">{exam.startDate} - {exam.endDate}</td>
                    <td className="px-6 py-3">
                      <Badge color={exam.status === 'Active' ? 'blue' : exam.status === 'Upcoming' ? 'amber' : 'green'}>
                        {exam.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-3">
                      <Btn variant="ghost" size="sm" icon={MoreVertical} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      <div className="space-y-6">
        <Card className="p-5 bg-gradient-to-br from-blue-600 to-blue-700 text-white border-none">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="font-semibold text-lg">Quick Actions</h3>
              <p className="text-blue-100 text-sm opacity-90">Common tasks for today</p>
            </div>
            <div className="p-2 bg-white/10 rounded-lg">
              <Layers className="w-5 h-5" />
            </div>
          </div>
          <div className="space-y-2">
            <button className="w-full text-left px-3 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm font-medium transition-colors flex items-center">
              <Plus className="w-4 h-4 mr-2" /> Create New Exam
            </button>
            <button className="w-full text-left px-3 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm font-medium transition-colors flex items-center">
              <Printer className="w-4 h-4 mr-2" /> Print Hall Tickets
            </button>
            <button className="w-full text-left px-3 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm font-medium transition-colors flex items-center">
              <FileText className="w-4 h-4 mr-2" /> Enter Marks
            </button>
          </div>
        </Card>

        <Card className="p-5 border-l-4 border-l-amber-500">
          <div className="flex items-start space-x-3">
            <AlertCircle className="w-5 h-5 text-amber-500 mt-0.5" />
            <div>
              <h4 className="font-semibold text-slate-800">Pending Approval</h4>
              <p className="text-sm text-slate-600 mt-1">3 result sets are waiting for your approval before publishing.</p>
              <Btn variant="outline" size="sm" className="mt-3 text-amber-700 border-amber-200 hover:bg-amber-50">Review Now</Btn>
            </div>
          </div>
        </Card>
      </div>
    </div>
  </div>
);

const AcademicSetup = () => (
  <div className="space-y-6">
    <SectionTitle title="Academic Setup" subtitle="Manage years, courses, and subjects" 
      action={<Btn icon={Plus}>Add New</Btn>}
    />
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <Card className="p-6">
        <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 mb-4">
          <Calendar className="w-6 h-6" />
        </div>
        <h3 className="text-lg font-bold text-slate-800">Academic Years</h3>
        <p className="text-slate-500 text-sm mt-1 mb-4">Manage academic sessions and terms.</p>
        <div className="flex justify-between items-center text-sm">
          <span className="font-medium text-slate-700">Current: 2023-2024</span>
          <Btn variant="secondary" size="sm">Manage</Btn>
        </div>
      </Card>
      <Card className="p-6">
        <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600 mb-4">
          <GraduationCap className="w-6 h-6" />
        </div>
        <h3 className="text-lg font-bold text-slate-800">Groups & Courses</h3>
        <p className="text-slate-500 text-sm mt-1 mb-4">Define departments, degrees and batches.</p>
        <div className="flex justify-between items-center text-sm">
          <span className="font-medium text-slate-700">12 Active Courses</span>
          <Btn variant="secondary" size="sm">Manage</Btn>
        </div>
      </Card>
      <Card className="p-6">
        <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600 mb-4">
          <BookOpen className="w-6 h-6" />
        </div>
        <h3 className="text-lg font-bold text-slate-800">Subjects</h3>
        <p className="text-slate-500 text-sm mt-1 mb-4">Map subjects to courses and semesters.</p>
        <div className="flex justify-between items-center text-sm">
          <span className="font-medium text-slate-700">145 Total Subjects</span>
          <Btn variant="secondary" size="sm">Manage</Btn>
        </div>
      </Card>
    </div>
  </div>
);

const StudentDetails = () => (
  <div className="space-y-6">
    <SectionTitle title="Student Details" subtitle="View and manage student eligibility" />
    
    <Card className="p-4">
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
          <input type="text" placeholder="Search by name or register number..." className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
        </div>
        <div className="flex gap-2">
          <Select options={['All Courses', 'B.Sc. CS', 'B.Com', 'B.A. Eng']} className="w-40" />
          <Select options={['All Years', '1st', '2nd', '3rd']} className="w-32" />
          <Btn variant="outline" icon={Filter}>Filter</Btn>
        </div>
      </div>
    </Card>

    <Card className="overflow-hidden">
      <table className="w-full text-sm text-left">
        <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-200">
          <tr>
            <th className="px-6 py-3">Reg No</th>
            <th className="px-6 py-3">Name</th>
            <th className="px-6 py-3">Course</th>
            <th className="px-6 py-3">Year</th>
            <th className="px-6 py-3">Status</th>
            <th className="px-6 py-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {MOCK_STUDENTS.map((student) => (
            <tr key={student.id} className="hover:bg-slate-50">
              <td className="px-6 py-3 font-mono text-slate-600">{student.regNo}</td>
              <td className="px-6 py-3 font-medium text-slate-800">{student.name}</td>
              <td className="px-6 py-3 text-slate-600">{student.course}</td>
              <td className="px-6 py-3 text-slate-600">{student.year}</td>
              <td className="px-6 py-3">
                <Badge color={student.status === 'Eligible' ? 'green' : student.status === 'Hold' ? 'red' : 'amber'}>
                  {student.status}
                </Badge>
              </td>
              <td className="px-6 py-3 text-right">
                <Btn variant="ghost" size="sm" icon={Edit2} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="px-6 py-4 border-t border-slate-100 flex justify-between items-center text-sm text-slate-500">
        <span>Showing 1-5 of 120 students</span>
        <div className="flex gap-2">
          <Btn variant="outline" size="sm" disabled>Previous</Btn>
          <Btn variant="outline" size="sm">Next</Btn>
        </div>
      </div>
    </Card>
  </div>
);

const FeesGeneration = () => (
  <div className="space-y-6">
    <SectionTitle title="Fees Generation" subtitle="Configure exam fees and generate invoices" />
    
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <Card className="p-6 lg:col-span-1 h-fit">
        <h3 className="font-bold text-slate-800 mb-4">Fee Configuration</h3>
        <div className="space-y-4">
          <Select label="Select Exam" options={['Semester 1 Finals', 'Mid-Term Assessment']} />
          <Select label="Course" options={['B.Sc. Computer Science', 'B.Com', 'All Courses']} />
          <Input label="Fee Amount (per subject)" type="number" placeholder="e.g. 500" />
          <Input label="Due Date" type="date" />
          <Btn className="w-full mt-2" icon={CheckCircle}>Generate Invoices</Btn>
        </div>
      </Card>

      <Card className="p-6 lg:col-span-2">
        <h3 className="font-bold text-slate-800 mb-4">Invoice Summary</h3>
        <div className="space-y-4">
          {[
            { course: 'B.Sc. Computer Science', total: '$12,500', paid: 65, count: 45 },
            { course: 'B.Com', total: '$18,200', paid: 40, count: 62 },
            { course: 'B.A. English', total: '$8,400', paid: 85, count: 30 },
          ].map((item, i) => (
            <div key={i} className="border border-slate-100 rounded-lg p-4">
              <div className="flex justify-between items-center mb-2">
                <h4 className="font-medium text-slate-800">{item.course}</h4>
                <span className="font-bold text-slate-800">{item.total}</span>
              </div>
              <div className="flex justify-between text-xs text-slate-500 mb-2">
                <span>{item.count} Students</span>
                <span>{item.paid}% Paid</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2">
                <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${item.paid}%` }}></div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  </div>
);

const ExamNameCreation = () => (
  <div className="space-y-6">
    <SectionTitle title="Create Exam" subtitle="Define new examination sessions" />
    
    <Card className="p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input label="Exam Name" placeholder="e.g. Nov/Dec 2023 Semester Exams" />
        <Select label="Academic Year" options={['2023-2024', '2024-2025']} />
        <Select label="Exam Type" options={['Regular', 'Arrears', 'Special']} />
        <Select label="Session" options={['Nov/Dec', 'Apr/May']} />
        <Input label="Start Date" type="date" />
        <Input label="End Date" type="date" />
      </div>
      <div className="mt-6 flex justify-end gap-3">
        <Btn variant="ghost">Cancel</Btn>
        <Btn icon={Save}>Save Exam</Btn>
      </div>
    </Card>

    <Card>
      <div className="px-6 py-4 border-b border-slate-100 font-semibold text-slate-800">Existing Exams</div>
      <table className="w-full text-sm text-left">
        <thead className="bg-slate-50 text-slate-500 font-medium">
          <tr>
            <th className="px-6 py-3">Name</th>
            <th className="px-6 py-3">Type</th>
            <th className="px-6 py-3">Session</th>
            <th className="px-6 py-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {MOCK_EXAMS.map((exam) => (
            <tr key={exam.id} className="hover:bg-slate-50">
              <td className="px-6 py-3 font-medium text-slate-800">{exam.name}</td>
              <td className="px-6 py-3 text-slate-600">{exam.type}</td>
              <td className="px-6 py-3 text-slate-600">Nov/Dec</td>
              <td className="px-6 py-3 text-right">
                <Btn variant="ghost" size="sm" icon={Edit2} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  </div>
);

const SubjectMapping = () => (
  <div className="space-y-6">
    <SectionTitle title="Subject Mapping" subtitle="Map subjects to exams and track payments" />
    
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <Card className="p-6 h-fit">
        <h3 className="font-bold text-slate-800 mb-4">Map Subjects</h3>
        <div className="space-y-4">
          <Select label="Select Exam" options={['Semester 1 Finals']} />
          <Select label="Course" options={['B.Sc. CS']} />
          <Select label="Semester" options={['1', '2', '3', '4', '5', '6']} />
          <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 text-sm">
            <div className="flex items-center gap-2 mb-2">
              <input type="checkbox" className="rounded text-blue-600" checked readOnly />
              <span>CS101 - Programming in C</span>
            </div>
            <div className="flex items-center gap-2 mb-2">
              <input type="checkbox" className="rounded text-blue-600" checked readOnly />
              <span>CS102 - Digital Logic</span>
            </div>
            <div className="flex items-center gap-2">
              <input type="checkbox" className="rounded text-blue-600" />
              <span>MAT101 - Allied Math I</span>
            </div>
          </div>
          <Btn className="w-full" icon={Plus}>Map Selected</Btn>
        </div>
      </Card>

      <Card className="p-6 lg:col-span-2">
        <h3 className="font-bold text-slate-800 mb-4">Mapped Subjects & Payment Status</h3>
        <div className="space-y-4">
          {[
            { code: 'CS201', name: 'Data Structures', students: 45, paid: 42 },
            { code: 'CS202', name: 'Database Management Systems', students: 45, paid: 40 },
            { code: 'CS203', name: 'Operating Systems', students: 45, paid: 45 },
            { code: 'CS204', name: 'Java Programming', students: 45, paid: 38 },
          ].map((sub, i) => (
            <div key={i} className="flex items-center justify-between p-3 border border-slate-100 rounded-lg hover:bg-slate-50">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs bg-slate-100 px-2 py-0.5 rounded text-slate-600">{sub.code}</span>
                  <span className="font-medium text-slate-800">{sub.name}</span>
                </div>
                <div className="mt-2 w-full max-w-xs bg-slate-200 rounded-full h-1.5">
                  <div className="bg-emerald-500 h-1.5 rounded-full" style={{ width: `${(sub.paid / sub.students) * 100}%` }}></div>
                </div>
              </div>
              <div className="text-right pl-4">
                <div className="text-sm font-bold text-slate-700">{sub.paid}/{sub.students}</div>
                <div className="text-xs text-slate-500">Paid</div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  </div>
);

const Timetable = () => (
  <div className="space-y-6">
    <SectionTitle title="Exam Timetable" subtitle="Schedule dates and venues" action={<Btn icon={Plus}>Add Session</Btn>} />
    
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {MOCK_TIMETABLE.map((slot) => (
        <Card key={slot.id} className="p-5 border-l-4 border-l-blue-500">
          <div className="flex justify-between items-start mb-3">
            <div className="bg-blue-50 text-blue-700 px-2 py-1 rounded text-xs font-bold uppercase">{slot.date}</div>
            <div className="flex gap-1">
              <button className="p-1 text-slate-400 hover:text-blue-600"><Edit2 className="w-4 h-4" /></button>
              <button className="p-1 text-slate-400 hover:text-red-600"><Trash2 className="w-4 h-4" /></button>
            </div>
          </div>
          <h4 className="font-bold text-slate-800 text-lg">{slot.subject}</h4>
          <p className="text-slate-500 text-sm font-mono mb-4">{slot.code}</p>
          
          <div className="flex items-center gap-2 text-sm text-slate-600 mb-1">
            <Clock className="w-4 h-4" /> {slot.time}
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <Users className="w-4 h-4" /> {slot.venue}
          </div>
        </Card>
      ))}
      
      <button className="border-2 border-dashed border-slate-300 rounded-xl p-6 flex flex-col items-center justify-center text-slate-400 hover:border-blue-400 hover:text-blue-500 transition-colors h-full min-h-[200px]">
        <Plus className="w-8 h-8 mb-2" />
        <span className="font-medium">Add New Slot</span>
      </button>
    </div>
  </div>
);

const HallTicket = () => (
  <div className="space-y-6">
    <SectionTitle title="Hall Tickets" subtitle="Generate and download hall tickets" />
    
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-1 space-y-6">
        <Card className="p-6">
          <h3 className="font-bold text-slate-800 mb-4">Select Batch</h3>
          <div className="space-y-4">
            <Select label="Exam" options={['Semester 1 Finals']} />
            <Select label="Course" options={['B.Sc. CS']} />
            <Select label="Year" options={['2nd Year']} />
            <Btn className="w-full" icon={Search}>Fetch Students</Btn>
          </div>
        </Card>
        
        <Card className="p-0 overflow-hidden">
          <div className="px-4 py-3 bg-slate-50 border-b border-slate-100 font-medium text-sm text-slate-700">Student List</div>
          <div className="divide-y divide-slate-100 max-h-[400px] overflow-y-auto">
            {MOCK_STUDENTS.slice(0, 3).map((stu) => (
              <div key={stu.id} className="p-3 flex justify-between items-center hover:bg-slate-50">
                <div>
                  <div className="font-medium text-sm text-slate-800">{stu.name}</div>
                  <div className="text-xs text-slate-500">{stu.regNo}</div>
                </div>
                <Btn variant="ghost" size="sm" icon={Download} />
              </div>
            ))}
          </div>
          <div className="p-3 border-t border-slate-100">
            <Btn variant="secondary" size="sm" className="w-full" onClick={() => window.print()}>Download All</Btn>
          </div>
        </Card>
      </div>

      <div className="lg:col-span-2">
        <Card className="p-8 bg-slate-500/5 border-dashed border-2 border-slate-300 min-h-[600px] flex items-center justify-center">
          <div className="bg-white w-full max-w-md shadow-lg border border-slate-200 p-6 relative print:shadow-none print:border-none">
            <div className="absolute top-0 left-0 w-full h-2 bg-blue-600"></div>
            <div className="text-center mb-6 border-b border-slate-100 pb-4">
              <h2 className="font-bold text-xl text-slate-800">University of Excellence</h2>
              <p className="text-sm text-slate-500 uppercase tracking-wider mt-1">Semester Examination - Nov 2023</p>
              <div className="mt-2 inline-block px-3 py-1 bg-blue-50 text-blue-700 text-xs font-bold uppercase rounded border border-blue-100">Hall Ticket</div>
            </div>
            
            <div className="flex gap-4 mb-6">
              <div className="w-24 h-32 bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400 text-xs">
                Photo
              </div>
              <div className="flex-1 space-y-2 text-sm">
                <div className="grid grid-cols-3"><span className="text-slate-500">Name:</span> <span className="col-span-2 font-bold">Alice Johnson</span></div>
                <div className="grid grid-cols-3"><span className="text-slate-500">Reg No:</span> <span className="col-span-2 font-mono">2023001</span></div>
                <div className="grid grid-cols-3"><span className="text-slate-500">Course:</span> <span className="col-span-2">B.Sc. Computer Science</span></div>
                <div className="grid grid-cols-3"><span className="text-slate-500">Seat No:</span> <span className="col-span-2 font-mono bg-yellow-100 px-1 w-fit">A-14</span></div>
              </div>
            </div>

            <table className="w-full text-xs border border-slate-200 mb-6">
              <thead className="bg-slate-50">
                <tr>
                  <th className="border p-2 text-left">Date</th>
                  <th className="border p-2 text-left">Code</th>
                  <th className="border p-2 text-left">Subject</th>
                  <th className="border p-2 text-center">Sign</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border p-2">15/11/23</td>
                  <td className="border p-2">CS201</td>
                  <td className="border p-2">Data Structures</td>
                  <td className="border p-2"></td>
                </tr>
                <tr>
                  <td className="border p-2">17/11/23</td>
                  <td className="border p-2">CS202</td>
                  <td className="border p-2">Database Systems</td>
                  <td className="border p-2"></td>
                </tr>
              </tbody>
            </table>
            
            <div className="text-center text-xs text-slate-400 mt-8">
              <p>Controller of Examinations</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  </div>
);

const MarkEntry = () => {
  const [marks, setMarks] = useState<Record<string, string>>({ 'STU001': '85', 'STU002': '32' });

  const handleMarkChange = (id: string, val: string) => {
    setMarks(prev => ({ ...prev, [id]: val }));
  };

  return (
    <div className="space-y-6">
      <SectionTitle title="Mark Entry" subtitle="Enter marks for specific subjects" action={<Btn icon={Save}>Save Marks</Btn>} />
      
      <Card className="p-4 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Select label="Exam" options={['Semester 1 Finals']} />
          <Select label="Subject" options={['CS201 - Data Structures']} />
          <Select label="Staff" options={['Dr. Alan Turing']} />
          <div className="flex items-end">
            <Btn variant="secondary" className="w-full" icon={Search}>Load Students</Btn>
          </div>
        </div>
      </Card>

      <Card>
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 text-slate-500 font-medium">
            <tr>
              <th className="px-6 py-3">Reg No</th>
              <th className="px-6 py-3">Student Name</th>
              <th className="px-6 py-3 w-32">Marks (100)</th>
              <th className="px-6 py-3">Result</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {MOCK_STUDENTS.slice(0, 4).map((stu) => {
              const mark = parseInt(marks[stu.id] || '0');
              const isPass = mark >= 40;
              return (
                <tr key={stu.id} className="hover:bg-slate-50">
                  <td className="px-6 py-3 font-mono text-slate-600">{stu.regNo}</td>
                  <td className="px-6 py-3 font-medium text-slate-800">{stu.name}</td>
                  <td className="px-6 py-3">
                    <input 
                      type="number" 
                      className="w-20 px-2 py-1 border border-slate-300 rounded text-center focus:outline-none focus:border-blue-500"
                      value={marks[stu.id] || ''}
                      onChange={(e) => handleMarkChange(stu.id, e.target.value)}
                      placeholder="-"
                    />
                  </td>
                  <td className="px-6 py-3">
                    {marks[stu.id] ? (
                      <Badge color={isPass ? 'green' : 'red'}>{isPass ? 'PASS' : 'FAIL'}</Badge>
                    ) : (
                      <span className="text-slate-400">-</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Card>
    </div>
  );
};

const ResultPublish = () => (
  <div className="space-y-6">
    <SectionTitle title="Result Publishing" subtitle="Review and publish exam results" />
    
    <div className="grid grid-cols-1 gap-4">
      {[
        { subject: 'Data Structures', code: 'CS201', status: 'Submitted', step: 1 },
        { subject: 'Database Systems', code: 'CS202', status: 'Reviewed', step: 2 },
        { subject: 'Operating Systems', code: 'CS203', status: 'Approved', step: 3 },
      ].map((item, i) => (
        <Card key={i} className="p-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h3 className="font-bold text-slate-800 text-lg">{item.subject}</h3>
                <span className="font-mono text-xs bg-slate-100 px-2 py-1 rounded text-slate-600">{item.code}</span>
              </div>
              <div className="flex items-center gap-2">
                {['Submitted', 'Reviewed', 'Approved', 'Published'].map((step, idx) => (
                  <React.Fragment key={step}>
                    <div className={`flex items-center gap-1 text-xs font-medium ${idx + 1 <= item.step ? 'text-blue-600' : 'text-slate-300'}`}>
                      <div className={`w-4 h-4 rounded-full flex items-center justify-center border ${idx + 1 <= item.step ? 'bg-blue-600 border-blue-600 text-white' : 'border-slate-300'}`}>
                        {idx + 1 < item.step ? <CheckCircle className="w-3 h-3" /> : idx + 1}
                      </div>
                      {step}
                    </div>
                    {idx < 3 && <div className={`w-8 h-0.5 ${idx + 1 < item.step ? 'bg-blue-600' : 'bg-slate-200'}`}></div>}
                  </React.Fragment>
                ))}
              </div>
            </div>
            <div className="flex gap-3">
              <Btn variant="outline" size="sm" icon={Eye}>View</Btn>
              {item.status === 'Submitted' && <Btn size="sm" icon={CheckSquare}>Review</Btn>}
              {item.status === 'Reviewed' && <Btn size="sm" icon={UserCheck}>Approve</Btn>}
              {item.status === 'Approved' && <Btn size="sm" icon={CheckCircle} className="bg-emerald-600 hover:bg-emerald-700">Publish</Btn>}
            </div>
          </div>
        </Card>
      ))}
    </div>
  </div>
);

const Promotion = () => (
  <div className="space-y-6">
    <SectionTitle title="Student Promotion" subtitle="Promote students to next academic year" />
    
    <Card className="p-6 mb-6">
      <h3 className="font-bold text-slate-800 mb-4">Promotion Rules</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">Min Credits Required</label>
          <input type="number" className="w-full border border-slate-300 rounded-lg px-3 py-2" defaultValue={20} />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">Max Arrears Allowed</label>
          <input type="number" className="w-full border border-slate-300 rounded-lg px-3 py-2" defaultValue={2} />
        </div>
        <div className="flex items-end">
          <Btn className="w-full" icon={CheckCircle}>Apply Rules</Btn>
        </div>
      </div>
    </Card>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-xl text-center">
        <div className="text-2xl font-bold text-emerald-700">42</div>
        <div className="text-sm text-emerald-600">Eligible for Promotion</div>
      </div>
      <div className="bg-red-50 border border-red-100 p-4 rounded-xl text-center">
        <div className="text-2xl font-bold text-red-700">3</div>
        <div className="text-sm text-red-600">Not Eligible</div>
      </div>
      <div className="bg-amber-50 border border-amber-100 p-4 rounded-xl text-center">
        <div className="text-2xl font-bold text-amber-700">5</div>
        <div className="text-sm text-amber-600">Withheld / Pending</div>
      </div>
    </div>

    <Card>
      <table className="w-full text-sm text-left">
        <thead className="bg-slate-50 text-slate-500 font-medium">
          <tr>
            <th className="px-6 py-3">Student</th>
            <th className="px-6 py-3">Credits</th>
            <th className="px-6 py-3">Arrears</th>
            <th className="px-6 py-3">Status</th>
            <th className="px-6 py-3 text-right">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {[
            { name: 'Alice Johnson', credits: 24, arrears: 0, status: 'Promote' },
            { name: 'Bob Smith', credits: 18, arrears: 3, status: 'Retain' },
            { name: 'Charlie Brown', credits: 22, arrears: 1, status: 'Promote' },
          ].map((stu, i) => (
            <tr key={i} className="hover:bg-slate-50">
              <td className="px-6 py-3 font-medium text-slate-800">{stu.name}</td>
              <td className="px-6 py-3">{stu.credits}</td>
              <td className="px-6 py-3">{stu.arrears}</td>
              <td className="px-6 py-3">
                <Badge color={stu.status === 'Promote' ? 'green' : 'red'}>{stu.status}</Badge>
              </td>
              <td className="px-6 py-3 text-right">
                <Btn variant="ghost" size="sm">{stu.status === 'Promote' ? 'Promote' : 'Hold'}</Btn>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  </div>
);

const MarkReports = () => (
  <div className="space-y-6">
    <SectionTitle title="Mark Reports" subtitle="Statistical analysis of results" action={<Btn variant="outline" icon={Download}>Export PDF</Btn>} />
    
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <Card className="p-6 lg:col-span-2">
        <h3 className="font-bold text-slate-800 mb-6">Subject Performance</h3>
        <div className="space-y-6">
          {[
            { name: 'Data Structures', avg: 78, max: 98, min: 45 },
            { name: 'Database Systems', avg: 72, max: 95, min: 32 },
            { name: 'Operating Systems', avg: 65, max: 92, min: 28 },
            { name: 'Mathematics I', avg: 58, max: 100, min: 12 },
          ].map((sub, i) => (
            <div key={i}>
              <div className="flex justify-between text-sm mb-1">
                <span className="font-medium text-slate-700">{sub.name}</span>
                <span className="text-slate-500">Avg: {sub.avg}%</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2.5 mb-1">
                <div className={`h-2.5 rounded-full ${sub.avg > 75 ? 'bg-emerald-500' : sub.avg > 60 ? 'bg-blue-500' : 'bg-amber-500'}`} style={{ width: `${sub.avg}%` }}></div>
              </div>
              <div className="flex justify-between text-xs text-slate-400">
                <span>Min: {sub.min}</span>
                <span>Max: {sub.max}</span>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-6 flex flex-col items-center justify-center">
        <h3 className="font-bold text-slate-800 mb-6 w-full text-left">Overall Pass Rate</h3>
        <div className="relative w-48 h-48">
          <svg className="w-full h-full transform -rotate-90">
            <circle cx="96" cy="96" r="80" stroke="#f1f5f9" strokeWidth="24" fill="transparent" />
            <circle cx="96" cy="96" r="80" stroke="#2563eb" strokeWidth="24" fill="transparent" strokeDasharray="502" strokeDashoffset={502 - (502 * 0.82)} className="transition-all duration-1000 ease-out" />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-4xl font-bold text-slate-800">82%</span>
            <span className="text-sm text-slate-500">Passed</span>
          </div>
        </div>
        <div className="mt-6 w-full space-y-2">
          <div className="flex justify-between text-sm">
            <span className="flex items-center gap-2"><div className="w-3 h-3 bg-blue-600 rounded-full"></div> Passed</span>
            <span className="font-bold">145</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="flex items-center gap-2"><div className="w-3 h-3 bg-slate-200 rounded-full"></div> Failed</span>
            <span className="font-bold">32</span>
          </div>
        </div>
      </Card>
    </div>
  </div>
);

const Payment = () => (
  <div className="space-y-6">
    <SectionTitle title="Payment Validation" subtitle="Validate student payments before registration" />
    
    <Card className="p-6">
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <Input placeholder="Search by Reg No or Transaction ID..." className="flex-1" />
        <Select options={['All Status', 'Pending', 'Verified', 'Rejected']} className="w-48" />
        <Btn icon={Search}>Search</Btn>
      </div>

      <table className="w-full text-sm text-left">
        <thead className="bg-slate-50 text-slate-500 font-medium">
          <tr>
            <th className="px-6 py-3">Reg No</th>
            <th className="px-6 py-3">Student Name</th>
            <th className="px-6 py-3">Amount</th>
            <th className="px-6 py-3">Transaction ID</th>
            <th className="px-6 py-3">Date</th>
            <th className="px-6 py-3">Status</th>
            <th className="px-6 py-3 text-right">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {[
            { reg: '2023001', name: 'Alice Johnson', amount: '$500', tid: 'TXN123456', date: '2023-11-01', status: 'Verified' },
            { reg: '2023005', name: 'Evan Wright', amount: '$500', tid: 'TXN789012', date: '2023-11-02', status: 'Pending' },
          ].map((item, i) => (
            <tr key={i} className="hover:bg-slate-50">
              <td className="px-6 py-3 font-mono text-slate-600">{item.reg}</td>
              <td className="px-6 py-3 font-medium text-slate-800">{item.name}</td>
              <td className="px-6 py-3">{item.amount}</td>
              <td className="px-6 py-3 font-mono text-xs text-slate-500">{item.tid}</td>
              <td className="px-6 py-3 text-slate-600">{item.date}</td>
              <td className="px-6 py-3">
                <Badge color={item.status === 'Verified' ? 'green' : 'amber'}>{item.status}</Badge>
              </td>
              <td className="px-6 py-3 text-right">
                {item.status === 'Pending' && (
                  <div className="flex justify-end gap-2">
                    <Btn size="sm" variant="ghost" className="text-green-600 hover:bg-green-50" icon={CheckCircle}>Approve</Btn>
                    <Btn size="sm" variant="ghost" className="text-red-600 hover:bg-red-50" icon={X}>Reject</Btn>
                  </div>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  </div>
);

const Registration = () => (
  <div className="space-y-6">
    <SectionTitle title="Registration & Timetable" subtitle="Finalise registrations and view schedule" />
    
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <Card className="p-6 lg:col-span-2">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-slate-800">Registration Summary</h3>
          <Btn variant="outline" size="sm" icon={Download}>Export List</Btn>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div className="bg-blue-50 p-4 rounded-xl">
            <div className="text-2xl font-bold text-blue-700">1,248</div>
            <div className="text-xs text-blue-600">Total Registered</div>
          </div>
          <div className="bg-emerald-50 p-4 rounded-xl">
            <div className="text-2xl font-bold text-emerald-700">1,150</div>
            <div className="text-xs text-emerald-600">Approved</div>
          </div>
          <div className="bg-amber-50 p-4 rounded-xl">
            <div className="text-2xl font-bold text-amber-700">98</div>
            <div className="text-xs text-amber-600">Pending Approval</div>
          </div>
        </div>
        
        <div className="space-y-3">
          <h4 className="font-medium text-slate-700 text-sm">Recent Registrations</h4>
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-center justify-between p-3 border border-slate-100 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center text-xs font-bold text-slate-500">ST</div>
                <div>
                  <div className="text-sm font-medium text-slate-800">Student Name {i}</div>
                  <div className="text-xs text-slate-500">B.Sc. CS - 2nd Year</div>
                </div>
              </div>
              <Badge color="green">Registered</Badge>
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="font-bold text-slate-800 mb-4">Student Timetable View</h3>
        <div className="space-y-4">
          <Input placeholder="Enter Reg No to view..." />
          <Btn className="w-full" icon={Search}>View Timetable</Btn>
          
          <div className="mt-6 pt-6 border-t border-slate-100">
            <div className="text-xs font-bold text-slate-400 uppercase mb-2">Upcoming Exams</div>
            <div className="space-y-3">
              <div className="p-3 bg-blue-50 rounded-lg border border-blue-100">
                <div className="text-xs font-bold text-blue-700 mb-1">Nov 15, 2023</div>
                <div className="text-sm font-medium text-slate-800">Data Structures</div>
                <div className="text-xs text-slate-500">10:00 AM - 01:00 PM</div>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                <div className="text-xs font-bold text-slate-600 mb-1">Nov 17, 2023</div>
                <div className="text-sm font-medium text-slate-800">Database Systems</div>
                <div className="text-xs text-slate-500">10:00 AM - 01:00 PM</div>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  </div>
);

const PracticalAllocation = () => (
  <div className="space-y-6">
    <SectionTitle title="Seat Allocation" subtitle="Assign exam halls and seats" action={<Btn variant="outline" icon={Download}>Export Plan</Btn>} />
    
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <Card className="p-6">
        <h3 className="font-bold text-slate-800 mb-4">Allocation Config</h3>
        <div className="space-y-4">
          <Select label="Exam Session" options={['Nov/Dec 2023']} />
          <Select label="Date" options={['15 Nov 2023', '17 Nov 2023']} />
          <Select label="Hall" options={['Hall A (Capacity: 60)', 'Hall B (Capacity: 40)']} />
          <div className="pt-2">
            <label className="flex items-center gap-2 text-sm text-slate-700 mb-2">
              <input type="radio" name="mode" defaultChecked /> Auto-Allocate
            </label>
            <label className="flex items-center gap-2 text-sm text-slate-700">
              <input type="radio" name="mode" /> Manual Override
            </label>
          </div>
          <Btn className="w-full mt-2" icon={Users}>Allocate Seats</Btn>
        </div>
      </Card>

      <Card className="p-6 lg:col-span-2">
        <h3 className="font-bold text-slate-800 mb-4">Seating Plan Preview - Hall A</h3>
        <div className="grid grid-cols-6 gap-2">
          {Array.from({ length: 24 }).map((_, i) => (
            <div key={i} className={`aspect-square rounded-lg flex items-center justify-center text-xs font-mono border ${i % 3 === 0 ? 'bg-slate-100 text-slate-400 border-slate-200' : 'bg-blue-50 text-blue-700 border-blue-200'}`}>
              {i % 3 === 0 ? 'EMPTY' : `A-${i+1}`}
            </div>
          ))}
        </div>
        <div className="mt-4 flex gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-1"><div className="w-3 h-3 bg-blue-50 border border-blue-200 rounded"></div> Occupied</div>
          <div className="flex items-center gap-1"><div className="w-3 h-3 bg-slate-100 border border-slate-200 rounded"></div> Empty</div>
        </div>
      </Card>
    </div>
  </div>
);

const Decoding = () => (
  <div className="space-y-6">
    <SectionTitle title="Decoding" subtitle="Map answer sheet dummy codes to register numbers" />
    
    <Card className="p-6">
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <Select options={['Semester 1 Finals']} className="w-64" />
        <Select options={['CS201 - Data Structures']} className="w-64" />
        <Btn icon={CheckCircle}>Generate Codes</Btn>
      </div>

      <table className="w-full text-sm text-left">
        <thead className="bg-slate-50 text-slate-500 font-medium">
          <tr>
            <th className="px-6 py-3">Dummy Code</th>
            <th className="px-6 py-3">Reg No (Hidden)</th>
            <th className="px-6 py-3">Status</th>
            <th className="px-6 py-3 text-right">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {[
            { code: 'DUM-8821', reg: '2023001', status: 'Mapped' },
            { code: 'DUM-9932', reg: '2023002', status: 'Mapped' },
            { code: 'DUM-1102', reg: '2023003', status: 'Pending' },
          ].map((item, i) => (
            <tr key={i} className="hover:bg-slate-50">
              <td className="px-6 py-3 font-mono font-bold text-slate-800">{item.code}</td>
              <td className="px-6 py-3 font-mono text-slate-400">******</td>
              <td className="px-6 py-3">
                <Badge color={item.status === 'Mapped' ? 'green' : 'amber'}>{item.status}</Badge>
              </td>
              <td className="px-6 py-3 text-right">
                <Btn variant="ghost" size="sm" icon={Eye} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  </div>
);

const Revaluation = () => (
  <div className="space-y-6">
    <SectionTitle title="Revaluation" subtitle="Manage revaluation requests and updates" />
    
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <Card className="p-6 lg:col-span-2">
        <h3 className="font-bold text-slate-800 mb-4">Revaluation Requests</h3>
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 text-slate-500 font-medium">
            <tr>
              <th className="px-4 py-2">Student</th>
              <th className="px-4 py-2">Subject</th>
              <th className="px-4 py-2">Old Mark</th>
              <th className="px-4 py-2">Status</th>
              <th className="px-4 py-2">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {[
              { name: 'Bob Smith', sub: 'Data Structures', old: 32, status: 'Pending' },
              { name: 'Diana Prince', sub: 'Operating Systems', old: 58, status: 'Assigned' },
            ].map((item, i) => (
              <tr key={i} className="hover:bg-slate-50">
                <td className="px-4 py-2 font-medium text-slate-800">{item.name}</td>
                <td className="px-4 py-2 text-slate-600">{item.sub}</td>
                <td className="px-4 py-2 text-red-600 font-bold">{item.old}</td>
                <td className="px-4 py-2"><Badge color={item.status === 'Pending' ? 'amber' : 'blue'}>{item.status}</Badge></td>
                <td className="px-4 py-2"><Btn variant="ghost" size="sm" icon={Edit2}>Update</Btn></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <Card className="p-6">
        <h3 className="font-bold text-slate-800 mb-4">Update Marks</h3>
        <div className="space-y-4">
          <div className="p-3 bg-slate-50 rounded-lg text-sm">
            <div className="font-bold text-slate-800">Bob Smith</div>
            <div className="text-slate-500">CS201 - Data Structures</div>
            <div className="text-xs text-slate-400 mt-1">Old Mark: 32</div>
          </div>
          <Input label="New Mark" type="number" placeholder="Enter new mark" />
          <Input label="Remarks" placeholder="Reason for change..." />
          <Btn className="w-full" icon={CheckCircle}>Update Result</Btn>
        </div>
      </Card>
    </div>
  </div>
);

const GeneralReports = () => (
  <div className="space-y-6">
    <SectionTitle title="General Reports" subtitle="Summary reports and analytics" />
    
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <Card className="p-6 hover:shadow-md transition-shadow cursor-pointer">
        <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 mb-4">
          <FileText className="w-6 h-6" />
        </div>
        <h3 className="font-bold text-slate-800 text-lg">Exam Summary</h3>
        <p className="text-slate-500 text-sm mt-2 mb-4">Overall statistics of exams conducted, pass percentages, and year-wise comparison.</p>
        <Btn variant="ghost" size="sm" className="text-blue-600 pl-0">View Report <ArrowRight className="w-4 h-4 ml-1" /></Btn>
      </Card>

      <Card className="p-6 hover:shadow-md transition-shadow cursor-pointer">
        <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600 mb-4">
          <Users className="w-6 h-6" />
        </div>
        <h3 className="font-bold text-slate-800 text-lg">Attendance Report</h3>
        <p className="text-slate-500 text-sm mt-2 mb-4">Detailed attendance logs for all exam sessions, including absentees list.</p>
        <Btn variant="ghost" size="sm" className="text-emerald-600 pl-0">View Report <ArrowRight className="w-4 h-4 ml-1" /></Btn>
      </Card>

      <Card className="p-6 hover:shadow-md transition-shadow cursor-pointer">
        <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600 mb-4">
          <Ticket className="w-6 h-6" />
        </div>
        <h3 className="font-bold text-slate-800 text-lg">Hall Ticket Issue</h3>
        <p className="text-slate-500 text-sm mt-2 mb-4">Track hall ticket generation status, downloads, and withheld tickets.</p>
        <Btn variant="ghost" size="sm" className="text-indigo-600 pl-0">View Report <ArrowRight className="w-4 h-4 ml-1" /></Btn>
      </Card>
    </div>
  </div>
);

const PlaceholderPage = ({ title }: { title: string }) => (
  <div className="flex flex-col items-center justify-center h-[60vh] text-center p-6">
    <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center text-blue-500 mb-6">
      <Layers className="w-10 h-10" />
    </div>
    <h2 className="text-2xl font-bold text-slate-800 mb-2">{title}</h2>
    <p className="text-slate-500 max-w-md mb-8">This module is currently under development. Check back later for updates.</p>
    <Btn icon={ArrowRight}>Go to Dashboard</Btn>
  </div>
);

// --- Layout & App ---

const ActivityIcon = Activity; // Helper for icon usage

function Activity(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
    </svg>
  )
}

export default function App() {
  const [activePage, setActivePage] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, group: 'Main' },
    { id: 'setup', label: 'Academic Setup', icon: Settings, group: 'Setup' },
    { id: 'students', label: 'Student Details', icon: Users, group: 'Setup' },
    { id: 'fees', label: 'Fees Generation', icon: CreditCard, group: 'Setup' },
    { id: 'exam-create', label: 'Create Exam', icon: Plus, group: 'Pre-Exam' },
    { id: 'subjects', label: 'Subject Mapping', icon: BookOpen, group: 'Pre-Exam' },
    { id: 'payment', label: 'Payment', icon: CreditCard, group: 'Pre-Exam' },
    { id: 'timetable', label: 'Timetable', icon: Calendar, group: 'Pre-Exam' },
    { id: 'registration', label: 'Registration & Timetable', icon: FileText, group: 'Pre-Exam' },
    { id: 'hallticket', label: 'Hall Tickets', icon: Ticket, group: 'Pre-Exam' },
    { id: 'practical-allocation', label: 'Practical / Seat Allocation', icon: Users, group: 'Pre-Exam' },
    { id: 'decoding', label: 'Decoding', icon: Layers, group: 'Post-Exam' },
    { id: 'mark-entry', label: 'Mark Entry', icon: Edit2, group: 'Post-Exam' },
    { id: 'results', label: 'Result Publish', icon: CheckCircle, group: 'Post-Exam' },
    { id: 'promotion', label: 'Promotion', icon: ArrowRight, group: 'Post-Exam' },
    { id: 'revaluation', label: 'Revaluation', icon: FileSpreadsheet, group: 'Post-Exam' },
    { id: 'reports', label: 'Mark Reports', icon: BarChart3, group: 'Reports' },
    { id: 'general-reports', label: 'General Reports', icon: BarChart3, group: 'Reports' },
  ];

  const renderContent = () => {
    switch (activePage) {
      case 'dashboard': return <Dashboard />;
      case 'setup': return <AcademicSetup />;
      case 'students': return <StudentDetails />;
      case 'fees': return <FeesGeneration />;
      case 'exam-create': return <ExamNameCreation />;
      case 'subjects': return <SubjectMapping />;
      case 'payment': return <Payment />;
      case 'timetable': return <Timetable />;
      case 'registration': return <Registration />;
      case 'hallticket': return <HallTicket />;
      case 'practical-allocation': return <PracticalAllocation />;
      case 'decoding': return <Decoding />;
      case 'mark-entry': return <MarkEntry />;
      case 'results': return <ResultPublish />;
      case 'promotion': return <Promotion />;
      case 'revaluation': return <Revaluation />;
      case 'reports': return <MarkReports />;
      case 'general-reports': return <GeneralReports />;
      default: return <PlaceholderPage title={menuItems.find(m => m.id === activePage)?.label || 'Page'} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans text-slate-900">
      {/* Sidebar */}
      <aside 
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-slate-200 transform transition-transform duration-200 ease-in-out ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:relative lg:translate-x-0`}
      >
        <div className="h-16 flex items-center px-6 border-b border-slate-100">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white mr-3">
            <GraduationCap className="w-5 h-5" />
          </div>
          <span className="text-xl font-bold text-slate-800 tracking-tight">ExamPortal</span>
        </div>

        <div className="p-4 overflow-y-auto h-[calc(100vh-4rem)]">
          {['Main', 'Setup', 'Pre-Exam', 'Post-Exam', 'Reports'].map((group) => (
            <div key={group} className="mb-6">
              <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 px-2">{group}</h4>
              <div className="space-y-1">
                {menuItems.filter(item => item.group === group).map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActivePage(item.id)}
                    className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                      activePage === item.id 
                        ? 'bg-blue-50 text-blue-700 border-l-4 border-blue-600' 
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    <item.icon className={`w-4 h-4 mr-3 ${activePage === item.id ? 'text-blue-600' : 'text-slate-400'}`} />
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 lg:px-8 sticky top-0 z-40">
          <div className="flex items-center">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="lg:hidden p-2 text-slate-500 hover:bg-slate-100 rounded-lg mr-4"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search anything..." 
                className="pl-10 pr-4 py-2 bg-slate-100 border-none rounded-lg text-sm focus:ring-2 focus:ring-blue-500 w-64"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-bold border border-blue-100">
              <Calendar className="w-3 h-3 mr-1.5" />
              AY 2023-2024
            </div>
            
            {/* Notifications */}
            <div className="relative">
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2 text-slate-500 hover:bg-slate-100 rounded-full focus:outline-none"
              >
                <Bell className="w-5 h-5" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
              </button>
              
              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-lg border border-slate-100 py-2 z-50">
                  <div className="px-4 py-2 border-b border-slate-100 font-semibold text-sm text-slate-800">Notifications</div>
                  <div className="max-h-64 overflow-y-auto">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="px-4 py-3 hover:bg-slate-50 border-b border-slate-50 last:border-0 cursor-pointer">
                        <p className="text-sm text-slate-800 font-medium">Exam Schedule Updated</p>
                        <p className="text-xs text-slate-500 mt-1">The timetable for Semester 1 has been revised.</p>
                      </div>
                    ))}
                  </div>
                  <div className="px-4 py-2 border-t border-slate-100 text-center">
                    <button className="text-xs font-bold text-blue-600 hover:text-blue-700">View All</button>
                  </div>
                </div>
              )}
            </div>

            {/* Profile */}
            <div className="relative pl-4 border-l border-slate-200">
              <button 
                onClick={() => setShowProfile(!showProfile)}
                className="flex items-center gap-3 focus:outline-none"
              >
                <div className="text-right hidden md:block">
                  <div className="text-sm font-bold text-slate-800">Admin User</div>
                  <div className="text-xs text-slate-500">Controller of Exams</div>
                </div>
                <div className="w-9 h-9 bg-slate-200 rounded-full flex items-center justify-center text-slate-500 font-bold border-2 border-white shadow-sm">
                  AU
                </div>
              </button>

              {showProfile && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-slate-100 py-1 z-50">
                  <button className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">My Profile</button>
                  <button className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">Settings</button>
                  <div className="my-1 border-t border-slate-100"></div>
                  <button className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50">Logout</button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-8">
          <div className="max-w-7xl mx-auto">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
}
