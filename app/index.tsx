import { Redirect } from 'expo-router';
import { useEffect, useState } from 'react';

export default function Index() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    // Simulate checking if user is logged in (replace with real logic later)
    const loggedIn = false; // Default to false for now
    setIsLoggedIn(loggedIn);
  }, []);

  return isLoggedIn ? <Redirect href="/home" /> : <Redirect href="/login" />;
}