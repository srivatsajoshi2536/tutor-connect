// Demo Mode Configuration
// Set to true to use mock data instead of Firebase
export const DEMO_MODE = false; // Set to false to use Firebase

// Mock Users Data
export const MOCK_STUDENT = {
  uid: 'demo-student-1',
  email: 'student@demo.com',
  name: 'John Student',
  role: 'student',
  class: 'Class 12',
  institution: 'Demo High School',
  subjects: ['Mathematics', 'Physics', 'Chemistry'],
  phone: '+1234567890',
  location: 'New York, USA',
};

export const MOCK_TUTOR = {
  uid: 'demo-tutor-1',
  email: 'tutor@demo.com',
  name: 'Dr. Sarah Tutor',
  role: 'tutor',
  qualifications: 'Ph.D. in Mathematics, M.Sc. in Physics',
  subjects: ['Mathematics', 'Physics', 'Computer Science'],
  experience: 8,
  hourlyRate: 500,
  phone: '+1234567891',
  email: 'tutor@demo.com',
  location: 'New York, USA',
  bio: 'Experienced tutor with 8+ years of teaching experience. Specialized in Mathematics and Physics. Passionate about helping students achieve their academic goals.',
};

// Mock Tutors List for Browsing
export const MOCK_TUTORS = [
  {
    id: 'tutor-1',
    name: 'Dr. Sarah Tutor',
    email: 'sarah@demo.com',
    phone: '+1234567891',
    qualifications: 'Ph.D. in Mathematics, M.Sc. in Physics',
    subjects: ['Mathematics', 'Physics', 'Computer Science'],
    experience: 8,
    hourlyRate: 500,
    location: 'New York, USA',
    bio: 'Experienced tutor with 8+ years of teaching experience. Specialized in Mathematics and Physics.',
  },
  {
    id: 'tutor-2',
    name: 'Prof. Michael Chen',
    email: 'michael@demo.com',
    phone: '+1234567892',
    qualifications: 'M.Sc. in Chemistry, B.Tech in Chemical Engineering',
    subjects: ['Chemistry', 'Biology'],
    experience: 5,
    hourlyRate: 450,
    location: 'Los Angeles, USA',
    bio: 'Chemistry expert with industry experience. Makes complex concepts easy to understand.',
  },
  {
    id: 'tutor-3',
    name: 'Ms. Emily Johnson',
    email: 'emily@demo.com',
    phone: '+1234567893',
    qualifications: 'M.A. in English Literature, B.Ed.',
    subjects: ['English', 'History'],
    experience: 6,
    hourlyRate: 400,
    location: 'Chicago, USA',
    bio: 'English and Literature specialist. Helps students improve writing and comprehension skills.',
  },
  {
    id: 'tutor-4',
    name: 'Dr. Robert Williams',
    email: 'robert@demo.com',
    phone: '+1234567894',
    qualifications: 'Ph.D. in Computer Science, M.Tech',
    subjects: ['Computer Science', 'Mathematics'],
    experience: 10,
    hourlyRate: 600,
    location: 'San Francisco, USA',
    bio: 'Computer Science professor with 10+ years of experience. Expert in programming and algorithms.',
  },
  {
    id: 'tutor-5',
    name: 'Ms. Lisa Anderson',
    email: 'lisa@demo.com',
    phone: '+1234567895',
    qualifications: 'M.Sc. in Biology, B.Sc. in Zoology',
    subjects: ['Biology', 'Chemistry'],
    experience: 4,
    hourlyRate: 350,
    location: 'Boston, USA',
    bio: 'Biology enthusiast with a passion for teaching. Makes biology fun and interesting.',
  },
];

