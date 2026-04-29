import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import Loader from '../../components/common/Loader';
import Table from '../../components/common/Table';
import { getAllUsers, getCurrentUser } from '../../services/authService';
import { getAllBookings } from '../../services/bookingService';
import { Users } from 'lucide-react';

const AdminStudents = () => {
  const [students, setStudents] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const currentUser = getCurrentUser();

  const fetchData = useCallback(async () => {
    try {
      console.log('Fetching users and bookings...');
      const [usersData, bookingsData] = await Promise.all([
        getAllUsers(),
        getAllBookings()
      ]);
      console.log('Users data:', usersData);
      console.log('Bookings data:', bookingsData);
      setStudents(usersData);
      setBookings(bookingsData);
    } catch (error) {
      console.error('Error fetching data:', error);
      console.error('Error response:', error.response);
      toast.error(error.response?.data?.message || 'Failed to load data');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (currentUser && currentUser.role === 'admin') {
      fetchData();
    } else {
      setLoading(false);
    }
  }, [currentUser, fetchData]);

  const getBookingInfo = (studentRegNo) => {
    const booking = bookings.find(b => b.studentRegNo === studentRegNo);
    if (!booking) {
      return { room: '-', bed: '-' };
    }
    return {
      room: booking.roomNumber || booking.room?.roomNumber || '-',
      bed: booking.bedNumber || '-'
    };
  };

  const columns = [
    {
      header: 'Name',
      render: (row) => <span className="font-semibold text-gray-900">{row.name || 'N/A'}</span>,
    },
    { header: 'Registration No', accessor: 'regNo' },
    { header: 'Email', accessor: 'email' },
    {
      header: 'Room Number',
      render: (row) => getBookingInfo(row.regNo).room
    },
    {
      header: 'Bed',
      render: (row) => getBookingInfo(row.regNo).bed
    },
    {
      header: 'Joined On',
      render: (row) => new Date(row.createdAt).toLocaleDateString(),
    },
  ];

  if (loading) return <Loader fullScreen />;

  if (!currentUser || currentUser.role !== 'admin') {
    return (
      <div className="text-center py-16 bg-white rounded-3xl border border-gray-100 shadow-sm max-w-2xl mx-auto">
        <div className="w-20 h-20 bg-red-50 text-red-400 rounded-full flex items-center justify-center mx-auto mb-4">
          <Users className="w-10 h-10" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Access Denied</h2>
        <p className="text-gray-500 mb-6 max-w-md mx-auto">
          You don't have permission to view this page. Admin access required.
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Registered Users</h1>
        <p className="text-gray-500 mt-1">View all user accounts registered on the platform.</p>
        <p className="text-sm text-gray-400 mt-2">Total users: {students.length}</p>
      </div>

      {students.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-3xl border border-gray-100 shadow-sm max-w-2xl mx-auto">
          <div className="w-20 h-20 bg-gray-50 text-gray-400 rounded-full flex items-center justify-center mx-auto mb-4">
            <Users className="w-10 h-10" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">No Users Found</h2>
          <p className="text-gray-500 mb-6 max-w-md mx-auto">
            No user accounts have been registered yet. Users can register through the registration page.
          </p>
        </div>
      ) : (
        <Table columns={columns} data={students} keyField="_id" />
      )}
    </div>
  );
};

export default AdminStudents;
