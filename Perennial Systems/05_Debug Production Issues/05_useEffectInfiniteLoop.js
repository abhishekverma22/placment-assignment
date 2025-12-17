function UserDashboard({ userId }) {
  const [userData, setUserData] = useState({});
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true); // proper message show in ui
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        // Fetch both user and orders in parallel
        const [userRes, ordersRes] = await Promise.all([
          fetch(`/api/users/${userId}`),
          fetch(`/api/orders?userId=${userId}`),
        ]);

        const user = await userRes.json();
        const ordersData = await ordersRes.json();

        setUserData(user);
        setOrders(ordersData);
      } catch (err) {
        setError("Failed to load dashboard");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [userId]); // only run effect when userId changes

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div>
      <h1>{userData.name}</h1>
      <OrderList orders={orders} />
    </div>
  );
}

/*
Best Practices:

Dependency array → only include props or external triggers.

Avoid including state updated inside useEffect.

Use Promise.all for parallel fetches.

Include loading and error states.
*/
